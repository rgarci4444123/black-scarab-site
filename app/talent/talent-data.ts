export const specialtySkills = {
  "Robotics & controls": ["ROS 2", "Motion planning", "Robot controls", "C++", "Python", "MoveIt"],
  "Computer vision": ["Machine vision", "Camera calibration", "OpenCV", "PyTorch", "3D perception", "Python"],
  "Simulation & digital twins": ["Isaac Sim", "Gazebo", "Digital twins", "Synthetic data", "USD", "ROS 2"],
  "Embedded & edge AI": ["Embedded Linux", "Jetson", "TensorRT", "Firmware", "C++", "ONNX"],
  "Hardware & mechanical design": ["CAD", "CAD for robotics", "DFM", "Prototyping", "Fixture design", "SolidWorks"],
  "Integration & deployment": ["Robot integration", "PLC", "Commissioning", "Safety validation", "Field diagnostics", "ROS 2"],
} as const;

export type Specialty = keyof typeof specialtySkills;
export const specialties = Object.keys(specialtySkills) as Specialty[];
export function skillsForSpecialties(primary: Specialty, secondary?: Specialty) {
  return [...new Set([...specialtySkills[primary], ...(secondary ? specialtySkills[secondary] : [])])];
}

export const availabilityOptions = ["Available now", "Available soon", "Limited availability"] as const;
export const workModes = ["Remote", "On-site", "Hybrid"] as const;

export type TalentProfile = {
  id: string;
  name: string;
  headline: string;
  location: string;
  workMode: (typeof workModes)[number];
  specialty: Specialty;
  secondarySpecialty?: Specialty;
  availability: (typeof availabilityOptions)[number];
  skills: string[];
  summary: string;
  projects?: string[];
  portrait?: string;
  portfolio?: string;
  resumeUrl?: string;
  sample?: boolean;
};

export const sampleProfiles: TalentProfile[] = [
  {
    id: "maya-chen", name: "Maya Chen", headline: "Robotics controls engineer", location: "Seattle, WA", workMode: "Remote",
    specialty: "Robotics & controls", availability: "Available now", skills: ["ROS 2", "Motion planning", "Robot controls", "C++"],
    summary: "I build motion and controls software for mobile robots and manipulators. I can help take a working prototype through repeatable motion tests and leave your team with a reproducible test setup.",
    projects: ["Bring up a ROS 2 motion stack for a mobile platform", "Tune trajectory tracking and document repeatability tests"],
    portrait: "/images/talent/maya-chen-example.webp", sample: true,
  },
  {
    id: "amina-okafor", name: "Amina Okafor", headline: "Computer vision and perception engineer", location: "Toronto, Canada", workMode: "Remote",
    specialty: "Computer vision", availability: "Available now", skills: ["Machine vision", "Camera calibration", "OpenCV", "PyTorch"],
    summary: "I design inspection and perception systems for real production settings. My work starts with the camera, lighting, and evaluation data so the team can measure what improves on the line.",
    projects: ["Set up a camera calibration and evaluation workflow", "Prototype a vision inspection station for mixed parts"],
    portrait: "/images/talent/amina-okafor-example.webp", sample: true,
  },
  {
    id: "daniel-reyes", name: "Daniel Reyes", headline: "Robotics simulation engineer", location: "Pittsburgh, PA", workMode: "Remote",
    specialty: "Simulation & digital twins", availability: "Available soon", skills: ["Isaac Sim", "Digital twins", "Synthetic data", "USD"],
    summary: "I turn robot cells and operating environments into simulations teams can use to test behavior. I focus on repeatable scenarios and documenting which assumptions matter when the system moves into the real world.",
    projects: ["Build a test environment for a warehouse robot", "Set up a synthetic data pipeline for camera coverage tests"],
    portrait: "/images/talent/daniel-reyes-example.webp", sample: true,
  },
  {
    id: "elena-marin", name: "Elena Marin", headline: "Embedded and edge AI engineer", location: "Austin, TX", workMode: "Hybrid",
    specialty: "Embedded & edge AI", availability: "Available now", skills: ["Embedded Linux", "Jetson", "TensorRT", "ONNX"],
    summary: "I help ship perception and inference onto devices with tight power, latency, or memory budgets. I can profile an existing pipeline, package a model for deployment, or bring up the device software around it.",
    projects: ["Profile latency and memory on an edge inference device", "Package an ONNX model for repeatable device deployment"],
    portrait: "/images/talent/elena-marin-example.webp", sample: true,
  },
  {
    id: "priya-shah", name: "Priya Shah", headline: "Mechanical design engineer for robotics", location: "Boston, MA", workMode: "Hybrid",
    specialty: "Hardware & mechanical design", availability: "Available soon", skills: ["CAD for robotics", "DFM", "Fixture design", "SolidWorks"],
    summary: "I design robot hardware, test fixtures, and end effectors for teams moving from a proof of concept to a buildable assembly. I prepare drawings and work through part and assembly tolerances with fabricators.",
    projects: ["Design a fixture for bench tests and pilot assembly", "Prepare a prototype mechanism for fabrication and inspection"],
    portrait: "/images/talent/priya-shah-example.webp", sample: true,
  },
  {
    id: "mateo-silva", name: "Mateo Silva", headline: "Field robotics integration specialist", location: "Chicago, IL", workMode: "On-site",
    specialty: "Integration & deployment", availability: "Limited availability", skills: ["Robot integration", "PLC", "Commissioning", "Field diagnostics"],
    summary: "I help teams install, commission, and troubleshoot robotic cells. I turn pilot observations into a handover plan operators and maintenance teams can use on the floor.",
    projects: ["Run site acceptance tests for an automated cell", "Diagnose recurring faults and create an operator handover"],
    portrait: "/images/talent/mateo-silva-example.webp", sample: true,
  },
  {
    id: "evan-brooks", name: "Evan Brooks", headline: "Robotics safety and validation engineer", location: "Grand Rapids, MI", workMode: "Hybrid",
    specialty: "Integration & deployment", secondarySpecialty: "Robotics & controls", availability: "Available soon", skills: ["Safety validation", "PLC", "Robot controls"],
    summary: "I help teams test how robot cells respond to faults, stops, and operator resets before handover. I turn risk assessments and control drawings into test plans that teams can repeat after a change.",
    projects: ["Build a safety validation plan for a new robot cell", "Document and test restart procedures after a line retrofit"],
    portrait: "/images/talent/evan-brooks-example.webp", sample: true,
  },
];
