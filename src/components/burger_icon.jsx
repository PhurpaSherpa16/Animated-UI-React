import React, { useState } from 'react'

export default function Burger_icon({setIsOpen, isOpen, bgColor, burgerColor}) {
    
  return (
    <div className={`bg-indigo-500 size-16 border border-white/20 rounded-full 
    flex flex-col items-center justify-center gap-2 cursor-pointer relative top-8 right-8 z-30 ${bgColor}`}
    onClick={() => setIsOpen(!isOpen)}>
        <div className={`burger after:bg-white before:bg-white ${isOpen ? "burger_active" : ""} ${burgerColor}`}/>
    </div>
  )
}
