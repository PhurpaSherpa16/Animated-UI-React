import { motion } from "motion/react"
import { cn } from '../../lib/cn'

export default function AnimatedButton({children, type="spring", stiffness=300, damping=15, className, handleClick}){
    return (
        <motion.button
        whileHover={{scale:1.05, y:-2}}
        whileTap={{scale:0.9, y:1}}
        transition={{type:type, stiffness: stiffness, damping: damping}}
        onClick={handleClick}
        className={cn("px-6 py-2 font-bold text-4xl bg-green-600 rounded text-white flex items-center justify-center gap-2 cursor-pointer", className)}>
            {children}
        </motion.button>
    )
}
    