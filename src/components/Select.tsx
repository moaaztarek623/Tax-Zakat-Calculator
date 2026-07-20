import React, { memo, useEffect, useState } from 'react'
import IconSelect from './IconSelect';

type handleChange = {
    handleChange: (lang: string) => string,
}
const Select = ({ handleChange }: handleChange) => {
    const language: string = localStorage.length && localStorage.getItem("lang") || "ar";
  return (
    <div className="relative inline-block w-40" dir='ltr' >
      <select 
        value={language}
        onChange={(e) => handleChange(e.currentTarget.value)}
        className='select'
        >
        <option value="ar">🇪🇬 العربيه</option>
        <option value="en">🇺🇸 English</option>
      </select>
      <IconSelect />
    </div>
  )
}

export default memo(Select)
