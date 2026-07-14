import { ImageSourcePropType } from "react-native";

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: ImageSourcePropType;
}

export const HERO_IMAGE: ImageSourcePropType = require("@/assets/images/content/martial-arts-class-bc342c78f1.jpg");
export const ABOUT_IMAGE: ImageSourcePropType = require("@/assets/images/content/martial-arts-class-859a8b9e9b.jpg");

export const PROGRAMS: Program[] = [
  {
    id: "little-dragons",
    title: "Little Dragons",
    subtitle: "Stand Up For Yourself",
    description:
      "(Ages 3-5) Our Fundamentals of Martial Arts class is designed to be dynamic and hyper-focused to improve your child's inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. Book today to see what this class is all about!",
    image: require("@/assets/images/content/untitled-2629171f4c.png"),
  },
  {
    id: "kid-tigers",
    title: "Kid Tigers",
    subtitle: "Mind & Body",
    description:
      "(Ages 6-9) No matter how experienced you are, there's always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: require("@/assets/images/content/martial-arts-class-859a8b9e9b.jpg"),
  },
  {
    id: "tkd-kids",
    title: "Olympic/Traditional Taekwondo, Hapkido and Judo",
    subtitle: "Stand Up For Yourself",
    description:
      "(Ages 10-13) This Martial Arts class is designed to be dynamic and hyper-focused to improve your form, inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. 3 different martial arts disciplines combined for a fun and rewarding class. Book today to see what this class is all about!",
    image: require("@/assets/images/content/tae-kwan-do-boy-training-5489e6a85e.jpg"),
  },
  {
    id: "tkd-adults",
    title: "Adults/Teens Olympic/Traditional Taekwondo, Hapkido and Judo",
    subtitle: "Mind & Body",
    description:
      "No matter how experienced you are, there's always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: require("@/assets/images/content/tae-kwan-do-practice-d4d83d04f2.jpg"),
  },
  {
    id: "bjj-adults",
    title: "Brazilian Jiu-Jitsu (Adults/Teens)",
    subtitle: "Challenge Yourself",
    description:
      "Sometimes it can be hard to have faith in your abilities, especially when you're stressed out and overworked. This class is designed to build physical and mental confidence like you've never had before. Click to book today!",
    image: require("@/assets/images/content/c2749d07-fcc5-435e-8dd7-a3943a-b3a27ed612.jpeg"),
  },
  {
    id: "bjj-mini",
    title: "Brazilian Jiu-Jitsu (Mini Rollers)",
    subtitle: "Stand Up For Yourself",
    description:
      "Our Fundamentals of Martial Arts class is designed to be dynamic and hyper-focused to improve your form, inner strength and confidence. This learning process happens at your own pace in a friendly and fun atmosphere. Book today to see what this class is all about!",
    image: require("@/assets/images/content/practicing-at-homehome-f49f7c2335.jpg"),
  },
  {
    id: "bjj-kids",
    title: "Brazilian Jiu-Jitsu Kids (8-10)",
    subtitle: "Mind & Body",
    description:
      "No matter how experienced you are, there's always more room to perfect your form and master the art of self defense. This class will help you grasp the techniques from a deeper, more disciplined perspective. Click to book now!",
    image: require("@/assets/images/content/jujitsu-man-training-6102207c1f.jpg"),
  },
  {
    id: "striking",
    title: "Striking (Kickboxing, Boxing, Judo)",
    subtitle: "Stand Up For Yourself",
    description:
      "Class is available for teens and adults only! All stand up striking class in fun and rewarding environment.",
    image: require("@/assets/images/content/training-798f08dad2.jpg"),
  },
];

export const GALLERY_IMAGES: ImageSourcePropType[] = [
  require("@/assets/images/content/img-0583e6504e.jpg"),
  require("@/assets/images/content/img-2b16f0f6da.jpg"),
  require("@/assets/images/content/img-3a6ac45a0d.jpg"),
  require("@/assets/images/content/img-428c2ce5ea.jpg"),
  require("@/assets/images/content/img-52c364c578.jpg"),
  require("@/assets/images/content/img-7414c6d252.jpg"),
  require("@/assets/images/content/martial-arts-class-bc342c78f1.jpg"),
  require("@/assets/images/content/martial-arts-class-859a8b9e9b.jpg"),
];

export const CONTACT_EMAIL = "scmafit@yahoo.com";
export const SOCIAL_LINKS = {
  facebook: "https://facebook.com",
  twitter: "https://twitter.com",
  linkedin: "https://linkedin.com",
};
