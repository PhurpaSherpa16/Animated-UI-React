import {motion} from 'framer-motion'
import { slide } from '../pages/portfolio/anim'


export default function NavLink({data}) {
    const {title, link} = data
  return (
    <motion.div variants={slide} className='link'>
        <a href={link}>
            <p className='text-white text-5xl'>{title}</p>
        </a>
    </motion.div>
  )
}
