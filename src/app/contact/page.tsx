import { sectionMetadata, Schema } from "@/lib/seo";
import { Suspense } from "react";
import { Intro, Socials } from "@/components/ui/Elements";
import Brief from "@/features/contact/Brief";
import { profile } from "@/content/profile";

export const metadata = sectionMetadata("/contact");

export default function Contact() {
  return (
    <>
      <Schema path="/contact" />
      <div className="wrap contact">
        <div>
          <Intro
            label="Contact"
            title="Let’s talk"
            description="Tell me what you want to build, who it’s for and where you need help."
          />
          <a className="text-link accent" href={"mailto:" + profile.email}>
            {profile.email}
          </a>
          <p className="mt-3 text-secondary">
            {profile.location} · IST (UTC+5:30)
          </p>
          <Socials />
        </div>
        <Suspense fallback={<p>Preparing the brief editor…</p>}>
          <Brief />
        </Suspense>
      </div>
    </>
  );
}
