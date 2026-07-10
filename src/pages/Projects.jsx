import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";
import AnimatedSection from "../components/AnimatedSection";

import projects from "../data/projects";

function Projects() {

    return (

        <>

            <Navbar />

            <section className="pt-36 pb-20 bg-green-800 text-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-6xl font-black">

                        Projects

                    </h1>

                    <p className="mt-5 text-green-100">

                        Completed residential and commercial projects.

                    </p>

                </div>

            </section>

            <AnimatedSection className="py-20">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid lg:grid-cols-3 gap-8">

                        {projects.map(project => (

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