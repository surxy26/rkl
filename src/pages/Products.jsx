import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import AnimatedSection from "../components/AnimatedSection";

import products from "../data/products";

function Products() {
    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section
                className="pt-36 pb-24 text-white bg-cover bg-center relative"
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1600&auto=format&fit=crop)",
                }}
            >

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/65"></div>

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-6">

                    <h1 className="text-5xl md:text-6xl font-black leading-tight">
                        Our Products
                    </h1>

                    <p className="mt-5 max-w-2xl text-lg md:text-xl text-green-100 leading-relaxed">
                        Premium Glass, Aluminum, and Steel products designed for
                        durability, safety, and modern architectural excellence.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">

                        <a
                            href="#product-list"
                            className="bg-green-500 hover:bg-green-400 text-black font-semibold px-6 py-3 rounded-full transition"
                        >
                            Browse Products
                        </a>

                        <a
                            href="/contact"
                            className="border border-white/30 hover:border-white hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-full transition"
                        >
                            Request a Quote
                        </a>

                    </div>

                </div>

            </section>

            {/* Products Grid */}
            <AnimatedSection className="py-20 bg-slate-50">

                <div
                    id="product-list"
                    className="max-w-7xl mx-auto px-6"
                >

                    <div className="text-center mb-14">

                        <h2 className="text-3xl md:text-4xl font-black text-slate-900">
                            Featured Products
                        </h2>

                        <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                            Explore our range of high-quality steel, aluminum, and
                            glass solutions for residential, commercial, and industrial
                            projects.
                        </p>

                    </div>

                    <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">

                        {products.map((product) => (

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