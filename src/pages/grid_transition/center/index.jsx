import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const anim ={
    initial :{ opacity: 0,  },
    animate :(i) =>({
        opacity: 1,
        transition:{
            delay: i * 0.02,
        }
    }),
    exit : (i) =>({
        opacity: 0,
        transition:{
            delay: i * 0.02
        }
    }),
    transition :{
        duration: 0,
    }
}


export default function CenterGrid({menuOpen}) {

  return (
    <div className='gridDiv fixed z-10 flex items-center justify-center h-screen w-screen overflow-hidden'>
        <motion.div 
        variants={anim}
        initial="initial"
        animate={menuOpen ? "animate" : "exit"}
        transition={anim.transition}
        custom={[0, 10]}
        className="absolute w-fit h-fit text-white z-50 space-y-4">
            <Link to="/" className='text-8xl font-bold uppercase'>Home</Link>
        </motion.div>
        {
            [...Array(20)].map((_, i)=>{
                return (
                    <div className='columns' key={i}>
                        {getBlocks(menuOpen)}
                    </div>
                )
            })
        }
    </div>
  )
}

const randomShuffel = (a) =>{
    var j, x, i
    for (i = a.length -1; i > 0; i--){
        j = Math.floor(Math.random() * (i + 1))
        x = a[i]
        a[i] = a[j]
        a[j] = x
    }
    return a
}

// small block like grid
const getBlocks = (menuOpen) =>{
    const {innerWidth, innerHeight} = window;
    const blockSize = innerWidth * 0.05
    const amountOfBlocks = Math.ceil(innerHeight / blockSize)
    const delays = randomShuffel([...Array(amountOfBlocks)].map((_, i)=> i))
    console.log(delays);
    return (delays.map((random, i)=>{
            return (
                <motion.div 
                variants={anim}
                initial="initial"
                animate={menuOpen ? "animate" : "exit"}
                transition={anim.transition}
                custom={random}
                key={i}
                className='block' ></motion.div>
            )
        })
    )
    
}