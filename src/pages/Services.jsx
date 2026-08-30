
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";

import {
    PanelsTopLeft,
    Building2,
    Hammer,
    Ruler,
    ArrowUpRight,
} from "lucide-react";

function Services() {
    const services = [
        {
            number: "01",
            title: "Glass Installation",
            shortTitle: "Glass",
            description:
                "Professional glass installation designed to provide clean finishes, durability, and a refined appearance for residential and commercial spaces.",
            icon: PanelsTopLeft,
            image:
                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop",
        },
        {
            number: "02",
            title: "Aluminum Fabrication",
            shortTitle: "Aluminum",
            description:
                "Precision aluminum fabrication for doors, windows, frames, partitions, and other architectural applications built to match your project's requirements.",
            icon: Building2,
            image:
                "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1600&auto=format&fit=crop",
        },
        {
            number: "03",
            title: "Steel Fabrication",
            shortTitle: "Steel",
            description:
                "Strong and reliable steel fabrication solutions for structural, commercial, and custom projects where strength, accuracy, and longevity matter.",
            icon: Hammer,
            image:
                "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1600&auto=format&fit=crop",
        },
        {
            number: "04",
            title: "Custom Design",
            shortTitle: "Custom",
            description:
                "From concept to finished product, we develop custom solutions tailored to your specifications, space, functionality, and desired aesthetic.",
            icon: Ruler,
            image:
                "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1600&auto=format&fit=crop",
        },
    ];

    return (
        <>
            <Navbar />

            {/* ========================================
                HERO
            ======================================== */}
            <section className="relative min-h-[680px] overflow-hidden bg-slate-950">

                {/* Background Image */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-cover
                        bg-center
                    "
                    style={{
                        backgroundImage:
                            "url(https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2200&auto=format&fit=crop)",
                    }}
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-slate-950/80" />

                <div className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-slate-950
                    via-slate-950/80
                    to-slate-950/20
                " />

                {/* Hero Content */}
                <div className="
                    relative
                    z-10
                    mx-auto
                    flex
                    min-h-[680px]
                    max-w-7xl
                    items-center
                    px-6
                    lg:px-8
                ">
                    <div className="max-w-5xl">

                        <div className="mb-7 flex items-center gap-4">
                            <span className="h-px w-12 bg-green-400" />

                            <span className="
                                text-sm
                                font-bold
                                uppercase
                                tracking-[0.3em]
                                text-green-400
                            ">
                                Our Expertise
                            </span>
                        </div>

                        <h1 className="
                            max-w-4xl
                            text-5xl
                            font-black
                            leading-[0.95]
                            tracking-[-0.04em]
                            text-white
                            sm:text-6xl
                            md:text-7xl
                            lg:text-8xl
                        ">
                            Built for
                            <span className="block text-green-400">
                                what matters.
                            </span>
                        </h1>

                        <p className="
                            mt-8
                            max-w-2xl
                            text-lg
                            leading-8
                            text-slate-300
                            md:text-xl
                        ">
                            Fabrication and installation services engineered
                            around quality, precision, durability, and the
                            unique requirements of every project.
                        </p>

                        <div className="mt-10 flex flex-wrap gap-4">

                            <a
                                href="#services"
                                className="
                                    group
                                    inline-flex
                                    items-center
                                    gap-3
                                    rounded-full
                                    bg-green-500
                                    px-7
                                    py-4
                                    font-bold
                                    text-slate-950
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:bg-green-400
                                "
                            >
                                Explore Services

                                <ArrowUpRight
                                    size={18}
                                    className="
                                        transition-transform
                                        duration-300
                                        group-hover:translate-x-1
                                        group-hover:-translate-y-1
                                    "
                                />
                            </a>

                            <a
                                href="/contact"
                                className="
                                    inline-flex
                                    items-center
                                    rounded-full
                                    border
                                    border-white/20
                                    bg-white/5
                                    px-7
                                    py-4
                                    font-bold
                                    text-white
                                    backdrop-blur-sm
                                    transition-all
                                    duration-300
                                    hover:border-white/40
                                    hover:bg-white/10
                                "
                            >
                                Get a Consultation
                            </a>

                        </div>
                    </div>
                </div>

                {/* Bottom Fade */}
                <div className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    h-40
                    bg-gradient-to-t
                    from-slate-50
                    to-transparent
                " />
            </section>


            {/* ========================================
                INTRO
            ======================================== */}
            <AnimatedSection>
                <section className="bg-slate-50 px-6 py-24 lg:px-8 lg:py-32">

                    <div className="mx-auto max-w-7xl">

                        <div className="
                            grid
                            gap-12
                            lg:grid-cols-[1fr_2fr]
                            lg:items-end
                        ">

                            <div>
                                <span className="
                                    text-sm
                                    font-bold
                                    uppercase
                                    tracking-[0.25em]
                                    text-green-600
                                ">
                                    What We Do
                                </span>

                                <h2 className="
                                    mt-4
                                    text-4xl
                                    font-black
                                    leading-tight
                                    tracking-tight
                                    text-slate-900
                                    md:text-5xl
                                ">
                                    Practical solutions.
                                    <span className="block text-slate-400">
                                        Quality results.
                                    </span>
                                </h2>
                            </div>

                            <p className="
                                max-w-2xl
                                text-lg
                                leading-8
                                text-slate-600
                                lg:ml-auto
                            ">
                                Every project has different requirements. Our
                                services combine skilled workmanship with
                                careful planning to deliver results that are
                                functional, durable, and built to last.
                            </p>

                        </div>

                    </div>
                </section>
            </AnimatedSection>


            {/* ========================================
                SERVICES
            ======================================== */}
            <section
                id="services"
                className="bg-slate-50 pb-24 lg:pb-32"
            >
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="space-y-8">

                        {services.map((service, index) => {
                            const Icon = service.icon;
                            const reversed = index % 2 !== 0;

                            return (
                                <AnimatedSection key={service.number}>

                                    <article className="
                                        group
                                        relative
                                        overflow-hidden
                                        rounded-3xl
                                        bg-white
                                        shadow-sm
                                        transition-shadow
                                        duration-500
                                        hover:shadow-2xl
                                    ">

                                        <div className="
                                            grid
                                            lg:grid-cols-2
                                        ">

                                            {/* Image */}
                                            <div
                                                className={`
                                                    relative
                                                    min-h-[350px]
                                                    overflow-hidden
                                                    lg:min-h-[520px]
                                                    ${reversed ? "lg:order-2" : ""}
                                                `}
                                            >
                                                <img
                                                    src={service.image}
                                                    alt={service.title}
                                                    className="
                                                        absolute
                                                        inset-0
                                                        h-full
                                                        w-full
                                                        object-cover
                                                        transition-transform
                                                        duration-700
                                                        group-hover:scale-105
                                                    "
                                                />

                                                <div className="
                                                    absolute
                                                    inset-0
                                                    bg-gradient-to-t
                                                    from-slate-950/60
                                                    via-transparent
                                                    to-transparent
                                                " />

                                                {/* Number */}
                                                <span className="
                                                    absolute
                                                    left-8
                                                    top-8
                                                    text-7xl
                                                    font-black
                                                    leading-none
                                                    text-white/20
                                                    md:text-8xl
                                                ">
                                                    {service.number}
                                                </span>

                                                {/* Image Label */}
                                                <div className="
                                                    absolute
                                                    bottom-8
                                                    left-8
                                                    flex
                                                    items-center
                                                    gap-3
                                                ">
                                                    <span className="
                                                        h-2
                                                        w-2
                                                        rounded-full
                                                        bg-green-400
                                                    " />

                                                    <span className="
                                                        text-xs
                                                        font-bold
                                                        uppercase
                                                        tracking-[0.2em]
                                                        text-white
                                                    ">
                                                        {service.shortTitle}
                                                    </span>
                                                </div>
                                            </div>


                                            {/* Content */}
                                            <div
                                                className={`
                                                    flex
                                                    flex-col
                                                    justify-center
                                                    p-8
                                                    md:p-12
                                                    lg:p-16
                                                    ${reversed ? "lg:order-1" : ""}
                                                `}
                                            >

                                                {/* Icon */}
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
                                                    duration-500
                                                    group-hover:bg-green-500
                                                    group-hover:text-slate-950
                                                ">
                                                    <Icon
                                                        size={30}
                                                        strokeWidth={1.7}
                                                    />
                                                </div>

                                                <span className="
                                                    mt-8
                                                    text-xs
                                                    font-bold
                                                    uppercase
                                                    tracking-[0.25em]
                                                    text-green-600
                                                ">
                                                    Service {service.number}
                                                </span>

                                                <h3 className="
                                                    mt-3
                                                    text-3xl
                                                    font-black
                                                    tracking-tight
                                                    text-slate-900
                                                    md:text-4xl
                                                ">
                                                    {service.title}
                                                </h3>

                                                <p className="
                                                    mt-5
                                                    max-w-xl
                                                    text-base
                                                    leading-8
                                                    text-slate-600
                                                ">
                                                    {service.description}
                                                </p>

                                                <div className="
                                                    mt-8
                                                    flex
                                                    items-center
                                                    gap-4
                                                ">
                                                    <span className="
                                                        h-px
                                                        w-12
                                                        bg-green-500
                                                        transition-all
                                                        duration-500
                                                        group-hover:w-20
                                                    " />

                                                    <span className="
                                                        text-xs
                                                        font-bold
                                                        uppercase
                                                        tracking-wider
                                                        text-slate-400
                                                    ">
                                                        Precision & Quality
                                                    </span>
                                                </div>

                                            </div>

                                        </div>

                                    </article>

                                </AnimatedSection>
                            );
                        })}

                    </div>

                </div>
            </section>


           


            <Footer />
        </>
    );
}

export default Services;

