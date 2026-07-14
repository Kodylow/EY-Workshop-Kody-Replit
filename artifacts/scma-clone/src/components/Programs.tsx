import { img } from "../lib/assets";

interface Program {
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const programs: Program[] = [
  {
    title: "Little dragons \u{1F409}",
    subtitle: "Stand Up For Yourself",
    description:
      "(Ages 3-5) Our Fundamentals of Martial Arts class is designed to be dynamic and hyper-focused to improve your child\u2019s inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. Book today to see what this class is all about!",
    image: "untitled-2629171f4c.png",
  },
  {
    title: "Kid tigers \u{1F42F}",
    subtitle: "Mind & Body",
    description:
      "(Ages 6-9) No matter how experienced you are, there\u2019s always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: "martial-arts-class-859a8b9e9b.jpg",
  },
  {
    title: "Olympic/ traditional Taekwondo, hapkido and judo",
    subtitle: "Stand Up For Yourself",
    description:
      "Ages 10-13This Martial Arts class is designed to be dynamic and hyper-focused to improve your form, inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. 3 different martial arts disciplines combined for a fun and rewarding class. Book today to see what this class is all about!",
    image: "tae-kwan-do-boy-training-5489e6a85e.jpg",
  },
  {
    title: "Adults/teens Olympic/traditional Taekwondo, hapkido and Judo",
    subtitle: "Mind & Body",
    description:
      "No matter how experienced you are, there\u2019s always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: "tae-kwan-do-practice-d4d83d04f2.jpg",
  },
  {
    title: "Brazilian Jiu-jitsu (adults/teens)",
    subtitle: "Challenge Yourself",
    description:
      "Sometimes it can be hard to have faith in your abilities, especially when you're stressed out and overworked. This class is designed to build physical and mental confidence like you\u2019ve never had before. Click to book today!",
    image: "c2749d07-fcc5-435e-8dd7-a3943a-b3a27ed612.jpeg",
  },
  {
    title: "Brazilian jiu-jitsu (mini rollers)",
    subtitle: "Stand Up For Yourself",
    description:
      "Our Fundamentals of Martial Arts class is designed to be dynamic and hyper-focused to improve your form, inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. Book today to see what this class is all about!",
    image: "practicing-at-homehome-f49f7c2335.jpg",
  },
  {
    title: "Brazilian Jiu-jitsu kids (8-10)",
    subtitle: "Mind & Body",
    description:
      "No matter how experienced you are, there\u2019s always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: "jujitsu-man-training-6102207c1f.jpg",
  },
  {
    title: "Striking (kickboxing,boxing, judo)",
    subtitle: "Stand Up For Yourself",
    description:
      "Class is available for teens and adults only!All stand up striking class in fun and rewarding environment",
    image: "training-798f08dad2.jpg",
  },
];

export default function Programs() {
  return (
    <section className="programs" id="book">
      {programs.map((p) => (
        <div className="program-card" key={p.title}>
          <img className="program-card__bg" src={img(p.image)} alt={p.title} />
          <div className="program-card__overlay" />
          <div className="program-card__content">
            <h3>{p.title}</h3>
            <p className="program-card__subtitle">{p.subtitle}</p>
            <p className="program-card__desc">{p.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
