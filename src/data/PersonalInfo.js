import { CodeIcon, EduIcon, EduIconDark, ProjectIcon, ProjectIconDark, HTML, HTMLDark, CSS, CSSDark, JavaScript, JavaScriptDark, React, NODE, MongoDB, MySQL, Terraform, Docker, SnowflakeIcon, Kafka, Java, Python, Express, Azure, AWS, Kubernetes, GitLab, GitHubActions, AzureDevOps, Git, SonarQube, Jest, ESLint, Prettier, ClaudeCode } from "../Assets/icons/Icons"
import RentEase1 from "../Assets/projects/RentEase/RentEase1.png"
import RentEase2 from "../Assets/projects/RentEase/RentEase2.png"
import RentEase3 from "../Assets/projects/RentEase/RentEase3.png"
import RentEase4 from "../Assets/projects/RentEase/RentEase4.png"
import RentEase5 from "../Assets/projects/RentEase/RentEase5.png"
import RentEase6 from "../Assets/projects/RentEase/RentEase6.png"
import RentEase7 from "../Assets/projects/RentEase/RentEase7.png"
import Terraflex1 from "../Assets/projects/Terraflex/Terraflex1.png"
import Terraflex2 from "../Assets/projects/Terraflex/Terraflex2.png"
import MicroServices1 from "../Assets/projects/Micro-Services/Micro-Services1.png"
import MicroServices2 from "../Assets/projects/Micro-Services/Micro-Services2.png"
import MicroServices3 from "../Assets/projects/Micro-Services/Micro-Services3.png"
import MicroServices4 from "../Assets/projects/Micro-Services/Micro-Services4.png"
import MicroServices5 from "../Assets/projects/Micro-Services/Micro-Services5.png"
import MicroServices6 from "../Assets/projects/Micro-Services/Micro-Services6.png"
import MicroServices7 from "../Assets/projects/Micro-Services/Micro-Services7.png"
import CICD1 from "../Assets/projects/CI-CD-Learning/CI-CD-Learning1.png"
import CICD2 from "../Assets/projects/CI-CD-Learning/CI-CD-Learning2.png"





export const infoList = [
    { icon: EduIcon, iconDark: EduIconDark, title: 'Education', description: 'B.Tech in Computer Science, Vignan Institute of Technology and Science (2020 - 2024), CGPA 7.2 / 10' },
    { icon: CodeIcon, iconDark: CodeIcon, title: 'Languages & Tools', description: 'Java, JavaScript, Python, React, Node.js, Express, MongoDB, MySQL, Snowflake, Kafka, Terraform, Azure, AWS, Docker, Kubernetes, GitLab CI/CD, Azure DevOps, Claude Code' },
    { icon: ProjectIcon, iconDark: ProjectIconDark, title: 'Projects', description: 'TerraFlex, CICD Framework, MicroServices, RentEase' },

]

export const techStack = [
    { icon: Java, iconDark: Java, title: 'Java' },
    { icon: JavaScript, iconDark: JavaScriptDark, title: 'Java Script' },
    { icon: Python, iconDark: Python, title: 'Python' },
    { icon: HTML, iconDark: HTMLDark, title: 'HTML' },
    { icon: CSS, iconDark: CSSDark, title: 'CSS' },
    { icon: React, iconDark: React, title: 'React' },
    { icon: NODE, iconDark: NODE, title: 'Node' },
    { icon: Express, iconDark: Express, title: 'Express' },
    { icon: MongoDB, iconDark: MongoDB, title: 'MongoDB' },
    { icon: MySQL, iconDark: MySQL, title: 'My SQL' },
    { icon: SnowflakeIcon, iconDark: SnowflakeIcon, title: 'Snowflake' },
    { icon: Kafka, iconDark: Kafka, title: 'Kafka' },
    { icon: Azure, iconDark: Azure, title: 'Azure' },
    { icon: AWS, iconDark: AWS, title: 'AWS' },
    { icon: Terraform, iconDark: Terraform, title: 'Terraform' },
    { icon: Docker, iconDark: Docker, title: 'Docker' },
    { icon: Kubernetes, iconDark: Kubernetes, title: 'Kubernetes' },
    { icon: GitLab, iconDark: GitLab, title: 'GitLab CI/CD' },
    { icon: GitHubActions, iconDark: GitHubActions, title: 'GitHub Actions' },
    { icon: AzureDevOps, iconDark: AzureDevOps, title: 'Azure DevOps' },
    { icon: Git, iconDark: Git, title: 'Git' },
    { icon: SonarQube, iconDark: SonarQube, title: 'SonarQube' },
    { icon: Jest, iconDark: Jest, title: 'Jest' },
    { icon: ESLint, iconDark: ESLint, title: 'ESLint' },
    { icon: Prettier, iconDark: Prettier, title: 'Prettier' },
    { icon: ClaudeCode, iconDark: ClaudeCode, title: 'Claude Code' },
]

// Skills without a logo in the open icon sets
export const otherTools = ['ServiceNow', 'Husky', 'Veracode', 'Docker Compose', 'Azure Container Registry', 'Azure Container Apps', 'REST APIs', 'JWT', 'Cloudinary']

export const projects = [
    {
        photos: [Terraflex1, Terraflex2],
        title: "TerraFlex - Feature-Flag AWS Infrastructure Framework",
        description: "Open-source modular Terraform framework to provision AWS on demand. Every service (VPC, EC2, RDS, ECS Fargate, ALB, NLB, App Runner, Amplify, ECR, CloudTrail) is opt-in via boolean feature flags with automatic dependency resolution. Environment-specific configs (dev, staging, prod) and remote state in S3 with DynamoDB locking.",
        source: "https://github.com/bsuryateja777/TerraFlex",
    },
    {
        photos: [CICD1, CICD2],
        title: "CICD Framework - Production Deployment Pipeline",
        description: "Multi-stage GitLab CI/CD pipeline (Quality, Build, Deploy-Dev, Deploy-Prod) with quality gates (ESLint, Prettier, SonarQube, Veracode) that block failing code. Multi-stage Docker builds pushed to Azure Container Registry and deployed to Azure Container Apps, with manual approval for production. Husky git hooks and Jest tests with 80%+ coverage reporting.",
        source: "https://gitlab.com/bsuryateja777/cicd-learning",
    },
    {
        photos: [MicroServices1, MicroServices2, MicroServices3, MicroServices4, MicroServices5, MicroServices6, MicroServices7],
        title: "MicroServices - Event-Driven E-Commerce Platform",
        description: "Six independent Node.js/Express services (API Gateway, Auth, Product, Cart, Order, Wallet), each with its own database. Apache Kafka streams payment events between the Order and Wallet services. Docker Compose stack across three branches (local, fully containerised, environment-driven), structured for Kubernetes, AWS ECS or any platform.",
        source: "https://github.com/bsuryateja777/MicroServices",
    },
    {
        photos: [RentEase1, RentEase2, RentEase3, RentEase4, RentEase5, RentEase6, RentEase7],
        title: "RentEase - Full-Stack MERN Booking & Hosting Platform",
        description: "Full-stack MERN rental marketplace: property listing and management, city-based search and filtering, multi-photo uploads with Cloudinary, and date-range booking with tiered dynamic pricing. JWT cookie-based authentication with bcryptjs password hashing, responsive React UI, deployed on Render.",
        source: "https://github.com/bsuryateja777/RentEase",
        deployed: "https://rentease-frontend.onrender.com",
    },
]

export const experience = [
  {
    organisation: "Accenture",
    position: "Associate Software Engineer (Client: Siemens)",
    duration: "Oct 2024 - Present",
    description:
      "Work across Siemens Data Cloud's 35+ platforms in a team of 10+ handling 300+ service requests and incidents a week, mostly on Ai-Attack Azure. Contribute Terraform modules to its codebase (924 resource groups, 306 user accounts, 91 Azure subscriptions) and led development of Claude Code automation for account onboarding and IP whitelisting.",
  },
];
