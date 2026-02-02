import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font",
});

export const metadata = {
  title: "Yumi",
  description: "Yumi is an e-commerce store showcasing a variety of products from DummyJSON — electronics, fashion, and more. Discover great deals and shop your favorites with ease!",
  icons: {
    icon: "logo.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-teal-50">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}