import kafka from "@/public/kafka-retrier.png";
import portfolio from "@/public/portfolio.png";
import survey from "@/public/survey.png";
import {
  FaFacebook,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";

export const LOREM_50 =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius dolor reprehenderit est numquam at accusantium dolores neque temporibus fuga aperiam molestias quos, et, iure laborum natus! Ex explicabo dicta cupiditate minus aut, sequi facilis corrupti porro commodi inventore libero. Beatae veritatis minima saepe, sint inventore fugit vel quidem quia voluptatum.";
export const LOREM_20 =
  "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maxime ea praesentium sunt vel harum nesciunt labore corrupti ducimus necessitatibus! Hic!";

export const ROUTES = [
  {
    text: "Home",
    path: "/",
  },
  {
    text: "Posts",
    path: "/posts",
  },
];

export const EXPERIENCE_SUMMARY = {
  yearsOfExperience: "5+",
  industries: ["Banking", "Fintech", "Travel", "E-commerce"],
  location: "Chennai, India",
};

export const WORK_EXPERIENCE = [
  {
    company: "MX",
    monogram: "MX",
    link: "https://www.mx.com",
    location: "Chennai, Tamil Nadu, India",
    workMode: "Hybrid",
    duration: "4 mos",
    current: true,
    highlight: "Forward Deployed Engineering (FDE)",
    roles: [
      {
        role: "Senior Software Engineer I",
        employmentType: "Full-time",
        period: "Sep 2026 – Present",
        duration: "4 mos",
        current: true,
      },
    ],
  },
  {
    company: "CaratLane - A TATA Product",
    monogram: "CL",
    link: "https://www.caratlane.com",
    location: "Chennai, Tamil Nadu, India",
    workMode: "On-site",
    duration: "3 yrs 3 mos",
    roles: [
      {
        role: "Senior Software Engineer I",
        employmentType: "Full-time",
        period: "Apr 2025 – Sep 2026",
        duration: "1 yr 6 mos",
        skills: ["Google Apps Script", "Gatling", "AI Tooling", "CI/CD"],
      },
      {
        role: "Software Engineer II",
        employmentType: "Full-time",
        period: "Jul 2023 – Apr 2025",
        duration: "1 yr 10 mos",
        skills: ["Apache Kafka", "Ruby on Rails", "MySQL"],
      },
    ],
  },
  {
    company: "Pickyourtrail",
    monogram: "PY",
    link: "https://www.pickyourtrail.com",
    location: "Chennai, Tamil Nadu, India",
    workMode: "On-site",
    duration: "2 yrs",
    roles: [
      {
        role: "SDE I",
        employmentType: "Full-time",
        period: "Aug 2021 – Jul 2023",
        duration: "2 yrs",
        skills: ["React Native", "TypeScript"],
      },
    ],
  },
  {
    company: "Clayfin",
    monogram: "CF",
    link: "https://www.clayfin.com/",
    location: "Chennai, Tamil Nadu, India",
    workMode: "Hybrid",
    duration: "8 mos",
    roles: [
      {
        role: "Software Intern",
        employmentType: "Internship",
        period: "Jan 2021 – Aug 2021",
        duration: "8 mos",
        skills: [
          "Core Java",
          "Spring Boot",
          "Spring MVC",
          "Apache Camel",
          "SQL",
        ],
      },
    ],
  },
];

export const EDUCATION = [
  {
    institutionName: "Dwaraka Doss Goverdhan Doss Vaishnav College",
    location: "Chennai, Tamil Nadu",
    period: "2016 – 2021",
    degrees: [
      {
        yrsOfStudies: "2019 – 2021",
        designation: "Master of Computer Applications (M.C.A)",
        level: "Postgraduate",
      },
      {
        yrsOfStudies: "2016 – 2019",
        designation: "Bachelor of Computer Applications (B.C.A)",
        level: "Undergraduate",
      },
    ],
  },
  {
    institutionName: "St. Thomas Matriculation & Hr. Sec. School",
    location: "Chennai, Tamil Nadu",
    period: "2016",
    degrees: [
      {
        yrsOfStudies: "2016",
        designation: "Higher Secondary",
        level: "Schooling",
      },
    ],
  },
];

export const SKILLS = [
  {
    heading: "Languages",
    skills: [
      {
        src: "java.svg",
        name: "Java",
      },
      {
        src: "js.svg",
        name: "JavaScript",
      },
      {
        src: "ts.svg",
        name: "TypeScript",
      },
      {
        src: "ruby.svg",
        name: "Ruby",
      },
    ],
  },
  {
    heading: "Frontend",
    skills: [
      {
        src: "react.svg",
        name: "React",
      },
      {
        src: "next.svg",
        name: "NextJS",
        icon: RiNextjsFill,
      },
      {
        src: "react-native.svg",
        name: "React Native",
      },
      {
        src: "tailwind.svg",
        name: "Tailwind CSS",
      },
      {
        src: "styled-components.svg",
        name: "Styled Components",
      },
      {
        src: "redux.svg",
        name: "Redux",
      },
      {
        src: "jotai.svg",
        name: "Jotai",
      },
      {
        src: "react-query.svg",
        name: "React Query",
      },
    ],
  },
  {
    heading: "Backend",
    skills: [
      {
        src: "spring-boot.svg",
        name: "Spring Boot",
      },
      {
        src: "nodejs.svg",
        name: "NodeJs",
      },
      {
        src: "nestjs.svg",
        name: "NestJs",
      },
      {
        src: "ror.svg",
        name: "Ruby on Rails",
      },
      {
        src: "kafka.svg",
        name: "Apache Kafka",
      },
      {
        src: "graphql.svg",
        name: "GraphQL",
      },
      {
        src: "jest.svg",
        name: "Jest",
      },
    ],
  },
  {
    heading: "Databases",
    skills: [
      {
        src: "mysql.svg",
        name: "MySQL",
      },
      {
        src: "mongo.svg",
        name: "MongoDB",
      },
      {
        src: "postgres.svg",
        name: "PostgresSQL",
      },
    ],
  },
  {
    heading: "DevOps",
    skills: [
      {
        src: "docker.svg",
        name: "Docker",
      },
      {
        src: "jenkins.svg",
        name: "Jenkins",
      },
      {
        src: "kubernetes.svg",
        name: "Kubernetes",
      },
    ],
  },
];

export const SOCIAL = [
  {
    Icon: FaGithub,
    link: "https://github.com/krish7x",
  },
  {
    Icon: FaLinkedin,
    link: "https://linkedin.com/in/krish7x",
  },
  {
    Icon: FaInstagram,
    link: "https://instagram.com/krish7x",
  },
  {
    Icon: FaFacebook,
    link: "https://facebook.com/krish7x",
  },
  {
    Icon: FaTwitter,
    link: "https://x.com/_krish7x",
  },
];

export const PROJECTS = [
  {
    title: "CL Survey Dashboard",
    src: survey,
    link: "https://github.com/krish7x/cl-survey-dashboard.git",
    description:
      "The CL Survey application is an innovative tool built on top of Next.js, designed to simplify the creation and management of surveys. Featuring a user-friendly interface with drag-and-drop functionality, it allows users to easily design surveys and analyze responses in real-time. The application ensures a smooth and responsive experience across all devices. It also offers customizable templates and seamless integration with popular platforms for data export and sharing. Our project won first place at the February 2024 hackathon, reflecting its effectiveness and user appeal.",
    skills: [
      "Typescript",
      "NextJS",
      "Turbo",
      "Fastify",
      "Prisma",
      "Mongo",
      "Framer Motion",
      "Next UI",
      "Jotai",
    ],
  },
  {
    title: "Kafka Retrier NPM Package",
    src: kafka,
    link: "https://github.com/krish7x/kafka-retrier",
    description:
      "Kafka Retrier is a Node.js package that simplifies Kafka message retries and dead-letter-queue (DLQ) handling. Easily integrated with KafkaJS, it provides immediate and delayed retry mechanisms and supports custom logic for each. The package also includes a DLQ mechanism for unprocessable messages. Quick to install via npm, Kafka Retrier enhances the reliability of your Kafka message processing workflows.",
    skills: ["Typescript", "KafkaJS", "Tsup"],
  },
  {
    title: "My Portfolio",
    src: portfolio,
    link: "https://github.com/krish7x/my-portfolio",
    description:
      "This is my personal portfolio, built using Next.js and Tailwind CSS. All components are custom-built, and the domain was purchased from GoDaddy and hosted on Vercel. Thanks to Vercel for seamless hosting and deployment services. You can check out the full code for this website on my GitHub. Exciting things are coming ahead!",
    skills: ["Typescript", "NextJS", "Framer Motion", "Tailwind CSS"],
  },
];
