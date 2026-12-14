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

/** Dark banner used on inner pages so the transparent header always has a backdrop. */
export const BpoPageHero = ({ title, subtitle, crumbs }: Props) => (
  <section className="relative overflow-hidden bg-[#0b0b0b] pb-16 pt-36 md:pb-20 md:pt-44">
    <div className="pointer-events-none absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-[#CE8827]/15 blur-[130px]" />
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#CE8827]/60 to-transparent" />
    <div className="relative mx-auto max-w-[1600px] px-4 lg:px-6 2xl:px-10">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-sm text-gray-400">
          {crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {c.to ? (
                <Link to={c.to} className="transition hover:text-[#E6B33C]">{c.label}</Link>
              ) : (
                <span className="text-gray-200">{c.label}</span>
              )}
              {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
            </span>
          ))}
        </nav>
      )}
      <h1 className="max-w-4xl font-['Poppins',sans-serif] text-4xl font-semibold leading-tight md:text-5xl">
        {title}
      </h1>
      {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">{subtitle}</p>}
    </div>
  </section>
);
