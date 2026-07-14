import { img } from "../lib/assets";

export default function Hero() {
  return (
    <section className="hero">
      <img
        className="hero__img"
        src={img("martial-arts-class-bc342c78f1.jpg")}
        alt="Martial Arts Class"
      />
      <div className="hero__content">
        <h1>Discover a New, Stronger You</h1>
        <p>Be Your Best Self</p>
      </div>
    </section>
  );
}
