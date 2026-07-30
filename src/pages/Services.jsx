import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import AnimatedSection from "../components/AnimatedSection";

import services from "../data/services";

function Services() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section
                className="pt-36 pb-24 text-white bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=1600&auto=format&fit=crop)",
                }}
            >

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/65"></div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-6">

                    <h1 className="text-5xl md:text-6xl font-black leading-tight">
                        Our Services
                    </h1>

                    <p className="mt-5 max-w-2xl text-lg md:text-xl text-gray-200 leading-relaxed">
                        Professional fabrication, installation, and finishing services
                        for steel, aluminum, and glass projects with precision and
                        reliability.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">

                        <a
                            href="#service-list"
                            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full transition"
                        >
                            Explore Services
                        </a>

                        <a
                            href="/contact"
                            className="border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-full transition"
                        >
                            Get Consultation
                        </a>

                    </div>

                </div>

            </section>

            {/* Services Grid */}
            <AnimatedSection className="py-20 bg-slate-50">

                <div
                    id="service-list"
                    className="max-w-7xl mx-auto px-6"
                >

                    <div className="text-center mb-14">

                        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                            What We Offer
                        </h2>

                        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                            From custom fabrication to on-site installation, we deliver
                            high-quality workmanship for residential, commercial, and
                            industrial applications.
                        </p>

                    </div>

                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

                        {services.map((service) => (

                            <ServiceCard
                                key={service.id}
                                service={service}
                            />

                        ))}

                    </div>

                </div>

            </AnimatedSection>

            <Footer />
        </>
    );
}

export default Services;