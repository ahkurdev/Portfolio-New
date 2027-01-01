import { Suspense } from "react";
import Welcome from "@/components/welcome";
import { getGitHubStats } from "@/lib/github";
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

async function GitHubProof() {
  return <Proof result={await getGitHubStats()} />;
}

export default function Page() {
  return (
    <>
      <Welcome />
      <Navigation />
      <main id="main">
        <Hero />
        <Work />
        <Suspense fallback={<div className="proof wrap" aria-hidden="true" />}>
          <GitHubProof />
        </Suspense>
        <About />
        <Capabilities />
        <Stack />
        <Contact />
      </main>
      <Footer year={new Date().getUTCFullYear()} />
    </>
  );
}
