import type { ShopPreview } from "@/app/precision-manufacturing/shop-intake";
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
const shops: ShopPreview[] = [
  {
    "company": {
      "name": "Fernpath Gauge & Fixture",
      "slug": "be14fb6e-a150-4a5e-9a6e-3f72e7c75d8e",
      "website": "",
      "source": "",
      "locations": [
        {
          "city": "Fort Collins",
          "state": "CO"
        }
      ],
      "processes": [
        "3-axis milling",
        "CNC turning"
      ],
      "description": "3-axis milling and CNC turning in Fort Collins, CO.",
      "materials": [
        "Aluminum",
        "Stainless Steel"
      ],
      "certifications": [],
      "industries": [
        "Robotics / Automation"
      ],
      "partTypes": [
        "Tooling"
      ],
      "orderSizes": [
        "Low Volume"
      ],
      "prototypeFriendly": true,
      "instantQuote": false,
      "specifications": {
        "Lead time": "8–14 days",
        "Accepted file formats": "STEP, PDF drawing",
        "Year founded": "2021",
        "Company type": "Independent shop"
      },
      "quoteMethod": "Request a quote through the company website.",
      "leadTimeBucket": "8–14 days",
      "image": {
        "file": "fernpath-gauge-fixture-example.webp",
        "alt": "Illustration of the fictional Fernpath Gauge & Fixture machine shop"
      },
      "sample": true
    },
    "founder": "Lee Hartwell",
    "answers": [
      {
        "id": "trade",
        "question": "How did you get into machining or fabrication?",
        "answer": "I started in a maintenance toolroom making replacement parts for packaging lines. That taught me to ask how a part gets used before I start cutting it."
      },
      {
        "id": "start",
        "question": "What made you decide to start or take over the shop?",
        "answer": "I opened Fernpath to take on the short fixture runs that local automation teams needed between prototype changes."
      },
      {
        "id": "custom-mail-3",
        "question": "What can a customer bring to the shop?",
        "answer": "Bring the part you need to hold and a drawing with the surfaces that matter. We can set both on the bench and work out how the operator will load the fixture."
      }
    ]
  }
];

export const approvedShops = shops.map(({ company, ...story }) => ({
  ...story,
  company: { ...company, storyHref: `/precision-manufacturing/shops/${company.slug}` },
}));

export function approvedShop(id: string) {
  return approvedShops.find(({ company }) => company.slug === id);
}

export function findApprovedTalent(id: string) {
  return approvedTalent.find((profile) => profile.id === id && !profile.sample);
}
