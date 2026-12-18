export type Locale = "en" | "vi";
export type Localized = Record<Locale, string>;
export const profile = {
  name: "Nguyễn Xuân Trường",
  role: "Software Developer",
  email: "truongss04@gmail.com",
  github: "https://github.com/XTruong291",
  cv: "/NguyenXuanTruong_CV.pdf",
};
export interface Project {
  id: string;
  title: Localized;
  description: Localized;
  role: Localized;
  tags: string[];
  images: [string, string, string];
  demoUrl?: string;
  repositoryUrl?: string;
  isPlaceholder?: boolean;
}
// Replace these examples with your own work, screenshots and URLs.
export const projects: Project[] = [
  {
    id: "01",
    isPlaceholder: true,
    title: { en: "E-Commerce.", vi: "Thương mại điện tử." },
    description: {
      en: "E-commerce web application project with integrated AI for sales data analysis.",
      vi: "Dự án ứng dụng web thương mại điện tử tích hợp AI phân tích dữ liệu bán hàng",
    },
    role: { en: "Full-stack development", vi: "Phát triển full-stack" },
    tags: ["React", "FastAPI", "MySQL"],
    images: [
      "/images/commerce-detail.png",
      "/images/commerce-stats.png",
      "/images/commerce.png",
    ],
    repositoryUrl: "https://github.com/XTruong291/Electronics-E-Commerce"
  },
  {
    id: "02",
    isPlaceholder: true,
    title: { en: "Tool, automatic credits registration(NEU).", vi: "Công cụ, đăng ký tín chỉ tự động(NEU)." },
    description: {
      en: "Automated credits registration tools help students reduce the chance of missing out on course registrations when they have to compete for credits on registration day.",
      vi: "Công cụ đăng ký tự động tín chỉ giúp sinh viên giảm tỷ lệ bị lỡ đăng ký môn khi phải tranh nhau tín chỉ ngày đăng ký tín.",
    },
    role: { en: "AI application development", vi: "Phát triển ứng dụng AI" },
    tags: ["Celery", "Redis", "FastAPI"],
    images: [
      "/images/rag-detail.png",
      "/images/rag-stats.png",
      "/images/rag.png",
    ],
    repositoryUrl: "https://github.com/XTruong291/Auto-Regist-Credits-NEU"

  },
  // {
  //   id: "03",
  //   isPlaceholder: true,
  //   title: { en: "Your next big idea.", vi: "Ý tưởng lớn tiếp theo." },
  //   description: {
  //     en: "Make this one yours. Introduce a project, explain your contribution, and share a working demo.",
  //     vi: "Biến khung mẫu này thành dự án của bạn. Giới thiệu ý tưởng, đóng góp cá nhân và bản demo.",
  //   },
  //   role: { en: "Software development", vi: "Phát triển phần mềm" },
  //   tags: ["TypeScript", "React", "REST API"],
  //   images: [
  //     "/images/dev-detail.svg",
  //     "/images/dev-stats.svg",
  //     "/images/dev.svg",
  //   ],
  // },
];
export const skills = [
  {
    title: "Backend",
    tools: "FastAPI · Python · Spring Boot · REST APIs",
    description: {
      en: "From application logic to the APIs that connect everything.",
      vi: "Từ logic ứng dụng đến API kết nối các thành phần.",
    },
  },
  {
    title: "Frontend",
    tools: "React · TypeScript · Next.js · Tailwind CSS",
    description: {
      en: "Responsive interfaces with a focus on clarity and usability.",
      vi: "Giao diện thích ứng, tập trung vào sự rõ ràng và dễ sử dụng.",
    },
  },
  {
    title: "AI & RAG",
    tools: "GenAI integration · RAG pipelines · Prompt structuring",
    description: {
      en: "Connecting AI workflows with practical user experiences.",
      vi: "Kết nối quy trình AI với trải nghiệm người dùng thực tế.",
    },
  },
  {
    title: "Databases",
    tools: "MySQL · PostgreSQL · SQL",
    description: {
      en: "Working with the data behind modern web applications.",
      vi: "Làm việc với dữ liệu nền tảng của các ứng dụng web.",
    },
  },
  {
    title: "Tools & Practices",
    tools: "Git · Docker · Postman · Layered architecture",
    description: {
      en: "The everyday tools for building and collaborating.",
      vi: "Công cụ hàng ngày để phát triển phần mềm và cộng tác.",
    },
  },
];
