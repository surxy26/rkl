import { useEffect, useState } from "react";

function Counter({ end, label }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;

        const duration = 2000;
        const increment = end / (duration / 16);

        const timer = setInterval(() => {

            start += increment;

            if (start >= end) {
                start = end;
                clearInterval(timer);
            }

            setCount(Math.floor(start));

        }, 16);

        return () => clearInterval(timer);

    }, [end]);

    return (

        <div className="text-center">

            <h2 className="text-5xl font-bold text-green-600">

                {count}+

            </h2>

            <p className="mt-2 text-gray-500">

                {label}

            </p>

        </div>

    );

}

export default Counter;