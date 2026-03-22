import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Summary from "@/components/Summary";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main>
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      <Summary />
      <Experience />
      <Education />
      {/* Retain the stunning interactive glassmorphism grid for specific architecture showcases */}
      <Projects />
    </main>
  );
}
