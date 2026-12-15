import { useState } from "react";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { contactEmail, findProject, socials } from "@/content/portfolio";

const phone = "+91 90999 51391";
const digits = phone.replace(/\D/g, "");

export function ContactSection({
  standalone = false,
  reference = "",
}: {
  standalone?: boolean;
  reference?: string;
}) {
  const Heading = standalone ? "h1" : "h2";
  const related = findProject(reference);
  const [message, setMessage] = useState(
    related ? `I’m interested in a project like ${related.title}. ` : "",
  );
  const body = encodeURIComponent(message.trim());
  const subject = encodeURIComponent(
    related ? `Enquiry about ${related.title}` : "Project enquiry",
  );
  const whatsapp = `https://wa.me/${digits}` + (body ? `?text=${body}` : "");
  const email = `mailto:${contactEmail}?subject=${subject}` + (body ? `&body=${body}` : "");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={
        "relative isolate flex items-center overflow-hidden bg-forest-deep text-bone " +
        (standalone ? "pt-16 md:pt-20" : "")
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(115deg, transparent 54%, color-mix(in oklab, var(--bone) 5%, transparent) 54.2%, transparent 77%, color-mix(in oklab, var(--espresso) 19%, transparent) 77.2%, transparent)",
        }}
      />
      <div className="mx-auto w-full max-w-[1520px] px-5 py-10 sm:py-16 md:px-10 lg:px-16 lg:py-24 compact-landscape:py-6">
        <div className="grid items-end gap-10 sm:gap-16 md:gap-20 lg:landscape:grid-cols-[1.35fr_1fr] lg:landscape:gap-16 compact-landscape:grid-cols-2 compact-landscape:items-center compact-landscape:gap-6">
          <div>
            <p className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.22em] text-[oklch(0.84_0.07_82)]">
              <span className="h-px w-12 bg-current" aria-hidden="true" />
              Get in touch
            </p>
            <Heading
              id="contact-title"
              className="mt-6 text-[clamp(1.55rem,7.9vw,4.75rem)] font-light leading-[1.12] tracking-[-0.055em] lg:landscape:text-[clamp(2.6rem,4.4vw,4.2rem)] compact-landscape:mt-4 compact-landscape:text-[4vw]"
            >
              Let’s design something
              <br />
              <span className="font-serif text-[0.97em] italic tracking-[-0.045em] text-linen">
                timeless, together.
              </span>
            </Heading>
          </div>
          <div className="min-w-0">
            <label
              htmlFor="project-message"
              className="flex items-baseline justify-between gap-2 text-lg tracking-tight"
            >
              Your message <span className="text-sm tracking-normal text-bone/75">Optional</span>
            </label>
            <textarea
              id="project-message"
              name="message"
              rows={2}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              maxLength={500}
              placeholder="What do you have in mind?"
              className="mt-3 block w-full resize-none can-hover:resize-y rounded-none border-b border-bone/40 bg-transparent pb-3 text-base text-bone placeholder:text-bone/70 focus:border-bone focus:outline-none"
            />
            <div className="mt-6 flex gap-3 compact-landscape:mt-4">
              <a
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 bg-bone px-3 text-sm font-medium text-forest-deep transition-colors hover:bg-linen sm:text-base"
              >
                <MessageCircle size={18} strokeWidth={1.6} aria-hidden="true" /> WhatsApp
              </a>
              <a
                href={email}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 border border-bone/50 px-3 text-sm font-medium transition-colors hover:border-bone hover:bg-bone/10 sm:text-base"
              >
                <Mail size={18} strokeWidth={1.6} aria-hidden="true" /> Email
              </a>
            </div>
          </div>
        </div>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-bone/25 pt-4 text-base text-bone/90 sm:mt-14 md:mt-20 md:pt-6 compact-landscape:mt-6 compact-landscape:pt-3">
          <div className="flex flex-wrap gap-x-6 lg:gap-x-9">
            <a
              href={email}
              className="inline-flex min-h-11 items-center hover:underline underline-offset-4"
            >
              {contactEmail}
            </a>
            <a
              href={"tel:+" + digits}
              className="inline-flex min-h-11 items-center hover:underline underline-offset-4"
            >
              {phone}
            </a>
          </div>
          <div className="flex items-center gap-6 text-sm">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1 hover:underline underline-offset-4"
              >
                {s.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
