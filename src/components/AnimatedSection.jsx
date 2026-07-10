import { motion } from "framer-motion";
import { fadeUp } from "../animations/fade";

function AnimatedSection({
    children,
    className = ""
}) {
    return (
        <motion.section
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{
                once: true,
                amount: .2
            }}
            className={className}
        >
            {children}
        </motion.section>
    );
}

export default AnimatedSection;