import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import ProductCard from "../components/ProductCard";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import TestimonialCard from "../components/TestimonialCard";
import Counter from "../components/Counter";
import CTA from "../components/CTA";

import products from "../data/products";
import services from "../data/services";
import projects from "../data/projects";
import testimonials from "../data/testimonials";


function Home() {

    return (

        <>

            <Navbar />

            <Hero />


            {/* Featured Products */}

            <AnimatedSection className="py-16 md:py-28">

                <div className="max-w-7xl mx-auto px-4 md:px-6">

                    <h2 className="
                        text-3xl
                        md:text-5xl
                        font-black
                        text-center
                    ">
                        Featured Products
                    </h2>


                    <p className="
                        text-center
                        text-gray-500
                        mt-4
                        text-sm
                        md:text-base
                    ">
                        High-quality glass, aluminum and steel solutions.
                    </p>


                    <div className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-4
                        gap-8
                        mt-12
                        md:mt-16
                    ">

                        {
                            products.map(product => (

                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />

                            ))
                        }

                    </div>

                </div>

            </AnimatedSection>



            {/* Services */}

            <AnimatedSection className="bg-green-50 py-16 md:py-28">

                <div className="max-w-7xl mx-auto px-4 md:px-6">


                    <h2 className="
                        text-3xl
                        md:text-5xl
                        font-black
                        text-center
                    ">
                        Our Services
                    </h2>


                    <div className="
                        grid
                        grid-cols-1
                        md:grid-cols-2
                        lg:grid-cols-4
                        gap-8
                        mt-12
                        md:mt-16
                    ">

                        {
                            services.map(service => (

                                <ServiceCard
                                    key={service.id}
                                    service={service}
                                />

                            ))
                        }

                    </div>


                </div>

            </AnimatedSection>




            {/* Projects */}

            <AnimatedSection className="py-16 md:py-28">


                <div className="max-w-7xl mx-auto px-4 md:px-6">


                    <h2 className="
                        text-3xl
                        md:text-5xl
                        font-black
                        text-center
                    ">
                        Recent Projects
                    </h2>


                    <div className="
                        grid
                        grid-cols-1
                        lg:grid-cols-3
                        gap-8
                        mt-12
                        md:mt-16
                    ">

                        {
                            projects.map(project => (

                                <ProjectCard
                                    key={project.id}
                                    project={project}
                                />

                            ))
                        }

                    </div>


                </div>


            </AnimatedSection>





            {/* Statistics */}

            <AnimatedSection className="
                bg-slate-900
                text-white
                py-16
                md:py-28
            ">


                <div className="
                    max-w-6xl
                    mx-auto
                    px-4
                    md:px-6
                    grid
                    grid-cols-2
                    md:grid-cols-4
                    gap-10
                    text-center
                ">


                    <Counter
                        end={500}
                        label="Completed Projects"
                    />


                    <Counter
                        end={15}
                        label="Years Experience"
                    />


                    <Counter
                        end={1200}
                        label="Satisfied Clients"
                    />


                    <Counter
                        end={50}
                        label="Professional Workers"
                    />


                </div>


            </AnimatedSection>





            {/* Testimonials */}

            <AnimatedSection className="py-16 md:py-28">


                <div className="max-w-7xl mx-auto px-4 md:px-6">


                    <h2 className="
                        text-3xl
                        md:text-5xl
                        font-black
                        text-center
                    ">
                        What Clients Say
                    </h2>


                    <div className="
                        grid
                        grid-cols-1
                        lg:grid-cols-3
                        gap-8
                        mt-12
                        md:mt-16
                    ">


                        {
                            testimonials.map(item => (

                                <TestimonialCard
                                    key={item.id}
                                    testimonial={item}
                                />

                            ))
                        }


                    </div>


                </div>


            </AnimatedSection>





            {/* CTA */}

            <div className="
                max-w-7xl
                mx-auto
                px-4
                md:px-6
                mb-16
                md:mb-28
            ">

                <CTA />

            </div>




            <Footer />


        </>

    );

}


export default Home;