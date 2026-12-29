import { sectionMetadata, Schema } from "@/lib/seo";
import { Intro } from "@/components/ui/Elements";
import { profile } from "@/content/profile";

export const metadata = sectionMetadata("/privacy");
export default function Privacy() {
  return (
    <>
      <Schema path="/privacy" />
      <div className="wrap reading">
        <Intro
          label="Privacy"
          title="Your information"
          description="How this version of the portfolio handles your preferences and project brief."
        />
        <div className="prose">
          <h2>Theme preference</h2>
          <p>
            The theme control saves your choice in local storage on this
            browser. You can clear it in your browser’s site settings.
          </p>
          <h2>Project details</h2>
          <p>
            The brief editor formats your text in your browser. It has no server
            submission or saved drafts. Copying sends the text to your
            clipboard. Opening your email app passes the draft to that app. If
            you send it, I’ll use your details to respond to your enquiry.
          </p>
          <h2>Other services</h2>
          <p>
            This version includes no advertising pixels or analytics
            integrations. The server delivering the pages may receive technical
            request data such as your IP address. Links to other sites follow
            those sites’ privacy policies.
          </p>
          <h2>Questions</h2>
          <p>
            Contact me at{" "}
            <a href={"mailto:" + profile.email}>{profile.email}</a> to ask about
            information you’ve shared with me.
          </p>
        </div>
      </div>
    </>
  );
}
