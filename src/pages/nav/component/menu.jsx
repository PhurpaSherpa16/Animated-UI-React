import React from 'react'
import { cn } from '../../../lib/cn'
import { AnimatePresence, delay, motion } from "framer-motion"

export default function Menu({open}) {
    const menuVariants = {
        open:{
            height: 500,
            width: 576,
            top: 16,
            right: 16,
            transition:{
                duration: 0.5,
                ease:[0.33, 1, 0.68, 1]
            }
        },
        closed :{
            height: 64,
            width: 128,
            top: 32,
            right: 32,
            transition:{
                delay: 0.5,
                duration: 0.5,
                ease:[0.33, 1, 0.68, 1],
            }
        }
    }

    const menuList = [
        {
            title: "Home",
            href: "/"
        },
        {
            title: "About",
            href: "/about"
        },
        {
            title: "Projects",
            href: "/projects"
        },
        {
            title: "Contact",
            href: "/contact"
        }
    ]

    const socialItems = ['Instagram', 'Facebook', 'Twitter', 'LinkedIn']

    const perspective = {
        initial: { opacity: 0, 
            y: 80, 
            x: -80,
            rotateX: 90 },
        enter: (index) => ({ 
            opacity: 1, 
            y: 0, 
            x: 0,
            rotateX: 0,
            transition:{
                delay: 0.5 + (index * 0.1),
                ease:[0.33, 1, 0.68, 1],
                type:"spring",
                stiffness: 50,
                damping: 10
            }
                
        }),
        exit: (index) => ({opacity: 0, y: -20, rotateX: -90,
            transition:{
                opacity: {duration : 0.35},
                delay: 0.1 + (index * 0.1),
                ease:[0.33, 1, 0.68, 1]
            }
        })
    };

  return (
    <div>
        <motion.div 
        variants={menuVariants}
        animate={open ? "open" : "closed"}
        initial={"closed"}
        transition={{duration: 0.5, ease:[0.33, 1, 0.68, 1], type:"spring", stiffness:400}}
        className={cn("absolute bg-yellow-300 rounded-[25px] overflow-hidden")}>

            <div className='px-16 py-16'>
                <AnimatePresence mode='wait'>
                    {open && <nav className='space-y-4'>
                        {menuList.map((item, index) => (
                            <div className='perspective-[120px] perspective-origin-bottom'>
                                <motion.div key={index}
                                variants={perspective}
                                custom={index}
                                initial={"initial"}
                                animate={open ? "enter" : "initial"}
                                exit={"exit"}>
                                    <h1 className='text-4xl font-bold text-indigo-600'>{item.title}</h1>
                                </motion.div>
                            </div>
                        ))}

                        <div className='grid grid-cols-2 gap-4 pt-24'>
                            {socialItems.map((item, index) => (
                                <motion.div key={index}
                                variants={perspective}
                                custom={index}
                                initial={"initial"}
                                animate={open ? "enter" : "initial"}
                                exit={"exit"}>
                                    <p className='font-bold text-indigo-600'>{item}</p>
                                </motion.div>
                            ))}
                        </div>
                    </nav>}
                </AnimatePresence>
            </div>

        </motion.div>
    </div>
  )
}

