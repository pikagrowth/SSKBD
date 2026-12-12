// lib/data/team.ts
import { TeamMember } from '../types';

// NOTE: Make sure your TeamMember interface in '../types' includes:
// image?: string;

export const team: TeamMember[] = [
  {
    name: "Mangesh Shelar",
    role: "Founder",
    bio: "The visionary behind Shree Samarth Krupa Builders & Developers, Mangesh has led the company from its earliest projects to its current portfolio across Panvel and Navi Mumbai, driving a philosophy of honest construction and on-time delivery.",
    image: "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/team/mangesh-shelar.jpg"
  },
  {
    name: "Mansi Shelar",
    role: "Co-Founder",
    bio: "Co-founder and strategic partner, Mansi oversees brand direction and client relationships, ensuring every Shree Samarth Krupa Builders & Developers project reflects the same standard of quality and transparency the company was built on.",
    image: "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/team/mansi-shelar.jpg"
  },
  {
    name: "Tanaji Shankar Shelar",
    role: "Operations",
    bio: "Heading on-site operations, Tanaji coordinates contractors, timelines, and execution across active sites, keeping projects moving from foundation to handover.",
    image: "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/team/tanaji-shelar.jpg"
  },
  {
    name: "Krishna Patil",
    role: "Sales",
    bio: "The primary point of contact for prospective buyers, Krishna manages site visits, client queries, and closings, bridging Shree Samarth Krupa Builders & Developers's projects with the families who'll call them home.",
    image: "https://res.cloudinary.com/YOUR_CLOUD_NAME/image/upload/v1/team/krishna-patil.jpg"
  }
];
