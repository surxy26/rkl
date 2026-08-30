
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import Counter from "../components/Counter";

import { Target, Eye, ShieldCheck, Wrench } from "lucide-react";

function About() {
    return (
        <>
            <Navbar />

            {/* ================================
                HERO
            ================================= */}
            <section
                className="
                    relative
                    min-h-[650px]
                    flex
                    items-center
                    overflow-hidden
                    bg-cover
                    bg-center
                "
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2000&auto=format&fit=crop)",
                }}
            >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-slate-950/75"></div>

                {/* Gradient */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-slate-950
                        via-slate-950/80
                        to-slate-950/20
                    "
                ></div>

                {/* Content */}
                <div
                    className="
                        relative
                        z-10
                        w-full
                        max-w-7xl
                        mx-auto
                        px-6
                        lg:px-8
                    "
                >
                    <div className="max-w-4xl">

                        <div className="flex items-center gap-3 mb-5">
                            <span className="h-px w-10 bg-green-400"></span>

                            <span
                                className="
                                    text-sm
                                    font-bold
                                    uppercase
                                    tracking-[0.25em]
                                    text-green-400
                                "
                            >
                                Who We Are
                            </span>
                        </div>

                        <h1
                            className="
                                text-5xl
                                sm:text-6xl
                                lg:text-7xl
                                font-black
                                leading-[1.02]
                                tracking-tight
                                text-white
                            "
                        >
                            Built on
                            <span className="block text-green-400">
                                craftsmanship.
                            </span>
                        </h1>

                        <p
                            className="
                                mt-7
                                max-w-2xl
                                text-lg
                                md:text-xl
                                leading-relaxed
                                text-slate-300
                            "
                        >
                            GreenLine specializes in premium glass, aluminum,
                            and steel fabrication for residential, commercial,
                            and industrial projects across the Philippines.
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-slate-400">
                            <ShieldCheck
                                size={21}
                                className="text-green-400"
                            />

                            <span className="text-sm">
                                Quality materials • Skilled workmanship •
                                Reliable service
                            </span>
                        </div>

                    </div>
                </div>

                {/* Gradient into next section */}
                <div
                    className="
                        absolute
                        bottom-0
                        left-0
                        right-0
                        h-40
                        bg-gradient-to-t
                        from-slate-50
                        via-slate-50/70
                        to-transparent
                    "
                ></div>
            </section>


            {/* ================================
                STORY
            ================================= */}
            <AnimatedSection>
                <section
                    className="
                        relative
                        overflow-hidden
                        bg-slate-50
                        py-24
                        lg:py-32
                    "
                >
                    {/* Decorative background */}
                    <div
                        className="
                            pointer-events-none
                            absolute
                            -right-40
                            -top-40
                            h-96
                            w-96
                            rounded-full
                            bg-green-100/50
                            blur-3xl
                        "
                    ></div>

                    <div
                        className="
                            pointer-events-none
                            absolute
                            -left-40
                            -bottom-40
                            h-96
                            w-96
                            rounded-full
                            bg-slate-200/70
                            blur-3xl
                        "
                    ></div>

                    <div
                        className="
                            relative
                            z-10
                            max-w-7xl
                            mx-auto
                            px-6
                            lg:px-8
                        "
                    >
                        <div
                            className="
                                grid
                                lg:grid-cols-2
                                gap-12
                                lg:gap-20
                                items-center
                            "
                        >

                            {/* Image */}
                            <div className="relative">

                                <div
                                    className="
                                        absolute
                                        -bottom-5
                                        -left-5
                                        w-28
                                        h-28
                                        rounded-3xl
                                        bg-green-100
                                    "
                                ></div>

                                <div
                                    className="
                                        relative
                                        overflow-hidden
                                        rounded-[2rem]
                                        shadow-2xl
                                    "
                                >
                                    <img
                                        src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1600&auto=format&fit=crop"
                                        alt="GreenLine team"
                                        className="
                                            w-full
                                            h-[350px]
                                            sm:h-[450px]
                                            lg:h-[540px]
                                            object-cover
                                            transition-transform
                                            duration-700
                                            hover:scale-105
                                        "
                                    />

                                    <div
                                        className="
                                            absolute
                                            inset-0
                                            bg-gradient-to-t
                                            from-slate-950/50
                                            to-transparent
                                        "
                                    ></div>

                                    <div
                                        className="
                                            absolute
                                            bottom-7
                                            left-7
                                            rounded-full
                                            bg-slate-950/60
                                            border
                                            border-white/20
                                            px-5
                                            py-3
                                            backdrop-blur-md
                                        "
                                    >
                                        <span
                                            className="
                                                text-xs
                                                font-bold
                                                uppercase
                                                tracking-[0.2em]
                                                text-white
                                            "
                                        >
                                            Our Craft
                                        </span>
                                    </div>
                                </div>

                            </div>


                            {/* Text */}
                            <div>

                                <div className="flex items-center gap-3 mb-5">
                                    <span className="h-px w-8 bg-green-500"></span>

                                    <span
                                        className="
                                            text-sm
                                            font-bold
                                            uppercase
                                            tracking-[0.2em]
                                            text-green-600
                                        "
                                    >
                                        Our Story
                                    </span>
                                </div>

                                <h2
                                    className="
                                        text-4xl
                                        md:text-5xl
                                        font-black
                                        leading-tight
                                        tracking-tight
                                        text-slate-900
                                    "
                                >
                                    Craftsmanship
                                    <span className="block text-slate-400">
                                        built to last.
                                    </span>
                                </h2>

                                <p
                                    className="
                                        mt-7
                                        text-lg
                                        leading-8
                                        text-slate-600
                                    "
                                >
                                    GreenLine delivers premium glass,
                                    aluminum, and steel fabrication solutions
                                    using quality materials, experienced
                                    craftsmen, and modern installation
                                    techniques.
                                </p>

                                <p
                                    className="
                                        mt-5
                                        text-lg
                                        leading-8
                                        text-slate-600
                                    "
                                >
                                    Our commitment is simple: excellent
                                    workmanship, reliable service, and
                                    projects completed with precision,
                                    safety, and attention to detail.
                                </p>


                                {/* Values */}
                                <div
                                    className="
                                        mt-9
                                        grid
                                        sm:grid-cols-2
                                        gap-5
                                    "
                                >

                                    <div
                                        className="
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            p-5
                                            shadow-sm
                                        "
                                    >
                                        <Wrench
                                            size={25}
                                            className="text-green-600"
                                        />

                                        <h3 className="
                                            mt-4
                                            font-bold
                                            text-slate-900
                                        ">
                                            Skilled Work
                                        </h3>

                                        <p className="
                                            mt-2
                                            text-sm
                                            leading-6
                                            text-slate-500
                                        ">
                                            Careful workmanship from
                                            fabrication to installation.
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            p-5
                                            shadow-sm
                                        "
                                    >
                                        <ShieldCheck
                                            size={25}
                                            className="text-green-600"
                                        />

                                        <h3 className="
                                            mt-4
                                            font-bold
                                            text-slate-900
                                        ">
                                            Reliable Quality
                                        </h3>

                                        <p className="
                                            mt-2
                                            text-sm
                                            leading-6
                                            text-slate-500
                                        ">
                                            Quality materials and dependable
                                            project execution.
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>
                    </div>
                </section>
            </AnimatedSection>


            {/* ================================
                STATISTICS
            ================================= */}
            <section
                className="
                    relative
                    overflow-hidden
                    bg-slate-950
                    py-20
                    lg:py-24
                "
            >
                <div
                    className="
                        absolute
                        left-1/2
                        top-0
                        h-80
                        w-[500px]
                        -translate-x-1/2
                        rounded-full
                        bg-green-500/10
                        blur-3xl
                    "
                ></div>

                <div
                    className="
                        relative
                        z-10
                        max-w-6xl
                        mx-auto
                        px-6
                        lg:px-8
                    "
                >
                    <div
                        className="
                            grid
                            grid-cols-2
                            md:grid-cols-4
                            gap-y-12
                            md:gap-0
                            text-center
                        "
                    >
                        <Counter end={500} label="Projects" />
                        <Counter end={15} label="Years" />
                        <Counter end={1200} label="Clients" />
                        <Counter end={50} label="Employees" />
                    </div>
                </div>
            </section>


            {/* ================================
                MISSION & VISION
            ================================= */}
            <AnimatedSection>
                <section
                    className="
                        relative
                        overflow-hidden
                        bg-slate-50
                        py-24
                        lg:py-32
                    "
                >
                    <div
                        className="
                            max-w-7xl
                            mx-auto
                            px-6
                            lg:px-8
                        "
                    >

                        {/* Heading */}
                        <div className="
                            max-w-3xl
                            mx-auto
                            text-center
                            mb-14
                        ">

                            <div className="
                                flex
                                items-center
                                justify-center
                                gap-3
                                mb-5
                            ">
                                <span className="
                                    h-px
                                    w-8
                                    bg-green-500
                                "></span>

                                <span className="
                                    text-sm
                                    font-bold
                                    uppercase
                                    tracking-[0.2em]
                                    text-green-600
                                ">
                                    Our Purpose
                                </span>

                                <span className="
                                    h-px
                                    w-8
                                    bg-green-500
                                "></span>
                            </div>

                            <h2
                                className="
                                    text-4xl
                                    md:text-5xl
                                    font-black
                                    tracking-tight
                                    text-slate-900
                                "
                            >
                                What drives us.
                            </h2>

                            <p
                                className="
                                    mt-5
                                    text-lg
                                    leading-8
                                    text-slate-600
                                "
                            >
                                The principles that guide every project,
                                installation, and customer relationship.
                            </p>

                        </div>


                        {/* Cards */}
                        <div
                            className="
                                grid
                                md:grid-cols-2
                                gap-7
                            "
                        >

                            {/* Mission */}
                            <div
                                className="
                                    group
                                    relative
                                    overflow-hidden
                                    rounded-3xl
                                    bg-white
                                    border
                                    border-slate-200
                                    p-8
                                    md:p-10
                                    shadow-sm
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:shadow-xl
                                "
                            >
                                <div
                                    className="
                                        absolute
                                        -right-20
                                        -top-20
                                        h-56
                                        w-56
                                        rounded-full
                                        bg-green-100/60
                                        blur-3xl
                                    "
                                ></div>

                                <div className="relative z-10">

                                    <div className="
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-slate-950
                                        text-green-400
                                        transition-all
                                        duration-300
                                        group-hover:bg-green-500
                                        group-hover:text-slate-950
                                    ">
                                        <Target
                                            size={30}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    <p className="
                                        mt-7
                                        text-xs
                                        font-bold
                                        uppercase
                                        tracking-[0.2em]
                                        text-green-600
                                    ">
                                        Our Mission
                                    </p>

                                    <h3 className="
                                        mt-2
                                        text-3xl
                                        font-black
                                        text-slate-900
                                    ">
                                        Built around excellence.
                                    </h3>

                                    <p className="
                                        mt-5
                                        text-lg
                                        leading-8
                                        text-slate-600
                                    ">
                                        To provide innovative, durable, and
                                        high-quality fabrication solutions
                                        while maintaining exceptional
                                        customer service, integrity, and
                                        long-term value for our clients.
                                    </p>

                                </div>
                            </div>


                            {/* Vision */}
                            <div
                                className="
                                    group
                                    relative
                                    overflow-hidden
                                    rounded-3xl
                                    bg-slate-950
                                    p-8
                                    md:p-10
                                    shadow-xl
                                "
                            >
                                <div
                                    className="
                                        absolute
                                        -right-20
                                        -top-20
                                        h-64
                                        w-64
                                        rounded-full
                                        bg-green-500/10
                                        blur-3xl
                                    "
                                ></div>

                                <div className="relative z-10">

                                    <div className="
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        bg-green-500
                                        text-slate-950
                                    ">
                                        <Eye
                                            size={30}
                                            strokeWidth={1.7}
                                        />
                                    </div>

                                    <p className="
                                        mt-7
                                        text-xs
                                        font-bold
                                        uppercase
                                        tracking-[0.2em]
                                        text-green-400
                                    ">
                                        Our Vision
                                    </p>

                                    <h3 className="
                                        mt-2
                                        text-3xl
                                        font-black
                                        text-white
                                    ">
                                        A trusted name nationwide.
                                    </h3>

                                    <p className="
                                        mt-5
                                        text-lg
                                        leading-8
                                        text-slate-300
                                    ">
                                        To become one of the Philippines'
                                        most trusted providers of glass,
                                        aluminum, and steel works, recognized
                                        for quality, innovation, and
                                        dependable service nationwide.
                                    </p>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </AnimatedSection>

            <Footer />
        </>
    );
}

export default About;

