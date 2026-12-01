import * as React from 'react'
import { propertyRoi } from '@/lib/extra'
import { formatCurrency, formatNumber } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { TrendingUp } from 'lucide-react'

function percent(value: number | null) {
  return value === null ? 'N/A' : `${formatNumber(value, 2)}%`
}

export function PropertyRoiCalc() {
  const [price, setPrice] = React.useState('400000')
  const [downPct, setDownPct] = React.useState('25')
  const [rate, setRate] = React.useState('6.5')
  const [mortgageYears, setMortgageYears] = React.useState('30')
  const [rent, setRent] = React.useState('2400')
  const [expenses, setExpenses] = React.useState('6000')
  const [appreciation, setAppreciation] = React.useState('3')
  const [years, setYears] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrice('400000')
    setDownPct('25')
    setRate('6.5')
    setMortgageYears('30')
    setRent('2400')
    setExpenses('6000')
    setAppreciation('3')
    setYears('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const result = propertyRoi(
    Number.parseFloat(price), Number.parseFloat(downPct), Number.parseFloat(rate),
    Number.parseFloat(rent), Number.parseFloat(expenses), Number.parseFloat(appreciation),
    Number.parseFloat(years), Number.parseFloat(mortgageYears),
  )

  return (
    <PalmCard className="palm-page-enter p-5">
      <SectionTitle kicker="Finance">
        <span className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[var(--palm-accent)]" />
          Property ROI
          <ResetButton onClick={reset} className="ml-auto -mr-2" />
        </span>
      </SectionTitle>
      <p className="text-xs text-muted-foreground -mt-2 mb-4">
        Estimate returns with flat rent and operating expenses. Mortgage payments cover principal and interest. The estimate excludes purchase and sale fees and income taxes.
      </p>

      <div className="space-y-3">
        <Field label="Purchase Price" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={price} onChange={setPrice} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Down Payment" suffix="%" value={downPct} onChange={setDownPct} />
          {Number.parseFloat(downPct) !== 100 && <>
            <Field label="Mortgage Rate" suffix="% p.a." value={rate} onChange={setRate} />
            <Field label="Mortgage Term" suffix="years" value={mortgageYears} onChange={setMortgageYears} />
          </>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Monthly Rent" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={rent} onChange={setRent} />
          <Field label="Annual Expenses" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={expenses} onChange={setExpenses} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Appreciation" suffix="%/yr" value={appreciation} onChange={setAppreciation} />
          <Field label="Hold Period" suffix="years" value={years} onChange={setYears} />
        </div>

        <CurrencySelect value={currency} onChange={setCurrency} />
      </div>

      {result ? (
        <div className="mt-5">
          <PalmDisplay
            label={result.totalRoi === null ? 'Total Return' : 'Total ROI'}
            value={result.totalRoi === null ? formatCurrency(result.totalReturn, currency) : percent(result.totalRoi)}
            sub={`Held for ${years} ${Number(years) === 1 ? 'year' : 'years'}${result.loan > 0 ? ` · ${mortgageYears}-year mortgage` : ' · Cash purchase'}`}
          />
          <div className="px-1">
            <ResultRow label="Down Payment" value={formatCurrency(result.downPayment, currency)} />
            <ResultRow label="Loan Amount" value={formatCurrency(result.loan, currency)} />
            <ResultRow label="Monthly Mortgage" value={formatCurrency(result.monthlyMortgage, currency)} />
            <ResultRow label="First-Year Debt Service" value={formatCurrency(result.annualDebtService, currency)} />
            <ResultRow label="Annual Net Operating Income" value={formatCurrency(result.noi, currency)} />
            <ResultRow label="Cap Rate" value={percent(result.capRate)} />
            <ResultRow label="First-Year Cash Flow" value={formatCurrency(result.annualCashFlow, currency)} />
            <ResultRow label="First-Year Cash-on-Cash" value={percent(result.cashOnCash)} />
            <ResultRow label="Home Value at Sale" value={formatCurrency(result.homeValueAtSale, currency)} />
            <ResultRow label="Remaining Balance" value={formatCurrency(result.remainingBalance, currency)} />
            <ResultRow label="Net Sale Proceeds" value={formatCurrency(result.netProceeds, currency)} />
            <ResultRow label="Total Cash Flow" value={formatCurrency(result.totalCashFlow, currency)} />
            {result.totalRoi !== null && <ResultRow label="Total Return" value={formatCurrency(result.totalReturn, currency)} />}
            {result.totalRoi === null && <ResultRow label="Total ROI" value="N/A" sub="No initial cash investment" />}
            <ResultRow label="Annualized ROI" value={percent(result.annualizedRoi)}
              sub="Based on the ending value with accumulated cash flow held without reinvestment" />
          </div>
        </div>
      ) : (
        <p role="status" className="mt-5 text-sm">
          Enter a positive purchase price, 0–100% down, and positive periods in whole months
          (0.5 years is 6 months). Rent, expenses and mortgage rate must be zero or higher.
          Appreciation can be as low as −100%.
        </p>
      )}
    </PalmCard>
  )
}
