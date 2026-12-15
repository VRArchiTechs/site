import { useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { contactEmail, socials, services, findProject } from "@/content/portfolio";

/** Angled shadow facet: soft light and shadow planes following the V's diagonal, giving the wall depth with no literal letters. */
function MonogramBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(112deg, transparent 0%, transparent 48%, color-mix(in oklab, var(--bone) 4.5%, transparent) 48.4%, color-mix(in oklab, var(--bone) 1.5%, transparent) 72%, transparent 92%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(112deg, transparent 0%, transparent 78%, color-mix(in oklab, var(--espresso) 18%, transparent) 78.4%, color-mix(in oklab, var(--espresso) 28%, transparent) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 20%, color-mix(in oklab, var(--bone) 4%, transparent), transparent 60%)",
        }}
      />
    </div>
  );
}

const fields = [
  { name: "name", text: "Name", type: "text", hint: "Your name", required: true },
  { name: "email", text: "Email", type: "email", hint: "you@example.com", required: true },
  { name: "phone", text: "Phone", type: "tel", hint: "With country code", required: false },
  {
    name: "budget",
    text: "Budget range",
    type: "text",
    hint: "Amount and currency",
    required: false,
  },
  { name: "link", text: "Reference link", type: "url", hint: "https://…", required: false },
];
const label = "block text-xs uppercase tracking-[0.13em] text-bone/90";
const control = "mt-3 block w-full bg-transparent text-base text-bone placeholder:text-bone/70";
const button =
  "inline-flex items-center justify-center gap-2 border border-bone/50 px-5 py-3 text-sm transition-colors hover:bg-linen hover:text-espresso";
export function ContactSection({
  standalone = false,
  reference = "",
}: {
  standalone?: boolean;
  reference?: string;
}) {
  const Heading = standalone ? "h1" : "h2";
  const related = findProject(reference);
  const service = services.find((s) => s.filter === related?.category);
  const [notice, setNotice] = useState("");
  return (
    <section
      id="contact"
      className={"relative overflow-hidden bg-forest-deep text-bone " + (standalone ? "pt-20" : "")}
    >
      <MonogramBackdrop />
      <div className="relative mx-auto grid max-w-[1520px] gap-12 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-2 lg:gap-14 lg:px-16">
        <div>
          <p className={label}>Get in touch</p>
          <Heading className="mt-7 text-[clamp(1.7rem,7.9vw,3.9rem)] leading-[1.09] font-light tracking-[-0.05em] lg:text-[clamp(2rem,3.75vw,3.9rem)]">
            Let’s design something
            <br />
            <span className="font-medium">timeless, together.</span>
          </Heading>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-bone/85">
            Tell us what you’re planning, where it’s located and when you’d like to begin.
          </p>
          <div className="mt-10 flex flex-col items-start gap-3 text-lg">
            <a href={"mailto:" + contactEmail} className="hover:underline">
              {contactEmail}
            </a>
            <a href="tel:+919099951391" className="hover:underline">
              +91 90999 51391
            </a>
            <p className="text-base text-bone/85">Gandhinagar, Gujarat · Available worldwide</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:underline"
              >
                {s.label}
                <ArrowUpRight size={16} />
              </a>
            ))}
            <a
              href="https://wa.me/919099951391"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              WhatsApp <MessageCircle size={16} />
            </a>
          </div>
        </div>
        <form
          className="grid content-start gap-x-6 gap-y-7 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const type = String(data.get("type") || "General");
            const message = [
              type,
              ...fields.map((f) => (data.get(f.name) ? f.text + ": " + data.get(f.name) : "")),
              String(data.get("message") || ""),
            ]
              .filter(Boolean)
              .join("\n");
            const target = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
            if (target === "copy") {
              navigator.clipboard?.writeText(message).then(
                () => setNotice("Enquiry copied. Paste it into your email or chat."),
                () => setNotice("Copy unavailable. Please select the details manually."),
              );
              if (!navigator.clipboard)
                setNotice("Copy unavailable. Please select the details manually.");
              return;
            }
            setNotice(
              "Complete sending in your app. If it didn’t open, copy your enquiry and use the contact details here.",
            );
            if (target === "whatsapp")
              window.open(
                "https://wa.me/919099951391?text=" + encodeURIComponent(message),
                "_blank",
                "noopener,noreferrer",
              );
            else
              window.location.href =
                "mailto:" +
                contactEmail +
                "?subject=" +
                encodeURIComponent(type + " enquiry") +
                "&body=" +
                encodeURIComponent(message);
          }}
        >
          {fields.map((f) => (
            <label key={f.name} className="min-w-0 border-b border-bone/40 pb-3">
              <span className={label}>
                {f.text}
                {!f.required && (
                  <small className="ml-2 text-xs tracking-normal normal-case opacity-85">
                    Optional
                  </small>
                )}
              </span>
              <input
                type={f.type}
                name={f.name}
                className={control}
                required={f.required}
                placeholder={f.hint}
                maxLength={f.type === "url" ? 300 : 100}
              />
            </label>
          ))}
          <label className="min-w-0 border-b border-bone/40 pb-3">
            <span className={label}>Project type</span>
            <select
              defaultValue={service?.name ?? ""}
              name="type"
              className={control + " [&>option]:text-espresso"}
            >
              <option value="">Choose a service</option>
              {services.map((s) => (
                <option key={s.name}>{s.name}</option>
              ))}
              <option>Other</option>
            </select>
          </label>
          <label className="border-b border-bone/40 pb-2 sm:col-span-2">
            <span className={label}>Tell us about your project</span>
            <textarea
              name="message"
              placeholder="Location, size and timeline…"
              defaultValue={
                related ? "I’m interested in a project like " + related.title + ". " : ""
              }
              rows={3}
              maxLength={750}
              required
              className={control}
            />
          </label>
          <div className="sm:col-span-2">
            <p className="mb-4 text-sm text-bone/85">
              Review your draft and press Send in your email app or WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button className={button + " bg-bone text-espresso"} value="email" type="submit">
                Open email <ArrowUpRight size={17} />
              </button>
              <button className={button} value="whatsapp" type="submit">
                Open WhatsApp <MessageCircle size={17} />
              </button>
              <button
                className="p-2 text-sm underline underline-offset-4"
                value="copy"
                type="submit"
                formNoValidate
              >
                Copy enquiry
              </button>
            </div>
            <p className="mt-3 text-sm" role="status">
              {notice}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
