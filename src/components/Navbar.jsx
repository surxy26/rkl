import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

function Navbar() {

    const [open, setOpen] = useState(false);
    const [showNav, setShowNav] = useState(true);

    useEffect(() => {

        let lastScroll = window.scrollY;

        const handleScroll = () => {

            const currentScroll = window.scrollY;

            if (currentScroll > lastScroll && currentScroll > 100) {
                setShowNav(false);
                setOpen(false);
            } 
            else {
                setShowNav(true);
            }

            lastScroll = currentScroll;

        };


        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };

    }, []);


    const links = [
        { name:"Home", path:"/" },
        { name:"Products", path:"/products" },
        { name:"Services", path:"/services" },
        { name:"Projects", path:"/projects" },
        { name:"About", path:"/about" },
        { name:"Contact", path:"/contact" },
    ];


    return (

        <nav
            className={`
                fixed
                top-0
                left-0
                w-full
                z-50
                bg-slate-950/90
                backdrop-blur-md
                border-b
                border-white/10

                transition-transform
                duration-500

                ${
                    showNav
                    ? "translate-y-0"
                    : "-translate-y-full"
                }
            `}
        >


            {/* Maintenance Banner */}

            <div
                className="
                    bg-yellow-700
                    text-white
                    text-center
                    py-2
                    px-4
                    text-xs
                    md:text-sm
                    font-semibold
                    tracking-wide
                "
            >
                🚧 Website under maintenance — ongoing improvements and updates are in progress.
            </div>



            <div
                className="
                    max-w-7xl
                    mx-auto
                    px-6
                    py-5
                    flex
                    items-center
                    justify-between
                "
            >


                {/* Logo */}

                <Link
                    to="/"
                    className="
                        text-2xl
                        font-black
                        tracking-wide
                        text-white
                    "
                >
                    Steel
                    <span className="text-green-400">
                        Works
                    </span>
                </Link>




                {/* Desktop Navigation */}

                <div
                    className="
                        hidden
                        md:flex
                        items-center
                        gap-10
                    "
                >

                    {
                        links.map((link)=>(

                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({isActive}) =>
                                    `
                                    relative
                                    py-2
                                    text-sm
                                    font-medium
                                    uppercase
                                    tracking-wider
                                    transition-all
                                    duration-300

                                    ${
                                        isActive
                                        ?
                                        "text-white font-bold"
                                        :
                                        "text-gray-400 hover:text-white"
                                    }

                                    after:absolute
                                    after:left-0
                                    after:-bottom-1
                                    after:h-[2px]
                                    after:bg-green-400
                                    after:rounded-full
                                    after:transition-all
                                    after:duration-300

                                    ${
                                        isActive
                                        ?
                                        "after:w-full"
                                        :
                                        "after:w-0 hover:after:w-full"
                                    }
                                    `
                                }
                            >
                                {link.name}
                            </NavLink>

                        ))
                    }

                </div>




                {/* Mobile Button */}

                <button
                    onClick={()=>setOpen(!open)}
                    className="
                        md:hidden
                        text-white
                        hover:text-green-400
                        transition
                    "
                >

                    {
                        open
                        ?
                        <X size={28}/>
                        :
                        <Menu size={28}/>
                    }

                </button>


            </div>





            {/* Mobile Menu */}

            <AnimatePresence>

            {
                open && (

                    <motion.div

                        initial={{
                            opacity:0,
                            height:0,
                            y:-20
                        }}

                        animate={{
                            opacity:1,
                            height:"auto",
                            y:0
                        }}

                        exit={{
                            opacity:0,
                            height:0,
                            y:-20
                        }}

                        transition={{
                            duration:0.3,
                            ease:"easeInOut"
                        }}

                        className="
                            md:hidden
                            overflow-hidden
                            bg-slate-950
                            border-t
                            border-white/10
                            px-6
                            py-6
                            flex
                            flex-col
                            gap-5
                        "
                    >

                        {
                            links.map((link)=>(

                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    onClick={()=>setOpen(false)}
                                    className={({isActive}) =>
                                        `
                                        text-sm
                                        uppercase
                                        tracking-wider
                                        font-medium
                                        transition-all

                                        ${
                                            isActive
                                            ?
                                            "text-green-400 font-bold"
                                            :
                                            "text-gray-300 hover:text-white"
                                        }
                                        `
                                    }
                                >
                                    {link.name}
                                </NavLink>

                            ))
                        }

                    </motion.div>

                )
            }

            </AnimatePresence>


        </nav>

    );

}

export default Navbar;