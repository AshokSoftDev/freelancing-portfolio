"use client";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { services } from "@/content/services";
import { profile } from "@/content/profile";
import Link from "next/link";

export default function Brief() {
  const query = useSearchParams();
  const selected = services.find((s) => s.slug === query.get("service"));
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const issues: Record<string, string> = {};
    if (!field("name")) issues.name = "Enter your name.";
    if (
      !field("email") ||
      !form.querySelector<HTMLInputElement>("#email")?.validity.valid
    )
      issues.email = "Enter a valid email address.";
    if (!field("goal")) issues.goal = "Describe what you want to build.";
    setErrors(issues);
    if (Object.keys(issues).length) {
      form.querySelector<HTMLElement>("#" + Object.keys(issues)[0])?.focus();
      return;
    }
    const service = services.find((s) => s.slug === field("service"));
    setBrief(
      [
        "Hello Ashok,",
        field("goal"),
        "Service — " + (service?.title ?? "Open to advice"),
        field("name") + "\n" + field("email"),
      ].join("\n\n"),
    );
    setStatus(
      "Your brief is ready. Copy it or open your email app to send it.",
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Brief copied. Paste it into your message to Ashok.");
    } catch {
      document.querySelector<HTMLTextAreaElement>("#prepared")?.select();
      setStatus("Select and copy the highlighted text manually.");
    }
  }
  return (
    <form
      method="post"
      className="brief"
      noValidate
      onSubmit={prepare}
      onChange={() => {
        setBrief("");
        setStatus("");
        setErrors({});
      }}
    >
      <h2>Project brief</h2>
      <p>
        Preview only. Your details stay on this device until you share the
        brief.
      </p>
      <div className="field-pair">
        {["name", "email"].map((key) => (
          <label key={key}>
            {key === "name" ? "Your name" : "Email address"}
            <input
              name={key}
              id={key}
              required
              maxLength={100}
              type={key === "name" ? "text" : "email"}
              autoComplete={key}
              aria-invalid={!!errors[key]}
              aria-describedby={key + "-error"}
            />
            <small id={key + "-error"}>{errors[key]}</small>
          </label>
        ))}
      </div>
      <label>
        Service (optional)
        <select
          key={selected?.slug}
          name="service"
          defaultValue={selected?.slug ?? ""}
        >
          <option value="">I’d like advice</option>
          {services.map((s) => (
            <option value={s.slug} key={s.slug}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      <label>
        Project goal
        <textarea
          id="goal"
          name="goal"
          placeholder="Describe the workflow or problem…"
          required
          maxLength={1500}
          rows={5}
          aria-invalid={!!errors.goal}
          aria-describedby="goal-error"
        />
        <small id="goal-error">{errors.goal}</small>
      </label>
      <p>
        Leave out sensitive data and credentials.{" "}
        <Link href="/privacy">Privacy</Link>
      </p>
      {!brief && <button className="action primary">Prepare brief</button>}
      <div role="status">{status}</div>
      {brief && (
        <>
          <textarea
            id="prepared"
            aria-label="Prepared brief"
            readOnly
            rows={7}
            value={brief}
          />
          <div className="actions">
            <button type="button" className="action primary" onClick={copy}>
              <Copy size={16} />
              Copy brief
            </button>
            <a
              className="action outline-action"
              href={
                "mailto:" +
                profile.email +
                "?subject=Project%20enquiry&body=" +
                encodeURIComponent(brief)
              }
            >
              <Mail size={16} />
              Open email
            </a>
          </div>
        </>
      )}
    </form>
  );
}
