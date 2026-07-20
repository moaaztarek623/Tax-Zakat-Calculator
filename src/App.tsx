import './App.css'
import Sidebar from './components/Sidebar';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { getPageTitle, sidebarPages, type sidebarPagesType } from './data/sidebarPages';
import Footer from './components/Footer';
import { sidebarMenues } from './data/sidebarMinue';
import PraimaryQuestion from './pages/PraimaryQuestion';
import PageNotFound from './pages/PageNotFound';
import i18n from './i18n';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import Select from './components/Select';

function App() {
  // it means isDark ^^
  const [, setIsTheme] = useState<boolean>();
  const { t, i18n } = useTranslation();
  const location =  useLocation();
  const pages = getPageTitle(sidebarMenues);
  const currentPage: sidebarPagesType | undefined = pages.find(page => page.path === location.pathname.slice(1));
  const doc = document.documentElement;
  const isDark = doc.classList.contains("dark");

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
    return lang;
  }

  const toggleTheme = () => {
    if (isDark){
      localStorage.setItem("theme", "light");
    }else {
      localStorage.setItem("theme", "dark");
    }
    document.documentElement.classList.toggle("dark");
    setIsTheme(!isDark);
  };

  const themeLocal = localStorage.getItem("theme");

  useEffect(() => {
    const language = localStorage.getItem("lang");
    if (language)
      changeLanguage(language);
    if (themeLocal) {
      if (themeLocal === "dark")
        document.documentElement.classList.add("dark");
      else 
        document.documentElement.classList.remove("dark");
    }else { 
      doc.classList.add("dark");
      localStorage.theme = "dark";
    }
  }, [])

    useEffect(() => {
        const language = i18n.language;
        doc.dir = language === "ar" ? "rtl" : "ltr";
    }, [i18n.language]);

  return (
    <div className='flex'>
      <Sidebar />
      <main className='flex flex-col flex-1'>
        <div className='bg-(--color-bg) p-6 flex justify-between gap-2 sticky top-0'>
          <h1 className='text-2xl text-(--color-secondary)'>
            {t(currentPage?.translateKey || "sidebarMenues.primaryQuestion.mainTitle")}
          </h1>
          <div className='flex gap-3'>
            <Select handleChange={changeLanguage} />
            <button id="theme-toggle" onClick={toggleTheme}
            className="p-2 rounded-lg bg-gray-200 dark:bg-gray-800
            text-gray-800 dark:text-white transition-colors duration-300">
              {themeLocal === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode" }
            </button>         
          </div>
        </div>
        <div className='flex-1 p-6'>
          <Routes>
              <Route path='/' element={<PraimaryQuestion />} />
              {sidebarPages.map((e, i) => {
                return (
                    <Route key={i} path={`/${e.path}`} element={e.element} />
                )
              })}
              <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
        <Footer />
      </main>
    </div>
  )
}

export default App
