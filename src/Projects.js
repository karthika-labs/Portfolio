export const projects = [
  {
    id: 1,
    title: "Recipe Sharing & Meal Planner",
    image: "fsd.jpeg",
    objective:
      "A full-stack recipe and meal-planning platform with user authentication, protected routes, and complete CRUD for recipes and meal plans. Includes MongoDB-backed search, ratings, comments, Cloudinary image uploads, and shopping-list export.",
    stacks: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "jsPDF",
      "react-to-print",
    ],
    demoLinks: {
      frontend: "https://recipeslab.netlify.app/register",
      backend: "https://guvi-capstone-be.onrender.com/",
    },
    sourceLinks: {
      frontend: "https://github.com/karthika-labs/Guvi_capstone_FE",
      backend: "https://github.com/karthika-labs/Guvi_capstone_BE",
    },
  },
  {
    id: 2,
    title: "Invoice Management System",
    image: "invoice.png",
    objective:
      "A React-based invoice management application with dynamic tax calculations, PDF export, status-based sorting/filtering, and full invoice CRUD, backed by a context-driven state layer.",
    stacks: [
      "React",
      "Context API",
      "Formik",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "jsPDF",
      "html2canvas",
    ],
    demoLinks: {
      frontend: "https://gilded-churros-2acef4.netlify.app/",
    },
    sourceLinks: {
      frontend:
        "https://github.com/karthika-labs/Guvi-project-2-InvoiceManagement",
    },
  },
  {
    id: 3,
    title: "Smart Expense Tracker",
    image: "expense.png",
    objective:
      "A React expense-tracking application with category-wise classification, date-based filtering, grouped views, and visual totals using pie and bar charts.",
    stacks: ["React", "Context API", "Formik", "Tailwind CSS", "Recharts"],
    demoLinks: {
      frontend: "https://statuesque-sable-2e4d8e.netlify.app/",
    },
    sourceLinks: {
      frontend: "https://github.com/karthika-labs/Guvi-project-1",
    },
  },
];

// Smaller, focused projects — shown as a compact strip below the main cards.
export const miniProjects = [
  {
    id: 1,
    title: "Shopping Cart",
    stack: "React",
    description:
      "Item management with quantity control and dynamic total price calculation.",
  },
  {
    id: 2,
    title: "Memory Game",
    stack: "JavaScript",
    description:
      "Dynamic grid generation with card-flip logic and score tracking.",
  },
];