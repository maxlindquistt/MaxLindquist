export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    title: string;
    slug: string;
    /** Short context line, e.g. project type · client/school. */
    context: string;
    /** One-sentence summary. */
    summary: string;
    /** 2-3 short points about what Max built. */
    highlights: string[];
    /** Most important first: cards show only the first 5. */
    tech: string[];
    liveUrl?: string;
    repoUrls: ProjectLink[];
    /** Path under /public. 1280x800 screenshot or diagram. */
    image?: string;
    /** Alt text for `image`. Defaults to "Screenshot of the <title> website". */
    imageAlt?: string;
}

// Copy is based on each repository's README, GitHub description, package.json and source.
// Keep it factual: no invented features, metrics or users.
export const projects: Project[] = [
    {
        title: "Cloudbook: Deploying Scalable Software",
        slug: "cloudbook",
        context: "Cloud native · Linnaeus University",
        summary:
            "A small Node.js guestbook app taken all the way from a static page to a three-node Kubernetes cluster on OpenStack, with a CI/CD pipeline, rolling updates and HTTPS.",
        highlights: [
            "Terraform provisions the OpenStack servers and Ansible installs a k3s cluster with one server and two agent nodes",
            "Pushing a git tag runs a GitLab CI pipeline that lints, tests, builds and pushes an image, then deploys it to the cluster",
            "Three replicas with readiness and liveness probes for zero-downtime rolling updates, behind a Traefik Ingress with HTTPS",
        ],
        tech: ["Kubernetes", "Docker", "Terraform", "Ansible", "Node.js", "GitLab CI", "Express", "MongoDB", "Redis", "OpenStack"],
        repoUrls: [{ label: "Code", url: "https://github.com/maxlindquistt/Deploy-scalable-software" }],
        image: "/projects/cloudbook-architecture.svg",
        imageAlt:
            "Architecture diagram: a git tag triggers GitLab CI, which builds an image to a container registry and deploys over SSH to a k3s cluster on OpenStack. Visitors reach a Traefik Ingress over HTTPS, which routes to the cloudbook app on three nodes, backed by MongoDB and Redis.",
    },
    {
        title: "bytapussel.se",
        slug: "bytapussel",
        context: "Full-stack · Live in production",
        summary:
            "A marketplace for swapping and selling jigsaw puzzles in Sweden, with listings, search and in-app chat, live at bytapussel.se.",
        highlights: [
            "TypeScript monorepo: a Next.js front end, a Fastify API with Drizzle and PostgreSQL, and a shared package of zod schemas and types",
            "Background jobs with pg-boss, and uploaded images processed to WebP with sharp and stored in S3-compatible storage",
            "Production stack on Docker Compose behind Caddy with automatic HTTPS, security headers and nightly database backups",
        ],
        tech: ["Next.js", "TypeScript", "Fastify", "PostgreSQL", "Docker", "Drizzle", "pg-boss", "Caddy", "Vitest"],
        liveUrl: "https://bytapussel.se/",
        repoUrls: [],
        image: "/projects/bytapussel.png",
    },
    {
        title: "IoT Dashboard",
        slug: "iot-dashboard",
        context: "Full-stack · Linnaeus University",
        summary:
            "A full-stack IoT app that shows live temperature and humidity readings from an ESP32 with a DHT22 sensor and lets you switch an LED on the device on and off.",
        highlights: [
            "Express backend that subscribes to an MQTT broker, stores readings in SQLite and pushes them to the browser with Socket.IO",
            "React dashboard with a live Recharts graph of the sensor history",
            "REST endpoints for reading history and for sending LED commands over MQTT",
        ],
        tech: ["React", "Node.js", "Express", "Socket.IO", "MQTT", "ESP32", "SQLite", "Recharts", "Tailwind CSS", "Vite"],
        repoUrls: [
            { label: "Frontend code", url: "https://github.com/maxlindquistt/iot-dashboard" },
            { label: "Backend code", url: "https://github.com/maxlindquistt/iot-backend" },
        ],
        image: "/projects/iot-architecture.svg",
        imageAlt:
            "Architecture diagram: an ESP32 with a DHT22 sensor publishes temperature and humidity readings to a HiveMQ MQTT broker. An Express backend subscribes, stores them in SQLite and pushes them to a React dashboard with Socket.IO. LED commands from the dashboard go back through the backend and the broker to the device.",
    },
    {
        title: "The Movie API + CineScope",
        slug: "movie-api-cinescope",
        context: "REST API + data dashboard",
        summary:
            "A Go REST API serving 190,000+ records from Kaggle's The Movies Dataset, plus CineScope, a Next.js dashboard for exploring it with charts and AI-powered semantic search.",
        highlights: [
            "Go API with Gin, GORM and PostgreSQL: JWT auth, filtering, pagination, HATEOAS links and Swagger docs, tested with Postman/Newman in CI",
            "Next.js dashboard with GitHub sign-in, Chart.js charts and a filterable movie browser",
            "Semantic search where Gemini turns a plain-English query into search parameters, then re-ranks the results server-side",
        ],
        tech: ["Go", "Next.js", "PostgreSQL", "TypeScript", "Gin", "GORM", "JWT", "Gemini", "Chart.js", "Tailwind CSS"],
        repoUrls: [
            { label: "API code", url: "https://github.com/maxlindquistt/the-movie-api" },
            { label: "Dashboard code", url: "https://github.com/maxlindquistt/WT-Web-for-Data-Science" },
        ],
        image: "/projects/cinescope.png",
        imageAlt:
            "Screenshot of the CineScope dashboard showing charts of movies by genre, vote average distribution, releases per year and budget versus revenue.",
    },
];
