import { useToast } from "../../context/use_data"
import AnimatedButton from "./animated_button"
import Dropdown from "./dropdown"
import IconButton from "./icon_button"
import Stagger from "./stagger"
import Testanomials from "./testanomials"

export function HeroSection(){
    const {addToast} = useToast()

    return(
        <section className="space-y-4 grid place-items-center">
            {/* button with icon animation */}
            <IconButton handleClick={()=>alert("icon click")}>Lets talk</IconButton>

            {/* button with hover and tap effect */}
            <AnimatedButton handleClick={()=>addToast({message:"This is toast warning", type:"warning"})}>Lets talk</AnimatedButton>

            <Stagger/>

            <div className="space-y-4">
                <IconButton handleClick={()=>addToast({message:"This is toast message", type:"success"})}>Message</IconButton>
            </div>

            <div className="mt-16">
                <Testanomials/>
            </div>

            <div className="mt-16">
                <Dropdown/>
            </div>

        </section>
    )
}