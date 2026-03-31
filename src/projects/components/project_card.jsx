import { Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"

export default function ProjectCard(){
    const project = [
        {
            title: "Apple Next Generation Photo",
            description: "A photo editor with advanced features. With AI powered editing tools, you can edit your photos like a pro.",
        }
    ]
        
    return(
        <div className="flex flex-col md:flex-row gap-32">
            <motion.div 
            whileHover={{y:-10}}
            transition={{duration: 0.3, ease: "easeOut", type: "spring", stiffness: 100}}
            className="main_div hover:shadow-xl shadow-black/20 h-full w-full p-2 bg-linear-to-br from-indigo-200/50 to-indigo-600/50 rounded-4xl">
                <div className="projectCard w-full md:w-sm h-120 relative rounded-3xl overflow-hidden">
                    <div className="image_div1 absolute bottom-0 h-60 left-0 flex flex-col items-end justify-end right-0 p-4 
                    bg-linear-to-t from-black/90 to-transparent rounded-b-3xl back space-y-4">
                        <h1 className="text-white text-center relative z-100">{project[0].title}</h1>
                        <p className="text-white text-center relative z-100">{project[0].description}</p>
                        <Link to="/" className="px-4 py-4 font-bold uppercase bg-white text-black rounded-2xl
                        w-full text-center cursor-pointer relative z-100">View Project</Link>
                    </div>
                </div>
            </motion.div>
            <motion.div 
            whileHover={{y:-10, border:'2px solid #4f46e5'}}
            transition={{duration: 0.3, ease: "easeOut", type: "spring", stiffness: 100}}
            className="h-full w-full p-2 bg-gray-50 border border-gray-200 rounded-4xl 
            hover:shadow-xl shadow-black/20">
                <div className="projectCard2 w-full md:w-sm relative rounded-3xl overflow-hidden">
                    <div className="w-full h-fit overflow-hidden rounded-3xl relative">
                        <div className="image_div">
                            <img src="https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=" alt="" />
                        </div>
                    </div>
                    <div className="right-0 p-4 space-y-4 w-full relative z-10 bg-gray-50">
                        <h1 className="text-center">{project[0].title}</h1>
                        <p className="text-center">{project[0].description}</p>
                    </div>
                    <div className="p-4 pb-6 flex items-center gap-4 relative z-10 bg-gray-50">
                        <Link className="px-20 p-4 font-bold uppercase w-full
                        bg-linear-to-r from-blue-400 to-[#4f46e5] text-white rounded-2xl
                        text-center cursor-pointer">View Project</Link>
                        <div className="p-3 bg-red-100 border border-red-100 rounded-full cursor-pointer">
                            <Heart className="size-6 text-red-500"/>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
        
    )
}
    