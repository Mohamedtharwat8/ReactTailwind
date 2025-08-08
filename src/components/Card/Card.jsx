import React from 'react'

export default function Card({data}) {
  let{strMealThumb,strMeal}=data
  return (
    <div className='p-3 bg-slate-300 rounded-2xl '>
      <div className="layer relative rounded-2xl overflow-hidden group/hamada group/text">
        <img src={strMealThumb} className='w-full rounded-2xl  group-hover/hamada:animate-spin' />
      <h3 className=' absolute inset-0 opacity-0 bg-amber-200/60 flex justify-center items-center group-hover/hamada:opacity-100 duration-300 text-4xl text-center font-bold font-mono' >{strMeal}</h3>
      </div>
      
    </div>
  )
}
