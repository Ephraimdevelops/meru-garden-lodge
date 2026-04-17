import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us | Meru Garden Lodge Company Profile",
    description: "Learn about Meru Garden Lodge's mission to simplify HR for the global workforce. Meet our team, explore our values, and join our journey.",
    openGraph: {
        title: "About Meru Garden Lodge | Building the Future of Work",
        description: "We believe that behind every employee record is a human being who deserves a great experience.",
        images: ["/images/office-environment.png"]
    }
};

export default function Layout({ children }: { children: React.ReactNode }) {
    return children;
}
