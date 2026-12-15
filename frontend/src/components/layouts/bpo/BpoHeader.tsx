
import { useEffect, useRef, useState } from "react";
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

  const [activeServiceSlug, setActiveServiceSlug] = useState<string>(
    bpoServices[0]?.slug ?? ""
  );

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const { pathname } = useLocation();

  // Active Service
  const activeService: BpoService | undefined =
    bpoServices.find(
      (service) => service.slug === activeServiceSlug
    ) ?? bpoServices[0];

  // Clear Close Timer
  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  // Open Mega Menu
  const openMegaMenu = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  // Delayed Close Mega Menu
  const scheduleCloseMegaMenu = () => {
    clearCloseTimer();

    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 250);
  };

  // Toggle Mega Menu On Click
  const toggleMegaMenu = () => {
    clearCloseTimer();
    setServicesOpen((prev) => !prev);
  };

  // Close All Menus
  const closeMenus = () => {
    clearCloseTimer();
    setOpen(false);
    setServicesOpen(false);
  };

  // Header Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close Menus After Navigation
  useEffect(() => {
    closeMenus();

    const currentService = bpoServices.find((service) =>
      pathname.endsWith(`/services/${service.slug}`)
    );

    if (currentService) {
      setActiveServiceSlug(currentService.slug);
    }
  }, [pathname]);

  // Cleanup Timer
  useEffect(() => {
    return () => {
      clearCloseTimer();
    };
  }, []);

  // Escape Key
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[100] w-full border-b border-[#CE8827]/30 bg-[#101010]/95 shadow-[0_10px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">

      {/* ================= HEADER ================= */}

      <div
        className={`mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:px-6 xl:px-8 2xl:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        {/* LOGO */}

        <Link
          to={BPO_BASE}
          onClick={closeMenus}
          aria-label="Ahaan Software Consulting Home"
          className="shrink-0"
        >
          <img
            src={LOGO_DARK}
            alt="Ahaan Software Consulting"
            className="h-9 w-auto object-contain sm:h-10 lg:h-11"
          />
        </Link>

        {/* ================= DESKTOP NAV ================= */}

        <nav
          className="hidden items-center gap-4 lg:flex xl:gap-7"
          aria-label="BPO Navigation"
        >
          {/* BPO HOME */}

          <NavLink
            to={BPO_BASE}
            end
            className={({ isActive }) =>
              `relative whitespace-nowrap py-2 text-sm font-semibold transition-colors xl:text-[15px] after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:bg-[#CE8827] after:transition-all after:duration-300 ${
                isActive
                  ? "text-[#E6B33C] after:w-full"
                  : "text-white after:w-0 hover:text-[#E6B33C] hover:after:w-full"
              }`
            }
          >
            BPO & Services
          </NavLink>

          {/* ================= ALL SERVICES ================= */}

          <div
            className="relative"
            onMouseEnter={openMegaMenu}
            onMouseLeave={scheduleCloseMegaMenu}
            onFocusCapture={openMegaMenu}
          >
            {/* TRIGGER */}

            <div className="flex items-center gap-1">

              <NavLink
                to={`${BPO_BASE}/services`}
                className={({ isActive }) =>
                  `relative whitespace-nowrap py-2 text-sm font-semibold transition-colors xl:text-[15px] ${
                    isActive
                      ? "text-[#E6B33C]"
                      : "text-white hover:text-[#E6B33C]"
                  }`
                }
              >
                All Services
              </NavLink>

              {/* CLICKABLE ARROW */}

              <button
                type="button"
                onClick={toggleMegaMenu}
                onMouseEnter={openMegaMenu}
                aria-label="Toggle All Services menu"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#E6B33C] transition-all duration-300 hover:bg-[#CE8827]/10"
              >
                <CaretDownIcon
                  size={17}
                  weight="bold"
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

            </div>

            {/* ================= MEGA MENU ================= */}

            <div
              onMouseEnter={openMegaMenu}
              onMouseLeave={scheduleCloseMegaMenu}
              className={`fixed left-1/2 z-[110] w-[calc(100vw-24px)] max-w-[1250px] -translate-x-1/2 px-0 transition-all duration-300 sm:w-[calc(100vw-40px)] ${
                scrolled ? "top-16" : "top-20"
              } ${
                servicesOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible -translate-y-2 pointer-events-none opacity-0"
              }`}
            >
              <div className="max-h-[calc(100vh-100px)] overflow-y-auto overscroll-contain rounded-2xl border border-[#CE8827]/30 bg-[#121212] shadow-[0_25px_70px_rgba(0,0,0,0.65)]">

                {/* MAIN CONTENT */}

                <div className="grid grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-5 lg:p-5 xl:grid-cols-[minmax(0,1fr)_320px]">

                  {/* LEFT SIDE */}

                  <div className="min-w-0">

                    {/* HEADING */}

                    <div className="mb-4 flex items-center justify-between gap-3 border-b border-white/10 pb-4">

                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#E6B33C] sm:text-[11px]">
                          What We Offer
                        </span>

                        <h3 className="mt-1 text-lg font-bold text-white sm:text-xl">
                          Our BPO Services
                        </h3>
                      </div>

                      <span className="shrink-0 rounded-full border border-[#CE8827]/30 bg-[#CE8827]/10 px-3 py-1.5 text-[10px] font-semibold text-[#E6B33C] sm:text-xs">
                        {bpoServices.length} Services
                      </span>

                    </div>

                    {/* SERVICES GRID */}

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">

                      {bpoServices.map((service) => {
                        const isActive =
                          activeService?.slug === service.slug;

                        return (
                          <Link
                            key={service.slug}
                            to={`${BPO_BASE}/services/${service.slug}`}
                            onMouseEnter={() =>
                              setActiveServiceSlug(service.slug)
                            }
                            onFocus={() =>
                              setActiveServiceSlug(service.slug)
                            }
                            onClick={closeMenus}
                            className={`group/service flex min-h-[70px] min-w-0 items-center gap-2.5 rounded-xl border px-3 py-3 transition-all duration-300 sm:px-3.5 ${
                              isActive
                                ? "border-[#CE8827]/60 bg-[#CE8827]/10"
                                : "border-transparent bg-white/[0.035] hover:border-[#CE8827]/40 hover:bg-[#CE8827]/10"
                            }`}
                          >

                            {/* ARROW */}

                            <span
                              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition-all duration-300 ${
                                isActive
                                  ? "bg-gradient-to-r from-[#C48A18] to-[#E6B33C] text-black"
                                  : "bg-white/[0.06] text-gray-300 group-hover/service:bg-[#CE8827] group-hover/service:text-black"
                              }`}
                            >
                              <ArrowRightIcon
                                size={18}
                                weight="bold"
                              />
                            </span>

                            {/* DETAILS */}

                            <div className="min-w-0 flex-1">

                              <h4
                                className={`break-words text-[12px] font-semibold leading-snug transition-colors sm:text-[13px] ${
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

                            {/* EXTERNAL ARROW */}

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

                  {/* RIGHT SIDE PREVIEW */}

                  <aside className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1A1A1A]">

                    {activeService && (
                      <>

                        {/* PREVIEW HEADING */}

                        <div className="px-4 pb-3 pt-4">

                          <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#E6B33C]">
                            Explore Services
                          </span>

                          <h3 className="mt-2 line-clamp-2 text-base font-bold leading-snug text-white">
                            {activeService.title}
                          </h3>

                        </div>

                        {/* IMAGE */}

                        <div className="relative mx-4 h-40 overflow-hidden rounded-xl sm:h-44 lg:h-36 xl:h-40">

                          <img
                            key={activeService.slug}
                            src={activeService.image}
                            alt={activeService.title}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                          />

                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                          <div className="absolute bottom-2 left-2 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                            Ahaan BPO Solutions
                          </div>

                        </div>

                        {/* DESCRIPTION */}

                        <div className="flex flex-1 flex-col px-4 pb-4 pt-3">

                          <p className="line-clamp-3 text-xs leading-relaxed text-gray-400">
                            {activeService.short}
                          </p>

                          <Link
                            to={`${BPO_BASE}/services/${activeService.slug}`}
                            onClick={closeMenus}
                            className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-bold text-[#E6B33C] transition-all duration-300 hover:gap-3"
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

                {/* BOTTOM CTA */}

                <div className="flex flex-col gap-4 border-t border-white/10 bg-black/40 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">

                  <div>
                    <h4 className="text-sm font-bold text-white">
                      Need Custom BPO Solutions?
                    </h4>

                    <p className="mt-1 text-xs text-gray-400">
                      Build dedicated teams with Ahaan Software Consulting.
                    </p>
                  </div>

                  <Link
                    to={`${BPO_BASE}/services`}
                    onClick={closeMenus}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-6 py-3 text-xs font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(230,179,60,0.2)]"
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

          {/* CONTACT BUTTON */}

          <NavLink
            to={`${BPO_BASE}/contact`}
            className="shine-btn relative shrink-0 whitespace-nowrap rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C] px-5 py-2.5 text-xs font-bold text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_20px_rgba(230,179,60,0.25)] xl:px-7 xl:py-3 xl:text-sm"
          >
            CONTACT
          </NavLink>

        </nav>

        {/* ================= MOBILE TOGGLE ================= */}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-colors hover:text-[#E6B33C] lg:hidden"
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
          className="mx-auto w-full max-w-[1600px] px-4 py-3 sm:px-6"
          aria-label="Mobile BPO Navigation"
        >

          {/* HOME */}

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

          {/* ALL SERVICES */}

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
                onClick={() => setServicesOpen((prev) => !prev)}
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

            {/* SERVICES ACCORDION */}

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
                    onClick={() => {
                      setActiveServiceSlug(service.slug);
                      closeMenus();
                    }}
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

          {/* CONTACT */}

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
