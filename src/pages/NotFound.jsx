import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100">

            <h1 className="text-8xl font-black text-green-700">

                404

            </h1>

            <p className="mt-6 text-gray-600 text-xl">

                The page you're looking for doesn't exist.

            </p>

            <Link

                to="/"

                className="mt-10 bg-green-700 text-white px-8 py-4 rounded-full hover:bg-green-800 transition"

            >

                Back to Home

            </Link>

        </div>

    );

}

export default NotFound;