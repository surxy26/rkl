
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import AnimatedSection from "../components/AnimatedSection";

import projects from "../data/projects";

function Projects() {
    return (
        <>
            <Navbar />

            {/* =====================================================
                HERO
            ====================================================== */}
            <section
                className="
                    relative
                    flex
                    min-h-[650px]
                    items-center
                    overflow-hidden
                    bg-cover
                    bg-center
                "
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2200&auto=format&fit=crop)",
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-950/75" />

                {/* Directional Gradient */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-slate-950
                        via-slate-950/80
                        to-slate-950/20
                    "
                />

                {/* Hero Content */}
                <div
                    className="
                        relative
                        z-10
                        mx-auto
                        w-full
                        max-w-7xl
                        px-6
                        lg:px-8
                    "
                >
                    <div className="max-w-4xl">

                        {/* Eyebrow */}
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-10 bg-green-400" />

                            <span
                                className="
                                    text-sm
                                    font-bold
                                    uppercase
                                    tracking-[0.25em]
                                    text-green-400
                                "
                            >
                                Our Work
                            </span>
                        </div>

                        {/* Heading */}
                        <h1
                            className="
                                text-5xl
                                font-black
                                leading-[1.02]
                                tracking-tight
                                text-white
                                sm:text-6xl
                                lg:text-7xl
                            "
                        >
                            Projects
                            <span className="block text-green-400">
                                That Speak for Us.
                            </span>
                        </h1>

                        {/* Description */}
                        <p
                            className="
                                mt-7
                                max-w-2xl
                                text-lg
                                leading-relaxed
                                text-slate-300
                                md:text-xl
                            "
                        >
                            A collection of completed residential and
                            commercial projects showcasing our craftsmanship
                            in steel, aluminum, and glass.
                        </p>

                        {/* Buttons */}
                        <div className="mt-9 flex flex-wrap gap-4">

                            <a
                                href="#project-list"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-green-500
                                    px-7
                                    py-3.5
                                    font-bold
                                    text-slate-950
                                    shadow-lg
                                    shadow-green-500/20
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:bg-green-400
                                "
                            >
                                View Our Work
                            </a>

                            <a
                                href="/contact"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    border-white/25
                                    bg-white/5
                                    px-7
                                    py-3.5
                                    font-bold
                                    text-white
                                    backdrop-blur-sm
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:border-white/50
                                    hover:bg-white/10
                                "
                            >
                                Start a Project
                            </a>

                        </div>
                    </div>
                </div>

                {/* Hero → Content Gradient */}
                <div
                    className="
                        absolute
                        bottom-0
                        left-0
                        right-0
                        h-44
                        bg-gradient-to-t
                        from-slate-50
                        via-slate-50/70
                        to-transparent
                    "
                />
            </section>


            {/* =====================================================
                INTRO
            ====================================================== */}
            <AnimatedSection>
                <section
                    className="
                        bg-slate-50
                        px-6
                        py-24
                        lg:px-8
                        lg:py-28
                    "
                >
                    <div className="mx-auto max-w-7xl">

                        <div
                            className="
                                grid
                                gap-10
                                lg:grid-cols-2
                                lg:items-end
                            "
                        >

                            {/* Left */}
                            <div>

                                <div className="mb-4 flex items-center gap-3">
                                    <span className="h-px w-8 bg-green-500" />

                                    <span
                                        className="
                                            text-sm
                                            font-bold
                                            uppercase
                                            tracking-[0.2em]
                                            text-green-600
                                        "
                                    >
                                        Selected Work
                                    </span>
                                </div>

                                <h2
                                    className="
                                        text-4xl
                                        font-black
                                        leading-tight
                                        tracking-tight
                                        text-slate-900
                                        md:text-5xl
                                    "
                                >
                                    Built with purpose.
                                    <span
                                        className="
                                            block
                                            text-slate-400
                                        "
                                    >
                                        Finished with precision.
                                    </span>
                                </h2>

                            </div>

                            {/* Right */}
                            <div className="lg:ml-auto lg:max-w-xl">

                                <p
                                    className="
                                        text-lg
                                        leading-8
                                        text-slate-600
                                        lg:text-right
                                    "
                                >
                                    Every project represents our commitment
                                    to quality workmanship, practical
                                    solutions, and attention to detail.
                                </p>

                            </div>

                        </div>
                    </div>
                </section>
            </AnimatedSection>


            {/* =====================================================
                PROJECT GALLERY
            ====================================================== */}
            <section
                id="project-list"
                className="
                    relative
                    overflow-hidden
                    bg-slate-50
                    pb-24
                    lg:pb-32
                "
            >

                {/* Background Glow */}
                <div
                    className="
                        pointer-events-none
                        absolute
                        -right-40
                        top-0
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-green-100/40
                        blur-3xl
                    "
                />

                <div
                    className="
                        pointer-events-none
                        absolute
                        -left-40
                        bottom-0
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-slate-200/60
                        blur-3xl
                    "
                />

                <div
                    className="
                        relative
                        z-10
                        mx-auto
                        max-w-7xl
                        px-6
                        lg:px-8
                    "
                >

                    {/* Gallery Label */}
                    <div className="mb-10 flex items-center gap-4">

                        <span
                            className="
                                text-sm
                                font-bold
                                uppercase
                                tracking-[0.2em]
                                text-slate-400
                            "
                        >
                            Project Gallery
                        </span>

                        <span className="h-px flex-1 bg-slate-200" />

                    </div>


                    {/* Project Grid */}
                    <div
                        className="
                            grid
                            gap-8
                            sm:grid-cols-2
                            lg:grid-cols-3
                        "
                    >
                        {projects.map((project) => (
                            <AnimatedSection key={project.id}>
                                <ProjectCard
                                    project={project}
                                />
                            </AnimatedSection>
                        ))}
                    </div>

                </div>
            </section>



            {/* Footer */}
            <Footer />
        </>
    );
}

export default Projects;

