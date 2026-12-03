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
