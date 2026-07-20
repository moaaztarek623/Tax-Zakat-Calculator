// elements type inside the object
type elements = {
    mainTitle: string
    type?: string
    isPrimary?: boolean
    translateKey: string
}
// all objects types 
export interface SidebarMenues {
    generalTaxes?: elements
    monthTaxes: elements
    yearTaxes?: elements
    allIncome: elements
    primaryQuestion: elements
    zakkahCalc: elements
    calculator: elements
    companyTaxes: elements
}
//buttons sidebar data
//AR
export const sidebarMenues: SidebarMenues = {
  primaryQuestion: {
    mainTitle: "لماذا ندفع الضريبه؟",
    translateKey: "sidebarMenues.primaryQuestion.mainTitle",
    type: "",
    isPrimary: true,
  },

  // generalTaxes: {
  //   mainTitle: "تخصيص مده الضريبه",
  //   translateKey: "sidebarMenues.generalTaxes.mainTitle",
  //   type: "tax",
  //   isPrimary: false,
  // },

  monthTaxes: {
    mainTitle: "حساب الضريبه للافراد",
    translateKey: "sidebarMenues.monthTaxes.mainTitle",
    type: "tax",
    isPrimary: false,
  },

  // yearTaxes: {
  //   mainTitle: "حساب الضريبه السنويه",
  //   translateKey: "sidebarMenues.yearTaxes.mainTitle",
  //   type: "tax",
  //   isPrimary: false,
  // },

  companyTaxes: {
    mainTitle: "حساب ضريبه الشركات",
    translateKey: "sidebarMenues.companyTaxes.mainTitle",
    type: "company",
    isPrimary: false,
  },

  zakkahCalc: {
    mainTitle: "احسب الزكاة",
    translateKey: "sidebarMenues.zakkahCalc.mainTitle",
    type: "zak",
    isPrimary: false,
  },

  allIncome: {
    mainTitle: "حساب اجمالي الدخل",
    translateKey: "sidebarMenues.allIncome.mainTitle",
    type: "inc",
    isPrimary: false,
  },

  calculator: {
    mainTitle: "الاّله الحاسبه",
    translateKey: "sidebarMenues.calculator.mainTitle",
    type: "calc",
    isPrimary: false,
  },
};

//EN
export const sidebarMenues_en: SidebarMenues = {
  primaryQuestion: {
    mainTitle: "Why Do We Pay Taxes?",
    translateKey: "sidebarMenues.primaryQuestion.mainTitle",
  },

  // generalTaxes: {
  //   mainTitle: "Choose Tax Period",
  //   translateKey: "sidebarMenues.generalTaxes.mainTitle",
  // },

  monthTaxes: {
    mainTitle: "Person Tax Calculator",
    translateKey: "sidebarMenues.monthTaxes.mainTitle",
  },

  // yearTaxes: {
  //   mainTitle: "Yearly Tax Calculator",
  //   translateKey: "sidebarMenues.yearTaxes.mainTitle",
  // },

  companyTaxes: {
    mainTitle: "Calculate The Company Tax",
    translateKey: "sidebarMenues.companyTaxes.mainTitle",
  },

  zakkahCalc: {
    mainTitle: "Zakat Calculator",
    translateKey: "sidebarMenues.zakkahCalc.mainTitle",
  },
  
  allIncome: {
    mainTitle: "Total Income Calculator",
    translateKey: "sidebarMenues.allIncome.mainTitle",
  },

  calculator: {
    mainTitle: "Calculator",
    translateKey: "sidebarMenues.calculator.mainTitle",
  },
};