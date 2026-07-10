import { motion } from "framer-motion";
import AnimatedButton from "./AnimatedButton";

function Hero() {

    return (

        <section className="
            relative
            min-h-screen
            overflow-hidden
        ">


            <motion.img

                src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1600"

                className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                "

                animate={{
                    scale: 1.08
                }}

                transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse"
                }}

            />


            <div className="
                absolute
                inset-0
                bg-black/60
            "/>



            <div className="
                relative
                max-w-7xl
                mx-auto
                min-h-screen
                flex
                items-center
                px-4
                md:px-6
            ">


                <div className="max-w-3xl">


                    {/* Label */}

                    <motion.p

                        initial={{
                            opacity:0,
                            y:30
                        }}

                        animate={{
                            opacity:1,
                            y:0
                        }}

                        transition={{
                            duration:.5
                        }}

                        className="
                            uppercase
                            tracking-[4px]
                            md:tracking-[6px]
                            text-green-400
                            text-sm
                            md:text-base
                            font-semibold
                        "

                    >

                        Premium Fabrication

                    </motion.p>




                    {/* Title */}

                    <motion.h1

                        initial={{
                            opacity:0,
                            y:50
                        }}

                        animate={{
                            opacity:1,
                            y:0
                        }}

                        transition={{
                            delay:.2
                        }}

                        className="
                            text-5xl
                            sm:text-6xl
                            md:text-7xl
                            font-black
                            text-white
                            mt-6
                            leading-[1.05]
                        "

                    >

                        Glass
                        <br/>

                        Aluminum
                        <br/>

                        Steel Works

                    </motion.h1>





                    {/* Description */}

                    <motion.p

                        initial={{
                            opacity:0
                        }}

                        animate={{
                            opacity:1
                        }}

                        transition={{
                            delay:.6
                        }}

                        className="
                            text-gray-300
                            text-lg
                            md:text-xl
                            mt-8
                            max-w-xl
                            leading-relaxed
                        "

                    >

                        Modern solutions for residential,
                        commercial and industrial construction.

                    </motion.p>





                    {/* Buttons */}

                    <motion.div

                        initial={{
                            opacity:0,
                            y:20
                        }}

                        animate={{
                            opacity:1,
                            y:0
                        }}

                        transition={{
                            delay:.8
                        }}

                        className="
                            mt-10
                            flex
                            flex-col
                            sm:flex-row
                            gap-5
                        "

                    >


                        <AnimatedButton
                            text="View Projects"
                        />



                        <AnimatedButton

                            text="Get Quote"

                            className="
                                bg-green-900
                                hover:bg-green-700
                            "

                        />


                    </motion.div>



                </div>


            </div>





            {/* Scroll Indicator */}

            <motion.div

                animate={{
                    y:[0,15,0]
                }}

                transition={{
                    repeat:Infinity,
                    duration:2
                }}

                className="
                    absolute
                    bottom-10
                    left-1/2
                    -translate-x-1/2
                "

            >

                <div className="
                    w-7
                    h-12
                    border-2
                    border-white
                    rounded-full
                    flex
                    justify-center
                ">

                    <div className="
                        w-2
                        h-2
                        bg-white
                        rounded-full
                        mt-2
                    "/>

                </div>

            </motion.div>


        </section>

    );

}

export default Hero;