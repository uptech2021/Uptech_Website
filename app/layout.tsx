import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ourlime by UpTech Incorporated — Connect, shop, learn and play in Trinidad and Tobago",
  description: "Ourlime is a free community app made in Trinidad and Tobago by UpTech Incorporated: communities, local shopping, a verified marketplace, online courses, projects and Trini games in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body data-grad="subtle">
        {children}
      </body>
    </html>
  );
}
