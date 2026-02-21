import Link from "next/link";

const links = [
  { href: "/", label: "HOME" },
  { href: "/blog", label: "BLOG" },
  { href: "/contact", label: "CONTACT" },
  { href: "/login", label: "LOGIN" },
];

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-indigo-900 via-purple-900 to-black text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-indigo-400 hover:scale-105 transition-transform duration-300"
        >
          PORTFOLIO
        </Link>

        {/* Links */}
        <ul className="flex gap-8 text-sm font-semibold tracking-wide">
          {links.map((link, index) => (
            <li key={index} className="relative group">
              <Link
                href={link.href}
                className="hover:text-pink-400 transition-colors duration-300"
              >
                {link.label}
              </Link>

              {/* Animated underline */}
              <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-pink-500 to-indigo-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
