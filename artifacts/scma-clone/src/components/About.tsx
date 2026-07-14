import { img } from "../lib/assets";

export default function About() {
  return (
    <section className="about">
      <img
        className="about__img"
        src={img("martial-arts-class-859a8b9e9b.jpg")}
        alt="Martial Arts Class"
      />
      <div className="about__overlay" />
      <div className="about__content">
        <h2>About Us</h2>
        <p className="about__subtitle">Mental and Physical Strength</p>
        <p className="about__text">
          At Santa Cruz martial arts academy we believe that in order to excel
          at anything in life, you should possess solid values and a strong
          character that develop the dedication needed to achieve your goals.
          Our exceptional team of instructors are here to inspire you to be
          your very best. Joining us will give you the all-important inner
          strength to navigate our complex world with confidence and drive.
        </p>
      </div>
    </section>
  );
}
