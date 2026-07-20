import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { disclaimer, disclaimer_en, section_1, section_1_en, section_2, section_2_en, section_3, section_3_en, section_4, section_4_en } from "./data/primaryQuestion";
import { sidebarMenues, sidebarMenues_en } from "./data/sidebarMinue";

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                parimaryQuestion: {
                    section_1: section_1_en,
                    section_2: section_2_en,
                    section_3: section_3_en,
                    section_4: section_4_en,
                    disclaimer: disclaimer_en
                },
                sidebarMenues: {
                    primaryQuestion: {mainTitle: sidebarMenues_en.primaryQuestion.mainTitle},
                    // generalTaxes: {mainTitle: sidebarMenues_en.generalTaxes.mainTitle},
                    monthTaxes: {mainTitle: sidebarMenues_en.monthTaxes.mainTitle},
                    // yearTaxes: {mainTitle: sidebarMenues_en.yearTaxes.mainTitle},
                    companyTaxes: {mainTitle: sidebarMenues_en.companyTaxes.mainTitle},
                    allIncome: {mainTitle: sidebarMenues_en.allIncome.mainTitle},
                    zakkahCalc: {mainTitle: sidebarMenues_en.zakkahCalc.mainTitle},
                    calculator: {mainTitle: sidebarMenues_en.calculator.mainTitle},
                },
                heroTitle: "Calculate <1>your taxes</1> easily",
                footer: {
                    allRight: "All rights reserved to"
                },
                pageNotFound: {
                    heroTitle: "Page Not Found",
                    secondTitle: "Sorry, the page you are looking for could not be found",
                    goBackToHome: "Go back to the homepage"
                },
                monthlySalaryPlaceholder: "Enter your monthly salary",
                monthlyDeductionsPlaceholder: "Insurance, discounts, etc...",
                countryLabel: "Country",
                calculateBtn: "Calculate",
                net: "Net",
                yearlyNet: "Yearly Net",
                monthlyTax: "Monthly Tax",
                yearlyTax: "Yearly Tax",
                taxBracket: "Your Tax Bracket",
                currentTaxRate: "Current tax rate",
                egp: "EGP",
                enterRevenues: "Enter your revenues (in year)",
                enterExpenses: "Enter your expenses (in year)",
                revenues: "Revenues",
                expenses: "Expenses",
                yearlyProfit: "Yearly Profit",
                monthlyProfit: "Monthly Profit",
                corporateTaxTitle: "Corporate Tax Information!",
                corporateTaxDescPart1:
                "Companies in Egypt are generally subject to a unified corporate tax rate of",
                corporateTaxDescPart2:
                "applied to the company's annual net profits.",
                corporateTaxPoint1:
                "Net profit is calculated after deducting expenses and operational costs from total revenue.",
                corporateTaxPoint2:
                "Some sectors may have different tax rates according to Egyptian tax regulations.",
                enterCash: "Enter your cash",
                enterDebts: "Enter your debts",
                enterGold: "Enter your gold (gram)",
                enterSilver: "Enter your silver (gram)",
                cash: "Cash",
                debts: "Debts",
                gold: "Gold",
                silver: "Silver",
                yearlyZakah: "Yearly Zakah",
                netAssets: "Net Assets",
                goldPrice: "Gold Price",
                silverPrice: "Silver Price",
                zakatNoticeTitle: "Important Notice!",
                zakatNoticeDesc:
                "Zakah is calculated on this website as an estimated value based on the data entered by the user and according to the common Zakah rate of 2.5% of net wealth after deducting debts.",
                zakatNoticePoint1:
                "Zakah becomes obligatory after reaching the Nisab and completing one Hijri year on the wealth.",
                zakatNoticePoint2:
                "Some Zakah calculation details may differ depending on the type of wealth, activity, and different Islamic opinions. Therefore, this website should not be considered a final religious reference or a substitute for consulting scholars and specialists when needed.",
                zakatNoticePoint3:
                "The website calculates net wealth, savings, and investments eligible for Zakah after deducting liabilities and debts entered by the user.",
                commingSoon: "Coming Soon !",
                commingSoon_2: "This section is currently under development. We are working on adding new tools and features to improve your experience.",
                commingSoon_3: "Stay tuned for future updates."
                
            }
        },
        ar: {
            translation: {
                parimaryQuestion: {
                    section_1: section_1,
                    section_2: section_2,
                    section_3: section_3,
                    section_4: section_4,
                    disclaimer: disclaimer
                },
                sidebarMenues: {
                    primaryQuestion: {mainTitle: sidebarMenues.primaryQuestion.mainTitle},
                    // generalTaxes: {mainTitle: sidebarMenues.generalTaxes.mainTitle},
                    monthTaxes: {mainTitle: sidebarMenues.monthTaxes.mainTitle},
                    // yearTaxes: {mainTitle: sidebarMenues.yearTaxes.mainTitle},
                    companyTaxes: {mainTitle: sidebarMenues.companyTaxes.mainTitle},
                    allIncome: {mainTitle: sidebarMenues.allIncome.mainTitle},
                    zakkahCalc: {mainTitle: sidebarMenues.zakkahCalc.mainTitle},
                    calculator: {mainTitle: sidebarMenues.calculator.mainTitle},
                },
                heroTitle: "احسب <1>ضريبتك</1> بكل سهولة",
                footer: {
                    allRight: "جميع الحقوق محفوظه لدى "
                },
                pageNotFound: {
                    heroTitle: "خطأ في ايجاد الصفحه",
                    secondTitle: "للاسف. لا نستطيع ايجاد الصفحه التي تحاول البحث عنها",
                    goBackToHome: "العوده للصفحه الرئيسيه"
                },
                monthlySalaryPlaceholder: "أدخل راتبك الشهري",
                monthlyDeductionsPlaceholder: "التأمينات، الخصومات، إلخ...",
                countryLabel: "الدولة",
                calculateBtn: "احسب",
                net: "الصافي",
                yearlyNet: "الصافي السنوي",
                monthlyTax: "الضريبة الشهرية",
                yearlyTax: "الضريبة السنوية",
                taxBracket: "الشريحة الضريبية",
                currentTaxRate: "نسبة الضريبة الحالية",
                egp: "جنيه",
                enterRevenues: "أدخل الإيرادات السنوية",
                enterExpenses: "أدخل المصروفات السنوية",
                revenues: "الإيرادات",
                expenses: "المصروفات",
                yearlyProfit: "الربح السنوي",
                monthlyProfit: "الربح الشهري",
                corporateTaxTitle: "معلومات عن ضريبة الشركات!",
                corporateTaxDescPart1:
                "تخضع الشركات في مصر بشكل عام لضريبة موحدة بنسبة",
                corporateTaxDescPart2:
                "تُطبق على صافي أرباح الشركة السنوية.",
                corporateTaxPoint1:
                "يتم حساب صافي الربح بعد خصم المصروفات وتكاليف التشغيل من إجمالي الإيرادات.",
                corporateTaxPoint2:
                "قد تختلف بعض القطاعات في نسب الضرائب وفقًا للقوانين الضريبية المصرية.",
                enterCash: "أدخل أموالك النقدية",
                enterDebts: "أدخل الديون",
                enterGold: "أدخل كمية الذهب (جرام)",
                enterSilver: "أدخل كمية الفضة (جرام)",
                cash: "النقد",
                debts: "الديون",
                gold: "الذهب",
                silver: "الفضة",
                yearlyZakah: "الزكاة السنوية",
                netAssets: "صافي الأصول",
                goldPrice: "قيمة الذهب",
                silverPrice: "قيمة الفضة",
                zakatNoticeTitle: "تنبيه هام!",
                zakatNoticeDesc:
                "يتم احتساب الزكاة في هذا الموقع بشكل تقديري بناءً على البيانات التي يقوم المستخدم بإدخالها ووفق النسبة الشائعة لزكاة المال وهي 2.5% من صافي المال بعد خصم الديون.",
                zakatNoticePoint1:
                "تجب الزكاة عند بلوغ النصاب ومرور حول كامل على المال.",
                zakatNoticePoint2:
                "تختلف بعض تفاصيل حساب الزكاة بحسب نوع المال أو النشاط والآراء الفقهية المختلفة، لذلك لا يُعتبر هذا الموقع مرجعًا شرعيًا نهائيًا أو بديلًا عن استشارة أهل العلم والمتخصصين عند الحاجة.",
                zakatNoticePoint3:
                "يعتمد الموقع على حساب صافي الأموال والمدخرات والاستثمارات القابلة للزكاة بعد خصم الالتزامات المالية والديون المدخلة من قبل المستخدم.",
                commingSoon: "  قيد التطوير  !",
                commingSoon_2: "هذا القسم قيد التطوير حاليًا .نعمل على إضافة أدوات وميزات جديدة لتحسين تجربتك.",
                commingSoon_3: "ترقبوا التحديثات القادمة."
            },
        },
    },
    lng: "ar",
    fallbackLng: "en",
    interpolation: {
        escapeValue: false
    }
});

export default i18n;