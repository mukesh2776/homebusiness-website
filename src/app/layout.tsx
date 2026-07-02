import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Srimuthu Pile Foundation | Trusted Pile Contractors in Tamil Nadu",
  description: "SRIMUTHU PILE FOUNDATION provides reliable and professional pile foundation services across Tamil Nadu using modern equipment and experienced professionals. We specialize in tractor pile, manual auger, and solar pile foundations in Coimbatore and beyond.",
  keywords: "Pile Foundation Coimbatore, Pile Foundation Tamil Nadu, Tractor Pile Foundation, Tractor Pile Foundation Coimbatore, Pile Contractor Coimbatore, Piling Contractors Tamil Nadu, Manual Auger Pile Foundation, Auger Pile Foundation, Solar Pile Foundation, Pile Service Near Me, Foundation Contractor Coimbatore, Construction Foundation Services, Pile Drilling Services, Residential Pile Foundation, Commercial Pile Foundation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
