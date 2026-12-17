
const Map = () => {
    return (
        <section className="map-section">
            <iframe
                src="https://maps.google.com/maps?q=Devansh%20Polymers%2C%20F-203%2C%20Sector%205%2C%20DSIIDC%20Industrial%20Area%2C%20Bawana%2C%20Delhi%20110039&t=&z=16&ie=UTF8&iwloc=A&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Devansh Polymers - Bawana, Delhi"
            ></iframe>
        </section>
    );
};

export default Map;
