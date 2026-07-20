 import React, { memo, useEffect, useState, type ReactElement } from 'react'
import { sidebarMenues } from '../data/sidebarMinue';
import SideBarIcons from "./SideBarIcons";
import { NavLink } from 'react-router-dom';
import { sidebarPages } from '../data/sidebarPages';
import { Trans, useTranslation } from 'react-i18next';
import GradientCircle from './GradientCircle';


type isActive = {
  isActive?: boolean
}

type isEnglish = {
  is: string
}

const Sidebar = ({ isActive }: isActive) => {
  const {t, i18n} = useTranslation();
  
  return (
    <div className={"sidebar sticky top-0"}>
        <div className='flex gap-2 justify-center items-center h-fit pb-0 text-(--color-text-primary)'>
            <div className='w-2/10'><NavLink to={'/primary-question'}><img  src='main-logo.png' alt='logo'/></NavLink></div>
            <Trans 
              i18nKey="heroTitle"
              components={[<span/>]}
            />
            {/* <h3>احسب <span className='text-(--color-primary)'>ضريبتك</span> بكل سهوله</h3> */}
        </div>
        {/* <span className="w-12/12 h-0.75 bg-(--border-color) mt-2 rounded-full opacity-60"></span> */}
        <div className='flex flex-col gap-4 *:text-start'>
          {sidebarMenues && 
            Object.entries(sidebarMenues).map(([key, value], i) => {
              return (
                <NavLink key={i} to={`/${sidebarPages[i].path}`} className={({ isActive }) => 
                  `${value.isPrimary ? "primary-btn" : "btn"} ${isActive && !value.isPrimary && "sidebarBtnActive" || ""} 
                  ${isActive ? "[&>*:first-child]:block" : "[&>*:first-child]:hidden"} relative
                  `
                }>
                  <GradientCircle dire_1='bottom' dire_2='right' pers_1={"3/6"} pers_2={"[-20%]"} size='small' green />
                  <SideBarIcons type={value.type} />
                  {t(value.translateKey)}
              </NavLink>
            )
          }
        )}
        </div>
    </div>
  )
}
export default memo(Sidebar)