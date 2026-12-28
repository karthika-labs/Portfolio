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
    title: "Online Loan Application & Verification System",
    objective:
      "A role-based loan management system with a multi-stage approval workflow for applicants, verifiers and administrators. JWT-secured REST APIs and an indexed MySQL schema power a responsive React interface for application status tracking.",
    stacks: ["React", "Node.js", "Express", "MySQL", "JWT", "React Bootstrap"],
    demoLinks: {
      frontend: "https://endearing-smakager-aa6935.netlify.app/",
    },
    sourceLinks: {
      frontend: "https://github.com/karthika-labs/loan-appversys-app",
      backend: "https://github.com/karthika-labs/loan-verification-system",
    },
  },
  {
    id: 3,
    title: "Invoice Management App",
    image: "invoice.png",
    objective:
      "A full-stack invoice management app with user registration and login (JWT), per-user invoice CRUD through a REST API and MongoDB, Redux Toolkit state management, invoice line items with tax and automatic totals, Paid/Pending status filtering, and print and PDF export.",
    stacks: [
      "React",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Formik",
      "Tailwind CSS",
      "jsPDF",
    ],
    demoLinks: {
      frontend: "https://phenomenal-creponne-238f3f.netlify.app/",
    },
    sourceLinks: {
      frontend: "https://github.com/karthika-labs/Guvi-project-2-InvoiceManagement",
      backend: "https://github.com/karthika-labs/Guvi-project-2-InvoiceManagement/tree/main/server",
    },
  },
];

// Smaller, focused projects — shown as a compact strip below the main cards.
export const miniProjects = [
  {
    id: 0,
    title: "Expense Tracker",
    stack: "React",
    description:
      "Add, edit and delete expenses with category and date filters and spending charts (Chart.js).",
  },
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

// Additional project outside the full-stack set — shown as its own card.
export const dataProject = {
  title: "Retail Sales & Customer Analytics Dashboard",
  tag: "Data Analytics",
  note: "Self-driven project on a simulated dataset of 5,000 orders",
  description:
    "An end-to-end analytics pipeline: Python generates and cleans the order data, SQL queries calculate KPIs, regional and monthly trends and top products, and a Chart.js dashboard presents the results. The analysis found that profit margin falls by 5.4 points at the maximum discount level.",
  stacks: ["Python", "pandas", "NumPy", "SQL", "SQLite", "Chart.js"],
  // Add a live dashboard link here once it is deployed.
  demoLinks: {},
  sourceLinks: {
    github: "https://github.com/karthika-labs/Retail-Sales-Customer-Analytics_Dashboard",
  },
};
