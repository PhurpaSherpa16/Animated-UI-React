import { HeroSection } from "./components/hero"
import ProjectCard from "./components/project_card"

export default function MainProjectHome(){
    return(
        <main className="container">
            <div className="overflow-hidden grid place-items-center">
                <HeroSection/>

                <div className='pb-32'>
                    <ProjectCard/>
                </div>
            </div>
        </main>
    )
}
    