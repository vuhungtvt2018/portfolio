import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Duong Vu Hung | AI Engineer",
  description:
    "Industrial AI Engineer with 3+ years of experience building production AI systems for manufacturing, robotics, and edge AI platforms. Specializing in Computer Vision, Edge AI, and Smart Factory solutions.",
  keywords:
    "AI Engineer, Computer Vision, Edge AI, Robotics, NVIDIA Jetson, Smart Factory, Machine Learning, Vietnam",
  authors: [{ name: "Duong Vu Hung" }],
  openGraph: {
    title: "Duong Vu Hung | AI Engineer",
    description:
      "Industrial AI Engineer specializing in Computer Vision, Edge AI & Smart Factory AI.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${outfit.variable} font-sans antialiased bg-background text-foreground`}
      >
        {/* Deep dark gradient background */}
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(14,30,54,1),rgba(2,6,23,1))]"></div>
        {/* Subtle grid noise overlay */}
        <div className="fixed inset-0 -z-10 bg-[url('/noise.svg')] opacity-[0.15] brightness-100 contrast-150"></div>
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
