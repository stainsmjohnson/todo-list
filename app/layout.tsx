import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "TO-DO APP",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        {children}
      </body>
    </html>
  );
}
