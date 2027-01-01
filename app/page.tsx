import { Suspense } from "react";
import { Navigation } from "@/components/interactions";
import {
  Hero,
  Proof,
  Work,
  About,
  Capabilities,
  Stack,
  Contact,
  Footer,
} from "@/components/sections";

export default function Page() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation />
      <main id="main">
        <Hero />
        <Work />
        <Suspense
          fallback={
            <div className="proof wrap" role="status">
              Loading public GitHub statistics…
            </div>
          }
        >
          <Proof />
        </Suspense>
        <About />
        <Capabilities />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
