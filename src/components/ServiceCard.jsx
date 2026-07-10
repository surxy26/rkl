import { motion } from "framer-motion";

function ServiceCard({service}){

return(

<motion.div

whileHover={{
y:-10,
scale:1.05
}}

className="bg-white rounded-3xl p-10 shadow-lg text-center"

>

<div className="text-6xl">

{service.icon}

</div>

<h2 className="mt-6 text-2xl font-bold">

{service.title}

</h2>

</motion.div>

)

}

export default ServiceCard;