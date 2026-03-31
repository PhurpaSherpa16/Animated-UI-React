import { motion } from "motion/react"
import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from "react-syntax-highlighter/dist/cjs/styles/prism"

export default function About(){
    const desc = 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus quod, quibusdam animi doloribus labore omnis nulla sit mollitia fuga, vel voluptatem deleniti ipsum. Iste nam, non mollitia enim error, ipsum dolorum sunt autem architecto quaerat repellat hic vel consequatur inventore similique amet harum doloribus porro, sed recusandae a? Commodi, pariatur?'

    return(
        <section className="space-y-8 relative">
            <div className="w-full md:w-fit mx-auto p-4 relative z-10">
                <div className="relative z-10">
                    <SyntaxHighlighter style={vscDarkPlus} language="typescript"
                customStyle={{
                    borderRadius: "10px",
                    padding: "20px",
                    fontSize: "16px",
                    lineHeight: "1.5",
                    overflowX: "auto",
                    background : "#0f172a",
                    overflow: "auto",
                }}
                    
                >
                {`
    const developer: Developer_profile = {
        name: "Phurpa Sherpa",
        role: "Frontend Developer (UI-focused)",
        techStack: [
            "React",
            "Tailwind CSS",
            "Node.js",
            "JavaScript",
            "HTML",
            "CSS",
            "Figma",
            "shadcn/ui",
            "MUI"
        ],
        tools: [ "GitHub", "Vercel", "Netlify", "Supabase" ],
        focus: "Building clean, responsive, and user-focused interfaces with smooth interactions",
        projects: "Dashboard UI, CMS platforms, redesign projects",
        availability: "Open to freelance and internship opportunities"
    };
                `}
            </SyntaxHighlighter>
                </div>
            
            <motion.div 
            animate={{y: [0, -40, 0], rotate: [0, 15, 0]}}
            transition={{duration: 3, repeat: Infinity, repeatType:"reverse", ease:'easeOut'}}
            className="bg-white/40 backdrop-blur-sm w-fit p-4 rounded-lg absolute 
            border border-gray-200/30
            bottom-2 left-1/2 -translate-x-1/2
            lg:bottom-20 lg:-left-4 lg:translate-x-0 z-20">
                <div className="flex items-center gap-2">
                    <p className="text-black font-bold uppercase">
                        Open For Work
                    </p>
                    <div className="size-2 bg-green-400 rounded-full animate-pulse"/>
                </div>
            </motion.div>

        </div>


            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-lg mx-auto p-8 bg-indigo-50 flex flex-col 
            space-y-4 justify-between items-center
            rounded-lg">
                <h1 className="uppercase">Some words of Poem</h1>
                <p className='text-center'>{desc}</p>
            </motion.div>

            <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full md:w-lg mx-auto p-8 bg-indigo-50 flex flex-col 
            space-y-4 justify-between items-center
            rounded-lg">
                <h1 className="uppercase">Greeting to dear!</h1>
                <p className='text-center'>{desc}</p>
            </motion.div>
        </section>
    )
}
        