import { Route, Routes, useLocation } from "react-router-dom";
import MainLayout from "../layout/mainlayout";
import MainProjectHome from "../projects";
import About from "../pages/about";
import Contact from "../pages/contact";
import PageTransition from "../components/page_transition";
import { AnimatePresence } from "motion/react";
import AnimatedNav from "../pages/nav";
import Portfolio from "../pages/portfolio";
import GridTransition from "../pages/grid_transition";

export default function MainRoutes(){
    const location = useLocation()
    return(
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<MainLayout/>}>
                    <Route index element={<PageTransition><MainProjectHome/></PageTransition>}/>
                    <Route path="/about" element={<PageTransition><About/></PageTransition>}/>
                    <Route path="/contact" element={<PageTransition><Contact/></PageTransition>}/>
                    <Route path="/nav" element={<PageTransition><AnimatedNav/></PageTransition>}/>
                </Route>
                <Route path="/portfolio" element={<PageTransition><Portfolio/></PageTransition>}/>
                <Route path="/grid_transition" element={<GridTransition/>}/>
            </Routes>
        </AnimatePresence>
    )
}