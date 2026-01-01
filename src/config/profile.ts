import { Github, Linkedin, Mail, MapPin, FileText } from "lucide-react";

export const profile = {
  name: "Mochammad Ilham Ramadhan",
  title: "Software Developer",
  bio: "Full-stack developer specializing in React, TypeScript & Java Spring Boot. Building scalable web applications.",
  location: "Malang, Indonesia",
  avatar: "/avatar.jpg", // Add your avatar image to public folder
  status: "Available for hire",
};

export const socialLinks = [
  {
    name: "GitHub",
    url: "https://github.com/yourusername",
    icon: Github,
    color: "hover:bg-gray-800 hover:text-white dark:hover:bg-gray-700",
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com/in/yourusername",
    icon: Linkedin,
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "Email",
    url: "mailto:ilhamram20@gmail.com",
    icon: Mail,
    color: "hover:bg-red-500 hover:text-white",
  },
  {
    name: "Resume",
    url: "/resume.pdf", // Add your resume PDF to public folder
    icon: FileText,
    color: "hover:bg-green-600 hover:text-white",
  },
];

export const locationIcon = MapPin;
