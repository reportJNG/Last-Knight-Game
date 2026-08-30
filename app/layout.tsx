import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Last knight",
};
import { ThemeProvider } from "./Components/ThemeProvider";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
