import React from "react";


const products = [
    {
        name: "Reprocess ABS Granules",
        applications:
            "ABS (Acrylonitrile Butadiene Styrene) granules are widely used across manufacturing for parts that need toughness, smooth finishes, and easy molding—especially in automotive, appliances, electronics, and consumer goods.",
    },

    {
        name: "Applications of ABS Granules",
        applications:
            "Automotive & Two-Wheelers: Dashboard trims, mirror housings, wheel covers, grilles, and door handles. Home Appliances: Refrigerator liners, washing machines, vacuum cleaners, mixer-grinders, blenders, coolers, and AC housings. Electronics & Electricals: TV housings, monitor frames, computer casings, printer shells, chargers, switchgear, and junction boxes.",
    },

    {
        name: "Applications of ABS Granules",
        applications:
            "Consumer Goods & Luggage: Suitcases, toys, kitchenware, and sports gear. Plating & Sanitary Ware: Chrome-plated taps, knobs, and bathroom fittings. Construction & Plumbing: Non-pressurized pipes, drainage parts, wall panels, and extruded sheets. Safety & Industrial Gear: Helmets, power tool bodies, machinery enclosures, and fixtures. Medical & Prototyping: Diagnostic equipment housings, instrument handles, and 3D-printing filaments, using suitable ABS grades.",
    },

    {
        name: "Reprocess PPCP Granules",
        applications:
            "PPCP (Polypropylene Copolymer) granules are mainly used for injection-molded and extruded parts that require extra toughness, impact resistance, and flexibility—especially in automotive components, industrial packaging, construction, electronics, and household goods.",
    },

    {
        name: "Common Applications of PPCP Granules",
        applications:
            "Automotive: Interior trims, bumpers, battery casings, and radiator grilles. Packaging: Plastic crates, bins, pallets, bottle caps, and industrial sacks. Construction & Plumbing: Pipes, drainage parts, insulation, and flooring elements. Electrical & Electronics: Wire insulation, connectors, housings, and enclosures. Household & Outdoor Goods: Buckets, tubs, dustbins, furniture, and plant pots. Films, Sheets & Fibers: Packaging films, corrugated sheets, and monofilaments, depending on material grade.",
    },

    {
        name: "Reprocess HIPS Granules",
        applications:
            "HIPS (High-Impact Polystyrene) granules are mainly used as raw materials for injection molding and extrusion to manufacture rigid, impact-resistant, and easy-to-finish parts across packaging, home appliances, electronics, and automotive interiors.",
    },

    {
        name: "Applications of HIPS Granules",
        applications:
            "Food & Retail Packaging: Dairy cups, beverage cups, lids, blister packs, takeaway containers, food trays, disposable cutlery, and cosmetic packaging, subject to applicable material and food-contact compliance. Appliances & Household Goods: Refrigerator liners, vacuum cleaner housings, air cooler bodies, storage boxes, cutlery trays, kitchen utensils, bathroom cabinets, toilet seats, and hairbrushes. Electronics & Electrical: TV casings, monitor frames, printer housings, remotes, keyboards, control knobs, and device housings. Automotive: Interior trim panels, door linings, instrument clusters, dashboards, and protective covers. Medical & Labware: Laboratory products, medical trays, and diagnostic housings using suitable compliant grades. Displays, Stationery & Toys: Display stands, exhibition displays, signage, pens, stationery organizers, and display fixtures.",
          

    },

];

const ProductApplications = () => {
    return (
        <section className="container">
            <div className="applications-container">
                <span className="sub-heading">
                    PRODUCT APPLICATIONS
                </span>

                <h2 className="heading">Polymer Applications Across Industries</h2>

                <div className="applications-table-wrapper">
                    <table className="table table-hover table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Uses & Applications</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr key={product.name}>
                                    <td>{product.name}</td>
                                    <td>{product.applications}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
};

export default ProductApplications;