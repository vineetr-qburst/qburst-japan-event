import { HeaderTab } from "@/components/HeaderTab";
import { ConfirmAtmosphere } from "@/components/ConfirmAtmosphere";
import { ConfirmContent } from "./ConfirmContent";

export default function ConfirmSeatPage() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-background text-foreground">
      <ConfirmAtmosphere />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col">
        <HeaderTab />

        <ConfirmContent />
      </div>
    </main>
  );
}
