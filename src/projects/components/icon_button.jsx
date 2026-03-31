import { MoveRight } from "lucide-react"
import { motion } from "motion/react"

export default function IconButton({children, className, handleClick}){
    return (
        <motion.button
            initial="rest"
            whileHover="hover"
            animate="rest"
            onClick={handleClick}
            className="group w-80 px-6 py-2 font-bold text-4xl bg-indigo-600 rounded text-white flex items-center justify-center gap-2 cursor-pointer">
                {children}
            <motion.span
                variants={{
                rest: { width: 0, opacity: 0 },
                hover: { width: 32, opacity: 1 }, // 32px = size-8
                }}
                transition={{ duration: 0.3, ease: "easeOut", type: "spring", stiffness: 100}}
                className="overflow-hidden flex items-center"
            >
                <MoveRight className="size-8" />
            </motion.span>
            </motion.button>
    )
}
    