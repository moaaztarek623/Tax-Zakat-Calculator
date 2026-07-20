import { BsLinkedin } from "react-icons/bs"; 
import React, { memo } from 'react'
import { footerLinks } from "../data/footerLinks";
import FooterLink from "./FooterLinks";
import { Trans, useTranslation } from "react-i18next";
import GradientCircle from "./GradientCircle";

const Footer = () => {
  const { t, i18n } = useTranslation();
  return (
    <footer className='footer bg-(--color-bg)'>
      {/* <span className="w-8/12 h-0.75 bg-(--color-text-muted) mx-auto rounded-full"></span> */}
      <div className="flex items-center justify-between min-h-6/12">
        <p className="text-sm text-(--color-text-primary)">
            {t("footer.allRight")} <span className="text-(--color-primary)"> MoaazTech © {new Date().getFullYear()}</span>
        </p>
        <div className='flex flex-col justify-between items-center gap-3'>
          <h3 
          className='text-(--color-text) underline decoration-2 underline-offset-[6px] decoration-(--color-secondary) p-2'
          >
          { i18n.language == "ar" ?" للتواصل معنا" : "Contacts"}</h3>
          <GradientCircle dire_1='top' shown dire_2='left' pers_1='3/6' pers_2='2/12' green size='small' blur />
          <div className="flex gap-4 text-(--color-text-primary) links">
            {footerLinks.map((value, index)=>(
              <FooterLink key={index} title={value.title} href={value.href} icon={value.icon} /> 
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default memo(Footer)
