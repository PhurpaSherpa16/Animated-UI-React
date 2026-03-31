import React from 'react'
import { motion } from "framer-motion"
import { PerspectiveText } from "../../../utils/perpesctive_text"

export default function Button({open, setOpen}) {
  return (
    <div className="NavbarMenuDiv h-16 w-32 group overflow-hidden rounded-[25px] relative z-10 top-8 right-8">
        <motion.div 
        animate={{y: open ? -64 : 0}}
        transition={{duration: 0.5, ease:[0.33, 1, 0.68, 1]}}
        onClick={()=>setOpen((p)=>!p)}
        className="h-full w-full relative button_div">
            <button className="button relative h-full w-full font-medium uppercase cursor-pointer bg-yellow-300">
                <PerspectiveText label={"Menu"} className="text-indigo-700 text-2xl"/>
            </button>
            <button className="button relative h-full w-full font-medium uppercase cursor-pointer bg-indigo-600">
                <PerspectiveText label={"Close"} className="text-white text-2xl"/>
            </button>
        </motion.div>
    </div>
  )
}