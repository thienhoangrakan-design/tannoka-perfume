import type { Metadata } from "next";
import {
  Be_Vietnam_Pro,
  Cormorant_Garamond,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GRENOUILLE — Olfactory Studio & Scent Lab | Hà Nội",
  description:
    "Xưởng điều chế nước hoa thủ công nghệ thuật tại 18 Ngõ Đặng Thai Mai, Tây Hồ, Hà Nội. Tự tay pha chế công thức phân tử mùi hương mang dấu ấn riêng và gửi gắm lời nhắn qua thiệp QR.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${cormorant.variable} ${beVietnamPro.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0A0A0C] text-[#F4EFE6] font-sans antialiased selection:bg-[#D4A373]/30 selection:text-[#F4EFE6]">
        {children}
      </body>
    </html>
  );
}
