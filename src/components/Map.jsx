const Map = () => {
    return (
        
        <section
            style={{
                position: "relative",
                width: "100%",
                height: "350px",
                padding: 0,
                margin: 0,
                overflow: "hidden",
            }}
        >
            <iframe
                src="https://maps.google.com/maps?q=Devansh%20Polymers%2C%20F-203%2C%20Sector%205%2C%20DSIIDC%20Industrial%20Area%2C%20Bawana%2C%20Delhi%20110039&t=&z=16&ie=UTF8&iwloc=A&output=embed"
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    maxWidth: "none",
                    maxHeight: "none",
                    border: 0,
                    display: "block",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Devansh Polymers - Bawana, Delhi"
            />
        </section>

    );
};

export default Map;