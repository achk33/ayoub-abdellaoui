type Testimonial = {
  id: number;
  quote: string;
  name: string;
  role: string;
  bgImage: string;
  width: number;
  height: number;
  animationClass: string;
};

export const testimonials: Testimonial[] = [];

export const testimonials2 = [
  {
    name: "Ayoub Abdellaoui",
    role: "AI Engineer",
    image: "/assets/images/testimonial/client-img-1.jpg",
    text: "Focused on practical AI systems for safety, prediction, and operational monitoring.",
    stars: 5,
  },
  {
    name: "Ayoub Abdellaoui",
    role: "AI Engineer",
    image: "/assets/images/testimonial/client-img-1.jpg",
    text: "Portfolio entries reflect real projects and verified internship experience.",
    stars: 5,
  },
];

export const testimonials3 = [
  {
    name: "Ayoub Abdellaoui",
    role: "AI Engineer",
    text: "Focused on practical AI systems for safety, prediction, and operational monitoring.",
    animationOrder: "1",
  },
  {
    name: "Ayoub Abdellaoui",
    role: "AI Engineer",
    text: "Experience includes real-time detection systems, backend APIs, and model-driven dashboards.",
    animationOrder: "2",
  },
];
