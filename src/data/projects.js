import happyBricks from "../assets/images/projects/happy-bricks.jpg";
import azFashion from "../assets/images/projects/az-fashion.jpg";
import brightPath from "../assets/images/projects/brightpath.jpg";
import powerFit from "../assets/images/projects/powerfit.jpg";
import culturalWaves from "../assets/images/projects/cultural-waves.jpg";

const projects = [
  {
    id: 1,
    title: "PowerFit Gym",
    desc: "Fitness gym website with training programs, modern layout, and strong visual identity.",
    image: powerFit,
    link: "https://dev-ahmedissa.github.io/powerfit-gym/",
    tags: ["HTML5", "CSS3", "Tailwind"],
    featured: true,
    desktopOnly: false,
  },
  {
    id: 2,
    title: "BrightPath Learning",
    desc: "Education platform with courses section and a clean dark interface.",
    image: brightPath,
    link: "https://dev-ahmedissa.github.io/bright-path-learning/",
    tags: ["HTML5", "CSS3", "Bootstrap"],
    featured: false,
    desktopOnly: false,
  },
  {
    id: 3,
    title: "Cultural Waves",
    desc: "Traditional clothing store with product cards and shopping-focused UI.",
    image: culturalWaves,
    link: "https://dev-ahmedissa.github.io/cultural-waves/",
    tags: ["HTML5", "CSS3", "Bootstrap", "JS"],
    featured: false,
    desktopOnly: false,
  },
  {
    id: 4,
    title: "A.Z Fashion Line",
    desc: "Fashion website with elegant product presentation and clean layout.",
    image: azFashion,
    link: "https://dev-ahmedissa.github.io/AZ-Fashion-Line/",
    tags: ["HTML5", "CSS3"],
    featured: false,
    desktopOnly: true,
  },
  {
    id: 5,
    title: "Happy Bricks",
    desc: "Toys store website with colorful product showcase and simple navigation.",
    image: happyBricks,
    link: "https://dev-ahmedissa.github.io/happy-bricks/",
    tags: ["HTML4", "CSS2"],
    featured: false,
    desktopOnly: true,
  },
];

export default projects;