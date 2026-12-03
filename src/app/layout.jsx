import { Anton, Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Danish Khan | Full-Stack Developer & DevOps Engineer",
  description:
    "Portfolio of Danish Khan, a Full-Stack MERN Developer and DevOps Engineer specializing in Next.js, React, Node.js, and CI/CD pipelines.",
  keywords:
    "Danish Khan, Web Developer, Full-Stack Developer, MERN Stack Developer, DevOps Engineer, Next.js Developer, React Developer, Mumbai, India, Portfolio",
  authors: [{ name: "Danish Khan" }],
  creator: "Danish Khan",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://danishkhan.vercel.app",
    title: "Danish Khan | Full-Stack Developer & DevOps Engineer",
    description:
      "Explore Danish Khan's projects, skills, and experience in building robust, modern web apps and deployment pipelines.",
    siteName: "Danish Khan Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Danish Khan | Full-Stack Developer & DevOps Engineer",
    description:
      "Explore Danish Khan's projects, skills, and experience in building robust, modern web apps and deployment pipelines.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${anton.variable} ${spaceGrotesk.variable} ${geistMono.variable} antialiased bg-[#E9E4DB] text-[#111311] min-h-screen flex flex-col selection:bg-[#111311] selection:text-[#E9E4DB]`}
      >
        {children}
      </body>
    </html>
  );
}
