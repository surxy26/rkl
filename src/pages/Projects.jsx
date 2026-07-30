import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import AnimatedSection from "../components/AnimatedSection";

import projects from "../data/projects";

function Projects() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section
                className="pt-36 pb-24 text-white bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop)",
                }}
            >

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/65"></div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-6">

                    <h1 className="text-5xl md:text-6xl font-black leading-tight">
                        Our Projects
                    </h1>

                    <p className="mt-5 max-w-2xl text-lg md:text-xl text-green-100 leading-relaxed">
                        Completed residential and commercial projects showcasing our
                        expertise in steel, aluminum, and glass fabrication and
                        installation.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">

                        <a
                            href="#project-list"
                            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full transition"
                        >
                            View Projects
                        </a>

                        <a
                            href="/contact"
                            className="border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-full transition"
                        >
                            Start a Project
                        </a>

                    </div>

                </div>

            </section>

            {/* Projects Grid */}
            <AnimatedSection className="py-20 bg-slate-50">

                <div
                    id="project-list"
                    className="max-w-7xl mx-auto px-6"
                >

                    <div className="text-center mb-14">

                        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                            Featured Projects
                        </h2>

                        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                            Explore some of our successfully completed projects for
                            homes, offices, storefronts, and commercial buildings.
                        </p>

                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">

                        {projects.map((project) => (

                            <ProjectCard
                                key={project.id}
                                project={project}
                            />

                        ))}

                    </div>

                </div>

            </AnimatedSection>

            <Footer />
        </>
    );
}

export default Projects;