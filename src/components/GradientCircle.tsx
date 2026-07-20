import React from 'react';

type directions = {
    dire_1: string,
    dire_2: string,
    pers_1: string,
    pers_2: string,
    size?: string,
    green?: boolean,
    red?: boolean,
    blur?: boolean,
    shown?: boolean
}

const GradientCircle = ({ dire_1, dire_2, pers_1, pers_2, size, green, red, blur, shown }: directions) => {
  return (
    <div
     className={`absolute ${shown ? "z-10" : "-z-10"} ${dire_1}-${pers_1} ${dire_2}-${pers_2}! ${!size ? "h-48 w-48" : ""}
      ${size === "small" ? "h-24 w-24" : "h-64 w-64"} rounded-full
      bg-(--color-accent) ${blur ? "blur-3xl" : "blur-2xl"} opacity-40 ${green && "bg-(--color-secondary)"} ${red && "bg-(--color-error)"}`}
     >
     </div>
  )
}

export default GradientCircle