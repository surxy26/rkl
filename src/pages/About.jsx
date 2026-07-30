import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import Counter from "../components/Counter";

function About() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section
                className="pt-32 md:pt-40 pb-20 md:pb-24 text-white bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop)",
                }}
            >

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/65"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
                        About Us
                    </h1>

                    <p className="mt-5 text-base sm:text-lg md:text-xl text-green-100 max-w-3xl leading-relaxed">
                        We specialize in premium glass, aluminum, and steel
                        fabrication for residential, commercial, and industrial
                        projects across the Philippines.
                    </p>

                </div>

            </section>

            {/* Story Section */}
            <AnimatedSection className="py-16 md:py-24 bg-white">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">

                    <div className="order-1 lg:order-none">

                        <img
                            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
                            alt="Steel and glass fabrication"
                            className="w-full h-[260px] sm:h-[360px] md:h-[440px] object-cover rounded-3xl shadow-xl"
                        />

                    </div>

                    <div>

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
                            Craftsmanship Built To Last
                        </h2>

                        <p className="mt-6 md:mt-8 text-gray-600 leading-8 text-sm sm:text-base md:text-lg">
                            GreenLine has been delivering premium glass,
                            aluminum, and steel fabrication solutions using
                            quality materials, experienced craftsmen, and
                            modern installation techniques.
                        </p>

                        <p className="mt-4 md:mt-6 text-gray-600 leading-8 text-sm sm:text-base md:text-lg">
                            Our commitment is simple: excellent workmanship,
                            reliable service, and projects completed with
                            precision, safety, and attention to detail.
                        </p>

                    </div>

                </div>

            </AnimatedSection>

            {/* Statistics */}
            <section className="bg-slate-900 text-white py-16 md:py-24">

                <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10 text-center">

                    <Counter end={500} label="Projects" />
                    <Counter end={15} label="Years" />
                    <Counter end={1200} label="Clients" />
                    <Counter end={50} label="Employees" />

                </div>

            </section>

            {/* Mission & Vision */}
            <AnimatedSection className="py-16 md:py-24 bg-slate-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6">

                    <div className="text-center mb-10 md:mb-14">

                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                            Our Purpose
                        </h2>

                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
                            The principles that guide every project, every
                            installation, and every customer relationship.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">

                        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 md:p-10 border border-slate-100">

                            <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold text-xl">
                                M
                            </div>

                            <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-green-700">
                                Mission
                            </h3>

                            <p className="mt-5 text-gray-600 leading-8 text-sm sm:text-base md:text-lg">
                                To provide innovative, durable, and
                                high-quality fabrication solutions while
                                maintaining exceptional customer service,
                                integrity, and long-term value for our clients.
                            </p>

                        </div>

                        <div className="bg-white rounded-3xl shadow-lg p-6 sm:p-8 md:p-10 border border-slate-100">

                            <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold text-xl">
                                V
                            </div>

                            <h3 className="mt-5 text-2xl sm:text-3xl font-bold text-green-700">
                                Vision
                            </h3>

                            <p className="mt-5 text-gray-600 leading-8 text-sm sm:text-base md:text-lg">
                                To become one of the Philippines' most trusted
                                providers of glass, aluminum, and steel works,
                                recognized for quality, innovation, and
                                dependable service nationwide.
                            </p>

                        </div>

                    </div>

                </div>

            </AnimatedSection>

            <Footer />
        </>
    );
}

export default About;