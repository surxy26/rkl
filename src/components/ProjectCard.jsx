import { motion } from "framer-motion";

function ProjectCard({project}){

return(

<motion.div

whileHover={{
scale:1.02
}}

className="relative overflow-hidden rounded-3xl"

>

<img

src={project.image}

className="h-[420px] w-full object-cover transition duration-700 hover:scale-110"

/>

<div className="absolute inset-0 bg-black/50 flex items-end p-8">

<div>

<h2 className="text-white text-3xl font-bold">

{project.title}

</h2>

<p className="text-green-300">

{project.location}

</p>

</div>

</div>

</motion.div>

)

}

export default ProjectCard;