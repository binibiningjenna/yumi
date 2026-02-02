import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <div className="navbar fixed top-0 left-0 z-50 w-full shadow-sm px-4" style={{ background: "var(--primaryColor)" }}>
      <div className="flex-1 flex items-center gap-4">
        <Link href="/"><img src="/logo.png" alt="Logo" className="w-10 h-10" /></Link>
        <Link href="/" className="text-xl font-bold">Yumi</Link>
      </div>

      <div className="flex items-center gap-2">
        <button className="btn btn-circle">
          <ShoppingCart size={20} />
        </button>
      </div>
    </div>
  );
}
