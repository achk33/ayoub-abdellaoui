import { slugify } from "@/utlis/slugify";

export const services = [
  {
    id: 1,
    icon: "fa-light fa-shield-check",
    title: "Computer Vision Solutions",
    projects: "PPE Detection Project",
    animationOrder: "1",
  },
  {
    id: 2,
    icon: "fa-light fa-brain-circuit",
    title: "Machine Learning Models",
    projects: "Flood & Price Prediction",
    animationOrder: "2",
  },
  {
    id: 3,
    icon: "fa-light fa-chart-line",
    title: "Monitoring Dashboards",
    projects: "Real-time Analytics",
    animationOrder: "3",
  },
  {
    id: 4,
    icon: "fa-light fa-code",
    title: "Backend Engineering",
    projects: "REST APIs & Microservices",
    animationOrder: "4",
  },
].map((elm) => {
  return {
    ...elm,
    slug: slugify(elm.title),
  };
});

export const services2 = [
  {
    id: 1,
    num: "01.",
    title: "PPE Detection Systems",
    description:
      "Real-time safety gear detection with YOLOv8, multi-camera pipelines, and operational dashboards.",
    animationOrder: "1",
    isLink: true,
    column: 1,
  },
  {
    id: 2,
    num: "02.",
    title: "Model Development",
    description:
      "Applied ML for flood risk and house price prediction using structured environmental and market data.",
    animationOrder: "2",
    isLink: true,
    column: 1,
  },
  {
    id: 3,
    num: "03.",
    title: "Data Applications",
    description:
      "Production-focused AI apps using Streamlit for live tracking, KPI reporting, and decision support.",
    animationOrder: "3",
    isLink: true,
    column: 1,
  },
  {
    id: 4,
    num: "04.",
    title: "Signal & Navigation Analysis",
    description:
      "Navigation-system analysis, secure signal transmission, and migration strategy recommendations.",
    animationOrder: "4",
    isLink: false,
    column: 2,
  },
  {
    id: 5,
    num: "05.",
    title: "API & Backend Services",
    description:
      "Backend development with Spring Boot, REST APIs, and scalable microservice architecture.",
    animationOrder: "5",
    isLink: false,
    column: 2,
  },
  {
    id: 6,
    num: "06.",
    title: "Technical Delivery",
    description:
      "End-to-end delivery from prototyping to deployable AI solutions with measurable outcomes.",
    animationOrder: "6",
    isLink: false,
    column: 2,
  },
].map((elm) => {
  return {
    ...elm,
    slug: slugify(elm.title),
  };
});

export const services3 = [
  {
    id: 1,
    icon: "feather-cast",
    title: "AI Engineering",
    description:
      "Model design, evaluation, and deployment for practical, real-world use cases.",
  },
  {
    id: 2,
    icon: "feather-map",
    title: "Data-Driven Apps",
    description:
      "Interactive tools and dashboards built for monitoring and analytics.",
  },
  {
    id: 3,
    icon: "feather-phone-call",
    title: "Technical Support",
    description:
      "Reliable implementation support from planning to production handover.",
  },
].map((elm) => {
  return {
    ...elm,
    slug: slugify(elm.title),
  };
});

export const services4 = [
  {
    id: 1,
    num: "01.",
    title: "Computer Vision",
    description:
      "YOLOv8-powered PPE compliance detection for industrial safety workflows.",
    animationOrder: 1,
    column: 1,
  },
  {
    id: 2,
    num: "02.",
    title: "Machine Learning",
    description:
      "Model training and evaluation for prediction tasks on structured datasets.",
    animationOrder: 2,
    column: 1,
  },
  {
    id: 3,
    num: "03.",
    title: "Dashboard Development",
    description:
      "Live operational dashboards for tracking alerts, counts, and performance metrics.",
    animationOrder: 3,
    column: 1,
  },
  {
    id: 4,
    num: "04.",
    title: "Backend Services",
    description:
      "Spring Boot and REST APIs for robust and maintainable systems.",
    animationOrder: 4,
    column: 2,
  },
  {
    id: 5,
    num: "05.",
    title: "DevOps Tooling",
    description:
      "Git, Docker, and SQL-based workflows for efficient engineering delivery.",
    animationOrder: 5,
    column: 2,
  },
  {
    id: 6,
    num: "06.",
    title: "System Optimization",
    description:
      "Performance improvements for detection reliability and operational quality.",
    animationOrder: 6,
    column: 2,
  },
].map((elm) => {
  return {
    ...elm,
    slug: slugify(elm.title),
  };
});

export const serviceCards = [
  {
    title: "Applied AI Engineering",
    description:
      "Focused on practical AI systems that solve operational problems and deliver measurable value.",
  },
  {
    title: "Production-Oriented Development",
    description:
      "From model development to deployment, every project emphasizes reliability and maintainability.",
  },
  {
    title: "Engineering with Impact",
    description:
      "Projects are selected to reflect real-world constraints, clear outcomes, and strong technical execution.",
  },
];

export const services5 = [
  {
    title: "Applied AI Engineering",
    description:
      "Focused on practical AI systems that solve operational problems and deliver measurable value.",
  },
  {
    title: "Production-Oriented Development",
    description:
      "From model development to deployment, every project emphasizes reliability and maintainability.",
  },
  {
    title: "Engineering with Impact",
    description:
      "Projects are selected to reflect real-world constraints, clear outcomes, and strong technical execution.",
  },
];
export const serviceCards2 = [
  {
    number: "01.",
    title: "Applied AI Engineering",
    description:
      "Focused on practical AI systems that solve operational problems and deliver measurable value.",
  },
  {
    number: "02.",
    title: "Production-Oriented Development",
    description:
      "From model development to deployment, every project emphasizes reliability and maintainability.",
  },
  {
    number: "03.",
    title: "Engineering with Impact",
    description:
      "Projects are selected to reflect real-world constraints, clear outcomes, and strong technical execution.",
  },
];

export const serviceCards3 = [
  {
    iconClass: "fa-regular fa-code",
    title: "AI/ML Engineering",
    description:
      "Design and deploy machine learning workflows with robust evaluation and monitoring.",
    animationOrder: 4,
  },
  {
    iconClass: "fa-light fa-palette",
    title: "Backend Development",
    description:
      "Build scalable backend services and APIs for AI-enabled applications.",
    animationOrder: 5,
  },
  {
    iconClass: "fa-light fa-print",
    title: "Analytics Dashboards",
    description:
      "Create interfaces that surface real-time KPIs and operational insights.",
    animationOrder: 4,
  },
  {
    iconClass: "fa-regular fa-handshake",
    title: "Technical Collaboration",
    description:
      "Collaborate across teams to deliver engineering outcomes with clear business impact.",
    animationOrder: 5,
  },
];
export const allServices = [
  ...services,
  ...services2,
  ...services3,
  ...services4,
];
