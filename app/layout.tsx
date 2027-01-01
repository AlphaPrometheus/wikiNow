import type { Metadata } from "next";
import { Chakra_Petch, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/components/providers/QueryProvider";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "PHANTOM WAR: THE ACE // Tactical Game Wiki",
  description:
    "Cơ sở dữ liệu chiến thuật chính thức cho Phantom War: The Ace — Vũ khí, Đặc vụ, Bản đồ, Meta & Devlog.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${chakraPetch.variable} ${inter.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#07090d] text-[#e6edf3] selection:bg-[#00e5ff]/25 selection:text-[#00e5ff]">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
