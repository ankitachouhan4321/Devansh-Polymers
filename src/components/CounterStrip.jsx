import React, { useEffect, useRef, useState } from "react";

const statistics = [
    {
        icon: "fa-solid fa-calendar-check",
        value: 15,
        suffix: "+",
        title: "Years of Experience",
    },
    {
        icon: "fa-solid fa-users",
        value: 20000,
        suffix: "+",
        format: "compact",
        title: "Happy Clients",
    },
    {
        icon: "fa-solid fa-cubes",
        value: 10,
        suffix: "+",
        title: "Product Varieties",
    },
    {
        icon: "fa-solid fa-globe",
        value: "PAN India",
        suffix: "",
        title: "Supply Network",
    },
];


/* Animated Counter */

const Counter = ({ value, suffix, format, start }) => {

    const [count, setCount] = useState(0);

    useEffect(() => {

        if (!start || typeof value !== "number") return;

        const duration = 2000;

        let startTime = null;
        let animationFrame;

        const animate = (timestamp) => {

            if (startTime === null) {
                startTime = timestamp;
            }

            const progress = Math.min(
                (timestamp - startTime) / duration,
                1
            );

            const easeOut = 1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(value * easeOut));

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }

        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animationFrame);
        };

    }, [value, start]);


    /* Static Text */

    if (typeof value !== "number") {
        return value;
    }


    /* Format Happy Clients as 20K+ */

    const formattedCount =
        format === "compact"
            ? new Intl.NumberFormat("en", {
                notation: "compact",
                maximumFractionDigits: 1,
            }).format(count)
            : count.toLocaleString("en-IN");


    return (
        <>
            {formattedCount}{suffix}
        </>
    );

};


/* Counter Strip Component */

const CounterStrip = () => {

    const sectionRef = useRef(null);

    const [startCounter, setStartCounter] = useState(false);


    /* Start Counter on Scroll */

    useEffect(() => {

        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(

            ([entry]) => {

                if (entry.isIntersecting) {

                    setStartCounter(true);

                    observer.disconnect();

                }

            },

            {
                threshold: 0.2,
            }

        );

        observer.observe(section);

        return () => observer.disconnect();

    }, []);


    return (

        <section
            className="dp-counter-strip py-5"
            ref={sectionRef}
        >

            <div className="container">

                <div className="row g-4">

                    {statistics.map((item) => (

                        <div
                            className="col-lg-3 col-6"
                            key={item.title}
                        >

                            <div className="dp-counter-item text-center">

                                {/* Counter Icon */}

                                <div className="dp-counter-icon mb-3">

                                    <i
                                        className={item.icon}
                                        aria-hidden="true"
                                    ></i>

                                </div>


                                {/* Animated Number */}

                                <div className="dp-counter-number mb-2">

                                    <Counter
                                        value={item.value}
                                        suffix={item.suffix}
                                        format={item.format}
                                        start={startCounter}
                                    />

                                </div>


                                {/* Counter Title */}

                                <p className="dp-counter-title mb-0">

                                    {item.title}

                                </p>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

};

export default CounterStrip;