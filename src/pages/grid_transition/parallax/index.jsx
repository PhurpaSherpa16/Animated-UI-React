import { useRef } from 'react'
import useLenis from '../../../utils/lenis'
import { useScroll, useTransform, motion, useSpring } from 'motion/react'


export default function Parallax() {
    const lenis = useLenis()
    const containerRef = useRef(null)
    const containerRef2 = useRef(null)
    const containerRef3 = useRef(null)

    const scrollProgress = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    })

    const scrollProgress2 = useScroll({
        target: containerRef2,
        offset: ['start start', 'end end']
    })

    const scrollProgress3 = useScroll({
        target: containerRef3,
        offset: ['start start', 'end end']
    })        


  return (
    <div ref={containerRef} className="h-[400vh] bg-linear-to-b from-black to-black/60 w-full relative">
        <Transformer scrollProgress={scrollProgress.scrollYProgress} background="bg-indigo-500">
            Scroll Top
        </Transformer>

        <div ref={containerRef2} className="h-[300vh] w-full relative">
            <Transformer scrollProgress={scrollProgress2.scrollYProgress} background="bg-green-500">
                Scroll Top
            </Transformer>

            <div ref={containerRef3} className="h-[200vh] w-full relative">
                <Transformer scrollProgress={scrollProgress3.scrollYProgress} background="bg-yellow-500">
                    Scroll Bottom
                </Transformer>
                <div className="h-screen bg-pink-500 flex items-center justify-center relative">
                    <h1 className="text-white text-4xl font-bold">Scroll Bottom</h1>
                </div>
            </div>
        </div>
    </div>
  )
}

const Transformer = ({scrollProgress, children, background}) => {
    const scale = useTransform(scrollProgress, [0, 1], [1, 0.8])
    const rotate = useTransform(scrollProgress, [0, 1], [0, 5])
    const borderRadius = useTransform(scrollProgress, [0, 1], [0, 50])
    const TextScale = useTransform(scrollProgress, [0, 1], [1, 5])

    return(
        <motion.div style={{scale, rotate, borderRadius}} className={`sticky top-0 h-screen flex items-center justify-center overflow-hidden ${background}`}>
            <motion.h1 style={{scale: TextScale}} className="text-white text-4xl font-bold">
                {children}
            </motion.h1>
        </motion.div>
    )
}



