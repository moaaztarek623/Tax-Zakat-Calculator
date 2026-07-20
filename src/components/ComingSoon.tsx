import React from 'react'
import { useTranslation } from 'react-i18next';

function ComingSoon() {
    const { t } = useTranslation();
  return (
    <>
        <section className="min-h-[70vh] flex items-center justify-center px-4">
            <div className="max-w-lg w-full rounded-2xl p-8 text-center space-y-5 shadow-(--color-secondary) bg-(--color-bg-23)">
                <div className="w-16 h-16 mx-auto rounded-full bg-(--color-primary)/10 flex items-center justify-center">
                <span className="text-3xl">🚧</span>
                </div>
                <div className="space-y-2">
                <h1 className="text-2xl font-bold text-(--color-text)">
                    {t("commingSoon")}
                </h1>
                <p className="text-sm text-(--color-text-primary) leading-7">
                    {t("commingSoon_2")}
                </p>
                </div>
                <div className="border-t border-(--color-text-muted) pt-4">
                <p className="text-xs text-(--color-text-muted)">
                    {t("commingSoon_3")}
                </p>
                </div>
            </div>
        </section> 
    </>
  )
}

export default ComingSoon
