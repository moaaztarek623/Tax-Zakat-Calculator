import React, { memo, useEffect, useState } from 'react'
import ZakkahNotice from '../components/ZakkahNotice';
import { formatNum } from '../data/taxBrackets';
import ZakahSelect from '../components/ZakahSelect';
import { useTranslation } from 'react-i18next';

type apiType = {
  price: number,
  updatedAt: string
}

const ZakkahCalc = () => {
  const [cash, setCash] = useState<number>(0);
  const [gold, setGold] = useState<number>(0);
  const [silver, setSilver] = useState<number>(0);
  const [debts, setDebts] = useState<number>(0);
  const [result, setResult] = useState<number>(0);
  const [assets, setAssets] = useState<number>(0);
  const [goldPrice, setGoldPrice] = useState<apiType>();
  const [silverPrice, setSilverPrice] = useState<apiType>();

  const {t} = useTranslation();

  const zakahPer: number = 0.025;

  const getMetalPrices = async (metal: string) => {
    try {
      const response = await fetch(
        `https://api.gold-api.com/price/${metal}/USD`
      );
      const result = await response.json();

      if (metal === "XAG")
        setSilverPrice(result);
      else if (metal === "XAU")
        setGoldPrice(result)
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getMetalPrices("XAG");
    getMetalPrices("XAU");
  }, [])

  const ounceToGram = 31.1035;
  const goldGramPrice_USD = Number(goldPrice?.price) / ounceToGram;
  const goldGramPrice_EGP = goldGramPrice_USD * 52.90;

  const silverGramPrice_USD = Number(silverPrice?.price) / ounceToGram;
  const silverGramPrice_EGP = silverGramPrice_USD * 52.90;

  const getZakah = () => {
    const newAssets: number = (cash + (gold * goldGramPrice_EGP) + (silver * silverGramPrice_EGP)) - debts;

    setResult(Number((newAssets * zakahPer).toFixed(1)));
    setAssets(newAssets);
  }

  return (
    <>
      <div className="w-[70%]">
        <div className="space-y-4 [&>button]:m-4">
          <ZakkahNotice />
          <div className='p-4 grid grid-cols-2 gap-6'>
            <div className="co-input [&>input]:py-4!">
              <input
                onInput={(e) =>
                  setCash(Number(e.currentTarget.value))
                }
                type="number"
                className='peer'
                placeholder={t("enterCash")}
              />

              <label>
                {t("cash")}
              </label>
            </div>
            <div className="co-input [&>input]:py-4!">
              <input
                onInput={(e) =>
                  setDebts(Number(e.currentTarget.value))
                }
                type="number"
                className='peer'
                placeholder={t("enterDebts")}
              />

              <label>
                {t("debts")}
              </label>
            </div>
          </div>
          <div className="co-input-select p-4 py-0 gap-3 flex-col">

            <label>
              {t("gold")}
            </label>

            <div className='flex gap-3'>

              <div className='flex'>
                <input
                  onInput={(e) =>
                    setGold(Number(e.currentTarget.value))
                  }
                  type="number"
                  className='peer input-select'
                  placeholder={t("enterGold")}
                />
              </div>

              <ZakahSelect />

            </div>
          </div>
          <div className="co-input-select p-4 py-0 gap-3 flex-col">
            <label>
              {t("silver")}
            </label>
            <div className='flex gap-3'>
              <div className='flex'>
                <input
                  onInput={(e) =>
                    setSilver(Number(e.currentTarget.value))
                  }
                  type="number"
                  className='peer input-select'
                  placeholder={t("enterSilver")}
                />
              </div>
              <ZakahSelect />
            </div>
          </div>
          <button
            onClick={getZakah}
            className="primary-btn bg-(--color-secondary)! hover:opacity-75!"
          >
            {t("calculateBtn")}
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-6">
          <div className="res-card">
            <p className="text-xs text-(--color-text-primary)">
              {t("yearlyZakah")}
            </p>
            <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
              {formatNum(result)} {t("egp")}
            </span>
          </div>
          <div className="res-card">
            <p className="text-xs text-(--color-text-primary)">
              {t("netAssets")}
            </p>
            <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
              {formatNum(Number((assets - result).toFixed(1)))} {t("egp")}
            </span>
          </div>
          <div className="res-card">
            <p className="text-xs text-(--color-text-primary)">
              {t("goldPrice")}
            </p>
            <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
              {formatNum(Number((gold * goldGramPrice_EGP).toFixed(1)))} {t("egp")}
            </span>
          </div>
          <div className="res-card">
            <p className="text-xs text-(--color-text-primary)">
              {t("silverPrice")}
            </p>
            <span className={`${result ? "text-(--color-secondary) font-bold!" : "text-(--color-text)"} text-lg`}>
              {formatNum(Number((silver * silverGramPrice_EGP).toFixed(1)))} {t("egp")}
            </span>
          </div>
        </div>
      </div>
    </>
  )
}

export default memo(ZakkahCalc)
