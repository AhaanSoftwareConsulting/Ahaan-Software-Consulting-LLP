import { Outlet } from "react-router-dom";
import { BpoHeader } from "./BpoHeader";
import { BpoFooter } from "./BpoFooter";

/**
 * Separate layout for the BPO section. It is mounted OUTSIDE MainLayout in
 * AllRoutes.tsx, so the main site header/footer never render here.
 */
export const BpoLayout = () => (
  <div className="min-h-screen bg-[#0b0b0b] text-white">
    <BpoHeader />
    <main>
      <Outlet />
    </main>
    <BpoFooter />
  </div>
);
