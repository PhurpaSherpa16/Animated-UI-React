import { motion } from "motion/react"

const fruits = ["Apple", "Banana", "Orange", "Mango", "Pineapple"];

const ulVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
        },
    },
};

const liVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
};


export default function Stagger(){

    return(
        <motion.ul variants={ulVariants} initial="hidden" animate="visible">
            {fruits.map((fruit,index)=>(
                <motion.li drag 
                dragConstraints={{top:-80, bottom:80, left:-80, right:80}}
                dragElastic={0.5}
                key={index} variants={liVariants} transition={{duration:0.5, ease:"easeInOut", type:"spring", stiffness:100}}
                className="text-2xl font-bold cursor-grab">{fruit}</motion.li>
            ))}
        </motion.ul>
    )
}