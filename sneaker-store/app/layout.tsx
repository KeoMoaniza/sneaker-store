import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "./components/CartProvider";

export const metadata: Metadata = {
  title: "Sneaker Store",
  description: "A clean and beginner-friendly e-commerce experience for sneakers.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
