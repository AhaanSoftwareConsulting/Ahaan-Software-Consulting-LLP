import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

import {
  ListIcon,
  XIcon,
  CaretDownIcon,
  ArrowUpRightIcon,
  ArrowRightIcon,
} from "@phosphor-icons/react";

import {
  BPO_BASE,
  LOGO_DARK,
  bpoServices,
} from "../../pages/bpo/data/bpoData";

type BpoService = (typeof bpoServices)[number];

export const BpoHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const [activeService, setActiveService] = useState<BpoService | null>(
    bpoServices[0] ?? null
  );

  const { pathname } = useLocation();

  // Header Scroll Effect
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close Menus After Navigation
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);

    // Show current service in preview when navigating
    const currentService = bpoServices.find((service) =>
      pathname.endsWith(`/services/${service.slug}`)
    );

    if (currentService) {
      setActiveService(currentService);
    }
  }, [pathname]);

  // Update Active Service If Data Changes
  useEffect(() => {
    if (!activeService) {
      setActiveService(bpoServices[0] ?? null);
      return;
    }

    const exists = bpoServices.find(
      (service) => service.slug === activeService.slug
    );

    if (!exists) {
      setActiveService(bpoServices[0] ?? null);
    }
  }, [activeService]);

  // Close Navigation
  const closeMenus = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#CE8827]/30 bg-[#101010]/95 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">

      {/* ================= HEADER ================= */}

      <div
        className={`mx-auto flex max-w-[1600px] items-center justify-between px-4 transition-all duration-300 lg:px-6 2xl:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* Logo */}

        <Link
          to={BPO_BASE}
          onClick={closeMenus}
          aria-label="Ahaan Software Consulting Home"
          className="shrink-0"
        >
          <img
            src={LOGO_DARK}
            alt="Ahaan Software Consulting"
            className="h-10 w-auto object-contain md:h-12"
          />
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}

        <nav
          className="hidden items-center gap-6 lg:flex xl:gap-8"
          aria-label="BPO Navigation"
        >
          {/* BPO Home */}

          <NavLink
            to={BPO_BASE}
            end
            className={({ isActive }) =>
              `relative py-2 text-sm font-semibold transition-colors xl:text-[15px] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-[#CE8827] after:transition-all after:duration-300 ${
                isActive
                  ? "text-[#E6B33C] after:w-full"
                  : "text-white after:w-0 hover:text-[#E6B33C] hover:after:w-full"
              }`
            }
          >
            BPO & Services
          </NavLink>

          {/* ================= MEGA MENU ================= */}

          <div
            className="group relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onFocusCapture={() => setServicesOpen(true)}
            onBlurCapture={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                setServicesOpen(false);
              }
            }}
          >
            {/* Dropdown Trigger */}

            <NavLink
              to={`${BPO_BASE}/services`}
              className={({ isActive }) =>
                `relative flex items-center gap-2 py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
                  isActive
                    ? "text-[#E6B33C]"
                    : "text-white hover:text-[#E6B33C]"
                }`
              }
            >
              All Services

              <CaretDownIcon
                size={16}
                weight="bold"
                className={`transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </NavLink>

            {/* Mega Menu Panel */}

            <div
              className={`absolute right-0 top-full z-50 w-[min(1250px,calc(100vw-32px))] pt-4 transition-all duration-300 ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-3 opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl border border-[#CE8827]/30 bg-[#121212] shadow-[0_25px_70px_rgba(0,0,0,0.65)]">

                {/* MAIN CONTENT */}

                <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-5 lg:p-5">

                  {/* LEFT SIDE */}

                  <div className="min-w-0">

                    {/* Heading */}

                    <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">

                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[2px] text-[#E6B33C]">
                          What We Offer
                        </span>

                        <h3 className="mt-1 text-lg font-bold text-white md:text-xl">
                          Our BPO Services
                        </h3>
                      </div>

                      <span className="rounded-full border border-[#CE8827]/30 bg-[#CE8827]/10 px-3 py-1.5 text-xs font-semibold text-[#E6B33C]">
                        {bpoServices.length} Services
                      </span>

                    </div>

                    {/* 3 Column Services Grid */}

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">

                      {bpoServices.map((service) => {
                        const isActive =
                          activeService?.slug === service.slug;

                        return (
                          <Link
                            key={service.slug}
                            to={`${BPO_BASE}/services/${service.slug}`}
                            onMouseEnter={() =>
                              setActiveService(service)
                            }
                            onFocus={() =>
                              setActiveService(service)
                            }
                            onClick={closeMenus}
                            className={`group/service flex min-h-[58px] items-center gap-2.5 rounded-xl border px-3 py-2 transition-all duration-300 ${
                              isActive
                                ? "border-[#CE8827]/60 bg-[#CE8827]/10"
                                : "border-transparent bg-white/[0.025] hover:border-[#CE8827]/30 hover:bg-[#CE8827]/10"
                            }`}
                          >
                            {/* Arrow Icon */}

                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                                isActive
                                  ? "bg-gradient-to-r from-[#C48A18] to-[#E6B33C] text-black"
                                  : "bg-white/5 text-gray-300 group-hover/service:bg-[#CE8827] group-hover/service:text-black"
                              }`}
                            >
                              <ArrowRightIcon
                                size={18}
                                weight="bold"
                              />
                            </span>

                            {/* Service Name */}

                            <div className="min-w-0 flex-1">

                              <h4
                                className={`text-[12px] font-semibold leading-snug transition-colors sm:text-[13px] ${
                                  isActive
                                    ? "text-[#E6B33C]"
                                    : "text-gray-200 group-hover/service:text-[#E6B33C]"
                                }`}
                              >
                                {service.title}
                              </h4>

                              <p className="mt-1 line-clamp-1 text-[10px] text-gray-500">
                                BPO & Outsourcing Solutions
                              </p>

                            </div>

                            {/* Hover Arrow */}

                            <ArrowUpRightIcon
                              size={15}
                              className={`shrink-0 transition-all duration-300 ${
                                isActive
                                  ? "text-[#E6B33C] opacity-100"
                                  : "text-[#E6B33C] opacity-0 group-hover/service:opacity-100"
                              }`}
                            />

                          </Link>
                        );
                      })}

                    </div>

                  </div>

                  {/* RIGHT SIDE - IMAGE PREVIEW */}

                  <aside className="flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A]">

                    {activeService && (
                      <>

                        {/* Preview Heading */}

                        <div className="px-4 pb-2 pt-3">

                          <span className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[#E6B33C]">
                            Explore Services
                          </span>

                          <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug text-white">
                            {activeService.title}
                          </h3>

                        </div>

                        {/* Preview Image */}

                        <div className="relative mx-4 h-32 overflow-hidden rounded-lg sm:h-36 lg:h-32">

                          <img
                            key={activeService.slug}
                            src={activeService.image}
                            alt={activeService.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />

                          {/* Image Overlay */}

                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                          {/* Image Label */}

                          <div className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                            Ahaan BPO Solutions
                          </div>

                        </div>

                        {/* Description */}

                        <div className="flex flex-1 flex-col px-4 pb-3 pt-2">

                          <p className="line-clamp-2 text-xs leading-relaxed text-gray-400">
                            {activeService.short}
                          </p>

                          <Link
                            to={`${BPO_BASE}/services/${activeService.slug}`}
                            onClick={closeMenus}
                            className="mt-auto inline-flex items-center gap-2 pt-3 text-xs font-bold text-[#E6B33C] transition-all hover:gap-3"
                          >
                            Explore This Service

                            <ArrowUpRightIcon
                              size={16}
                              weight="bold"
                            />
                          </Link>

                        </div>

                      </>
                    )}

                  </aside>

                </div>

                {/* ================= BOTTOM CTA ================= */}

                <div className="flex flex-col gap-2 border-t border-white/10 bg-black/40 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Need Custom BPO Solutions?
                    </h4>

                    <p className="mt-0.5 text-xs text-gray-400">
                      Build dedicated teams with Ahaan Software Consulting.
                    </p>
                  </div>

                  <Link
                    to={`${BPO_BASE}/services`}
                    onClick={closeMenus}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-6 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(230,179,60,0.2)]"
                  >
                    Explore All Services

                    <ArrowUpRightIcon
                      size={17}
                      weight="bold"
                    />
                  </Link>

                </div>

              </div>
            </div>
          </div>

          {/* CONTACT */}

          <NavLink
            to={`${BPO_BASE}/contact`}
            className="shine-btn relative overflow-hidden rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-7 py-3 text-sm font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(230,179,60,0.25)]"
          >
            CONTACT
          </NavLink>

        </nav>

        {/* ================= MOBILE TOGGLE ================= */}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:text-[#E6B33C] lg:hidden"
        >
          {open ? (
            <XIcon size={28} />
          ) : (
            <ListIcon size={28} />
          )}
        </button>

      </div>

      {/* ================= MOBILE NAVIGATION ================= */}

      <div
        className={`overflow-hidden border-t border-[#CE8827]/20 bg-[#101010] transition-all duration-300 lg:hidden ${
          open
            ? "max-h-[85vh] overflow-y-auto opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mx-auto max-w-[1600px] px-4 py-3"
          aria-label="Mobile BPO Navigation"
        >

          {/* BPO Home */}

          <NavLink
            to={BPO_BASE}
            end
            onClick={closeMenus}
            className={({ isActive }) =>
              `block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#CE8827]/10 text-[#E6B33C]"
                  : "text-white hover:bg-white/5 hover:text-[#E6B33C]"
              }`
            }
          >
            BPO & Services
          </NavLink>

          {/* All Services */}

          <div className="mt-1">

            <div className="flex items-center justify-between rounded-lg px-4 py-3">

              <Link
                to={`${BPO_BASE}/services`}
                onClick={closeMenus}
                className="text-sm font-medium text-white transition-colors hover:text-[#E6B33C]"
              >
                All Services
              </Link>

              <button
                type="button"
                onClick={() =>
                  setServicesOpen((v) => !v)
                }
                aria-label="Toggle services submenu"
                aria-expanded={servicesOpen}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#E6B33C] transition-colors hover:bg-[#CE8827]/10"
              >
                <CaretDownIcon
                  size={19}
                  weight="bold"
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

            </div>

            {/* Mobile Services Accordion */}

            <div
              className={`overflow-hidden transition-all duration-300 ${
                servicesOpen
                  ? "max-h-[65vh] overflow-y-auto opacity-100"
                  : "max-h-0 opacity-0"
              }`}
            >
              <div className="ml-4 space-y-1 border-l border-[#CE8827]/30 py-2 pl-3">

                {bpoServices.map((service) => (

                  <NavLink
                    key={service.slug}
                    to={`${BPO_BASE}/services/${service.slug}`}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `block rounded-lg px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? "bg-[#CE8827]/10 font-semibold text-[#E6B33C]"
                          : "text-gray-400 hover:bg-white/5 hover:text-[#E6B33C]"
                      }`
                    }
                  >
                    {service.title}
                  </NavLink>

                ))}

              </div>
            </div>

          </div>

          {/* Contact */}

          <NavLink
            to={`${BPO_BASE}/contact`}
            onClick={closeMenus}
            className="mt-3 block rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-5 py-3 text-center text-sm font-bold text-black transition-all hover:brightness-110"
          >
            CONTACT
          </NavLink>

        </nav>
      </div>

    </header>
  );
};
