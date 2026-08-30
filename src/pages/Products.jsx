
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import AnimatedSection from "../components/AnimatedSection";

import products from "../data/products";

function Products() {
    return (
        <>
            <Navbar />

            {/* =====================================================
                HERO SECTION
            ====================================================== */}
            <section
                className="
                    relative
                    flex
                    min-h-[650px]
                    items-center
                    overflow-hidden
                    bg-cover
                    bg-center
                "
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2200&auto=format&fit=crop)",
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-950/75" />

                {/* Directional Gradient */}
                <div className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-slate-950
                    via-slate-950/75
                    to-slate-950/25
                " />

                {/* Hero Content */}
                <div className="
                    relative
                    z-10
                    mx-auto
                    flex
                    w-full
                    max-w-7xl
                    items-center
                    px-6
                    lg:px-8
                ">
                    <div className="max-w-4xl">

                        {/* Eyebrow */}
                        <div className="mb-5 flex items-center gap-3">
                            <span className="h-px w-10 bg-green-400" />

                            <span className="
                                text-sm
                                font-bold
                                uppercase
                                tracking-[0.25em]
                                text-green-400
                            ">
                                Our Collection
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="
                            text-5xl
                            font-black
                            leading-[1.02]
                            tracking-tight
                            text-white
                            sm:text-6xl
                            lg:text-7xl
                        ">
                            Products
                            <span className="block text-green-400">
                                Built to Last.
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="
                            mt-7
                            max-w-2xl
                            text-lg
                            leading-relaxed
                            text-slate-300
                            md:text-xl
                        ">
                            Premium glass, aluminum, and steel products
                            designed to combine durability, functionality,
                            and modern architectural appeal.
                        </p>

                        {/* Buttons */}
                        <div className="mt-9 flex flex-wrap gap-4">

                            <a
                                href="#product-list"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-green-500
                                    px-7
                                    py-3.5
                                    font-bold
                                    text-slate-950
                                    shadow-lg
                                    shadow-green-500/20
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:bg-green-400
                                "
                            >
                                Browse Products
                            </a>

                            <a
                                href="/contact"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    border-white/25
                                    bg-white/5
                                    px-7
                                    py-3.5
                                    font-bold
                                    text-white
                                    backdrop-blur-sm
                                    transition-all
                                    duration-300
                                    hover:-translate-y-1
                                    hover:border-white/50
                                    hover:bg-white/10
                                "
                            >
                                Request a Quote
                            </a>

                        </div>

                    </div>
                </div>

                {/* Hero → Content Gradient */}
                <div className="
                    absolute
                    bottom-0
                    left-0
                    right-0
                    h-44
                    bg-gradient-to-t
                    from-slate-50
                    via-slate-50/70
                    to-transparent
                " />

            </section>


            {/* =====================================================
                PRODUCT SECTION
            ====================================================== */}
            <AnimatedSection>
                <section
                    id="product-list"
                    className="
                        relative
                        overflow-hidden
                        bg-slate-50
                        py-24
                        lg:py-28
                    "
                >

                    {/* Background Glow */}
                    <div className="
                        pointer-events-none
                        absolute
                        -right-40
                        -top-40
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-green-100/50
                        blur-3xl
                    " />

                    <div className="
                        pointer-events-none
                        absolute
                        -bottom-40
                        -left-40
                        h-[500px]
                        w-[500px]
                        rounded-full
                        bg-slate-200/60
                        blur-3xl
                    " />

                    <div className="
                        relative
                        z-10
                        mx-auto
                        max-w-7xl
                        px-6
                        lg:px-8
                    ">

                        {/* Section Header */}
                        <div className="
                            mb-16
                            grid
                            gap-8
                            lg:grid-cols-[1fr_1fr]
                            lg:items-end
                        ">

                            <div>

                                <div className="
                                    mb-4
                                    flex
                                    items-center
                                    gap-3
                                ">
                                    <span className="h-px w-8 bg-green-500" />

                                    <span className="
                                        text-sm
                                        font-bold
                                        uppercase
                                        tracking-[0.2em]
                                        text-green-600
                                    ">
                                        Product Range
                                    </span>
                                </div>

                                <h2 className="
                                    text-4xl
                                    font-black
                                    leading-tight
                                    tracking-tight
                                    text-slate-900
                                    md:text-5xl
                                ">
                                    Designed for
                                    <span className="block text-slate-400">
                                        real projects.
                                    </span>
                                </h2>

                            </div>

                            <p className="
                                max-w-xl
                                text-lg
                                leading-8
                                text-slate-600
                                lg:ml-auto
                            ">
                                Explore our selection of glass, aluminum,
                                and steel products made for residential,
                                commercial, and industrial applications.
                            </p>

                        </div>


                        {/* Product Grid */}
                        <div className="
                            grid
                            gap-7
                            sm:grid-cols-2
                            lg:grid-cols-4
                        ">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                        </div>

                    </div>
                </section>
            </AnimatedSection>


           


            {/* Footer */}
            <Footer />
        </>
    );
}

export default Products;
