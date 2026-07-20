import React, { memo } from 'react'
import { iconsMap } from '../data/icons'

type props = {
    type: keyof typeof iconsMap,
}

const SideBarIcons = ({ type }: props) => {

    const Icon = iconsMap[type];

  return (
    <>
        {Icon && <Icon />}
    </>
  )
}

export default memo(SideBarIcons)
