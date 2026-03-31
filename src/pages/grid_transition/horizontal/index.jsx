import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const anim ={
    initial :{ opacity: 0,  },
    animate :(i) =>({
        opacity: 1,
        transition:{
            delay: i[0] * 0.02,
        }
    }),
    exit : (i) =>({
        opacity: 0,
        transition:{
            delay: i[1] * 0.02
        }
    }),
    transition :{
        duration: 0,
    }
}


export default function HorizontalGrid({menuOpen}) {

  return (
    <div className='fixed inset-0 z-10 flex h-screen w-screen overflow-hidden items-center justify-center'>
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
            [...Array(10)].map((_, i)=>{
                return (
                    <div className='w-[10vw] h-full' key={i}>
                        {getBlocks(menuOpen, i)}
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
const getBlocks = (menuOpen, index) =>{
    const {innerWidth, innerHeight} = window;
    const blockSize = innerWidth * 0.1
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
                custom={[index + random, 10 - index + random]}
                key={i}
                className='w-full h-[10vw] bg-orange-600' ></motion.div>
            )
        })
    )
    
}