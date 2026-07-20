import React, { memo, useState } from 'react'
import IconSelect from '../components/IconSelect';
import { formatNum, personalyTaxBrackets, type taxBracket } from '../data/taxBrackets';
import { useTranslation } from 'react-i18next';

const MonthTaxes = () => {

  const {t} = useTranslation();
  
  const [income, setIncome] = useState<number>(0);
  const [deductions, setDeductions] = useState<number>(0);
  const [result, setResult] = useState<number>(0);
  const [netIncome, setNetIncome] = useState<number>(0);
  const [taxRate, setTaxRate] = useState<number>(0);
  const [yearlyNet, setYearlyNet] = useState<number>(0);

  const eIncome: number = income - deductions

  const yearlyIncome: number = eIncome * 12;

  let totalTax: number = 0; 

  const currentBracket: taxBracket | undefined = personalyTaxBrackets.find((b) => 
    yearlyIncome >= b.min && yearlyIncome <= b.max
  )


  const calculateTax = () => {
    if(income && currentBracket && income > 0){
      personalyTaxBrackets.forEach((b) => {
        if (yearlyIncome > b.min) {
          const amount = Math.min(yearlyIncome, b.max) - b.min;
          totalTax += amount * b.tax
        }
      });

      const newResult: number = Number((totalTax / 12).toFixed(1)); 

      setResult(newResult);
      setNetIncome(Number(((income - deductions - newResult)).toFixed(1)));
      setYearlyNet(Number(((income * 12) - (deductions * 12) - (newResult * 12)).toFixed(1)))
      setTaxRate(Number(((newResult / eIncome) * 100).toFixed(2)));
    }
    return result;
  }

  return (
    <div className='w-[80%]'>
      {/*inputs*/}
      <div className="space-y-4 max-w-md">
        <div className="p4 space-y-4">
          <div className="co-input">
            <input
              type="number"
              id='m'
              onInput={(e)=>setIncome(+e.currentTarget.value)}
              className='peer'
              placeholder={t("monthlySalaryPlaceholder")}
            />
            <label htmlFor='m'>
              {t("monthlySalaryPlaceholder")}
            </label>
          </div>
          <div className="co-input">
            <input
              type="number"
              id='m2'
              onInput={(e)=>setDeductions(+e.currentTarget.value)}
              className='peer'
              placeholder={t("monthlyDeductionsPlaceholder")}
            />
            <label htmlFor='m2'>
              {t("monthlyDeductionsPlaceholder")}
            </label>
          </div>
          <div className='co-input'>
            <div className="gap-2 relative inline-block w-full">
              <select className="select" dir='ltr'>
                <option>{t("countryLabel")}</option>
              </select>
              <IconSelect />
            </div>
            <label className='text-lg font-medium'>{t("countryLabel")}</label>
          </div>
          <button
            onClick={calculateTax}
            className="primary-btn bg-(--color-secondary)! hover:bg-green-500!"
          >
            {t("calculateBtn")}
          </button>
        </div>
      </div>
      {/*results*/}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">{t("net")}</p>
          <span className="text-(--color-text)">{formatNum(netIncome)} {t("egp")}</span>
        </div>
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">{t("yearlyNet")}</p>
          <span className="text-(--color-text)">{formatNum(yearlyNet)} {t("egp")}</span>
        </div>
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">{t("monthlyTax")}</p>
          <span className={`${result ? "text-(--color-secondary)" : "text-(--color-text)"} font-bold! text-lg`}>{formatNum(result)} {t("egp")}</span>
        </div>
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">{t("yearlyTax")}</p>
          <span className={`${result ? "text-(--color-secondary)" : "text-(--color-text)"} font-bold! text-lg`}>{formatNum(result * 12)} {t("egp")}</span>
        </div>
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">
            {t("taxBracket")}
          </p>
          <span className="text-lg text-(--color-accent) flex gap-1">
            <span>
             {currentBracket?.max !== Infinity && "EGP"} {currentBracket?.max !== Infinity ? formatNum(currentBracket?.max) : currentBracket?.max}
            </span>
            {" - "}
            <span>
              {t("egp")} {formatNum(currentBracket?.min)}
            </span>
            {" - "}
            <span>
              {currentBracket && (currentBracket.tax * 100).toFixed(1)}%
            </span>
          </span>
        </div>
        <div className="res-card">
          <p className="text-xs text-(--color-text-primary)">{t("currentTaxRate")}</p>
          <span className="text-(--color-text)">{taxRate || 0}%</span>
        </div>
      </div>
    </div>
  )
}

export default memo(MonthTaxes)
