import { Roboto } from "next/font/google";
import ThemeProvider from "../components/ThemeContext";
import Navbar from "../components/Navbar";
import ThemeSwitcher from "../components/ThemeSwitcher";
import Footer from "../components/Footer";
import "./globals.css";

const roboto = Roboto({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Kirti Bandana Ram — Portfolio",
  description: "Portfolio of Kirti Bandana Ram: education, experience, skills, and projects.",
};

const navOptions = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Uses", path: "/uses" },
];

const footerLinks = [
  { title: "Email", url: "mailto:kirtibr@ensign.edu" },
  { title: "Phone", url: "tel:+14353156311" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body className={roboto.className}>
        <ThemeProvider>
          <header className="mx-auto mb-7 flex w-full max-w-[1100px] items-center justify-between gap-4 px-5 pt-5 sm:px-8 lg:px-10">
            <div className="flex items-center gap-3 sm:gap-5">
              <Navbar options={navOptions} />
              <ThemeSwitcher />
            </div>
          </header>
          {children}
          <Footer links={footerLinks} />
        </ThemeProvider>
      </body>
    </html>
  );
}
