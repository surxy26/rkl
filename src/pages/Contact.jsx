
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import AnimatedButton from "../components/AnimatedButton";
import AnimatedSection from "../components/AnimatedSection";

import {
    MapPin,
    Mail,
    Phone,
    Clock,
    ArrowRight,
} from "lucide-react";

function Contact() {
    return (
        <>
            <Navbar />

            {/* =====================================================
                HERO
            ====================================================== */}
            <section
                className="
                    relative
                    min-h-[650px]
                    flex
                    items-center
                    overflow-hidden
                    bg-cover
                    bg-center
                "
                style={{
                    backgroundImage:
                        "url(https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=2200&auto=format&fit=crop)",
                }}
            >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-slate-950/80"></div>

                {/* Gradient */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-r
                        from-slate-950
                        via-slate-950/80
                        to-slate-950/20
                    "
                ></div>

                {/* Hero Content */}
                <div
                    className="
                        relative
                        z-10
                        w-full
                        max-w-7xl
                        mx-auto
                        px-6
                        lg:px-8
                    "
                >
                    <div className="max-w-4xl">

                        {/* Eyebrow */}
                        <div className="flex items-center gap-3 mb-5">

                            <span className="
                                h-px
                                w-10
                                bg-green-400
                            "></span>

                            <span className="
                                text-sm
                                font-bold
                                uppercase
                                tracking-[0.25em]
                                text-green-400
                            ">
                                Let's Talk
                            </span>

                        </div>

                        {/* Heading */}
                        <h1
                            className="
                                text-5xl
                                sm:text-6xl
                                lg:text-7xl
                                font-black
                                leading-[1.02]
                                tracking-tight
                                text-white
                            "
                        >
                            Let's build
                            <span className="block text-green-400">
                                something solid.
                            </span>
                        </h1>

                        {/* Description */}
                        <p
                            className="
                                mt-7
                                max-w-2xl
                                text-lg
                                md:text-xl
                                leading-relaxed
                                text-slate-300
                            "
                        >
                            Tell us about your next steel, aluminum, or glass
                            project. Our team is ready to discuss your
                            requirements and provide a reliable solution.
                        </p>

                        {/* Quick Info */}
                        <div
                            className="
                                mt-9
                                flex
                                flex-wrap
                                gap-x-6
                                gap-y-3
                                text-sm
                                text-slate-400
                            "
                        >
                            <div className="flex items-center gap-2">
                                <MapPin
                                    size={17}
                                    className="text-green-400"
                                />
                                Quezon City, Philippines
                            </div>

                            <div className="flex items-center gap-2">
                                <Clock
                                    size={17}
                                    className="text-green-400"
                                />
                                Available for inquiries
                            </div>
                        </div>

                    </div>
                </div>

                {/* Bottom Gradient */}
                <div
                    className="
                        absolute
                        bottom-0
                        left-0
                        right-0
                        h-44
                        bg-gradient-to-t
                        from-slate-50
                        via-slate-50/70
                        to-transparent
                    "
                ></div>
            </section>


            {/* =====================================================
                CONTACT CONTENT
            ====================================================== */}
            <AnimatedSection>
                <section
                    id="contact-form"
                    className="
                        relative
                        overflow-hidden
                        bg-slate-50
                        py-24
                        lg:py-32
                    "
                >

                    {/* Background Glow */}
                    <div
                        className="
                            pointer-events-none
                            absolute
                            -right-40
                            -top-40
                            h-[500px]
                            w-[500px]
                            rounded-full
                            bg-green-100/50
                            blur-3xl
                        "
                    ></div>

                    <div
                        className="
                            pointer-events-none
                            absolute
                            -left-40
                            bottom-0
                            h-[400px]
                            w-[400px]
                            rounded-full
                            bg-slate-200/60
                            blur-3xl
                        "
                    ></div>


                    <div
                        className="
                            relative
                            z-10
                            max-w-7xl
                            mx-auto
                            px-6
                            lg:px-8
                        "
                    >

                        <div
                            className="
                                grid
                                lg:grid-cols-[0.8fr_1.2fr]
                                gap-12
                                lg:gap-20
                                items-start
                            "
                        >

                            {/* =================================================
                                LEFT SIDE
                            ================================================== */}
                            <div>

                                <div className="
                                    flex
                                    items-center
                                    gap-3
                                    mb-5
                                ">
                                    <span className="
                                        h-px
                                        w-8
                                        bg-green-500
                                    "></span>

                                    <span className="
                                        text-sm
                                        font-bold
                                        uppercase
                                        tracking-[0.2em]
                                        text-green-600
                                    ">
                                        Contact Us
                                    </span>
                                </div>

                                <h2
                                    className="
                                        text-4xl
                                        sm:text-5xl
                                        font-black
                                        leading-tight
                                        tracking-tight
                                        text-slate-900
                                    "
                                >
                                    Have a project
                                    <span className="
                                        block
                                        text-slate-400
                                    ">
                                        in mind?
                                    </span>
                                </h2>

                                <p
                                    className="
                                        mt-6
                                        text-lg
                                        leading-8
                                        text-slate-600
                                        max-w-lg
                                    "
                                >
                                    We'd love to hear about it. Send us your
                                    project details and our team can help you
                                    determine the right materials and
                                    approach for your needs.
                                </p>


                                {/* Contact Details */}
                                <div className="
                                    mt-10
                                    space-y-4
                                ">

                                    {/* Address */}
                                    <div
                                        className="
                                            group
                                            flex
                                            items-center
                                            gap-4
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:-translate-y-1
                                            hover:shadow-lg
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                h-12
                                                w-12
                                                shrink-0
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-green-100
                                                text-green-600
                                                transition-colors
                                                group-hover:bg-green-500
                                                group-hover:text-slate-950
                                            "
                                        >
                                            <MapPin size={22} />
                                        </div>

                                        <div>
                                            <p className="
                                                text-xs
                                                font-bold
                                                uppercase
                                                tracking-wider
                                                text-slate-400
                                            ">
                                                Address
                                            </p>

                                            <p className="
                                                mt-1
                                                font-semibold
                                                text-slate-900
                                            ">
                                                Quezon City, Philippines
                                            </p>
                                        </div>
                                    </div>


                                    {/* Email */}
                                    <div
                                        className="
                                            group
                                            flex
                                            items-center
                                            gap-4
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:-translate-y-1
                                            hover:shadow-lg
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                h-12
                                                w-12
                                                shrink-0
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-green-100
                                                text-green-600
                                                transition-colors
                                                group-hover:bg-green-500
                                                group-hover:text-slate-950
                                            "
                                        >
                                            <Mail size={22} />
                                        </div>

                                        <div>
                                            <p className="
                                                text-xs
                                                font-bold
                                                uppercase
                                                tracking-wider
                                                text-slate-400
                                            ">
                                                Email
                                            </p>

                                            <p className="
                                                mt-1
                                                font-semibold
                                                text-slate-900
                                            ">
                                                sample@email.com
                                            </p>
                                        </div>
                                    </div>


                                    {/* Phone */}
                                    <div
                                        className="
                                            group
                                            flex
                                            items-center
                                            gap-4
                                            rounded-2xl
                                            border
                                            border-slate-200
                                            bg-white
                                            p-5
                                            transition-all
                                            duration-300
                                            hover:-translate-y-1
                                            hover:shadow-lg
                                        "
                                    >
                                        <div
                                            className="
                                                flex
                                                h-12
                                                w-12
                                                shrink-0
                                                items-center
                                                justify-center
                                                rounded-xl
                                                bg-green-100
                                                text-green-600
                                                transition-colors
                                                group-hover:bg-green-500
                                                group-hover:text-slate-950
                                            "
                                        >
                                            <Phone size={22} />
                                        </div>

                                        <div>
                                            <p className="
                                                text-xs
                                                font-bold
                                                uppercase
                                                tracking-wider
                                                text-slate-400
                                            ">
                                                Phone
                                            </p>

                                            <p className="
                                                mt-1
                                                font-semibold
                                                text-slate-900
                                            ">
                                                +63 912 345 6789
                                            </p>
                                        </div>
                                    </div>

                                </div>

                            </div>


                            {/* =================================================
                                FORM
                            ================================================== */}
                            <div
                                className="
                                    relative
                                    overflow-hidden
                                    rounded-[2rem]
                                    bg-white
                                    p-6
                                    shadow-xl
                                    ring-1
                                    ring-slate-200/70
                                    sm:p-8
                                    lg:p-10
                                "
                            >

                                {/* Form Accent */}
                                <div
                                    className="
                                        absolute
                                        right-0
                                        top-0
                                        h-40
                                        w-40
                                        rounded-full
                                        bg-green-100/60
                                        blur-3xl
                                    "
                                ></div>

                                <div className="relative z-10">

                                    <div className="mb-8">

                                        <p className="
                                            text-xs
                                            font-bold
                                            uppercase
                                            tracking-[0.2em]
                                            text-green-600
                                        ">
                                            Project Inquiry
                                        </p>

                                        <h3 className="
                                            mt-2
                                            text-3xl
                                            font-black
                                            text-slate-900
                                        ">
                                            Tell us what you need.
                                        </h3>

                                        <p className="
                                            mt-2
                                            text-sm
                                            leading-6
                                            text-slate-500
                                        ">
                                            Fill out the form and we'll get
                                            back to you with the next steps.
                                        </p>

                                    </div>


                                    <form className="space-y-5">

                                        {/* Name */}
                                        <div>
                                            <label
                                                className="
                                                    mb-2
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-slate-700
                                                "
                                            >
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                placeholder="Juan Dela Cruz"
                                                className="
                                                    w-full
                                                    rounded-xl
                                                    border
                                                    border-slate-200
                                                    bg-slate-50
                                                    px-4
                                                    py-3.5
                                                    text-slate-900
                                                    outline-none
                                                    transition
                                                    placeholder:text-slate-400
                                                    focus:border-green-500
                                                    focus:bg-white
                                                    focus:ring-4
                                                    focus:ring-green-100
                                                "
                                            />
                                        </div>


                                        {/* Email */}
                                        <div>
                                            <label
                                                className="
                                                    mb-2
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-slate-700
                                                "
                                            >
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                placeholder="you@example.com"
                                                className="
                                                    w-full
                                                    rounded-xl
                                                    border
                                                    border-slate-200
                                                    bg-slate-50
                                                    px-4
                                                    py-3.5
                                                    text-slate-900
                                                    outline-none
                                                    transition
                                                    placeholder:text-slate-400
                                                    focus:border-green-500
                                                    focus:bg-white
                                                    focus:ring-4
                                                    focus:ring-green-100
                                                "
                                            />
                                        </div>


                                        {/* Phone */}
                                        <div>
                                            <label
                                                className="
                                                    mb-2
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-slate-700
                                                "
                                            >
                                                Phone Number
                                            </label>

                                            <input
                                                type="text"
                                                placeholder="+63 912 345 6789"
                                                className="
                                                    w-full
                                                    rounded-xl
                                                    border
                                                    border-slate-200
                                                    bg-slate-50
                                                    px-4
                                                    py-3.5
                                                    text-slate-900
                                                    outline-none
                                                    transition
                                                    placeholder:text-slate-400
                                                    focus:border-green-500
                                                    focus:bg-white
                                                    focus:ring-4
                                                    focus:ring-green-100
                                                "
                                            />
                                        </div>


                                        {/* Project Details */}
                                        <div>
                                            <label
                                                className="
                                                    mb-2
                                                    block
                                                    text-sm
                                                    font-semibold
                                                    text-slate-700
                                                "
                                            >
                                                Project Details
                                            </label>

                                            <textarea
                                                rows="6"
                                                placeholder="Tell us about your project, preferred materials, dimensions, location, and timeline..."
                                                className="
                                                    w-full
                                                    resize-none
                                                    rounded-xl
                                                    border
                                                    border-slate-200
                                                    bg-slate-50
                                                    px-4
                                                    py-3.5
                                                    text-slate-900
                                                    outline-none
                                                    transition
                                                    placeholder:text-slate-400
                                                    focus:border-green-500
                                                    focus:bg-white
                                                    focus:ring-4
                                                    focus:ring-green-100
                                                "
                                            ></textarea>
                                        </div>


                                        {/* Button */}
                                        <div className="pt-2">
                                            <AnimatedButton text="Send Inquiry" />
                                        </div>

                                    </form>

                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </AnimatedSection>



            <Footer />
        </>
    );
}

export default Contact;

