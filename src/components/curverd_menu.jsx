import { useState } from "react"
import Burger_icon from "./burger_icon"
import MenuList from "./menu_list"
import { AnimatePresence } from "motion/react"

export default function CurvedMenu() {

    const [isOpen, setIsOpen] = useState(false)


    return(
        <div className="relative w-fit">
            <Burger_icon setIsOpen={setIsOpen} isOpen={isOpen}/>

            <AnimatePresence mode="wait">
                {isOpen && <MenuList/>}
            </AnimatePresence>

        </div>
    )

}