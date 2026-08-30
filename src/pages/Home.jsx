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
                <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
                    <h2
                        className="
                            text-3xl
                            md:text-5xl
                            font-black
                            text-center
                        "
                    >
                        Featured Products
                    </h2>

                    <p
                        className="
                            text-center
                            text-gray-500
                            mt-4
                            text-sm
                            md:text-base
                        "
                    >
                        High-quality glass, aluminum and steel solutions.
                    </p>

                    <div
                        className="
                            grid
                            grid-cols-1
                            md:grid-cols-2
                            lg:grid-cols-4
                            gap-8
                            mt-12
                            md:mt-16
                        "
                    >
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                            />
                        ))}
                    </div>
                </div>
            </AnimatedSection>

           {/* Services */}
<AnimatedSection className="bg-green-50 py-16 md:py-28">
    <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-2xl mb-12 md:mb-16">
            <p className="text-green-700 font-bold uppercase tracking-[0.2em] text-sm mb-3">
                What We Do
            </p>

            <h2 className="text-3xl md:text-5xl font-black leading-tight">
                Our Services
            </h2>

            <p className="text-gray-600 mt-4 text-sm md:text-base leading-relaxed">
                From design and fabrication to installation, we provide
                reliable solutions built with quality materials and expert
                craftsmanship.
            </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {services.map((service, index) => (
                <div
                    key={service.id}
                    className={`
                        group
                        relative
                        overflow-hidden
                        rounded-3xl
                        bg-white
                        border
                        border-green-100
                        p-8
                        md:p-10
                        transition-all
                        duration-300
                        hover:-translate-y-1
                        hover:shadow-xl
                        ${index === 0 ? "lg:row-span-2" : ""}
                    `}
                >
                    {/* Background Number */}
                    <span
                        className="
                            absolute
                            -right-4
                            -top-8
                            text-[120px]
                            md:text-[160px]
                            font-black
                            text-green-50
                            leading-none
                            select-none
                            transition-all
                            duration-300
                            group-hover:text-green-100
                        "
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col">

                        {/* Number */}
                        <div
                            className="
                                w-12
                                h-12
                                rounded-full
                                bg-green-700
                                text-white
                                flex
                                items-center
                                justify-center
                                font-bold
                                text-sm
                                mb-8
                                transition-transform
                                duration-300
                                group-hover:scale-110
                            "
                        >
                            {String(index + 1).padStart(2, "0")}
                        </div>

                        {/* Service Name */}
                        <h3
                            className="
                                text-2xl
                                md:text-3xl
                                font-black
                                text-gray-900
                                mb-4
                            "
                        >
                            {service.title}
                        </h3>

                        {/* Description */}
                        <p
                            className="
                                text-gray-500
                                text-sm
                                md:text-base
                                leading-relaxed
                                max-w-xl
                            "
                        >
                            {service.description}
                        </p>

                        {/* Bottom Arrow */}
                        <div
                            className="
                                mt-auto
                                pt-10
                                flex
                                items-center
                                gap-3
                                text-green-700
                                font-bold
                                text-sm
                            "
                        >
                            <span>
                                Learn More
                            </span>

                            <span
                                className="
                                    transition-transform
                                    duration-300
                                    group-hover:translate-x-2
                                "
                            >
                                →
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
</AnimatedSection>
{/* Projects */}
<AnimatedSection className="py-16 md:py-28 bg-white">
    <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
            <div className="max-w-2xl">
                <p className="text-green-700 font-bold uppercase tracking-[0.2em] text-sm mb-3">
                    Our Work
                </p>

                <h2 className="text-3xl md:text-5xl font-black leading-tight">
                    Recent Projects
                </h2>

                <p className="text-gray-500 mt-4 text-sm md:text-base leading-relaxed">
                    Explore some of our latest projects, showcasing our
                    craftsmanship, attention to detail, and commitment to quality.
                </p>
            </div>

            <button
                className="
                    self-start
                    md:self-auto
                    flex
                    items-center
                    gap-3
                    px-6
                    py-3
                    rounded-full
                    bg-gray-900
                    text-white
                    font-bold
                    text-sm
                    transition-all
                    duration-300
                    hover:bg-green-700
                    hover:gap-4
                "
            >
                View All Projects
                <span>→</span>
            </button>
        </div>

        {/* Project Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {projects.map((project, index) => (
                <div
                    key={project.id}
                    className={`
                        group
                        relative
                        overflow-hidden
                        rounded-3xl
                        bg-gray-100
                        min-h-[360px]
                        md:min-h-[440px]
                        ${
                            index === 0
                                ? "lg:col-span-7"
                                : "lg:col-span-5"
                        }
                    `}
                >
                    {/* Project Image */}
                    <img
                        src={project.image}
                        alt={project.title}
                        className="
                            absolute
                            inset-0
                            w-full
                            h-full
                            object-cover
                            transition-transform
                            duration-700
                            group-hover:scale-105
                        "
                    />

                    {/* Dark Gradient */}
                    <div
                        className="
                            absolute
                            inset-0
                            bg-gradient-to-t
                            from-black/80
                            via-black/20
                            to-transparent
                        "
                    />

                    {/* Project Number */}
                    <div
                        className="
                            absolute
                            top-6
                            right-6
                            w-11
                            h-11
                            rounded-full
                            bg-white/90
                            backdrop-blur-sm
                            flex
                            items-center
                            justify-center
                            font-black
                            text-gray-900
                            text-sm
                        "
                    >
                        {String(index + 1).padStart(2, "0")}
                    </div>

                    {/* Project Info */}
                    <div
                        className="
                            absolute
                            left-6
                            right-6
                            bottom-6
                            md:left-8
                            md:right-8
                            md:bottom-8
                            text-white
                        "
                    >
                        <p className="text-sm text-white/70 uppercase tracking-widest mb-2">
                            Featured Project
                        </p>

                        <h3
                            className="
                                text-2xl
                                md:text-3xl
                                font-black
                                mb-2
                            "
                        >
                            {project.title}
                        </h3>

                        <p className="text-sm text-white/80 max-w-lg line-clamp-2">
                            {project.description}
                        </p>

                        {/* Arrow */}
                        <div
                            className="
                                mt-5
                                flex
                                items-center
                                gap-2
                                font-bold
                                text-sm
                                transition-all
                                duration-300
                                group-hover:gap-4
                            "
                        >
                            View Project
                            <span>→</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
</AnimatedSection>

            {/* Statistics */}
            <AnimatedSection
                className="
                    bg-slate-900
                    text-white
                    py-16
                    md:py-28
                "
            >
                <div
                    className="
                        w-full
                        max-w-[1200px]
                        mx-auto
                        px-6
                        lg:px-8
                        grid
                        grid-cols-2
                        md:grid-cols-4
                        gap-10
                        text-center
                    "
                >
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
                <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-8">
                    <h2
                        className="
                            text-3xl
                            md:text-5xl
                            font-black
                            text-center
                        "
                    >
                        What Clients Say
                    </h2>

                    <div
                        className="
                            grid
                            grid-cols-1
                            lg:grid-cols-3
                            gap-8
                            mt-12
                            md:mt-16
                        "
                    >
                        {testimonials.map((item) => (
                            <TestimonialCard
                                key={item.id}
                                testimonial={item}
                            />
                        ))}
                    </div>
                </div>
            </AnimatedSection>

            {/* CTA */}
            <div
                className="
                    w-full
                    max-w-[1440px]
                    mx-auto
                    px-6
                    lg:px-8
                    mb-16
                    md:mb-28
                "
            >
                <CTA />
            </div>

            <Footer />
        </>
    );
}

export default Home;