import type { Metadata } from "next";
import ProjectsGalleryClient from "@/components/projects/ProjectsGalleryClient";

export const metadata: Metadata = {
  title: "Projects & Portfolio | Gagangiri Glass House",
  description:
    "Explore our completed architectural glass, aluminium sliding systems, frameless glass railings, and luxury interior projects.",
};

export default function ProjectsPage() {
  return <ProjectsGalleryClient />;
}
