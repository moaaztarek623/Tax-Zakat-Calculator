import React, { memo, useState } from 'react'
import CompanyNotice from '../components/CompanyNotice';
import { companyTax, formatNum } from '../data/taxBrackets';
import GradientCircle from '../components/GradientCircle';
import { useTranslation } from 'react-i18next';

const CompanyTaxes = () => {

  const {t} = useTranslation();

  const [revenues, setRevenues] = useState<number>(0);
  const [expenses, setExpenses] = useState<number>(0);
  const [result, setResult] = useState<number>(0);
  const [yearlyProfit, setYearlyProfit] = useState<number>(0);

  const getCompanyTax = () => {    
    if (revenues) {
      const profit: number = Number((revenues - expenses).toFixed(1));
      setResult(profit * companyTax.tax);
      setYearlyProfit(Number((profit - (profit * companyTax.tax)).toFixed(1)))
    }
    return result;
  }

  return (
  <div className="w-[70%]">
    <div className="space-y-4">
      <CompanyNotice />
      <div className='p-4 space-y-4'>
        {/* Revenues */}
        <div className="co-input">
          <input
            type="number"
            onInput={(e) => setRevenues(+e.currentTarget.value)}
            className='peer'
            placeholder={t("enterRevenues")}
          />
          <label>
            {t("revenues")}
          </label>
        </div>
        {/* Expenses */}
        <div className="co-input">
          <input
            type="number"
            id='m'
            onInput={(e) => setExpenses(+e.currentTarget.value)}
            className='peer'
            placeholder={t("enterExpenses")}
          />
          <label>
            {t("expenses")}
          </label>
        </div>
        <button
          onClick={getCompanyTax}
          className="primary-btn bg-(--color-secondary)! hover:opacity-75!"
        >
          {t("calculateBtn")}
        </button>
      </div>
    </div>
  {/* Results */}
    <div>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {/* Yearly Tax */}
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("yearlyTax")}
          </p>
          <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
            {formatNum(result)} {t("egp")}
          </span>
        </div>
        {/* Monthly Tax */}
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("monthlyTax")}
          </p>
          <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
            {formatNum(result / 12)} {t("egp")}
          </span>
        </div>
        <GradientCircle
          dire_1='top'
          dire_2='left'
          pers_1='3/6'
          pers_2='2/12'
          green
          size='small'
          blur
        />

        {/* Yearly Profit */}
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("yearlyProfit")}
          </p>
          <span className="text-lg text-(--color-text)">
            {formatNum(yearlyProfit)} {t("egp")}
          </span>
        </div>

        {/* Monthly Profit */}
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("monthlyProfit")}
          </p>
          <span className="text-lg text-(--color-text)">
            {formatNum(yearlyProfit / 12)} {t("egp")}
          </span>
        </div>
        {/* Tax Rate */}
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("currentTaxRate")}
          </p>
          <span className="text-lg text-(--color-text)">
            {(companyTax.tax * 100) || 0}%
          </span>
        </div>
      </div>
    </div>
  </div>
  // ${result && "text-(--color-secondary) font-bold!"}
  )
}

export default memo(CompanyTaxes)
