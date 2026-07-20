// import GeneralTaxes from '../pages/GeneralTaxes';
import MonthTaxes from '../pages/MonthTaxes';
import YearTaxes from '../pages/YearTaxes';
import ZakkahCalc from '../pages/ZakkahCalc';
import Calculator from '../pages/Calculator';
import PraimaryQuestion from '../pages/PraimaryQuestion';
import type { ReactNode } from 'react';
import type { SidebarMenues } from './sidebarMinue';
import CompanyTaxes from '../pages/CompanyTaxes';
import AllIncome from '../pages/AllIncome';

export type sidebarPagesType = {
    element: ReactNode,
    path: string,
    translateKey?: string | undefined
    // mainTitle?: string,
}

export const sidebarPages: sidebarPagesType[] = [
    {element: <PraimaryQuestion />, path: "primary-question"},
    // {element: <GeneralTaxes />, path: "general-taxes"},
    {element: <MonthTaxes />, path: "month-taxes"},
    // {element: <YearTaxes />, path: "year-taxes"},
    {element: <CompanyTaxes />, path: "company-taxes"},
    {element: <ZakkahCalc />, path: "zakkah-calc"},
    {element: <AllIncome />, path: "all-income"},
    {element: <Calculator />, path: "calculator"},
]

//this is an array include only mainTitles!
const newValue: string[] = [];

// this variable will take a sidebarPages position with a new element (mainTitle) 
// to know how? look at ./App.tsx
let newPages: sidebarPagesType[] = [];

// get the mainTitle from sidebarMenues to push it in a new array (dont repeat your self!!);
export function getPageTitle(sidebarMenues: SidebarMenues) {
      Object.entries(sidebarMenues).map(([k, v], i) => {
        newValue.push(v.translateKey);
        newPages = sidebarPages.map((page, i) => ({
          ...page,
          translateKey: newValue[i]
        }))
      })
  return newPages;
}