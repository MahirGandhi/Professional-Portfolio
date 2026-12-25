import { projectsCore } from "./projectsCore";
import { surfaceGallery } from "./surfaceGallery";

const surfaceModelingProject = {
  slug: "surface-modeling-library",
  title: "Surface Modeling Library",
  category: "computer-aided design Skill Development",
  image: "",
  hideImage: true,
  summary: "A full visual library of computer-aided design models exploring sheet metal, surface modeling, assemblies, mechanisms, routing, and dynamic simulation workflows.",
  details: [
    "Built to demonstrate breadth across surfacing, sheet metal, mechanical assemblies, routing, motion constraints, and fit-for-function modeling",
    "Focused on manufacturability, clean feature strategy, geometric control, and visual communication of mechanical systems",
  ],
  metric: "15+ computer-aided design studies",
  skills: ["Siemens NX", "Sheet Metal", "Tube & Pipe Routing", "Freeform", "Assemblies", "Animation Designer"],
  sections: [
    {
      heading: "Purpose",
      body: "This library documents smaller computer-aided design studies used to build fluency across surfacing, mechanical assemblies, sheet metal workflows, routing, expressions, motion constraints, and design communication.",
    },
    {
      heading: "Modeling Range",
      body: "The set spans consumer-product forms, mechanical linkages, sheet-metal brackets, routed pipe systems, mechanism assemblies, tanks, housings, couplings, gears, and dynamic simulation rigs.",
    },
  ],
  gallery: surfaceGallery,
};

const x500AssemblyProject = {
  slug: "x500-drone-assembly-line",
  title: "X500 Drone Assembly Line",
  category: "Manufacturing Simulation",
  hideImage: true,
  summary: "I designed a five-station assembly line for the X500 drone and used a browser simulation to compare fixture loading, staffing, and workstation capacity.",
  metric: "94 to 105 accepted assemblies per modeled shift with the same three operators",
  skills: ["Line Design", "Discrete-Event Simulation", "Fixturing", "Robotic Fastening", "Process Planning"],
  demoUrl: "https://drone-assembly-cell.vercel.app/",
  sections: [
    {
      heading: "Problem",
      body: "I set a target of 105 accepted assemblies in a 420-minute shift and compared operator and robot fixture loading to see whether the same five stations could meet it.",
    },
    {
      heading: "Engineering Work",
      body: "I mapped the assembly sequence and modeled a frame fixture that locates the plates, retains the nuts, and releases the frame after all 16 fastening results pass. I used SimScript to schedule operators, workstations, and queues, and Three.js to replay the resulting shift.",
    },
    {
      heading: "Outcome",
      body: "Robot loading raised modeled output from 94 to 105 accepted assemblies with three operators. A ten-minute midshift pause cut that result to 103. A second frame workstation reached 110 with the same pause and required 30 m² more equipment space. The times and output are simulation results based on planning assumptions.",
    },
  ],
  details: [
    "Defined the five-station route, incoming arm modules, and conditions for releasing a finished frame.",
    "Modeled finite buffers, equipment downtime, and rework to compare how changes in staffing and workstation counts affect throughput.",
    "Built an interactive quality-hold example that stops the fixture for a missing nut and shows how the operator can recover the frame.",
  ],
};

export const projects = [...projectsCore, surfaceModelingProject, x500AssemblyProject];

