import "./globals.css";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "The LEGENDS School",
  description: "Official homepage for The LEGENDS School.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
