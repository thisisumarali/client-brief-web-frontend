import { Syne, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "../../component/Navbar";
import MobileNav from "../../component/MobileNav";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata = {
  title: "WebBreif — AI Website Strategy Generator",
  description: "Turn client ideas into full website strategies using AI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable} h-full`}>
      <body className="antialiased">
        <span className="block lg:hidden">
          <MobileNav />
        </span>
        <span className="hidden lg:block">
          <Navbar />
        </span>
        <main className="min-h-full flex flex-col">{children}</main>
      </body>
    </html>
  );
}
