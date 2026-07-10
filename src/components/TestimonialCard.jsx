import { motion } from "framer-motion";
import { Quote } from "lucide-react";

function TestimonialCard({ testimonial }) {
    return (
        <motion.div

            whileHover={{
                y: -10,
                scale: 1.02
            }}

            className="bg-white rounded-3xl shadow-lg p-8"

        >

            <Quote
                className="text-green-600"
                size={40}
            />

            <p className="mt-6 text-gray-600 leading-8">

                "{testimonial.message}"

            </p>

            <div className="mt-8">

                <h3 className="font-bold text-xl">

                    {testimonial.name}

                </h3>

                <p className="text-gray-500">

                    {testimonial.company}

                </p>

            </div>

        </motion.div>
    );
}

export default TestimonialCard;