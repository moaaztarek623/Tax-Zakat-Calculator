import React, { memo } from 'react'
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import GradientCircle from '../components/GradientCircle';

const PageNotFound = () => {

    const { t } = useTranslation();

    return (
    <>
        <main className="grid min-h-full place-items-center px-6 py-24 sm:py-32 lg:px-8">
            <div className="text-center">
                <p className="text-2xl font-semibold text-(--color-accent) ">404</p>
                <h1 className="text-(--color-text-primary) mt-4 text-5xl font-semibold tracking-tight text-balance sm:text-7xl">
                   {t("pageNotFound.heroTitle")}
                </h1>
                <GradientCircle dire_1='top' dire_2='left' pers_1='3/6' pers_2='2/12' red size='small' blur />
                <p className="mt-6 text-lg font-medium text-pretty text-gray-400 sm:text-xl/8">
                   {t("pageNotFound.secondTitle")}
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                    <NavLink
                    to="/"
                    className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                    >
                   {t("pageNotFound.goBackToHome")}
                    </NavLink>
                </div>
            </div>
        </main>
    </>
  )
}

export default memo(PageNotFound)
