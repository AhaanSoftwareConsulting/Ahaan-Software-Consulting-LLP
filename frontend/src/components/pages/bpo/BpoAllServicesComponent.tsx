import { BPO_BASE, BPO_META } from "./data/bpoData";
import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoPageHero } from "./components/BpoPageHero";
import { BpoServices } from "./components/BpoServices";
import { BpoCtaBand } from "./components/BpoCtaBand";

export const BpoAllServicesComponent = () => {
  useBpoMeta("BPO & Contact Centre Services | Ahaan", BPO_META.description);

  return (
    <>
      <BpoPageHero
        title="All BPO & Contact Centre Services"
        subtitle="Flexible outsourcing solutions designed around your business. Choose a service to see what we deliver."
        crumbs={[{ label: "BPO & Services", to: BPO_BASE }, { label: "All Services" }]}
      />
      <BpoServices showAll withHeading={false} />
      <BpoCtaBand />
    </>
  );
};
