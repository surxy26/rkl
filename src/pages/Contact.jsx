import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedButton from "../components/AnimatedButton";
import AnimatedSection from "../components/AnimatedSection";

function Contact() {

    return (

        <>

            <Navbar />

            {/* Hero Section */}
            <section
                className="pt-32 md:pt-40 pb-20 md:pb-24 text-white bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop)",
                }}
            >

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/65"></div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
                        Contact Us
                    </h1>

                    <p className="mt-5 text-base sm:text-lg md:text-xl text-green-100 max-w-2xl leading-relaxed">
                        Let's discuss your next steel, aluminum, or glass project.
                        Our team is ready to provide professional guidance and reliable solutions.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">

                        <a
                            href="#contact-form"
                            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full transition"
                        >
                            Send Inquiry
                        </a>

                        <a
                            href="tel:+639123456789"
                            className="border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-full transition"
                        >
                            Call Us
                        </a>

                    </div>

                </div>

            </section>

            {/* Contact Section */}
            <AnimatedSection className="py-16 md:py-24 bg-slate-50">

                <div
                    id="contact-form"
                    className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 md:gap-16"
                >

                    {/* Left Content */}
                    <div>

                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                            Get in Touch
                        </h2>

                        <p className="mt-5 text-gray-600 leading-8 text-sm sm:text-base md:text-lg max-w-xl">
                            We'd love to hear about your upcoming project.
                            Whether you need fabrication, installation, or a custom quotation,
                            our team is here to help.
                        </p>

                        <div className="mt-10 space-y-6">

                            <div className="flex items-start gap-4">

                                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold">
                                    A
                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">
                                        Address
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        Quezon City, Philippines
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-start gap-4">

                                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold">
                                    E
                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">
                                        Email
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        sample@email.com
                                    </p>

                                </div>

                            </div>

                            <div className="flex items-start gap-4">

                                <div className="w-12 h-12 rounded-2xl bg-green-100 text-green-700 flex items-center justify-center font-bold">
                                    P
                                </div>

                                <div>

                                    <h3 className="font-bold text-slate-900">
                                        Phone
                                    </h3>

                                    <p className="text-gray-500 mt-1">
                                        +63 912 345 6789
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Contact Form */}
                    <form className="bg-white rounded-3xl shadow-xl p-6 sm:p-8 md:p-10 space-y-5 border border-slate-100">

                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Juan Dela Cruz"
                                className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Phone Number
                            </label>

                            <input
                                type="text"
                                placeholder="+63 912 345 6789"
                                className="w-full border border-slate-200 rounded-xl p-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-semibold text-slate-700 mb-2">
                                Project Details
                            </label>

                            <textarea
                                rows="6"
                                placeholder="Tell us about your project, preferred materials, dimensions, location, and timeline..."
                                className="w-full border border-slate-200 rounded-xl p-4 outline-none resize-none focus:border-green-600 focus:ring-2 focus:ring-green-100 transition"
                            />

                        </div>

                        <div className="pt-2">

                            <AnimatedButton text="Send Inquiry" />

                        </div>

                    </form>

                </div>

            </AnimatedSection>

            <Footer />

        </>

    );

}

export default Contact;