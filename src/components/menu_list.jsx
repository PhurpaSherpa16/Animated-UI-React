import React, { useState } from 'react'
import NavLink from './link'
import {motion} from 'framer-motion'
import { menuSlide, slide, staggerChildren } from '../pages/portfolio/anim'
import Animated_curv from './animated_curv'


export default function MenuList() {
    const menuList = [
        {
            title: "Home",
            link: "/"
        },
        {
            title: "About",
            link: "/about"
        },
        {
            title: "Contact",
            link: "/contact"
        },
        {
            title: "Navbar",
            link: "/nav"
        },
        {
            title: "Portfolio",
            link: "/portfolio"
        }
    ]

    const footer = ['Facebook', 'Instagram', 'Twitter', 'LinkedIn']

    

  return (
    <motion.div variants={menuSlide} initial="hidden" animate="show" exit="exit" className='menus fixed h-screen w-xl top-0 right-0 bg-gray-600 z-10'>
        <div className='body p-20 flex flex-col justify-between h-full'>
            <div className='nav relative flex flex-col justify-between h-full'>
                <div>
                    <div className='header mb-10 border-b border-white/60 pb-4'>
                        <p className='text-xl text-white font-light'>Navigation</p>
                    </div>
                    <motion.div variants={staggerChildren} className='space-y-4'>
                        {menuList.map((item, index) => (
                            <motion.div variants={slide} className='link' key={index}>
                                <a href={item.link}>
                                    <p className='text-white text-5xl uppercase font-bold'>{item.title}</p>
                                </a>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                <motion.div variants={staggerChildren} className='space-y-4'>
                    <motion.div variants={staggerChildren} className='flex gap-4'>
                        {footer.map((item, index) => (
                            <motion.div variants={slide} className='link' key={index}>
                                <a href={item}>
                                    <p className='text-white'>{item}</p>
                                </a>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </div>
        <Animated_curv/>
    </motion.div>
  )
}