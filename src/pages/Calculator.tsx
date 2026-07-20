import React, { memo, useState } from 'react'

const Calculator = () => {
  
  const [isResult, setIsResult] = useState(false);
  const [prev, setPrev] = useState("")
  const [expression, setExpression] = useState("");

  const buttons: string[] = 
   ["0", ".", "=", "+", `1`, "2", "3", "-", "4", "5", "6", "×", "7", "8", "9", "÷", `${isResult?"CLEAR":"DEL"}`, ")", "(", "%"];

  const handleMathButton = (value: string) => {
    if(value && value != "=" && !isResult){
      setExpression(prev => prev + value);
    }else if(isResult && value !== "DEL" && value !== "CLEAR"){
      setExpression("");
      setExpression(prev => prev + value);
      setIsResult(false);
    }
    if(value === "=" && !isResult) {
      setIsResult(true);
      try {
        setPrev("= "+expression);
        setExpression(eval(expression.replace("×", "*").replace("÷", "/").replace("%", "/100").toString()));
      }catch {
        setExpression("Error");
      }
    }
    if (value === "CLEAR"){
      setExpression("");
      setPrev("");
      setIsResult(false)
    }else if (value === "DEL") {
      setExpression(expression.slice(0, -1));
    }
    if (isResult){
      if (value === "-" || value === "+" || value === "%" || value === "÷" || value === "×"){
          setExpression(expression + value)
      }
    }
  }

  return (
    <div className='flex justify-center items-center h-full overflow-hidden bg-transparent rounded-2xl' dir='rtl'>
      <div className='flex-col bg-(--color-bg-23) w-[40%] p-0 overflow-hidden rounded-3xl gap-3'>
        <div className='p-4'>
          <div className={`${isResult ? "text-4xl" : ""} h-16 flex flex-col m-3 mt-0 mb-2 text-(--color-text)`}>
            <span className='text-sm'>{isResult ? prev : ""}</span>
            {expression || 0}
          </div>
          <div className='grid grid-cols-4 gap-2'>
            {buttons.reverse().map((e, i)=>{
              return (
                <button onClick={()=>handleMathButton(e)} className='calc-btns font-extrabold' key={i}>{e}</button>
              )
            })}
          </div> 
        </div>
      </div>
    </div>
  )
}

export default memo(Calculator)
