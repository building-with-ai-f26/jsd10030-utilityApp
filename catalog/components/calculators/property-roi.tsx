import * as React from 'react'
import { propertyRoi } from '@/lib/extra'
import { formatCurrency, formatNumber, n } from '@/lib/calc'
import { currencySymbol, currencyFlag } from '@/lib/currencies'
import { getPreferredCurrency } from '@/lib/preferred-currency'
import { Field, PalmCard, PalmDisplay, ResultRow, SectionTitle } from '@/components/palm/primitives'
import { CurrencySelect } from '@/components/palm/currency-select'
import { ResetButton } from '@/components/palm/reset-button'
import { TrendingUp } from 'lucide-react'

export function PropertyRoiCalc() {
  const [price, setPrice] = React.useState('400000')
  const [downPct, setDownPct] = React.useState('25')
  const [rate, setRate] = React.useState('6.5')
  const [rent, setRent] = React.useState('2400')
  const [expenses, setExpenses] = React.useState('6000')
  const [appreciation, setAppreciation] = React.useState('3')
  const [years, setYears] = React.useState('10')
  const [currency, setCurrency] = React.useState(() => getPreferredCurrency('USD'))

  const reset = () => {
    setPrice('400000')
    setDownPct('25')
    setRate('6.5')
    setRent('2400')
    setExpenses('6000')
    setAppreciation('3')
    setYears('10')
    setCurrency(getPreferredCurrency('USD'))
  }

  const {
    downPayment,
    loan,
    monthlyMortgage,
    annualDebtService,
    noi,
    capRate,
    annualCashFlow,
    cashOnCash,
    homeValueAtSale,
    remainingBalance,
    netProceeds,
    totalCashFlow,
    totalReturn,
    totalRoi,
    annualizedRoi,
  } = propertyRoi(
    n(price),
    n(downPct),
    n(rate),
    n(rent),
    n(expenses),
    n(appreciation),
    n(years),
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
        Investment property returns — cap rate, cash-on-cash, and total ROI over the holding period.
      </p>

      <div className="space-y-3">
        <Field label="Purchase Price" prefix={currencySymbol(currency)} flag={currencyFlag(currency)} value={price} onChange={setPrice} />
        <div className="grid grid-cols-2 gap-3">
          <Field label="Down Payment" suffix="%" value={downPct} onChange={setDownPct} />
          <Field label="Mortgage Rate" suffix="% p.a." value={rate} onChange={setRate} />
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

      <div className="mt-5">
        <PalmDisplay
          label="Total ROI"
          value={`${formatNumber(totalRoi, 2)}%`}
          sub={`${formatNumber(annualizedRoi, 2)}% annualized over ${years} years`}
        />
        <div className="px-1">
          <ResultRow label="Down Payment" value={formatCurrency(downPayment, currency)} />
          <ResultRow label="Loan Amount" value={formatCurrency(loan, currency)} />
          <ResultRow label="Monthly Mortgage" value={formatCurrency(monthlyMortgage, currency)} />
          <ResultRow label="Annual Debt Service" value={formatCurrency(annualDebtService, currency)} />
          <ResultRow label="Net Operating Income" value={formatCurrency(noi, currency)} />
          <ResultRow label="Cap Rate" value={`${formatNumber(capRate, 2)}%`} />
          <ResultRow label="Annual Cash Flow" value={formatCurrency(annualCashFlow, currency)} />
          <ResultRow label="Cash-on-Cash" value={`${formatNumber(cashOnCash, 2)}%`} />
          <ResultRow label="Home Value at Sale" value={formatCurrency(homeValueAtSale, currency)} />
          <ResultRow label="Remaining Balance" value={formatCurrency(remainingBalance, currency)} />
          <ResultRow label="Net Sale Proceeds" value={formatCurrency(netProceeds, currency)} />
          <ResultRow label="Total Cash Flow" value={formatCurrency(totalCashFlow, currency)} />
          <ResultRow label="Total Return" value={formatCurrency(totalReturn, currency)} />
          <ResultRow label="Total ROI" value={`${formatNumber(totalRoi, 2)}%`} highlight />
          <ResultRow label="Annualized ROI" value={`${formatNumber(annualizedRoi, 2)}%`} highlight />
        </div>
      </div>
    </PalmCard>
  )
}
