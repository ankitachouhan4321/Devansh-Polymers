import React from "react";


const products = [
    {
        name: "Reprocess ABS Granules",
        applications:
            "ABS (Acrylonitrile Butadiene Styrene) granules are widely used in manufacturing automotive parts, home appliances, electronic components, and consumer goods due to their toughness, smooth surface finish, and excellent molding properties.",
    },

    {
        name: "Applications of ABS Granules",
        applications:
            "Automotive and two-wheeler parts such as dashboard trims, instrument clusters, console panels, mirror housings, wheel covers, grilles, emblems, and door handles. Home appliances such as refrigerators, washing machines, vacuum cleaners, mixer-grinders, blenders, coffee makers, air coolers, and AC housings. Electronics and electrical products such as TV housings, monitor frames, computer casings, printer shells, chargers, switchgear, and junction boxes.",

        applications2:
            "Consumer goods and luggage such as hard-shell suitcases, building blocks, toys, kitchenware, and sports gear. Plating and sanitary ware products such as chrome-plated taps, knobs, decorative trims, and bathroom fittings using electroplatable grades. Construction and plumbing products such as non-pressurized pipes, fittings, drainage parts, wall panels, and extruded sheets. Safety and industrial equipment such as protective helmets, power tool bodies, machinery enclosures, jigs, and fixtures. Medical and prototyping applications such as diagnostic equipment housings, instrument handles, and FDM 3D-printing filaments, using suitable material grades.",
    },



    {
        name: "Reprocess PPCP Granules",
        applications:
            "PPCP (Polypropylene Copolymer) granules are widely used for manufacturing injection-molded and extruded products that require toughness, impact resistance, and flexibility, especially in automotive components, industrial packaging, construction, electronics, and household goods.",
    },

    {
        name: "Common Applications of PPCP Granules",
        applications:
            "Automotive components such as interior trims, bumpers, battery casings, ducts, and radiator grilles. Packaging and transportation products such as plastic crates, returnable bins, pallets, bottle caps, protective inserts, and industrial sacks. Construction and plumbing products such as pipes, drainage components, thermal insulation, roofing, flooring, and outdoor decking. Electrical and electronic components such as cable insulation, connectors, housings, enclosures, and internal brackets. Household and outdoor products such as buckets, tubs, dustbins, trays, furniture, plant pots, and garden accessories. Films, sheets, and fibers such as blown films, cast films, corrugated sheets, partition sheets, monofilaments, and tapes, depending on material grade and specifications.",
    },

    {
        name: "Reprocess HIPS Granules",
        applications:
            "HIPS (High-Impact Polystyrene) granules are widely used as raw materials for injection molding and extrusion to manufacture rigid, impact-resistant products with smooth surface finishes, especially in packaging, home appliances, electronics, and automotive interiors.",
    },

    {
        name: "Applications of HIPS Granules",
        applications:
            "Food and retail packaging products such as yogurt pots, beverage cups, disposable cups, lids, clamshells, blister packs, takeaway containers, fruit and vegetable trays, disposable cutlery, plates, and bowls, subject to food-contact compliance. Cosmetic, personal care, and household cleaner bottles and thermoformed inserts. Home appliances and household goods such as refrigerator liners, interior compartments, vacuum cleaner housings, air cooler bodies, rotary drums, storage boxes, cutlery trays, kitchen utensils, butter dishes, bathroom cabinets, toilet seats, tanks, and hairbrushes.",

        applications2:
            "Electrical and electronic products such as TV casings, monitor housings, printer bodies, remote controls, keyboards, control knobs, small device housings, and internal machine housings. Automotive components such as interior trim panels, door linings, instrument clusters, dashboard components, protective covers, and non-structural interior moldings. Medical and laboratory products such as Petri dishes, test tubes, beakers, medical trays, diagnostic housings, and orthotic devices, subject to applicable material and regulatory requirements. Display, stationery, and toy products such as point-of-sale stands, exhibition displays, indoor and outdoor signage, pens, stationery organizers, and garment display fixtures.",

    },

   
];

const ProductApplications = () => {
    return (
        <section className="" id="appli">
            <div className="container-lg py-lg-5 py-3">
                {/* <span className="sub-heading">
                    PRODUCT APPLICATIONS
                </span> */}

                <h2 className="heading">Polymer Applications Across Industries</h2>

                <div className="table-responsive">
                    <table className="table product-table">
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

                                    <td>
                                        {product.applications}

                                        {product.applications2 && (
                                            <>
                                                <br />
                                                <br />
                                                {product.applications2}
                                            </>
                                        )}
                                    </td>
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