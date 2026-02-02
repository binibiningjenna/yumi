import { Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="flex flex-col sm:flex-row justify-between items-center gap-8 p-10 text-neutral-content" style={{ background: "var(--primaryColor)" }}>
      <aside className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2">
        <img src="/logo.png" alt="Logo" className="w-12 h-12" />
        <p className="text-sm text-white max-w-xs">Your one-stop online store for quality products across all categories. Shop with ease and confidence!</p>
      </aside>

      <nav className="flex flex-col items-center sm:items-end gap-4">
        <h6 className="footer-title text-white font-semibold">Follow Us</h6>
        <div className="flex gap-4">
          <a>
            <Facebook className="w-6 h-6 text-white hover:text-var-secondaryColor transition" />
          </a>
          <a>
            <Twitter className="w-6 h-6 text-white hover:text-var-secondaryColor transition" />
          </a>
          <a>
            <Instagram className="w-6 h-6 text-white hover:text-var-secondaryColor transition" />
          </a>
        </div>
      </nav>
    </footer>
  );
}
