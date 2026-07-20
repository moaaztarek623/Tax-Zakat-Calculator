import React, { memo } from 'react'
import GradientCircle from './GradientCircle';
import { useTranslation } from 'react-i18next';

const ZakkahNotice = () => {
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
                {t("zakatNoticeTitle")}
            </h2>
            <p className="text-sm text-(--color-text-primary) leading-7">
                {t("zakatNoticeDesc")}
            </p>
            <div className="space-y-2 text-sm text-(--color-text-muted)">
                <p>
                • {t("zakatNoticePoint1")}
                </p>
                <p>
                • {t("zakatNoticePoint2")}
                </p>
                <p>
                • {t("zakatNoticePoint3")}
                </p>
            </div>
</section>
    </>
  )
}

export default memo(ZakkahNotice)
