import React, { memo } from 'react'
import { disclaimer, section_1, section_2, section_3, section_4 } from '../data/primaryQuestion';
import { useTranslation } from 'react-i18next';
import GradientCircle from '../components/GradientCircle';

const PraimaryQuestion = () => {

  const { t, i18n } = useTranslation();

  return (
    <article>
      <section>
        <p className='content'>
          {t("parimaryQuestion.section_1")}
        </p>
      </section>
      <section>
        <GradientCircle dire_1='top' dire_2='left' pers_1='3/6' pers_2='2/12' green size='small' blur />
        <header className='mt-4 mb-6'>
          <h1 className='question-title text-[1.2rem]'>{i18n.language == "en" ? "Why was this website created?" : "لماذا تم إنشاء هذا الموقع؟ "}</h1>
        </header>
        <p className='content'>
          {t("parimaryQuestion.section_2")}
        </p>
      </section>
      <section>
        <header className='mt-4 mb-6'>
          <h2 className='question-title text-[1.2rem]'>{i18n.language == "en" ? "How is tax calculated?" : "كيف يتم حساب الضريبة؟ "}</h2>
        </header>
        <p className='content'>
          {t("parimaryQuestion.section_3")}
        </p>
      </section>
      <section>
        <GradientCircle dire_1='top' dire_2='left' pers_1='3/6' pers_2='2/12' size='small' blur />
        <header className='mt-4 mb-6'>
          <h2 className='question-title text-[1.2rem]'>{i18n.language == "en" ? "Is taxation a negative thing?" : "هل الضرائب شيء سلبي؟ "}</h2>
        </header>
        <p className='content'>
          {t("parimaryQuestion.section_4")}
        </p>
      </section>
      <section className='end'>
        <header className='mt-4 mb-6'>
          <h2 className='question-title text-[1.2rem] decoration-(--color-error)!'>{i18n.language == "en" ? "Important notice!" : "تنبيه مهم !"}</h2>
        </header>
        <p className='content'>
          {t("parimaryQuestion.disclaimer")}
        </p>
      </section>
    </article>
  )
}

export default memo(PraimaryQuestion)
