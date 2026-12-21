import { BPO_META } from "./data/bpoData";
import { useBpoMeta } from "./hooks/useBpoMeta";
import { BpoBanner } from "./components/BpoBanner";
import { BpoServices } from "./components/BpoServices";
import { BpoWhyPartner } from "./components/BpoWhyPartner";
import { BpoDeliveryModels } from "./components/BpoDeliveryModels";
import { BpoEnquiry } from "./components/BpoEnquiry";

export const BpoHomeComponent = () => {
  useBpoMeta(BPO_META.title, BPO_META.description);

  return (
    <>
      <BpoBanner />
      <BpoServices />
      <BpoWhyPartner />
      <BpoDeliveryModels />
      <BpoEnquiry />
    </>
  );
};
