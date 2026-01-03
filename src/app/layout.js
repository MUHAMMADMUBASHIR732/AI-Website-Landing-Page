import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";




const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "DataCamp Landing",
  description: "Learn data and AI skills",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#020c1b] text-slate-200">
        {children}
      </body>
    </html>
  );
}
