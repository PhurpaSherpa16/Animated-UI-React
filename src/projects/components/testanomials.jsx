// import { ChevronLeft, ChevronRight } from "lucide-react";
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion"

// export default function Testanomials(){
//     const [steps, setSteps] = useState(0)
//     const total = 3
//     return(
//         <div>
//             <h1>What our customer says?</h1>
//             <div className="w-md grid place-items-center relative">
//                 <AnimatePresence mode="wait">
//                     {steps === 0 && 
//                     <motion.section
//                     key={steps}
//                     initial={{opacity:0, x:-100}}
//                     animate={{opacity:1, x:0}}
//                     exit={{opacity:0, x:100}}
//                     transition={{duration:0.3}}
//                     className="w-sm border p-8 rounded-lg border-gray-100 shadow-sm">
//                         <div className="space-y-2">
//                             <h1 className="text-lg">John Chamling</h1>
//                             <p className="text-justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//                                 Culpa eveniet voluptate consectetur suscipit adipisci nemo.</p>
//                         </div>
//                     </motion.section>
//                     }
//                     {steps === 1 && 
//                     <motion.section 
//                     key={steps}
//                     initial={{opacity:0, x:-100}}
//                     animate={{opacity:1, x:0}}
//                     exit={{opacity:0, x:100}}
//                     transition={{duration:0.3}}
//                     className="w-sm border p-8 rounded-lg border-gray-100 shadow-sm">
//                         <div className="space-y-2">
//                             <h1 className="text-lg">Silly Lauda</h1>
//                             <p className="text-justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//                                 Culpa eveniet voluptate consectetur suscipit adipisci nemo.</p>
//                         </div>
//                     </motion.section>
//                     }
//                     {steps === 2 && 
//                     <motion.section
//                     key={steps}
//                     initial={{opacity:0, x:-100}}
//                     animate={{opacity:1, x:0}}
//                     exit={{opacity:0, x:100}}
//                     transition={{duration:0.3}} 
//                     className="w-sm border p-8 rounded-lg border-gray-100 shadow-sm">
//                         <div className="space-y-2">
//                             <h1 className="text-lg">Robort Denis</h1>
//                             <p className="text-justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//                                 Culpa eveniet voluptate consectetur suscipit adipisci nemo.</p>
//                         </div>
//                     </motion.section>
//                     }
//                 </AnimatePresence>
//                 <div className="w-full flex justify-between absolute">
//                     <motion.button 
//                     whileHover={{scale:1.05}}
//                     whileTap={{scale:0.9}}
//                     onClick={()=>setSteps((prev)=> prev === 0 ? total - 1 : prev - 1)}
//                     className="bg-gray-50/30 hover:bg-indigo-200 p-2 rounded-full border border-gray-100 backdrop-blur-sm cursor-pointer">
//                         <ChevronLeft/>
//                     </motion.button>
//                     <motion.button 
//                     whileHover={{scale:1.05}}
//                     whileTap={{scale:0.9}}
//                     onClick={()=>setSteps((prev)=> prev === total - 1 ? 0 : prev + 1)}
//                     className="bg-gray-50/30 p-2 hover:bg-indigo-200 rounded-full border border-gray-100 backdrop-blur-sm cursor-pointer">
//                         <ChevronRight/>
//                     </motion.button>
//                 </div>
//             </div>
//         </div>
//     )
// }
    import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion, scale } from "framer-motion";

export default function Testanomials() {
  const [steps, setSteps] = useState(0);
  const [direction, setDirection] = useState(1);

  const total = 3;

  const testimonials = [
    {
      name: "John Chamling",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa eveniet voluptate consectetur suscipit adipisci nemo.",
    },
    {
      name: "Silly Lauda",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa eveniet voluptate consectetur suscipit adipisci nemo.",
    },
    {
      name: "Robort Denis",
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa eveniet voluptate consectetur suscipit adipisci nemo.",
    },
  ];

  const variants = {
    enter: (dir) => ({
      opacity: 0,
      scale: 0.95,
      x: dir > 0 ? -100 : 100,
    }),
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
    },
    exit: (dir) => ({
      opacity: 0,
      scale: 0.95,
      x: dir > 0 ? 100 : -100,
    }),
  };
//   slider animation
//   const variants = {
//     enter: (dir) => ({
//       x: dir > 0 ? -500 : 500,
//     }),
//     center: {
//       scale: 1,
//       x: 0,
//     },
//     exit: (dir) => ({
//       x: dir > 0 ? 500 : -500,
//     }),
//   };

  return (
    <div>
      <h1>What our customer says?</h1>

      <div className="w-full md:w-md grid place-items-center relative overflow-hidden mt-8">
        <AnimatePresence custom={direction} mode="wait">
          <motion.section
            key={steps}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="w-full md:w-sm border p-8 rounded-lg border-gray-100 shadow-sm">
            <div className="space-y-2">
              <h1 className="text-lg">{testimonials[steps].name}</h1>
              <p className="text-justify">{testimonials[steps].text}</p>
            </div>
          </motion.section>
        </AnimatePresence>

        <div className="w-full flex justify-between absolute">
          {/* PREV */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setDirection(-1);
              setSteps((prev) => (prev === 0 ? total - 1 : prev - 1));
            }}
            className="bg-gray-50/30 hover:bg-indigo-200 p-2 rounded-full border border-gray-100 backdrop-blur-sm cursor-pointer"
          >
            <ChevronLeft />
          </motion.button>

          {/* NEXT */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              setDirection(1);
              setSteps((prev) => (prev === total - 1 ? 0 : prev + 1));
            }}
            className="bg-gray-50/30 p-2 hover:bg-indigo-200 rounded-full border border-gray-100 backdrop-blur-sm cursor-pointer"
          >
            <ChevronRight />
          </motion.button>
        </div>
      </div>
    </div>
  );
}