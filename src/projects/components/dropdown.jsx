import { Plus } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"

export default function Dropdown(){
    const [expanded, setExpanded] = useState(null)
    const items = [1,2,3]
    return(
        <div className="w-xs md:w-xl space-y-4 pb-32">
            {items.map((item)=>(
                <motion.div key={item} 
                layout
                className="w-full bg-indigo-50 p-4 rounded-lg overflow-hidden"
                onClick={()=>setExpanded((prev)=>prev === item ? null : item)}>
                    <div className="flex justify-between items-center">
                        <h1 className="text-lg">Item {item}</h1>
                    </div>
                    {expanded === item && (
                        <motion.p layout>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                            Culpa eveniet voluptate consectetur suscipit adipisci nemo.
                        </motion.p>
                    )}
                </motion.div>
            ))}
        </div>
    )

}