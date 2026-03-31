import { AnimatePresence } from "motion/react";
import CenterGrid from "./center";
import { useState } from "react";
import HorizontalGrid from "./horizontal";
import VerticalGrid from "./vertical";
import Burger_icon from "../../components/burger_icon";
import Parallax from "./parallax";

export default function Index() {

    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className='relative'>
        <div className="fixed right-4 z-50">
            <Burger_icon setIsOpen={setMenuOpen} isOpen={menuOpen} bgColor={menuOpen ? "bg-white" : ""}
            burgerColor={menuOpen ? "after:bg-black! before:bg-black!" : "after:bg-white! before:bg-white!"}/>
        </div>
            
        <AnimatePresence>
            {/* <CenterGrid menuOpen={menuOpen}/> */}
            {/* <HorizontalGrid menuOpen={menuOpen}/> */}
            <VerticalGrid menuOpen={menuOpen}/>
        </AnimatePresence>

        <Parallax/>

    </div>
  )
}
