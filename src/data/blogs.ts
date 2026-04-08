export const blogData = [
  {
    id: 1,
    animationOrder: "animation-order-1",
    imageSrc: "/assets/images/blog/blog-classic-card-img-1.jpg",
    altText: "AI project article",
    title: "Building a Real-Time PPE Detection System with YOLOv8",
    description:
      "A practical overview of designing a multi-camera PPE monitoring workflow with live dashboards.",
    tags: ["Computer Vision", "YOLOv8", "Streamlit"],
    categories: ["AI Engineering"],
    slug: "building-a-real-time-ppe-detection-system-with-yolov8",
  },
  {
    id: 2,
    animationOrder: "animation-order-2",
    imageSrc: "/assets/images/blog/blog-classic-card-img-2.jpg",
    altText: "ML forecasting article",
    title: "Flood Hazard Prediction with Machine Learning",
    tags: ["Machine Learning", "Scikit-learn", "Data"],
    categories: ["Machine Learning"],
    description:
      "How environmental features can be transformed into regional flood risk predictions.",
    slug: "flood-hazard-prediction-with-machine-learning",
  },
  {
    id: 3,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-classic-card-img-3.jpg",
    altText: "Regression article",
    tags: ["Regression", "Prediction", "Python"],
    categories: ["Applied Data Science"],
    title: "House Price Prediction Using Structured Features",
    description:
      "A concise look at building and evaluating a regression pipeline for property price estimation.",
    slug: "house-price-prediction-using-structured-features",
  },
];

export const blogData2 = [
  {
    id: 1,
    animationOrder: "animation-order-1",
    imageSrc: "/assets/images/blog/blog-img-1.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Engineering Reliable AI Monitoring Workflows",
    tags: ["AI Engineering", "Monitoring", "Streamlit"],
    categories: ["AI Engineering"],
    description:
      "Principles for moving AI prototypes into stable, operational systems.",
    slug: "engineering-reliable-ai-monitoring-workflows",
  },
  {
    id: 2,
    animationOrder: "animation-order-2",
    imageSrc: "/assets/images/blog/blog-img-2.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "From Signals to Systems: Applied Engineering Lessons",
    tags: ["Systems", "Signal Optimization", "Engineering"],
    categories: ["Engineering"],
    description:
      "Key lessons from internship experience in navigation and secure signal workflows.",
    slug: "from-signals-to-systems-applied-engineering-lessons",
  },
  {
    id: 3,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-img-3.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Designing Data Apps that Teams Can Use Daily",
    tags: ["Data Apps", "Dashboards", "Productivity"],
    categories: ["Applied Data Science"],
    description:
      "Practical patterns for turning model outputs into clear and actionable user interfaces.",
    slug: "designing-data-apps-that-teams-can-use-daily",
  },
];

export const blogData3 = blogData2.map((item) => ({
  ...item,
  date: "12 Feb",
  comments: "Comments (00)",
}));

export const blogData4 = [
  {
    id: 1,
    animationOrder: "animation-order-1",
    imageSrc: "/assets/images/blog/blog-img-4.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Operational AI: What Matters Most in Production",
    tags: ["MLOps", "Reliability", "Deployment"],
    categories: ["AI Engineering"],
    description: "Deployment quality depends on observability, clear metrics, and robust workflows.",
    slug: "operational-ai-what-matters-most-in-production",
  },
  {
    id: 2,
    animationOrder: "animation-order-2",
    imageSrc: "/assets/images/blog/blog-img-5.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Model Accuracy and Tracking Stability in Real-Time Systems",
    tags: ["Computer Vision", "Tracking", "Accuracy"],
    categories: ["Machine Learning"],
    description: "Strategies to reduce ID-switching and improve detection reliability under occlusion.",
    slug: "model-accuracy-and-tracking-stability-in-real-time-systems",
  },
  {
    id: 3,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-img-6.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Building AI Projects with Clear Business Value",
    tags: ["AI Strategy", "Delivery", "Impact"],
    categories: ["Engineering"],
    description: "A framework for selecting and delivering AI projects with measurable outcomes.",
    slug: "building-ai-projects-with-clear-business-value",
  },
];

export const blogData5 = [
  {
    id: 1,
    animationOrder: "animation-order-1",
    imageSrc: "/assets/images/blog/blog-img-7.jpg",
    altText: "Blog Thumbnail",
    date: "12 Feb",
    author: "Ayoub Abdellaoui",
    comments: "Comments (00)",
    title: "Practical AI Notes from Real Projects",
    width: 410,
    height: 291,
    slug: "practical-ai-notes-from-real-projects",
  },
  {
    id: 2,
    animationOrder: "animation-order-2",
    imageSrc: "/assets/images/blog/blog-img-8.jpg",
    altText: "Blog Thumbnail",
    date: "12 Feb",
    author: "Ayoub Abdellaoui",
    comments: "Comments (00)",
    title: "Engineering Portfolio Updates",
    width: 410,
    height: 291,
    slug: "engineering-portfolio-updates",
  },
  {
    id: 3,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-img-9.jpg",
    altText: "Blog Thumbnail",
    date: "12 Feb",
    author: "Ayoub Abdellaoui",
    comments: "Comments (00)",
    title: "Applied ML Workflows in Practice",
    width: 411,
    height: 291,
    slug: "applied-ml-workflows-in-practice",
  },
  {
    id: 4,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-img-4.jpg",
    altText: "Blog Thumbnail",
    date: "12 Feb",
    author: "Ayoub Abdellaoui",
    comments: "Comments (00)",
    title: "Scaling Prototype Models to Usable Tools",
    width: 410,
    height: 294,
    slug: "scaling-prototype-models-to-usable-tools",
  },
];

export const blogData6 = blogData5.slice(0, 3);

export const blogData7 = [
  {
    id: 1,
    animationOrder: "animation-order-1",
    imageSrc: "/assets/images/blog/blog-img-4.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "AI Engineering Weekly Notes",
    width: 410,
    height: 294,
    slug: "ai-engineering-weekly-notes",
  },
  {
    id: 2,
    animationOrder: "animation-order-2",
    imageSrc: "/assets/images/blog/blog-img-5.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "From Idea to Deployable AI Feature",
    width: 410,
    height: 294,
    slug: "from-idea-to-deployable-ai-feature",
  },
  {
    id: 3,
    animationOrder: "animation-order-3",
    imageSrc: "/assets/images/blog/blog-img-6.jpg",
    altText: "Blog Thumbnail",
    author: "Ayoub Abdellaoui",
    date: "April 08",
    title: "Data, Models, and Monitoring in One Loop",
    width: 410,
    height: 294,
    slug: "data-models-and-monitoring-in-one-loop",
  },
];

export const posts = [
  {
    id: 1,
    imageSrc: "/assets/images/blog/single-post-card-img-1.png",
    category: "AI Engineering",
    title: "Building a Real-Time PPE Detection System with YOLOv8",
    slug: "building-a-real-time-ppe-detection-system-with-yolov8",
  },
  {
    id: 2,
    imageSrc: "/assets/images/blog/single-post-card-img-2.png",
    category: "Machine Learning",
    title: "Flood Hazard Prediction with Machine Learning",
    slug: "flood-hazard-prediction-with-machine-learning",
  },
  {
    id: 3,
    imageSrc: "/assets/images/blog/single-post-card-img-3.png",
    category: "Applied Data Science",
    title: "House Price Prediction Using Structured Features",
    slug: "house-price-prediction-using-structured-features",
  },
];

export const allBlogs = [
  ...blogData,
  ...blogData2,
  ...blogData3,
  ...blogData4,
  ...blogData5,
  ...blogData6,
  ...blogData7,
  ...posts,
];

export const categories = [
  { title: "AI Engineering", count: "01" },
  { title: "Machine Learning", count: "02" },
  { title: "Applied Data Science", count: "03" },
  { title: "Engineering", count: "04" },
];

export const tags = [
  "YOLOv8",
  "TensorFlow",
  "Scikit-learn",
  "OpenCV",
  "Streamlit",
  "Spring Boot",
  "Docker",
  "SQL",
  "Microservices",
  "Computer Vision",
];
