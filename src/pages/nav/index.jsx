import { useState } from "react"
import Button from "./component/button"
import Menu from "./component/menu"

export default function AnimatedNav(){
    const [open, setOpen] = useState(false)

    return(
        <main className="min-h-screen w-full relative">
            <div className="absolute right-0 top-0">
                <Button open={open} setOpen={setOpen}/> 
                <Menu open={open}/>
            </div>
        </main>
    )
}