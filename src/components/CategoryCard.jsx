import { motion } from "framer-motion";

function CategoryCard({ title, image }) {
    return (
        <motion.div
            whileHover={{
                y: -8,
                scale: 1.03,
            }}
            transition={{
                duration: .3
            }}
            className="relative rounded-3xl overflow-hidden shadow-xl group cursor-pointer"
        >
            <img
                src={image}
                alt={title}
                className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">

                <h2 className="text-white text-3xl font-bold p-8">

                    {title}

                </h2>

            </div>

        </motion.div>
    );
}

export default CategoryCard;