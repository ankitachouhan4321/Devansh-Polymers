
const Map = () => {
    return (
        <section className="map-section">
            <iframe
                src="https://maps.google.com/maps?q=Devansh%20Polymers&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Devansh Polymers Location"
            ></iframe>
        </section>
    );
};

export default Map;
