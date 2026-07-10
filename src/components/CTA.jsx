import AnimatedButton from "./AnimatedButton";

function CTA() {

    return (

        <section className="bg-green-700 rounded-3xl text-white py-20 px-8">

            <div className="max-w-5xl mx-auto text-center">

                <h2 className="text-5xl font-bold">

                    Let's Build Your Next Project

                </h2>

                <p className="mt-6 text-lg text-green-100">

                    High-quality Glass, Aluminum and Steel fabrication
                    tailored to your residential and commercial needs.

                </p>

                <div className="mt-10 flex justify-center">

                    <AnimatedButton
                        text="Request a Quote"
                        className="bg-green-900 text-green-700 hover:bg-gray-600"
                    />

                </div>

            </div>

        </section>

    );

}

export default CTA;