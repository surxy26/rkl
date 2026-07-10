import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedButton from "../components/AnimatedButton";
import AnimatedSection from "../components/AnimatedSection";

function Contact() {

    return (

        <>

            <Navbar />

            <section className="pt-36 pb-20 bg-green-700 text-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-6xl font-black">

                        Contact Us

                    </h1>

                    <p className="mt-6 text-green-100">

                        Let's discuss your next project.

                    </p>

                </div>

            </section>

            <AnimatedSection className="py-24">

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">

                    <div>

                        <h2 className="text-4xl font-bold">

                            Get in Touch

                        </h2>

                        <p className="mt-6 text-gray-600 leading-8">

                            We'd love to hear about your upcoming project.

                        </p>

                        <div className="mt-10 space-y-6">

                            <div>

                                <h3 className="font-bold">

                                    Address

                                </h3>

                                <p className="text-gray-500">

                                    Quezon City, Philippines

                                </p>

                            </div>

                            <div>

                                <h3 className="font-bold">

                                    Email

                                </h3>

                                <p className="text-gray-500">

                                    sample@email.com

                                </p>

                            </div>

                            <div>

                                <h3 className="font-bold">

                                    Phone

                                </h3>

                                <p className="text-gray-500">

                                    +63 912 345 6789

                                </p>

                            </div>

                        </div>

                    </div>

                    <form className="bg-white rounded-3xl shadow-xl p-10 space-y-6">

                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full border rounded-xl p-4 outline-none focus:border-green-600"
                        />

                        <input
                            type="email"
                            placeholder="Email Address"
                            className="w-full border rounded-xl p-4 outline-none focus:border-green-600"
                        />

                        <input
                            type="text"
                            placeholder="Phone Number"
                            className="w-full border rounded-xl p-4 outline-none focus:border-green-600"
                        />

                        <textarea
                            rows="6"
                            placeholder="Tell us about your project..."
                            className="w-full border rounded-xl p-4 outline-none resize-none focus:border-green-600"
                        />

                        <AnimatedButton text="Send Inquiry" />

                    </form>

                </div>

            </AnimatedSection>

            <Footer />

        </>

    );

}

export default Contact;