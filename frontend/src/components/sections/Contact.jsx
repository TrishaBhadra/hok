import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import useReveal from "../../hooks/useReveal";
import { SITE } from "../../lib/site";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(
  SITE.whatsapp.message
)}`;

export default function Contact() {
  const ref = useReveal();
  const [form, setForm] = useState({
    name: "",
    email: "",
    property: "",
    note: "",
  });
  const [sending, setSending] = useState(false);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.note) {
      toast.error("A name, an email, and a few words — that’s all we need.");
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/inquiries`, form);
      toast.success("Your note has reached the studio. We’ll write back soon.");
      setForm({ name: "", email: "", property: "", note: "" });
    } catch (err) {
      toast.error("Something went quiet — please try again or reach us on WhatsApp.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      data-testid="contact-section"
      className="relative py-[80px] md:py-[120px] bg-earth text-linen overflow-hidden"
    >
      <div
        aria-hidden
        className="alpana-mark absolute -top-24 -right-24 w-[460px] h-[460px] opacity-[0.07] pointer-events-none"
        style={{ filter: "invert(1)" }}
      />

      <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 relative grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p
            className="text-overline reveal"
            style={{ color: "#E9DED2" }}
            data-testid="contact-overline"
          >
            07 — Begin a conversation
          </p>
          <h2
            className="reveal mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-editorial-tight text-linen"
            data-testid="contact-headline"
          >
            Not a form.
            <span className="block italic" style={{ color: "#C4736A" }}>
              A real conversation.
            </span>
          </h2>

          <p className="reveal mt-7 text-base md:text-lg text-linen/80 max-w-md leading-relaxed">
            We respond personally to every note. Tell us a little about your
            property — even just an image, a feeling, the season you want to
            launch in.
          </p>

          <div className="reveal mt-10 space-y-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="contact-whatsapp"
              className="group flex items-center justify-between gap-4 px-6 py-5 bg-linen text-brown hover:bg-gold hover:text-linen transition-colors duration-500"
            >
              <div>
                <p className="text-overline" style={{ color: "#C4736A" }}>
                  WhatsApp the studio
                </p>
                <p className="font-display text-xl md:text-2xl mt-1">
                  {SITE.whatsapp.display}
                </p>
              </div>
              <span className="font-display text-3xl">→</span>
            </a>
            <a
              href={`mailto:${SITE.email}?subject=A new conversation`}
              data-testid="contact-email"
              className="group flex items-center justify-between gap-4 px-6 py-5 border border-linen/30 hover:bg-linen hover:text-brown transition-colors duration-500"
            >
              <div>
                <p
                  className="text-overline"
                  style={{ color: "#E9DED2" }}
                >
                  Write us a quiet email
                </p>
                <p className="font-display text-xl md:text-2xl mt-1 text-linen group-hover:text-brown">
                  {SITE.email}
                </p>
              </div>
              <span className="font-display text-3xl">→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <form
            onSubmit={onSubmit}
            data-testid="contact-form"
            className="reveal bg-linen text-brown p-8 md:p-10 soft-shadow"
          >
            <p
              className="text-overline"
              style={{ color: "#C4736A" }}
              data-testid="contact-form-overline"
            >
              Leave a note
            </p>
            <h3 className="font-display text-2xl md:text-3xl mt-3 text-brown">
              A few words is enough.
            </h3>

            <div className="mt-7 space-y-5">
              <Field
                label="Your name"
                name="name"
                value={form.name}
                onChange={onChange}
                testId="contact-input-name"
              />
              <Field
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                testId="contact-input-email"
              />
              <Field
                label="Property / project"
                name="property"
                value={form.property}
                onChange={onChange}
                testId="contact-input-property"
                optional
              />
              <div>
                <label className="text-overline" style={{ color: "#5C3A2E" }}>
                  A little about the story
                </label>
                <textarea
                  name="note"
                  value={form.note}
                  onChange={onChange}
                  rows={4}
                  data-testid="contact-input-note"
                  className="mt-2 w-full bg-transparent border-b border-earth/30 focus:border-terracotta outline-none py-2 text-base text-brown placeholder:text-brown/40 resize-none transition-colors duration-500"
                  placeholder="A property in the hills, a café opening next monsoon…"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={sending}
              data-testid="contact-submit"
              className="mt-8 w-full inline-flex items-center justify-center px-6 py-4 text-xs uppercase tracking-editorial-wide font-medium bg-gold text-linen hover:bg-terracotta-deep transition-colors duration-500 disabled:opacity-60"
            >
              {sending ? "Sending your note…" : "Send to the studio"}
            </button>

            <p className="mt-5 text-xs italic text-brown/60 text-center">
              We reply within two working days — usually with questions.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, type = "text", testId, optional }) {
  return (
    <div>
      <label className="text-overline flex items-center gap-2" style={{ color: "#5C3A2E" }}>
        {label}
        {optional && (
          <span className="text-[10px] tracking-wider text-brown/40 normal-case italic">
            optional
          </span>
        )}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        data-testid={testId}
        className="mt-2 w-full bg-transparent border-b border-earth/30 focus:border-terracotta outline-none py-2 text-base text-brown placeholder:text-brown/40 transition-colors duration-500"
      />
    </div>
  );
}
