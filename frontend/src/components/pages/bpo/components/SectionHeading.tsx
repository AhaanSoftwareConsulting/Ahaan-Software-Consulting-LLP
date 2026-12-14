interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export const SectionHeading = ({ eyebrow, title, subtitle, center = false }: Props) => (
  <div className={`mb-12 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
    {eyebrow && <p className="mb-3 text-sm font-semibold tracking-wide text-[#E6B33C]">{eyebrow}</p>}
    <h2 className="font-['Poppins',sans-serif] text-3xl font-semibold leading-tight text-white md:text-4xl">
      {title}
    </h2>
    <div className={`mt-5 h-[3px] w-20 bg-gradient-to-r from-[#C48A18] to-[#E6B33C] ${center ? "mx-auto" : ""}`} />
    {subtitle && <p className="mt-5 text-lg leading-relaxed text-gray-300">{subtitle}</p>}
  </div>
);
