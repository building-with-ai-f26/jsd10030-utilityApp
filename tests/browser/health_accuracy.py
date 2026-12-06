"""Built-screen invalid-height, save/recovery and zero-margin regressions; synthetic guests only."""
import argparse, json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
sys.path.insert(0, str(Path(__file__).parent))
from catalog_accuracy import save_check

def main():
    parser=argparse.ArgumentParser();parser.add_argument('--catalog',required=True);parser.add_argument('--output',required=True);args=parser.parse_args()
    results=[]
    with sync_playwright() as p:
        browser=p.chromium.launch()
        for key,mode,valid in [('bmi','metric','175'),('bmi','imperial','67'),('bmr','metric','175'),('idealweight','metric','175')]:
            context=browser.new_context(locale='en-US');page=context.new_page();page.goto(args.catalog+'#'+key)
            card=page.locator('.palm-card').first;expect(card).to_be_visible()
            if mode=='imperial':card.get_by_role('button',name='Imperial (lb / in)',exact=True).click()
            field=card.locator('label').filter(has=page.locator('input')).filter(has_text='Height').locator('input')
            expect(card.locator('[data-result-primary]')).to_have_count(1)
            for value in ['', '0', '-1']:
                field.fill(value);expect(field).to_have_attribute('aria-invalid','true');expect(card.get_by_role('alert')).to_have_text('Enter a height greater than zero.')
                expect(card.locator('[data-result-label]')).to_have_count(0)
                page.get_by_role('button',name='Save result',exact=True).click()
                expect(page.locator('.result-storage form')).to_have_count(0)
                expect(page.locator('.result-storage')).to_contain_text('Get a result in the calculator first.')
            field.fill(valid);expect(card.locator('[data-result-primary]')).to_have_count(1)
            page.get_by_role('button',name='Save result',exact=True).click();field.fill('0')
            page.get_by_role('button',name='Save in this browser',exact=True).click()
            expect(page.locator('.result-storage form')).to_have_count(0);expect(page.locator('.result-storage')).to_contain_text('Correct the invalid input before saving.')
            assert page.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('utility-suite.catalog-result.v1.')).length")==0
            field.fill(valid)
            expected = '24.1' if mode == 'imperial' else '22.9' if key == 'bmi' else '2,633 kcal' if key == 'bmr' else '70.5 – 72.2 kg'
            if key == 'idealweight':
                expect(card.locator('[data-result-label=Devine]')).to_have_attribute('data-result-value', '70.5 kg')
            else:
                expect(card.locator('[data-result-primary]')).to_have_attribute('data-result-value', expected)
            saved=save_check(page,key+'-'+mode,{})
            results.append(dict(tool=key,mode=mode,status='PASS',invalid=['blank','zero','negative'],cleared=True,save_blocked=True,open_draft_blocked=True,recovery_save=saved));context.close()
        context=browser.new_context(locale='en-US');page=context.new_page();page.goto(args.catalog+'#netprofit');card=page.locator('.palm-card').first;expect(card).to_be_visible()
        inputs=card.locator('input').all()
        for field,value in zip(inputs,['0','50','0','0']):field.fill(value)
        for label in ['Gross Margin','Net Margin']:
            expect(card.locator('[data-result-label="'+label+'"]').first).to_have_attribute('data-result-value','Undefined — revenue is zero')
        for label in ['Gross Profit','Net Profit']:
            for value in card.locator('[data-result-label="'+label+'"]').evaluate_all('nodes=>nodes.map(n=>n.dataset.resultValue)'):assert value=='-$50',value
        saved=save_check(page,'netprofit-zero',{})
        page.goto(args.catalog+'#netprofit');card=page.locator('.palm-card').first;expect(card).to_be_visible()
        for field,value in zip(card.locator('input').all(),['100','100','0','0']):field.fill(value)
        for label in ['Gross Margin','Net Margin']:expect(card.locator('[data-result-label="'+label+'"]')).to_have_attribute('data-result-value','0%')
        results.append(dict(tool='netprofit',status='PASS',loss='-$50 gross and net',zero_revenue_margins='Undefined — revenue is zero',saved_loss=saved,break_even_margins='0%'))
        context.close();browser.close()
    Path(args.output).write_text(json.dumps(results,indent=2)+'\n');print(json.dumps(results,indent=2))
if __name__=='__main__':main()
