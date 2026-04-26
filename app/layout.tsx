import type { Metadata } from "next";
import { AntdRegistry } from '@ant-design/nextjs-registry';
import { ThemeProvider } from '@/context/ThemeContext';
import SmoothScroll from '@/components/SmoothScroll';
import "./globals.css";

export const metadata: Metadata = {
  title: "NIWAX - Creative Web Development Company",
  description: "Creative Web Development Company",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <ThemeProvider>
          <AntdRegistry>
            {children}
          </AntdRegistry>
        </ThemeProvider>
      </body>
    </html>
  );
}