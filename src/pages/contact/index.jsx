import { motion } from "motion/react"

export default function Contact(){
    const desc = 'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Repellendus quod, quibusdam animi doloribus labore omnis nulla sit mollitia fuga, vel voluptatem deleniti ipsum. Iste nam, non mollitia enim error, ipsum dolorum sunt autem architecto quaerat repellat hic vel consequatur inventore similique amet harum doloribus porro, sed recusandae a? Commodi, pariatur?'
    return(
        <section className="space-y-8">

            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="w-full md:w-lg mx-auto p-8 bg-green-50 flex flex-col 
            space-y-4 justify-between items-center
            rounded-lg">
                <h1 className="uppercase">Heroic moment</h1>
                <p className='text-center'>{desc}</p>
            </motion.div>

            <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay:0.2}} 
            className="w-full md:w-lg mx-auto p-8 bg-green-50 flex flex-col 
            space-y-4 justify-between items-center
            rounded-lg">
                <h1 className="uppercase">Laughter challange?</h1>
                <p className='text-center'>{desc}</p>
            </motion.div>

        </section>
    )
}
        