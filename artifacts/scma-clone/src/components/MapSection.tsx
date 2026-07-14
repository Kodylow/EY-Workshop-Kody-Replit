export default function MapSection() {
  return (
    <section className="map-section" aria-label="Location map">
      <iframe
        title="Santa Cruz Martial Arts Academy location"
        src="https://maps.google.com/maps?q=6116%20CA-9%2C%20Felton%2C%20CA%2095018&z=15&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
