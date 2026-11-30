import type { Metadata } from "next";
import { Nunito } from "next/font/google";
<<<<<<< HEAD
import Header from "@/components/Header";
=======
>>>>>>> f641048c02438f59017f875af74acca55158ab97
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "KidsStream",
  description: "Safe, fun streaming for kids.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
<<<<<<< HEAD
      <body className="min-h-full font-sans">
        <Header />
        {children}
      </body>
=======
      <body className="min-h-full font-sans">{children}</body>
>>>>>>> f641048c02438f59017f875af74acca55158ab97
    </html>
  );
}
