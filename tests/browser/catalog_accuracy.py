"""111 independently specified built-screen cases, plus ordinary-result save/reopen checks.
No application calculation functions are imported. Amount tolerances reflect rendered precision.
Requires Playwright; QR decoding additionally requires Pillow and zxing-cpp.
"""
import argparse, csv, datetime, io, json, math, re
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

CASES = {}
def pair(key, ordinary, edge): CASES[key] = [ordinary, edge]
def c(values, expected, basis, **kw): return dict(values=values, expected=expected, basis=basis, **kw)
pair('tip', c([100,20,3],{'Diner 1':40,'Diner 2':40,'Diner 3':40,'Grand Total':120},'100 × 1.20 / 3'), c([100,0,3],{'Diner 1':33.34,'Diner 2':33.33,'Diner 3':33.33,'Grand Total':100},'10,000 cents divided with remainder 1'))
pair('fx', c([100],{'Conversion':'$100.00 = €90.00'},'Injected reference fixture 0.9; 100 × 0.9',action='fx'), c([0],{'Conversion':'$0.00 = €0.00'},'Zero times injected rate 0.9',action='fx'))
pair('tipping', c([100,20],{'Tip':'$20','Total':120},'User-selected 20% × 100; no cultural guidance claim'), c([100,0],{'Tip':'$0','Total':100},'Explicit zero custom tip',selects={0:'JP'}))
pair('unit', c([1000],{'To':'1 km'},'SI 1000 metres = 1 kilometre'),c([0],{'To':'0 km'},'Zero conversion'))
pair('percentage',c([20,250],{'Result':50},'250 × 20 / 100'),c([0,250],{'Result':0},'Zero percent'))
pair('timezone',c([],{'Local Date':'Tue, Dec 1'},'Frozen 2026-12-01 15:00 UTC is Dec 1 in New York'),c([],{'Local Date':'Wed, Dec 2'},'Same instant is midnight Dec 2 in Tokyo',selects={0:'Asia/Tokyo'}))
pair('discount',c([200,2,25,0],{'You Pay':300,'You Saved':100},'200 × 2 × 0.75'),c([200,1,100,0],{'You Pay':0,'You Saved':200},'100% discount'))
pair('fuelcost',c([300,30,3.5],{'Fuel Used':'10 US gallons','Total Cost':35},'300 / 30 US MPG × 3.50',buttons=['MPG (US)']),c([300,0,3.5],{},'Division by zero invalid; clear result',buttons=['MPG (US)'],invalid='positive fuel efficiency'))
pair('salary',c([10000,40,50,0,0],{'Gross Annual':10000,'Hourly':5,'Net Annual':7785},'10k/2000 hours; US preset: 620 SS +145 Medicare +1000 income +450 state'),c([0,40,50,0,0],{'Gross Annual':0,'Net Annual':0},'Zero pay, zero deductions/tax'))
pair('gst',c([1000,18],{'Tax Amount':180,'Gross Total':1180},'1000 × 18%'),c([1000,0],{'Tax Amount':0,'Gross Total':1000},'Zero tax'))
pair('workhours',c(['11:30','12:15',0],{'Hours Worked':'0:45','Total Minutes':45},'Noon difference 45 minutes'),c(['09:60','17:30',30],{},'Minute 60 invalid; clear result',invalid='valid times'))
pair('datediff',c(['2025-01-01','2026-01-01'],{'Days':365,'Months':12,'Years':1},'2025 is a nonleap calendar year'),c(['2025-02-28','2025-01-31'],{'Days':28,'Months':1},'Reverse range; end-of-month calendar rule'))
pair('temperature',c([100],{'Fahrenheit':'212 °F'},'100 × 9/5 + 32'),c([-273.15],{'Kelvin':'0 K'},'Absolute zero Celsius + 273.15'))
pair('savings',c([1200,0,0,.5],{'Monthly Saving Needed':200,'Projected Total':1200},'1200 / six month-end deposits'),c([1000,1200,0,.5],{'Monthly Saving Needed':0,'Interest Earned':0,'Projected Total':1200},'Goal met; no interest at zero rate'))
pair('mortgage',c([120000,20,0,10,0,0,0],{'Loan Amount':96000,'Principal & Interest':800,'Total Interest':0},'96,000 principal / 120 months'),c([120000,100,0,10,0,0,0],{'Loan Amount':0,'Principal & Interest':0},'Cash purchase'))
pair('emi',c([1200,0,1],{'Monthly EMI':100,'Total Interest':0,'Total Payment':1200},'1200 / 12 months'),c([0,0,1],{'Monthly EMI':0,'Total Payment':0},'No principal'))
pair('ccpayoff',c([100,0,100,100,0,100,0],{'Avalanche Months':'1 mo','Avalanche Interest':0,'Avalanche Total Paid':200},'Each $100 zero-interest card paid in one month'),c([1000,24,5,500,24,5,0],{'Avalanche Months':'Not paid off within 100 years','Snowball Interest':'Unavailable'},'Each payment below monthly interest'))
pair('debtpay',c([1200,0,100,0],{'Without Extra':'1 yr','Interest Without Extra':0},'12 zero-interest payments'),c([1300,0,1,0],{'Without Extra':'108 yr 4 mo'},'1300 months = 108 years 4 months'))
pair('compound',c([1000,10,1],{'Maturity Value':round(1000*(1+.1/12)**12,2),'Total Interest Earned':round(1000*((1+.1/12)**12-1),2)},'Independent monthly compounding 1000×(1+.10/12)^12',buttons=['Monthly']),c([1000,0,1],{'Maturity Value':1000,'Total Interest Earned':0},'Zero interest'))
pair('simple',c([1000,10,2],{'Total Amount':1200,'Interest Earned':200},'1000 × .10 × 2'),c([1000,0,2],{'Total Amount':1000,'Interest Earned':0},'Zero interest'))
pair('auto',c([12000,2000,0,0,60],{'Loan Principal':10000,'Monthly Payment':166.67},'10,000 / 60 months, rounded display'),c([0,0,0,0,60],{'Loan Principal':0,'Monthly Payment':0},'Zero principal'))
pair('loan',c([8000,1500,0,1,50],{'Max New Monthly Payment':2500,'Estimated Maximum Loan':30000},'8000 × .5 −1500; twelve zero-interest payments'),c([8000,5000,0,1,50],{'Max New Monthly Payment':0,'Estimated Maximum Loan':0},'Obligations exceed cap'))
pair('homeafford',c([12000,0,0,0,1],{'Max Mortgage Payment':280,'Max Home Price':3360},'1000 monthly income ×28% ×12 payments'),c([0,0,0,0,1],{'Max Home Price':0,'Max Mortgage Payment':0},'No income or down payment'))
pair('rentvsbuy',c([12000,0,2,0,1,0,0,0,0,100,0],{'Total Buy Cost':12000,'Net Buy Cost':0,'Total Rent Cost':2400},'Loan repaid after 12 months; sale value offsets purchase; rent 100×24'),c([12000,100,1,0,1,0,0,0,0,0,0],{'Remaining Balance':0,'Total Rent Cost':0,'Net Buy Cost':0},'Cash purchase, flat value and no costs/rent'))
payment=lambda p,r,n: p*(r/1200)/(1-(1+r/1200)**(-n))
old,new=payment(12000,6,120),payment(12000,4,12)
pair('refi',c([12000,6,120,4,12,0],{'Old Payment':round(old,2),'New Payment':round(new,2),'Lifetime Savings':round(old*120-new*12,2)},'Independent annuity formula; old minus new total repayments',text='Higher monthly payment, lower lifetime cost'),c([1200,0,12,0,12,0],{'Old Payment':100,'New Payment':100,'Monthly Savings':0,'Lifetime Savings':0},'Identical zero-interest loans'))
pair('incometax',c([10000],{'Total Tax':1000,'Net Income':9000},'Historical US preset 10% first bracket; excludes real filing deductions'),c([0],{'Total Tax':0,'Net Income':0},'Zero income'))
pair('retirement',c([30,31,1000,100,0,4],{'Nest Egg':2200,'Annual Withdrawal':88},'1000 + 12×100; 4% withdrawal'),c([30,30,1000,100,0,4],{'Nest Egg':1000,'FV of Contributions':0},'Already at retirement age, zero contribution periods'))
pair('inflation',c([1000,10,1],{'Future Value':1100},'1000 ×1.10'),c([1000,0,10],{'Future Value':1000,'Purchasing Power Lost':0},'Zero inflation'))
pair('roi',c([100,150,1],{'Absolute Gain':50,'Total ROI':'50%'},'(150−100)/100'),c([100,0,1],{'Absolute Gain':-100,'Total ROI':'-100%'},'Complete loss'))
pair('margin',c([200,120],{'Profit':80,'Margin':'40%'},'(200−120)/200'),c([0,50],{'Profit':-50,'Margin':'Undefined'},'Loss −50; cannot divide by zero revenue',text='undefined when revenue is zero'))
pair('breakeven',c([10000,25,10],{'Break-even Units':667,'Revenue at Break-even':16675},'ceil(10000/15) ×25'),c([0,25,10],{'Break-even Units':0,'Revenue at Break-even':0},'No fixed costs'))
pair('markup',c([100,25],{'Selling Price':125,'Profit':25},'100 ×1.25'),c([100,0],{'Selling Price':100,'Profit':0},'Zero markup'))
pair('netprofit',c([1000,400,100,20],{'Net Profit':400,'Operating Profit':500},'1000−400−100−20% of500'),c([0,50,0,0],{'Gross Profit':-50,'Net Profit':-50,'Gross Margin':'Undefined — revenue is zero','Net Margin':'Undefined — revenue is zero'},'Loss −50; both margins cannot divide by zero revenue'))
pair('cashback',c([1000,5],{'Cashback Earned':50,'Net Cost':950},'1000×5%'),c([1000,0],{'Cashback Earned':0,'Net Cost':1000},'Zero cashback'))
pair('apy',c([12],{'APY':round(((1+.12/12)**12-1)*100,2)},'Independent monthly compound-interest equation'),c([0],{'APY':'0%'},'Zero APR'))
pair('cagr',c([100,121,2],{'CAGR':'10%','Growth Multiple':'1.21×'},'sqrt(121/100)−1'),c([0,100,2],{'Absolute Gain':100,'CAGR':'Undefined','Growth Multiple':'Undefined'},'Absolute gain100; ratio to zero undefined',text='starting value is zero'))
pair('pvfv',c([1000,10,2],{'Future Value':1210},'1000 ×1.1²'),c([1000,10,0],{'Future Value':1000,'Difference':0},'Zero periods'))
pair('realreturn',c([8,3],{'Real Return':round((1.08/1.03-1)*100,2)},'Fisher real-return ratio'),c([0,0],{'Real Return':'0%'},'No nominal gain or inflation'))
pair('proproi',c([] ,{'Monthly Mortgage':1896.20,'Remaining Balance':254328.38},'Independent 300k,6.5%,360-payment annuity balance after120 payments'),c([],{'Monthly Mortgage':0,'Remaining Balance':0},'100% down payment requires no mortgage',named={'Down Payment':100}))
pair('qr',c([],{},'Decode generated PNG to exact ASCII payload',action='qr',payload='Utility QA'),c([],{},'Decode Unicode payload exactly',action='qr',payload='Café ✓'))
pair('countdown',c([0,3],{'Time remaining':'00:02'},'3-second countdown after1 second',action='countdown'),c([0,1],{'Time remaining':'00:00'},'One-second timer completes at zero',action='countdown'))
pair('stopwatch',c([],{'Elapsed time':1.5},'1500ms controlled elapsed time; ±60ms animation-frame cadence',tolerance=.06,action='stopwatch'),c([],{'Elapsed time':'00:00.00'},'Reset after elapsed time',action='stopwatch-reset'))
pair('pomodoro',c([.05,1],{'Time remaining':'00:59'},'Three-second focus then one second into a one-minute break',action='pomodoro'),c([1,2],{'Time remaining':'00:59'},'Pause after1second; another second paused does not consume time',action='pomodoro-pause'))
pair('ingredient',c([1],{'To':'120 g'},'Documented flour density120g per cup'),c([0],{'To':'0 g'},'Zero ingredient'))
pair('bakingtime',c([8,8,30,350,350],{'Adjusted Time':'30 min'},'Same pan and temperature require no adjustment'),c([8,8,0,350,350],{'Adjusted Time':'0 min'},'Zero original duration'))
pair('fraction',c([3,4,2,3],{'Simplified Result':'17/12'},'Common denominator12:9+8'),c([3,0,2,3],{'Simplified Result':'Undefined'},'Zero denominator invalid'))
pair('jetlag',c([],{'Timezone Gap':'14h'},'Dec1 NY UTC−5 to Tokyo UTC+9'),c([],{'Timezone Gap':'0h','Recovery Days':'0 days'},'Same origin/destination timezone',selects={1:'America/New_York'}))
pair('macro',c([],{'Daily Calorie Change':'0 kcal','Target Calories':'2,633 kcal'},'Male75kg175cm30yr: Mifflin1698.75×1.55; maintain',action='macro'),c([],{},'Under18 outside declared adult model',named={'Age':17},invalid='18'))
pair('bmi',c([70,175],{'Body Mass Index':'22.9'},'70 /1.75²'),c([70,0],{},'Zero height cannot define BMI',invalid='height'))
pair('bmr',c([30,75,175],{'BMR (at rest)':'1,699 kcal','Maintenance':'2,633 kcal'},'Mifflin male10×75+6.25×175−5×30+5; activity1.55'),c([30,75,0],{},'Zero height outside meaningful BMR input',invalid='height'))
pair('idealweight',c([175],{'Devine':'70.5 kg'},'Male Devine50+2.3×(175/2.54−60), rounded1decimal'),c([0],{},'Zero height outside reference formula domain',invalid='height'))
pair('numbase',c(['255'],{'Decimal Value':'255'},'Decimal255 (11111111 binary)'),c(['-255'],{'Decimal Value':'-255'},'Negative integer preserved'))
pair('random',c([],{'Dice':'4, 4'},'Injected Math.random=.5 makes each d6 floor(3)+1',action='random'),c([],{'Coin toss':'Tails'},'Injected random=.5; heads when less than.5, otherwise tails',action='coin'))
pair('moon',c([],{'Moon phase':'Full Moon'},'USNO full moon2024-03-25 07:00UTC; approximate phase only',time='2024-03-25T07:00:00+00:00'),c([],{'Moon phase':'New Moon'},'USNO new moon2024-04-08 18:21UTC; approximate phase only',time='2024-04-08T18:21:00+00:00'))
pair('age',c(['2000-01-01','2026-01-01'],{'Exact Age':'26y 0m 0d','Next Birthday':'Jan 1'},'Calendar birthday26years'),c(['2000-02-29','2025-02-28'],{'Exact Age':'25y 0m 0d','Next Birthday':'Feb 28'},'Declared Feb28 non-leap birthday convention'))

CASES['workhours'].append(c(['22:00','06:00',30],{'Hours Worked':'7:30','Total Minutes':450},'Overnight eight-hour shift minus30minute break'))

def run(page, key, case, catalog, name):
    fixed=datetime.datetime.fromisoformat(case.get('time','2026-12-01T15:00:00+00:00'))
    if key in ('countdown','pomodoro','stopwatch'):page.clock.install(time=fixed)
    else:page.clock.set_fixed_time(fixed)
    page.add_init_script('window.AudioContext=undefined;window.webkitAudioContext=undefined;')
    if key=='random':page.add_init_script('Math.random=()=>0.5;')
    page.route('**/api/rates?*',lambda route:route.fulfill(status=200,content_type='application/json',body=json.dumps({'base':'USD','quote':'EUR','date':'2026-11-30','rate':.9})))
    page.goto(catalog+'?accuracy='+key+'-'+name+'#'+key)
    card=page.locator('.palm-card').first;expect(card).to_be_visible()
    for text in case.get('buttons',[]): card.get_by_role('button',name=text,exact=True).click()
    for i,value in case.get('selects',{}).items():card.locator('select').nth(int(i)).select_option(value)
    fields=card.locator('input:not([type=range]):not([type=checkbox]),textarea').all()
    if case['values']:
        assert len(fields)==len(case['values']),f'Field count {len(fields)} != {len(case["values"])}'
        for field,value in zip(fields,case['values']):field.fill(str(value))
    for label,value in case.get('named',{}).items():
        field=card.locator('label').filter(has=page.locator('input')).filter(has_text=label).first.locator('input');field.fill(str(value))
    action=case.get('action')
    if action=='fx':card.get_by_role('button',name='Convert amount',exact=True).click();expect(card.locator('output')).to_contain_text(' = ')
    if action=='macro':card.get_by_role('group',name='Goal',exact=True).get_by_role('button',name='Maintain',exact=True).click()
    if action=='qr':
        import base64,zxingcpp
        from PIL import Image
        card.locator('input[type=text]').fill(case['payload']);img=card.locator('img').first;expect(img).to_be_visible()
        raw=img.get_attribute('src').split(',',1)[1];decoded=zxingcpp.read_barcode(Image.open(io.BytesIO(base64.b64decode(raw))))
        assert decoded and decoded.text==case['payload'];return {'decoded':decoded.text},False
    if action in ('random','coin'):
        if action=='coin':card.get_by_role('button',name='Coin',exact=True).click()
        card.get_by_role('button',name='Flip' if action=='coin' else 'Roll',exact=True).click()
    if action in ('countdown','pomodoro','pomodoro-pause'):
        card.get_by_role('button',name='Start',exact=True).click();page.clock.run_for(4000 if action=='pomodoro' else 1000)
        if action=='pomodoro-pause':card.get_by_role('button',name='Pause',exact=True).click();page.clock.run_for(1000)
        elif action=='pomodoro':card.get_by_role('button',name='Pause',exact=True).click()
        elif case['values'][1]>1:card.get_by_role('button',name='Pause',exact=True).click()
    if action in ('stopwatch','stopwatch-reset'):
        card.get_by_role('button',name='Start',exact=True).click();page.clock.run_for(1500);card.get_by_role('button',name='Pause',exact=True).click()
        if action=='stopwatch-reset':card.get_by_role('button',name='Reset',exact=True).click()
    if case.get('invalid'):
        observed=card.inner_text();assert case['invalid'].lower() in observed.lower(),'Expected validation: '+case['invalid']
        assert card.locator('[data-result-primary]').count()==0,'Invalid input still has a primary result'
        return {'validation':observed[-700:]},False
    for label,expected in case['expected'].items():
        matches=card.locator('[data-result-label]').evaluate_all('(nodes,label)=>nodes.filter(n=>n.dataset.resultLabel===label).map(n=>n.dataset.resultValue)',label)
        assert matches,f'Missing output: {label}'
        if isinstance(expected,(int,float)):
            nums=[float(re.sub(r'[^0-9.eE+\-]','',v.replace('−','-'))) for v in matches]
            assert all(abs(v-expected)<=case.get('tolerance',.011) for v in nums),f'{label}: expected {expected}, observed {matches}'
        else:assert all(str(expected) in v for v in matches),f'{label}: expected {expected}, observed {matches}'
    if case.get('text'):assert case['text'] in card.inner_text(),case['text']
    observed=card.locator('[data-result-label]').evaluate_all('nodes=>nodes.map(n=>({label:n.dataset.resultLabel,value:n.dataset.resultValue,note:n.dataset.resultNote}))')
    controls=card.locator('input,select,textarea').evaluate_all("nodes=>nodes.map(n=>({label:n.closest('label')?.innerText.split('\\n')[0]||n.getAttribute('aria-label')||n.type,value:n.value}))")
    return {'results':observed,'input_controls':controls},True


def save_check(page,key,original):
    title='Accuracy '+key
    baseline=page.locator('.palm-card [data-result-label]').evaluate_all("nodes=>nodes.filter(n=>n.getClientRects().length && n.dataset.resultValue && n.dataset.resultValue.trim()!=='—').map(n=>({label:n.dataset.resultLabel,value:n.dataset.resultValue,note:n.dataset.resultNote||''}))")
    page.get_by_role('button',name='Save result',exact=True).click()
    form=page.locator('.result-storage form');expect(form).to_be_visible();form.locator('input').fill(title)
    form.get_by_role('button',name='Save in this browser',exact=True).click();expect(page.locator('.result-storage')).to_contain_text('Saved in this browser.')
    page.reload();page.locator('nav a[href="#saved-results"]').click()
    entry=page.locator('.saved-entry').filter(has=page.get_by_text(title,exact=True));expect(entry).to_be_visible();entry.locator('summary').click()
    saved=entry.locator('.result-lines > div').evaluate_all("nodes=>nodes.map(n=>({label:n.querySelector('dt').textContent,value:n.querySelector('dd').firstChild.textContent,note:n.querySelector('small')?.textContent||''}))")
    assert baseline and saved==baseline, 'Saved snapshot differs from displayed result'
    return {'status':'PASS','method':'explicit browser save, refresh and open named snapshot; every label/value/note compared','rows':len(saved)}


def export_check(page):
    card=page.locator('.palm-card').first
    with page.expect_download(timeout=20000) as d:
        card.get_by_role('button',name='Export as CSV').click()
    with Path(d.value.path()).open(encoding='utf-8-sig') as stream:
        rows=list(csv.reader(stream))
    schedule=[r for r in rows if r and re.fullmatch(r'M\d+',r[0])]
    assert len(schedule)==12 and schedule[-1][0]=='M12' and schedule[-1][-1]=='$0'
    assert any(r and r[0]=='Lifetime Savings' and '$3,725.37' in r for r in rows)
    with page.expect_download(timeout=20000) as d:
        card.get_by_role('button',name='Export as PDF').click()
    from pypdf import PdfReader
    text=' '.join((p.extract_text() or '') for p in PdfReader(d.value.path()).pages)
    normalized=' '.join(text.split())
    assert 'Higher monthly payment, lower lifetime cost' in normalized
    assert '3,725.37' in normalized and 'not worthwhile' not in normalized
    return {'CSV':'PASS: twelve payments, M12 balance $0, lifetime savings $3,725.37','PDF':'PASS: higher-payment/lower-lifetime-cost explanation and savings retained'}


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--catalog',required=True);parser.add_argument('--output',default='tests/evidence/catalog-accuracy.json');parser.add_argument('--only');args=parser.parse_args()
    inventory=json.loads(Path('catalog/tools.json').read_text());assert len(inventory)==55 and set(CASES)=={t['id'] for t in inventory}
    report={'date':'2026-12-05','environment':'built local Chromium; UTC clock fixed, browser America/New_York; synthetic data only','scope':'one ordinary and one edge case per distinct utility; not exhaustive correctness or cultural/medical/tax validation','currency':'reference responses mocked at 0.9; live backend covered separately','timers':'silent controlled-clock tests; physical audio pending','moon_sources':['https://aa.usno.navy.mil/calculated/moon/phases?date=2024-03-23&format=p&nump=5&submit=Get+Data','https://aa.usno.navy.mil/calculated/moon/phases?date=2024-4-08&format=p&nump=5&submit=Get+Data'],'tools':[]}
    with sync_playwright() as p:
        b=p.chromium.launch()
        for tool in inventory:
            if args.only and tool['id'] not in args.only.split(','):continue
            result={'id':tool['id'],'name':tool['name'],'cases':[]}
            for index,case in enumerate(CASES[tool['id']]):
                kind=['ordinary','edge','overnight'][index]
                context=b.new_context(locale='en-US',timezone_id='America/New_York',accept_downloads=True);page=context.new_page();page.set_default_timeout(4000)
                outcome={'kind':kind,'inputs':case,'expected':case['expected'],'basis':case['basis']}
                try:
                    observed,savable=run(page,tool['id'],case,args.catalog,kind);outcome.update(observed=observed,status='PASS')
                    if tool['id']=='refi' and kind=='ordinary':outcome['exports']=export_check(page)
                    if kind=='ordinary' and savable:
                        outcome['saved_result']=save_check(page,tool['id'],case['expected'])
                except Exception as e:
                    outcome.update(status='FAIL' if isinstance(e,AssertionError) else 'BLOCKED',error=str(e)[:1100])
                    try:outcome['observed']=page.locator('.palm-card [data-result-label]').evaluate_all('nodes=>nodes.map(n=>({label:n.dataset.resultLabel,value:n.dataset.resultValue,note:n.dataset.resultNote}))')
                    except Exception:pass
                context.close();result['cases'].append(outcome)
            result['status']='FAIL' if any(c['status']=='FAIL' for c in result['cases']) else 'BLOCKED' if any(c['status']=='BLOCKED' for c in result['cases']) else 'PASS';report['tools'].append(result)
            print(tool['id'],result['status'],[(x['kind'],x['status'],x.get('error','')[:90]) for x in result['cases']],flush=True)
            Path(args.output).write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
        b.close()
    from collections import Counter
    report['totals']=dict(Counter(t['status'] for t in report['tools']));Path(args.output).write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n');print(report['totals'])
    if any(t['status']!='PASS' for t in report['tools']):raise SystemExit(1)

if __name__=='__main__':main()
