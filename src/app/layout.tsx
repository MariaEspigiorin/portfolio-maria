import type { Metadata } from "next";
import CustomCursor from "../components/ui/CustomCursor";
import "./global.css";
import LenisProvider from "../components/providers/LenisProvider";
import ScrollProgress from "../components/ui/ScrollProgress";
import PageTransition from "../components/animations/PageTransition";

export const metadata: Metadata = {
  title: "Maria Espigiorin",
  description: "Portfolio de Maria Espigiorin",
  icons: {
    icon: "/logo-maria.png",
    shortcut: "/logo-maria.png",
    apple: "/logo-maria.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <CustomCursor />
        <ScrollProgress />
        <LenisProvider />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
