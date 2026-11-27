import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "ТЕКСТУРА",
  description: "Интернет-магазин одежды ТЕКСТУРА",
};

function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b px-5 md:px-10">
      <img
        src="/images/lipop.png"
        alt="!"
        className="h-6 w-6 "/>
      <Link href="/" className="text-xl ">
        ТЕКСТУРА
      </Link>
      <img
        src="/images/lopop.png"
        alt="!"
        className="h-6 w-6 "/>
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-20 flex flex-col items-center gap-5 px-5 py-8 text-xs">
      <p>© ТЕКСТУРА</p>

      <div className="flex flex-wrap justify-center gap-5">
        <p>Контакты</p>
        <p>Возврат</p>
        <p>Оферта</p>
        <p>О нас</p>
        <Link href="/lookbook">Lookbook</Link>
      </div>
    </footer>
  );
}
export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="min-h-screen bg-white font-sans text-black">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}