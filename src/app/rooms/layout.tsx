import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Features | Meru Garden Lodge HR System",
    description: "Explore our comprehensive suite of HR tools including Global Payroll, Recruitment Pipeline, Attendance Tracking, and Employee Self-Service.",
    openGraph: {
        title: "Meru Garden Lodge Features | The Operating System for Modern HR",
        description: "From hiring to retiring, Meru Garden Lodge provides the tools you need to build a world-class organization.",
        images: ["/images/social-share.png"]
    }
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
