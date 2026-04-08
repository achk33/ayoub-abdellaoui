const coreProjects = [
  {
    id: 1,
    title: "PPE Detection System",
    slug: "ppe-detection-system",
    tags: ["YOLOv8", "Streamlit", "Computer Vision"],
    categories: ["AI Engineering", "Computer Vision"],
    description: "Real-time PPE detection with multi-camera support and compliance dashboards.",
  },
  {
    id: 2,
    title: "Flood Hazard Prediction",
    slug: "flood-hazard-prediction",
    tags: ["Machine Learning", "Scikit-learn", "Data"],
    categories: ["Machine Learning", "Prediction"],
    description: "Modeling regional flood risk from environmental features.",
  },
  {
    id: 3,
    title: "House Price Prediction",
    slug: "house-price-prediction",
    tags: ["Regression", "Python", "Data Science"],
    categories: ["Applied Data Science", "Prediction"],
    description: "Regression model for property price estimation using structured data.",
  },
  {
    id: 4,
    title: "Portfolio Platform Prototype",
    slug: "portfolio-platform-prototype",
    tags: ["Startup", "Product", "Web"],
    categories: ["Product Development", "Engineering"],
    description: "Gamified platform concept created during Hult Prize project work.",
  },
];

export const portfolioItems = [
  {
    id: 1,
    animationOrder: 1,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-1.jpg",
    width: 1920,
    height: 1572,
    title: coreProjects[0].title,
    tags: coreProjects[0].tags,
    categories: coreProjects[0].categories,
    slug: coreProjects[0].slug,
  },
  {
    id: 2,
    animationOrder: 2,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-3.jpg",
    width: 1939,
    height: 1572,
    title: coreProjects[1].title,
    tags: coreProjects[1].tags,
    categories: coreProjects[1].categories,
    slug: coreProjects[1].slug,
  },
  {
    id: 3,
    animationOrder: 3,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-4.jpg",
    width: 1939,
    height: 1572,
    title: coreProjects[2].title,
    tags: coreProjects[2].tags,
    categories: coreProjects[2].categories,
    slug: coreProjects[2].slug,
  },
  {
    id: 4,
    animationOrder: 4,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-2.jpg",
    width: 1939,
    height: 1572,
    title: coreProjects[3].title,
    tags: coreProjects[3].tags,
    categories: coreProjects[3].categories,
    slug: coreProjects[3].slug,
  },
];

export const portfolioItems2 = portfolioItems.map((item) => ({
  id: item.id,
  animationOrder: item.animationOrder,
  imageSrc: item.imageSrc,
  width: item.width,
  height: item.height,
  title: item.title,
  description: coreProjects[item.id - 1].description,
  slug: item.slug,
}));

export const portfolioItems3 = [
  {
    id: 1,
    imageSrc: "/assets/images/latest-portfolio/tab-image-1.png",
    title: coreProjects[0].title,
    description: "AI Engineering",
    slug: coreProjects[0].slug,
  },
  {
    id: 2,
    imageSrc: "/assets/images/latest-portfolio/tab-image-2.png",
    title: coreProjects[1].title,
    description: "Machine Learning",
    slug: coreProjects[1].slug,
  },
  {
    id: 3,
    imageSrc: "/assets/images/latest-portfolio/tab-image-3.png",
    title: coreProjects[2].title,
    description: "Data Science",
    slug: coreProjects[2].slug,
  },
  {
    id: 4,
    imageSrc: "/assets/images/latest-portfolio/tab-image-4.png",
    title: coreProjects[3].title,
    description: "Product Development",
    slug: coreProjects[3].slug,
  },
  {
    id: 5,
    imageSrc: "/assets/images/latest-portfolio/tab-image-5.png",
    title: "AI Monitoring Dashboard",
    description: "Analytics",
    slug: "ai-monitoring-dashboard",
  },
  {
    id: 6,
    imageSrc: "/assets/images/latest-portfolio/tab-image-6.png",
    title: "Detection Reliability Optimization",
    description: "Computer Vision",
    slug: "detection-reliability-optimization",
  },
];

export const portfolioItems4 = [
  {
    id: 1,
    imageSrc: "/assets/images/portfolio/portfolio-01.jpg",
    title: coreProjects[0].title,
    category: "AI Engineering",
    likes: 600,
    animationDelay: null,
    slug: coreProjects[0].slug,
  },
  {
    id: 2,
    imageSrc: "/assets/images/portfolio/portfolio-02.jpg",
    title: coreProjects[1].title,
    category: "Machine Learning",
    likes: 600,
    animationDelay: 200,
    slug: coreProjects[1].slug,
  },
  {
    id: 3,
    imageSrc: "/assets/images/portfolio/portfolio-03.jpg",
    title: coreProjects[2].title,
    category: "Applied Data Science",
    likes: 600,
    animationDelay: null,
    slug: coreProjects[2].slug,
  },
  {
    id: 4,
    imageSrc: "/assets/images/portfolio/portfolio-04.jpg",
    title: coreProjects[3].title,
    category: "Product Development",
    likes: 600,
    animationDelay: 200,
    slug: coreProjects[3].slug,
  },
];

export const portfolioItems5 = portfolioItems4.map((item, index) => ({
  id: item.id,
  animationOrder: index + 1,
  imageSrc: `/assets/images/portfolio/0${index + 1}.webp`,
  title: item.title,
  tags: coreProjects[index].tags,
  buttonText: "View Details",
  slug: item.slug,
}));

export const portfolioItems6 = portfolioItems5.map((item, index) => ({
  ...item,
  imageSrc: `/assets/images/portfolio/0${index + 5}.webp`,
  width: 1134,
  height: 1176,
}));

export const portfolioItems7 = portfolioItems2.map((item, index) => ({
  id: item.id,
  imageSrc: `/assets/images/latest-portfolio/portfoli-img-${index + 1}.jpg`,
  title: item.title,
  description: item.description,
  width: index === 0 ? 1920 : 1939,
  height: 1572,
  marginClass: index % 2 === 1 ? "mt--100 mt_sm--0 mt_md--50" : "",
  slug: item.slug,
}));

export const portfolioItems8 = portfolioItems3.map((item, index) => ({
  id: item.id,
  imageSrc: item.imageSrc,
  title: item.title,
  description: item.description,
  width: 410,
  height: 457,
  categories: index < 4 ? coreProjects[index].categories : ["Engineering"],
  slug: item.slug,
}));

export const portfolioItems9 = [
  {
    id: 1,
    animationOrder: 1,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-5.jpg",
    title: coreProjects[0].title,
    tags: coreProjects[0].tags,
    buttonText: "View Design",
    width: 550,
    height: 396,
    slug: coreProjects[0].slug,
  },
  {
    id: 2,
    animationOrder: 2,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-6.jpg",
    title: coreProjects[1].title,
    tags: coreProjects[1].tags,
    buttonText: "View Design",
    width: 550,
    height: 396,
    slug: coreProjects[1].slug,
  },
  {
    id: 3,
    animationOrder: 3,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-7.jpg",
    title: coreProjects[2].title,
    tags: coreProjects[2].tags,
    buttonText: "View Design",
    width: 550,
    height: 396,
    slug: coreProjects[2].slug,
  },
  {
    id: 4,
    animationOrder: 4,
    imageSrc: "/assets/images/latest-portfolio/portfoli-img-8.jpg",
    title: coreProjects[3].title,
    tags: coreProjects[3].tags,
    buttonText: "View Design",
    width: 550,
    height: 396,
    slug: coreProjects[3].slug,
  },
];

export const portfolioItems10 = portfolioItems9.map((item) => ({
  id: item.id,
  imageSrc: item.imageSrc,
  imageAlt: "Project Thumbnail",
  title: item.title,
  tags: item.tags,
  animationOrder: item.animationOrder,
  slug: item.slug,
}));

export const portfolioItems11 = [...portfolioItems8];

export const portfolioItems12 = [
  {
    id: 1,
    imageSrc: "/assets/images/latest-portfolio/tab-image-4.png",
    title: "AI Monitoring Dashboard",
    description: "Development",
    width: 410,
    height: 457,
    categories: ["AI Engineering", "Analytics"],
    slug: "ai-monitoring-dashboard",
  },
  {
    id: 2,
    imageSrc: "/assets/images/latest-portfolio/tab-image-5.png",
    title: "Detection Reliability Optimization",
    description: "Development",
    width: 410,
    height: 457,
    categories: ["Computer Vision", "Engineering"],
    slug: "detection-reliability-optimization",
  },
  {
    id: 3,
    imageSrc: "/assets/images/latest-portfolio/tab-image-6.png",
    title: "Applied ML Prediction Pipeline",
    description: "Development",
    width: 410,
    height: 457,
    categories: ["Machine Learning", "Prediction"],
    slug: "applied-ml-prediction-pipeline",
  },
];

export const allPortfolioItems = [
  ...portfolioItems,
  ...portfolioItems2,
  ...portfolioItems3,
  ...portfolioItems4,
  ...portfolioItems5,
  ...portfolioItems6,
  ...portfolioItems7,
  ...portfolioItems8,
  ...portfolioItems9,
  ...portfolioItems10,
  ...portfolioItems11,
  ...portfolioItems12,
];
