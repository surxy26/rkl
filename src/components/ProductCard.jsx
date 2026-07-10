import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ProductCard({product}){

return(

<motion.div

whileHover={{
y:-10,
scale:1.02
}}

className="bg-white rounded-3xl overflow-hidden shadow-lg group"

>

<div className="overflow-hidden">

<img

src={product.image}

className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"

/>

</div>

<div className="p-6">

<h2 className="text-2xl font-bold">

{product.name}

</h2>

<p className="text-green-700 mt-2">

{product.category}

</p>

<p className="mt-4 text-gray-500">

{product.description}

</p>

<Link

to={`/products/${product.id}`}

className="inline-block mt-6 text-green-700 font-semibold"

>

View Details →

</Link>

</div>

</motion.div>

)

}

export default ProductCard;