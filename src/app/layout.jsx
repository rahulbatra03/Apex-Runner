import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: "Apex Runner | The Future of Motion",
  description: "Precision-crafted performance sneaker. Designed for comfort, engineered for movement.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} font-sans bg-background text-white/90 antialiased`}>
        {children}
      </body>
    </html>
  );
}
