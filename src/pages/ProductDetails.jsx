import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedButton from "../components/AnimatedButton";

import products from "../data/products";

function ProductDetails() {

    const { id } = useParams();

    const product = products.find(
        item => item.id === Number(id)
    );

    if (!product) {

        return (

            <>
                <Navbar />

                <div className="h-screen flex justify-center items-center">

                    <h1 className="text-4xl font-bold">

                        Product Not Found

                    </h1>

                </div>

            </>

        );

    }

    return (

        <>

            <Navbar />

            <section className="pt-40 pb-20">

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">

                    <img

                        src={product.image}

                        className="rounded-3xl shadow-xl"

                    />

                    <div>

                        <p className="uppercase text-green-700 tracking-[5px]">

                            {product.category}

                        </p>

                        <h1 className="text-6xl font-black mt-5">

                            {product.name}

                        </h1>

                        <p className="mt-8 text-gray-600 text-lg leading-9">

                            {product.description}

                        </p>

                        <div className="mt-10">

                            <AnimatedButton

                                text="Request a Quote"

                            />

                        </div>

                    </div>

                </div>

            </section>

            <Footer />

        </>

    );

}

export default ProductDetails;