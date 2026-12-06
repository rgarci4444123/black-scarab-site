import type { TalentProfile } from "@/app/talent/talent-data";

// Use the submission ID for a stable listing reference. Keep contact emails in the inbox.
export const approvedTalent: TalentProfile[] = [
  {
    id: "3fba6469-6fc9-4cf2-854a-d3f270cf6c9d",
    name: "Newaz Chowdhury",
    headline: "AI Consultant",
    location: "California",
    workMode: "Remote",
    specialty: "Embedded & edge AI",
    availability: "Limited availability",
    skills: ["Embedded Linux", "TensorRT", "C++"],
    summary: "I work with providing and annotating data. Data collection, labeling, analytics, coding and more.",
    portrait: "/images/talent/newaz-chowdhury.webp",
    resumeUrl: "/documents/talent/newaz-chowdhury-resume.pdf",
  },
  {
    "id": "43657d47-bead-464f-8426-0570680a84ad",
    "skills": [
      "ROS 2",
      "Robot controls",
      "Commissioning"
    ],
    "specialty": "Robotics & controls",
    "secondarySpecialty": "Integration & deployment",
    "name": "Mara Fenwick",
    "headline": "Robotics controls and commissioning consultant",
    "location": "Madison, WI",
    "workMode": "Hybrid",
    "availability": "Available soon",
    "summary": "I help small automation teams bring up ROS 2 workcells, test startup and operator resets, and document handoffs to plant operators.",
    "portrait": "/images/talent/mara-fenwick-example.webp",
    "resumeUrl": "/documents/talent/mara-fenwick-resume.pdf",
    "sample": true
  }
];

export function findApprovedTalent(id: string) {
  return approvedTalent.find((profile) => profile.id === id && !profile.sample);
}
