
export type Project = {
    slug: string;
    title: string;
    category: string;
    description: string;
    overview: string;
    techStack: string[];
    features: string[];
    github: string;
    challenges: string[];
    learnings: string[];
};

export const projects: Project[] = [
    {
        slug: "ai-interview-platform",
        title: "AI Interview Platform",
        category: "AI / Full Stack",
        description:
            "An AI-powered interview preparation platform featuring coding challenges, mock interviews, detailed AI feedback, and performance analytics.",
        overview:
            "AI Interview Platform is a full-stack interview preparation platform that combines AI-powered mock interviews, coding challenges, detailed evaluations, and progress tracking to simulate real interview experiences.",
        techStack: [
            "React",
            "TypeScript",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "Socket.io",
            "Monaco Editor",
        ],
        features: [
            "AI-powered mock interviews",
            "Coding challenges with real-time execution",
            "Detailed interview feedback",
            "Performance history tracking",
            "Authentication with JWT",
            "Responsive dashboard",
        ],
        github: "https://github.com/Vivekvadher1/Ai-interview-platform",
        challenges: [
            "Designing a scalable interview workflow.",
            "Handling AI response latency while maintaining a smooth user experience.",
            "Managing secure authentication and protected routes.",
        ],
        learnings: [
            "Building modular React applications.",
            "Designing scalable REST APIs.",
            "Creating reusable UI architecture with clean code principles.",
        ],
    },
    {
        slug: "portfolio",
        title: "Portfolio Website",
        category: "Frontend Development",
        description:
            "A modern portfolio website showcasing projects, skills, and experience with smooth animations and responsive design.",
        overview:
            "This portfolio website showcases my projects, technical skills, and development journey through a clean, responsive, and modern interface. It emphasizes reusable architecture, smooth interactions, and maintainable code while reflecting my approach to frontend development.",
        techStack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "React Bits",
        ],
        features: [
            "Responsive modern UI",
            "Reusable component architecture",
            "Smooth page animations",
            "Dynamic project pages",
            "Optimized performance",
        ],
        github: "https://github.com/Vivekvadher1/Portfolio-Website",
        challenges: [
            "Creating a reusable component architecture.",
            "Maintaining a consistent design system with theme tokens.",
            "Building responsive layouts for all screen sizes.",
        ],
        learnings: [
            "Improved UI/UX design thinking.",
            "Migrating a React SPA to the Next.js App Router.",
            "Building maintainable React applications.",
        ],
    },
    {
        slug: "flipkart-clone",
        title: "Flipkart Clone",
        category: "Full Stack Development",
        description:
            "A full-stack e-commerce application featuring authentication, product browsing, cart management, and order workflow.",
        overview:
            "Flipkart Clone is a full-stack e-commerce application inspired by Flipkart. It includes user authentication, product browsing, shopping cart functionality, and order management while demonstrating real-world application architecture and scalable backend integration.",
        techStack: [
            "React",
            "Node.js",
            "Express.js",
            "MongoDB",
            "JWT",
            "REST API",
            "Styled-Component",
        ],
        features: [
            "User authentication",
            "Product catalog",
            "Shopping cart",
            "Order management",
            "REST API integration",
            "Responsive design",
        ],
        github: "https://github.com/Vivekvadher1/Flipcart",
        challenges: [
            "Managing product and cart state efficiently.",
            "Designing secure authentication flows.",
            "Structuring backend APIs for scalability.",
        ],
        learnings: [
            "Full-stack application architecture.",
            "MongoDB schema design.",
            "REST API integration and state management.",
        ],
    },
    {
        slug: "virtual-try-on",
        title: "Virtual AI Try-On Studio",
        category: "Full Stack Development",
        description:
            "An AI-powered fashion e-commerce platform that lets users virtually try on clothing using personal photos or AI-generated models, alongside a complete shopping experience.",
        overview:
            "Virtual AI Try-On Studio is a full-stack fashion e-commerce application that combines AI-powered virtual clothing try-on with an online shopping experience. Users can visualize clothing on themselves using personal photos or virtual models, explore products with size and color variants, manage wishlists and carts, and place orders. The platform also includes personalized product recommendations, outfit combinations, secure authentication, and an admin dashboard for managing products, users, and orders.",
        techStack: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express.js",
            "MongoDB",
            "Mongoose",
            "JWT",
            "Cloudinary",
            "OOTDiffusion",
            "REST API",
        ],
        features: [
            "AI-powered virtual clothing try-on using personal photos or virtual models.",
            "Support for Tops, Bottoms, Dresses, Outerwear, and Ethnic Wear.",
            "Product catalog with size and color variants.",
            "Personalized product recommendations.",
            "AI outfit combinations and clothing pairing suggestions.",
            "Shopping cart and wishlist management.",
            "Checkout and order management.",
            "JWT-based authentication and role-based authorization.",
            "Admin dashboard for product, user, and order management.",
            "Secure image uploads with Cloudinary integration.",
            "Responsive user interface.",
        ],
        github: "https://github.com/Vivekvadher1/Virtual-TryOn",
        challenges: [
            "Integrating OOTDiffusion into the application for AI-powered virtual clothing try-on.",
            "Handling different clothing categories and mapping them to appropriate try-on regions.",
            "Managing product variants, including size, color, and variant-specific images.",
            "Implementing secure authentication and role-based access control.",
            "Connecting the frontend, backend, database, and Cloudinary image storage into a unified workflow.",
        ],
        learnings: [
            "Building a complete full-stack application using Next.js and Express.js.",
            "Integrating external AI inference services into a web application.",
            "Designing MongoDB schemas and managing product variants.",
            "Implementing JWT authentication and role-based authorization.",
            "Managing image uploads and cloud-based media storage.",
            "Building e-commerce workflows, including cart, wishlist, checkout, and order management.",
            "Developing reusable components and responsive user interfaces.",
        ],
    },
];

export const getProject = (slug: string) =>
    projects.find((project) => project.slug === slug);
