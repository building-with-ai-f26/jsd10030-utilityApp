import * as React from 'react'
import { rentVsBuy } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { Home as HomeIcon } from 'lucide-react'

export function RentVsBuyCalc() {
  const [homePrice, setHomePrice] = React.useState('500000')
  const [downPct, setDownPct] = React.useState('20')
  const [rate, setRate] = React.useState('6.5')
  const [term, setTerm] = React.useState('30')
  const [propTax, setPropTax] = React.useState('1.2')
  const [insurance, setInsurance] = React.useState('1500')
  const [maint, setMaint] = React.useState('1.5')
  const [appreciation, setAppreciation] = React.useState('3')
  const [rent, setRent] = React.useState('2200')
  const [rentInflation, setRentInflation] = React.useState('3')
  const [years, setYears] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setHomePrice('500000')
    setDownPct('20')
    setRate('6.5')
    setTerm('30')
    setPropTax('1.2')
    setInsurance('1500')
    setMaint('1.5')
    setAppreciation('3')
    setRent('2200')
    setRentInflation('3')
    setYears('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const result = rentVsBuy(
    n(homePrice),
    n(downPct),
    n(rate),
    n(term),
    n(propTax),
    n(insurance),
    n(maint),
    n(appreciation),
    n(rent),
    n(rentInflation),
    n(years),
  )
  const cheaper = result?.recommendation === 'buy' ? 'Buy' : 'Rent'

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <HomeIcon className="w-5 h-5 text-[var(--palm-accent)]" />
          Rent vs Buy
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Full multi-year comparison: buyer costs (mortgage, tax, insurance, maintenance) minus sale proceeds vs cumulative rent.
      </p>

      <div className="space-y-3">
        <Field label="Home Price" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={homePrice} onChange={setHomePrice} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Down Payment" suffix="%" value={downPct} onChange={setDownPct} />
          <Field label="Years" suffix="yr" value={years} onChange={setYears} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Mortgage Rate" suffix="% p.a." value={rate} onChange={setRate} />
          <Field label="Term" suffix="years" value={term} onChange={setTerm} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Property Tax" suffix="%/yr" value={propTax} onChange={setPropTax} />
          <Field label="Insurance" suffix="/yr" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={insurance} onChange={setInsurance} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Maintenance" suffix="%/yr" value={maint} onChange={setMaint} />
          <Field label="Appreciation" suffix="%/yr" value={appreciation} onChange={setAppreciation} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Monthly Rent" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={rent} onChange={setRent} />
          <Field label="Rent Inflation" suffix="%/yr" value={rentInflation} onChange={setRentInflation} />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {result ? <div className="mt-5">
        <PalmDisplay
          label={`${cheaper} saves`}
          value={formatCurrency(Math.abs(result.savings), currency)}
          sub={`Over ${years} years — net cost of buying vs renting`}
        />
        <div className="px-1">
          <ResultRow label="Down Payment" value={formatCurrency(result.downPayment, currency)} />
          <ResultRow label="Loan Amount" value={formatCurrency(result.loan, currency)} />
          <ResultRow label="Monthly Mortgage" value={formatCurrency(result.monthlyMortgage, currency)} />
          <ResultRow
            label="Home Value at Sale"
            value={formatCurrency(result.homeValueAtSale, currency)}
          />
          <ResultRow
            label="Remaining Balance"
            value={formatCurrency(result.remainingBalance, currency)}
          />
          <ResultRow label="Net Sale Proceeds" value={formatCurrency(result.netProceeds, currency)} />
          <ResultRow label="Total Buy Cost" value={formatCurrency(result.totalBuyCost, currency)} />
          <ResultRow label="Total Rent Cost" value={formatCurrency(result.totalRentCost, currency)} />
          <ResultRow label="Net Buy Cost" value={formatCurrency(result.netBuyCost, currency)} />
          <ResultRow
            label={result.savings > 0 ? 'Rent − Buy (savings)' : 'Buy − Rent (extra)'}
            value={formatCurrency(Math.abs(result.savings), currency)}
            highlight
          />
          <ResultRow
            label="Recommendation"
            value={cheaper}
            sub={`Saves ${formatCurrency(Math.abs(result.savings), currency)} over ${formatNumber(n(years), 2)} years`}
          />
        </div>
      </div> : <p role="status" className="mt-5">Enter a positive home price and holding period, 0–100% down, and a positive mortgage term for a financed purchase. Enter periods in whole months and growth rates of −100% or higher.</p>}
    </PalmCard>
  )
}
