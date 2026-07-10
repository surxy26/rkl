import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function AnimatedButton({
    text,
    className = "",
    onClick
}) {
    return (
        <motion.button
            whileHover={{
                scale: 1.05,
                y: -4
            }}
            whileTap={{
                scale: 0.95
            }}
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 15
            }}
            onClick={onClick}
            className={`
                group
                bg-green-700
                hover:bg-green-800
                text-white
                px-7
                py-4
                rounded-full
                flex
                items-center
                gap-3
                shadow-lg
                transition-all
                duration-300
                ${className}
            `}
        >
            {text}

            <ArrowRight
                size={18}
                className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                "
            />
        </motion.button>
    );
}

export default AnimatedButton;