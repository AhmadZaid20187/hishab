import { Geist, Geist_Mono } from "next/font/google";
import Toaster from "@/components/ui/Toaster";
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
  title: { default: "Hishab: know where your money goes", template: "%s | Hishab" },
  applicationName: "Hishab",
  description:
    "Hishab is a personal finance app for tracking income and expenses, setting monthly budgets and seeing where your money goes, in taka.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
