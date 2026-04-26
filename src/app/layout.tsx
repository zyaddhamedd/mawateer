import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "الاتحاد - مواتير وفلاتر المياه",
  description: "مواتير وفلاتر بأعلى جودة للسوق المصري. قوة المياه تبدأ من هنا.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${tajawal.variable} font-sans bg-black text-white antialiased selection:bg-blue-500/30 selection:text-blue-200 cursor-none`}>
        <CustomCursor />
        <Navbar />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
