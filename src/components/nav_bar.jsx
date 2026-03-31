import { Link } from "react-router-dom"

export default function NavBar({children}){
    const menuList = [
        {name:"Home", path:"/"},
        {name:"About", path:"/about"},
        {name:"Contact", path:"/contact"},
        {name:"Navbar", path:"/nav"},
        {name:"Portfolio", path:"/portfolio"},
        {name:"Grid", path:"/grid_transition"},
    ]

    return(
        <div>
            <nav className="pt-2 pb-8">
                <div className="w-full md:w-lg mx-auto p-4 bg-indigo-50 flex justify-between items-center
                rounded-lg">
                    {menuList.map((item, index)=>(
                        <div key={index}>
                            <Link to={item.path}>
                                {item.name}
                            </Link>
                        </div>
                    ))}
                </div>
            </nav>
            {children}
        </div>
    )
}
    