import { BootSequence } from "@/components/terminal/BootSequence";
import { CommandPalette } from "@/components/terminal/CommandPalette";
import { Footer } from "@/components/terminal/Footer";
import {
  AmbientBackground,
  CursorGlow,
  KonamiListener,
  ScrollProgress,
} from "@/components/terminal/PolishLayer";
import { ProofSections } from "@/components/terminal/ProofSections";
import { TerminalDock } from "@/components/terminal/TerminalDock";
import { TerminalWorkbench } from "@/components/terminal/TerminalWorkbench";
import { TopBar } from "@/components/terminal/TopBar";

export default function Home() {
  return (
    <main className="site">
      <h1 className="sr-only">Vedant Jannu — Full-Stack Developer</h1>
      <AmbientBackground />
      <CursorGlow />
      <ScrollProgress />
      <KonamiListener />
      <BootSequence />
      <TopBar />
      <TerminalWorkbench />
      <ProofSections />
      <Footer />
      <TerminalDock />
      <CommandPalette />
    </main>
  );
}
