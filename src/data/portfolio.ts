// Dữ liệu nội dung cho portfolio. Mọi giá trị dưới đây là PLACEHOLDER mẫu —
// thay bằng dữ liệu thật của bạn trước khi deploy. Xem README.md mục
// "Cần sửa gì trong src/data/portfolio.ts" để biết danh sách chi tiết.

export type SocialLink = {
  label: string;
  url: string;
};

export type Project = {
  name: string;
  /** Bài toán / vấn đề cần giải quyết. */
  problem: string;
  /** Phần bạn trực tiếp đảm nhận trong dự án. */
  myRole: string;
  tech: string[];
  /** Kết quả đạt được — bỏ trống (undefined) nếu chưa có số liệu. */
  result?: string;
  demoUrl?: string;
  githubUrl?: string;
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  /** Ví dụ: "2023 — Hiện tại" */
  period: string;
  description: string;
  tech?: string[];
};

export type Profile = {
  name: string;
  role: string;
  /** Mô tả bản thân trong đúng một câu, hiển thị dưới vai trò ở cột trái. */
  summary: string;
};

export type Contact = {
  email?: string;
  message?: string;
};

export const profile: Profile = {
  name: "Tên của bạn", // TODO: thay bằng tên thật
  role: "Vai trò / chức danh của bạn", // TODO: ví dụ "Software Engineer"
  summary:
    "Một câu mô tả ngắn về bạn và điều bạn đang theo đuổi.", // TODO: thay bằng mô tả thật
};

// TODO: thay url bằng link GitHub / LinkedIn thật, hoặc xoá mục không dùng.
// Để trống (mảng rỗng []) sẽ ẩn hẳn khối liên kết này ở cột trái.
export const socialLinks: SocialLink[] = [
  { label: "GitHub", url: "https://github.com/your-username" },
  { label: "LinkedIn", url: "https://linkedin.com/in/your-username" },
];

// TODO: thay bằng đường dẫn CV thật (đặt file trong thư mục public/, xem README).
// Để trống ("") hoặc xoá dòng này sẽ ẩn link CV ở cột trái.
export const cvUrl: string = "";

// TODO: thay bằng dự án thật của bạn. Mảng rỗng [] sẽ ẩn hẳn mục "Dự án nổi bật".
export const projects: Project[] = [
  {
    name: "Dự án mẫu 1", // TODO: thay bằng tên dự án thật
    problem: "Mô tả bài toán hoặc vấn đề dự án giải quyết.", // TODO
    myRole: "Mô tả phần bạn trực tiếp làm trong dự án.", // TODO
    tech: ["Next.js", "TypeScript", "Tailwind CSS"], // TODO
    result: undefined, // TODO: điền kết quả nếu có, ví dụ "Giảm 30% thời gian tải trang"
    demoUrl: undefined, // TODO: điền link demo nếu có
    githubUrl: undefined, // TODO: điền link GitHub nếu có
  },
];

// TODO: danh sách công nghệ đã dùng thật — chỉnh lại nếu cần. Mảng rỗng [] sẽ ẩn hẳn mục "Kỹ năng".
export const skills: SkillGroup[] = [
  { category: "Ngôn ngữ", items: ["Python", "C#", "TypeScript", "JavaScript", "SQL"] },
  { category: "Data & Streaming", items: ["Apache Kafka", "Apache Flink", "Apache Spark", "Apache Iceberg", "Trino", "dbt", "Apache Airflow", "MinIO"] },
  { category: "Backend", items: ["FastAPI", "ASP.NET Core", "Clean Architecture / DDD", "gRPC", "RabbitMQ", "Entity Framework Core"] },
  { category: "Frontend", items: ["React / Next.js", "Vue 3", "Tailwind CSS"] },
  { category: "AI / Agent tooling", items: ["Model Context Protocol (MCP)", "LangChain / LangGraph"] },
  { category: "Database", items: ["PostgreSQL", "SQL Server", "MongoDB", "SQLite"] },
  { category: "DevOps & Infra", items: ["Docker", "GitHub Actions", "Nginx", "Terraform"] },
];

// TODO: thay bằng kinh nghiệm thật của bạn. Mảng rỗng [] sẽ ẩn hẳn mục "Kinh nghiệm".
export const experience: ExperienceItem[] = [
  {
    role: "Vị trí công việc mẫu", // TODO
    company: "Tên công ty mẫu", // TODO
    period: "0000 — 0000", // TODO
    description: "Mô tả ngắn công việc và đóng góp của bạn tại đây.", // TODO
    tech: ["TypeScript", "React"], // TODO
  },
];

// TODO: thay bằng email thật và/hoặc lời mời liên hệ của bạn.
// Cả hai trường trống/undefined sẽ ẩn hẳn mục "Liên hệ".
export const contact: Contact = {
  email: "ban@vidu.com", // TODO: thay bằng email thật
  message: "Luôn sẵn sàng trò chuyện về các dự án mới hoặc cơ hội hợp tác.", // TODO
};
