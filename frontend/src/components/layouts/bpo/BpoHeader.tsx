import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ListIcon, XIcon } from "@phosphor-icons/react";
import { BPO_BASE, LOGO_DARK } from "../../pages/bpo/data/bpoData";

const links = [
  { name: "BPO & Services", path: BPO_BASE, end: true },
  { name: "All Services", path: `${BPO_BASE}/services`, end: false },
  { name: "Contact", path: `${BPO_BASE}/contact`, end: false },
];

export const BpoHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-[#CE8827]/30 bg-[#101010]/95 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 ${
        solid ? "bg-[#101010]/95" : "bg-[#101010]/90"
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-4 transition-all duration-300 lg:px-6 2xl:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}
        <Link to={BPO_BASE} aria-label="Ahaan BPO home">
          <img
            src={LOGO_DARK}
            alt="Ahaan Software Consulting"
            className="h-10 w-auto object-contain md:h-12"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-8 md:flex"
          aria-label="BPO navigation"
        >
          {links.map((l) =>
            l.name === "Contact" ? (
              <NavLink
                key={l.path}
                to={l.path}
                className="shine-btn relative overflow-hidden bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-6 py-2.5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                {l.name}
              </NavLink>
            ) : (
              <NavLink
                key={l.path}
                to={l.path}
                end={l.end}
                className={({ isActive }) =>
                  `relative py-2 text-[15px] font-medium transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:bg-[#CE8827] after:transition-all after:duration-300 ${
                    isActive
                      ? "text-[#E6B33C] after:w-full"
                      : "text-white after:w-0 hover:text-[#E6B33C] hover:after:w-full"
                  }`
                }
              >
                {l.name}
              </NavLink>
            )
          )}
        </nav>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#E6B33C] md:hidden"
        >
          {open ? <XIcon size={28} /> : <ListIcon size={28} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <nav
          className="border-t border-[#CE8827]/20 bg-[#101010] md:hidden"
          aria-label="BPO mobile navigation"
        >
          {links.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              end={l.end}
              className={({ isActive }) =>
                `block border-b border-white/5 px-6 py-4 text-[15px] transition-colors ${
                  isActive
                    ? "bg-[#CE8827] font-semibold text-black"
                    : "text-white hover:bg-white/5 hover:text-[#E6B33C]"
                }`
              }
            >
              {l.name}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
};