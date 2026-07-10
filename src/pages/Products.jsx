import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import AnimatedSection from "../components/AnimatedSection";

import products from "../data/products";

function Products() {
    return (
        <>
            <Navbar />

            <section className="pt-36 pb-20 bg-green-700 text-white">

                <div className="max-w-7xl mx-auto px-6">

                    <h1 className="text-6xl font-black">

                        Products

                    </h1>

                    <p className="mt-5 text-green-100 text-lg">

                        Premium Glass, Aluminum and Steel Products.

                    </p>

                </div>

            </section>

            <AnimatedSection className="py-20">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

                        {products.map(product => (

                            <ProductCard

                                key={product.id}

                                product={product}

                            />

                        ))}

                    </div>

                </div>

            </AnimatedSection>

            <Footer />

        </>
    );
}

export default Products;