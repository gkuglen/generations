import { MainNavigation } from "@/components/main-navigation";
import AlamedaCabinetMap from "@/components/AlamedaCabinetMapLoader";

export default function UtilityBoxMapPage() {
  return (
    <div className="min-h-dvh">
      <MainNavigation />

      <main className="mx-auto w-full px-6 py-10 sm:px-12 lg:px-[100px]">
        <h1>Alameda Utility Box Art Pilot</h1>
        <p>
          Explore City-owned traffic signal cabinets being considered for the
          five-box public art pilot.
        </p>

        <AlamedaCabinetMap />
      </main>
    </div>
  );
}
