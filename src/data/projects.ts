import type { Project } from "@/types/project";
import attendancePreview from "@/assets/projects/attendance-management-system/preview.png";

export const projects: Project[] = [
  {
    id: "attendance-management-system",

    title: "Attendance Management System",

    shortDescription:
      "A web application developed to manage student attendance.",

    description:
      "A complete attendance management platform built as an  1st year academic project using Yii2, PHP, React and MySQL.",

    technologies: [
      "PHP",
      "Yii2",
      "React",
      "MySQL",
      "Bootstrap"
    ],

    githubUrl: "",

    liveUrl: "",

    image: attendancePreview,

    featured: true,

    completed: false,

    year: 2026,
  },
];