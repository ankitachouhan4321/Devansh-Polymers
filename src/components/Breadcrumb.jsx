import React from "react";
import { Link } from "react-router-dom";

const Breadcrumb = ({ title }) => {
    return (
        <section className="dp-breadcrumb d-flex align-items-center">

            <div className="container text-center">

                <h1 className="dp-breadcrumb-title fw-bold mb-2">
                    {title}
                </h1>

                <div className="dp-breadcrumb-line mx-auto mb-3"></div>

                <nav aria-label="breadcrumb">

                    <ol className="breadcrumb justify-content-center mb-0">

                        <li className="breadcrumb-item">
                            <Link to="/">Home</Link>
                        </li>

                        <li
                            className="breadcrumb-item active"
                            aria-current="page"
                        >
                            {title}
                        </li>

                    </ol>

                </nav>

            </div>

        </section>
    );
};

export default Breadcrumb;