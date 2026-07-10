import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedSection from "../components/AnimatedSection";
import Counter from "../components/Counter";

function About() {
    return (
        <>
            <Navbar />

            <section className="pt-36 pb-20 bg-green-700 text-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-6xl font-black">

                        About Us

                    </h1>

                    <p className="mt-6 text-xl text-green-100 max-w-3xl">

                        We specialize in premium glass, aluminum and steel
                        fabrication for residential, commercial and industrial
                        projects.

                    </p>

                </div>

            </section>

            <AnimatedSection className="py-24">

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    <img
                        src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200"
                        className="rounded-3xl shadow-xl"
                    />

                    <div>

                        <h2 className="text-5xl font-black">

                            Craftsmanship Built To Last

                        </h2>

                        <p className="mt-8 text-gray-600 leading-9">

                            GreenLine has been delivering premium glass,
                            aluminum and steel fabrication solutions using
                            quality materials, experienced craftsmen and
                            modern installation techniques.

                        </p>

                        <p className="mt-6 text-gray-600 leading-9">

                            Our commitment is simple: excellent workmanship,
                            reliable service and projects completed with
                            precision.

                        </p>

                    </div>

                </div>

            </AnimatedSection>

            <section className="bg-slate-900 text-white py-24">

                <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">

                    <Counter end={500} label="Projects" />

                    <Counter end={15} label="Years" />

                    <Counter end={1200} label="Clients" />

                    <Counter end={50} label="Employees" />

                </div>

            </section>

            <AnimatedSection className="py-24">

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

                    <div className="bg-white rounded-3xl shadow-lg p-10">

                        <h2 className="text-3xl font-bold text-green-700">

                            Mission

                        </h2>

                        <p className="mt-6 text-gray-600 leading-8">

                            To provide innovative, durable and high-quality
                            fabrication solutions while maintaining exceptional
                            customer service.

                        </p>

                    </div>

                    <div className="bg-white rounded-3xl shadow-lg p-10">

                        <h2 className="text-3xl font-bold text-green-700">

                            Vision

                        </h2>

                        <p className="mt-6 text-gray-600 leading-8">

                            To become one of the Philippines' most trusted
                            providers of glass, aluminum and steel works.

                        </p>

                    </div>

                </div>

            </AnimatedSection>

            <Footer />

        </>
    );
}

export default About;