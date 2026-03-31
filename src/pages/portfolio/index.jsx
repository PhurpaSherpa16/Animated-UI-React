import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { FaCode, FaGithub, FaReact } from 'react-icons/fa'
import { RiTailwindCssFill } from 'react-icons/ri'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import CurvedMenu from '../../components/curverd_menu'

export default function Portfolio() {
    const scrollRef = useRef(null);
    const titleRef = useRef(null)
    const textRef = useRef(null)
    const sliderRef = useRef(null)

    let xPercent = 0
    let direction = -1

    useEffect(()=>{
        gsap.registerPlugin(ScrollTrigger)
        requestAnimationFrame(animation)

        gsap.to(sliderRef.current, {
            scrollTrigger:{
                trigger: document.documentElement,
                start : 0,
                end: window.innerHeight,
                scrub: true,
                onUpdate: e => direction = e.direction * -1
            },
            x: '-=500px',
        })
    },[])

    const animation = () =>{
        if(xPercent <= -100){
            xPercent = 0
        }
        if(xPercent > 0){
            xPercent = -100
        }
        gsap.set(titleRef.current, {xPercent: xPercent})
        gsap.set(textRef.current, {xPercent: xPercent})
        xPercent += 0.05 * direction
        requestAnimationFrame(animation)
    }

    const skills = [
        FaReact,
        FaGithub,
        RiTailwindCssFill,
        FaCode,
    ];

    const grouSkills = [...skills, ...skills, ...skills, ...skills, ...skills]

    useEffect(() => {
        const scroll = new LocomotiveScroll({
        el: scrollRef.current,
        smooth: true,
        });

        return () => {
        scroll.destroy();
        };
    }, []);

  return (
    <div ref={scrollRef} className='relative w-screen overflow-hidden' data-scroll-container>
        <div className='fixed z-20 w-full'>
            <div className='absolute w-fit right-0 h-fit'>
                <CurvedMenu/>
            </div>
        </div>
        <div className='fixed inset-0 z-0'>
            <div className='h-screen w-screen absolute bg-linear-to-t from-black  inset-0 z-2'/>
            <div className='relative'>
                <img src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="background" 
                className='h-screen w-full object-center object-cover'/>
            </div>
        </div>

        <div className='h-screen relative'>
            <div className='absolute top-[calc(100vh-250px)] z-10'>
                <div ref={sliderRef} className='relative whitespace-nowrap flex gap-4 items-center'>
                    <p ref={titleRef} className='text-white text-9xl font-bold'>City Lights and Thousand Dreams -</p>
                    <p ref={textRef} className='text-white text-9xl font-bold'>City Lights and Thousand Dreams -</p>
                </div>
            </div>
        </div>

        <div className='min-h-screen bg-white p-32 relative z-10'>
            <h1>City of Light</h1>
            <p>A journey through the neon-lit streets of Tokyo, where ancient traditions meet futuristic technology.</p>
        </div>
        
    </div>
  )
}