import { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { profile } from "../data/profile";
import { SectionHeading } from "./About";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
} from "./BrandIcons";

// EmailJS Credentials
const EMAILJS_SERVICE_ID = "service_8fewsl1";
const EMAILJS_TEMPLATE_ID = "template_y698dxh";
const EMAILJS_PUBLIC_KEY = "-lmeze3Pj-gO9gZ1x";

const CONTACT_LINKS = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    bg: "#7C3AED",
  },
  {
    label: "WhatsApp",
    value: "Chat on WhatsApp",
    href: profile.whatsappLink,
    icon: WhatsappIcon,
    bg: "#22C55E",
  },
  {
    label: "GitHub",
    value: "github.com/makesh26",
    href: profile.github,
    icon: GithubIcon,
    bg: "#3F3F46",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/makeshkumar-d-",
    href: profile.linkedin,
    icon: LinkedinIcon,
    bg: "#0A66C2",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      return;
    }

    setStatus("sending");

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          reply_to: form.email,
          message: form.message,
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus("sent");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    }

    setTimeout(() => {
      setStatus("idle");
    }, 4000);
  };

  return (
    <section
      id="contact"
      className="px-6 lg:px-10 py-28"
      style={{ background: "var(--bg-elevated)" }}
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact"
          titleAccent="Me"
          description="Have a project in mind, an opening, or just want to talk tech? My inbox is always open."
        />

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 mt-16">
          {/* Contact Links */}
          <div>
            <h3
              className="font-display font-bold text-[22px] mb-3"
              style={{ color: "var(--text)" }}
            >
              Let's Connect
            </h3>

            <p
              className="text-[14.5px] leading-relaxed mb-8"
              style={{ color: "var(--text-dim)" }}
            >
              Whether it's a question, a role, or a project idea — reach out
              directly and I'll get back to you fast.
            </p>

            <div className="space-y-3">
              {CONTACT_LINKS.map((c) => {
                const Icon = c.icon;

                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl transition-transform hover:-translate-y-0.5 focus-ring"
                    style={{
                      background: "var(--bg-card)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <span
                      className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: c.bg }}
                    >
                      <Icon size={19} style={{ color: "#fff" }} />
                    </span>

                    <div>
                      <div
                        className="font-mono text-[10.5px] uppercase tracking-widest"
                        style={{ color: "var(--text-faint)" }}
                      >
                        {c.label}
                      </div>

                      <div
                        className="font-display font-semibold text-[14.5px]"
                        style={{ color: "var(--text)" }}
                      >
                        {c.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}

          <div
            className="rounded-2xl p-8"
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
            }}
          >
            <h3
              className="font-display font-bold text-[20px] mb-6"
              style={{ color: "var(--text)" }}
            >
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <Field
                label="Your Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="John Doe"
              />

              <Field
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="john@example.com"
              />

              <div>
                <label
                  className="block font-display font-semibold text-[13px] mb-2"
                  style={{ color: "var(--text)" }}
                >
                  Message
                </label>

                <textarea
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  required
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 rounded-lg text-[14px] resize-none outline-none focus-ring transition-colors"
                  style={{
                    background: "var(--bg-elevated)",
                    border: "1px solid var(--border)",
                    color: "var(--text)",
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-lg font-display font-semibold text-[14px] transition-transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 focus-ring"
                style={{
                  background: "var(--accent)",
                  color: "#000051",
                }}
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : status === "sent" ? (
                  <>
                    <CheckCircle2 size={16} />
                    Message Sent
                  </>
                ) : status === "error" ? (
                  <>
                    <AlertCircle size={16} />
                    Try Again
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div>
      <label
        className="block font-display font-semibold text-[13px] mb-2"
        style={{ color: "var(--text)" }}
      >
        {label}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        pattern={type === "email" ? "[^\\s@]+@[^\\s@]+\\.[^\\s@]+" : undefined}
        className="w-full px-4 py-3 rounded-lg text-[14px] outline-none focus-ring transition-colors"
        style={{
          background: "var(--bg-elevated)",
          border: "1px solid var(--border)",
          color: "var(--text)",
        }}
      />
    </div>
  );
}