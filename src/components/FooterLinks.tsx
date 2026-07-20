import React from 'react'

type props = {
  title: string,
  icon: React.ElementType,
  href: string
}

const FooterLink = ({ title, icon, href }: props) => {
  const Icon = icon;
  return (
    <a className='p-1 flex justify-between z-40 items-center gap-1' href={href} 
      target="_blank" 
      rel="noopener noreferrer">
      {title} <Icon />
      </a>
  )
}

export default FooterLink