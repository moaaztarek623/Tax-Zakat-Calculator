import React, { memo } from 'react'
import GradientCircle from './GradientCircle';
import { useTranslation } from 'react-i18next';

const CompanyNotice = () => {
    const {t} = useTranslation();
  return (
    <>
    <section className="bg-(--color-bg-23) rounded-xl p-4 space-y-3">
        <GradientCircle
            shown
            dire_1='top'
            dire_2='left'
            pers_1='3/6'
            pers_2='2/12'
            red
            size='small'
            blur
        />
        <h2 className="text-lg font-bold text-(--color-error)">
            {t("corporateTaxTitle")}
        </h2>
        <p className="text-sm text-(--color-text-primary) leading-7">
            {t("corporateTaxDescPart1")}{" "}
            <span className="font-bold text-(--color-primary)">
            22.5%
            </span>
            {" "}{t("corporateTaxDescPart2")}
        </p>
        <div className="space-y-2 text-sm text-(--color-text-muted)">
            <p>
            • {t("corporateTaxPoint1")}
            </p>
            <p>
            • {t("corporateTaxPoint2")}
            </p>
        </div>
    </section>
</>
  )
}

export default memo(CompanyNotice)
