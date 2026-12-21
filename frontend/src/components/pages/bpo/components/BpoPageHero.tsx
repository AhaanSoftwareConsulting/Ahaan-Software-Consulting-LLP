import { Link } from "react-router-dom";

interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}

export const BpoPageHero = ({ title, subtitle, crumbs }: Props) => (
  <section className="relative isolate overflow-hidden bg-[#0b0b0b] pb-16 pt-36 md:pb-24 md:pt-44">

    {/* Background Image - Different from Main Hero */}
    <div className="absolute inset-0 -z-20">
      <img
        src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=2000&q=85"
        alt="Professional BPO team working together"
        className="h-full w-full object-cover object-center"
      />
    </div>

    {/* Dark Overlay */}
    <div className="absolute inset-0 -z-10 bg-[#080808]/75" />

    {/* Gold Gradient Overlay */}
    <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-[#CE8827]/15" />

    {/* Decorative Glow */}
    <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-[#CE8827]/20 blur-[130px]" />

    {/* Bottom Border */}
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#CE8827]/70 to-transparent" />

    {/* Content */}
    <div className="relative mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">

      {/* Breadcrumb */}
      {crumbs && (
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-300"
        >
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">

              {c.to ? (
                <Link
                  to={c.to}
                  className="transition-colors duration-300 hover:text-[#E6B33C]"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="font-medium text-[#E6B33C]">
                  {c.label}
                </span>
              )}

              {i < crumbs.length - 1 && (
                <span className="text-[#CE8827]" aria-hidden="true">
                  /
                </span>
              )}

            </span>
          ))}
        </nav>
      )}

      {/* Heading */}
      <h1 className="max-w-4xl font-['Poppins',sans-serif] text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
        {title}
      </h1>

      {/* Subtitle */}
      {subtitle && (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-200 md:text-lg">
          {subtitle}
        </p>
      )}

      {/* Gold Accent */}
      <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-[#C48A18] to-[#E6B33C]" />

    </div>
  </section>
);