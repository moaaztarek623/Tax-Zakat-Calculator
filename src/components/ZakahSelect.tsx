import React, { memo } from 'react'
import IconSelect from './IconSelect';

const ZakahSelect = () => {
    const grams: number[] = [24, 22, 21, 20, 18, 16]
  return (
    <div className="relative flex w-40" dir='ltr' >
          <select 
            value={21}
            disabled
            className='select disabled:opacity-30'
            >
            {grams.map((g, i) => (
                <option key={i} value={g}>{g}</option>
            ))}
          </select>
          <IconSelect />
    </div>
  )
}

export default memo(ZakahSelect)
