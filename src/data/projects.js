import { projectsCore } from "./projectsCore";
import { surfaceGallery } from "./surfaceGallery";

const surfaceModelingProject = {
  slug: "surface-modeling-library",
  title: "Surface Modeling Library",
  category: "computer-aided design Skill Development",
  image: "",
  hideImage: true,
  summary: "I used these Siemens NX studies to practice different ways to model parts and mechanisms, from a lofted fuel tank to a routed tube frame and a formed sheet-metal bracket.",
  gallery: surfaceGallery,
};

const x500AssemblyProject = {
  slug: "x500-drone-assembly-line",
  title: "X500 Drone Assembly Line",
  category: "Manufacturing Simulation",
  image: "/media/projects/x500-exploded.webp",
  imageAlt: "Exploded X500 drone showing the frame plates, arms, propellers, and landing gear.",
  summary: "I designed and simulated a five-station drone assembly line to see whether robot loading could meet the shift target.",
  demoUrl: "https://drone-assembly-cell.vercel.app/",
  sections: [
    { heading: "Fixture and inspection", body: "The fixture locates the frame plates and holds the nuts. In the model, the frame only moves on after all 16 joint checks pass." },
    { heading: "What the model showed", body: "Robot loading met the target in an uninterrupted simulated shift. A ten-minute pause put it below target. With an extra frame station, operator loading still met the target after the same pause." },
  ],
};

export const projects = [...projectsCore, surfaceModelingProject, x500AssemblyProject];

