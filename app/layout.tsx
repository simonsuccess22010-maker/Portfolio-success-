import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simon Success Oluebube | Computer Engineering Student & Builder",
  description: "Portfolio of Simon Success Oluebube — Computer Engineering student, developer, technology enthusiast and creative problem solver.",
  metadataBase: new URL("https://simon-success-portfolio.vercel.app"),
  openGraph: { title: "Simon Success Oluebube", description: "Technology, creativity and practical problem-solving.", type: "website" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
