import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServiceCard from "../components/ServiceCard";
import AnimatedSection from "../components/AnimatedSection";

import services from "../data/services";

function Services() {

    return (

        <>

            <Navbar />

            <section className="pt-36 pb-20 bg-slate-900 text-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-6xl font-black">

                        Services

                    </h1>

                    <p className="mt-5 text-gray-300">

                        Professional fabrication and installation services.

                    </p>

                </div>

            </section>

            <AnimatedSection className="py-20">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

                        {services.map(service => (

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