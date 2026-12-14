import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Footer from "./components/layout/footer";
import { ThemeProvider } from "./components/layout/theme-provider";
import { BackToTop } from "./components/layout/back-to-top";
import { Navbar } from "./components/layout/navbar";
import { SiteMotion } from "./components/motion/site-motion";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vivek Vadher | Full Stack Developer",
  description: "Portfolio of Vivek Vadher — Full Stack Developer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      data-theme="dark"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem("vivek-theme");
                document.documentElement.setAttribute(
                  "data-theme",
                  theme === "light" ? "light" : "dark"
                );
              } catch {
                document.documentElement.setAttribute("data-theme", "dark");
              }
            `,
          }}
        />
      </head>

      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <SiteMotion />
          <Navbar />
          {children}
          <BackToTop />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}