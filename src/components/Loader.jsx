import { motion } from "framer-motion";

function Loader() {
    return (
        <div className="fixed inset-0 bg-white flex items-center justify-center z-[9999]">

            <motion.div

                animate={{
                    rotate: 360
                }}

                transition={{
                    repeat: Infinity,
                    duration: 2,
                    ease: "linear"
                }}

                className="w-20 h-20 rounded-full border-4 border-green-700 border-t-transparent"

            />

        </div>
    );
}

export default Loader;