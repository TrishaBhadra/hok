import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

const HERO_BG =
  "https://customer-assets.emergentagent.com/job_boutique-stories/artifacts/xh2wjkey_the_bg_img-kunj.png";

export default function Hero() {
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [propertyName, setPropertyName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [status, setStatus] = useState("idle");

  const handleAuditSubmit = async (e) => {
  e.preventDefault();

  try {
    setStatus("sending");

    const res = await fetch("/api/audit-request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ propertyName, phoneNumber }),
    });

    if (!res.ok) throw new Error();

    setStatus("success");

    setTimeout(() => {
      setIsAuditOpen(false);
      setPropertyName("");
      setPhoneNumber("");
      setStatus("idle");
    }, 1000);

  } catch {
    setStatus("error");
  }
};
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-[100vh] flex items-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt="Golden hour view from a boutique Indian palace terrace"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          data-testid="hero-background-image"
        />
      </div>

      {/* Subtle warm dark overlay (30%) for text readability */}
      <div
        aria-hidden
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(120deg, rgba(44,24,16,0.55) 0%, rgba(92,58,46,0.30) 45%, rgba(44,24,16,0.20) 100%)",
        }}
      />

      {/* Alpana watermark */}
      <div
        aria-hidden
        className="alpana-mark absolute -top-10 -right-24 w-[520px] h-[520px] opacity-[0.08] pointer-events-none z-10"
        style={{ filter: "invert(1) brightness(2)" }}
      />

      {/* Content */}
      <div className="relative z-20 w-full max-w-editorial mx-auto px-6 md:px-10 lg:px-12 pt-28 md:pt-48 pb-24 md:pb-32">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease }}
            className="text-xs md:text-sm font-medium uppercase tracking-[0.22em] mb-7"
            style={{ color: "#E9DED2" }}
            data-testid="hero-overline"
          >
            India's Hospitality Perception Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-[72px] leading-[1.04] tracking-editorial-tight text-linen"
            data-testid="hero-headline"
          >
            Make your website
            <span className="block italic" style={{ color: "#E8C067" }}>
              as luxurious
            </span>
            as your stays.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.35 }}
            className="mt-8 font-display italic text-xl md:text-2xl lg:text-3xl text-linen/90 max-w-2xl leading-snug"
            data-testid="hero-subheadline"
          >
            For properties that want to be remembered.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease, delay: 0.55 }}
            className="mt-12 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#work"
              data-testid="hero-cta-work"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 text-xs uppercase tracking-editorial-wide font-medium border border-linen/60 text-linen hover:bg-linen hover:text-brown transition-colors duration-500"
            >
              View Our Work
              <ArrowRight
                size={14}
                className="transition-transform duration-500 group-hover:translate-x-1"
              />
            </a>
            <button
  onClick={() => setIsAuditOpen(true)}
  data-testid="hero-cta-discovery"
  className="inline-flex items-center justify-center px-7 py-4 text-xs uppercase tracking-editorial-wide font-medium bg-gold text-linen hover:bg-terracotta-deep transition-colors duration-500"
>
  Get a Free Audit
</button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease, delay: 0.85 }}
            className="mt-14 text-sm italic text-linen/75 flex items-center gap-3"
            data-testid="hero-microcopy"
          >
            <span
              aria-hidden
              className="inline-block w-10 h-px"
              style={{ backgroundColor: "rgba(232,192,103,0.7)" }}
            />
            Every great property has a story. Let's tell yours.
          </motion.p>
        </div>
      </div>

      {/* Industry strip — sits cleanly below the cinematic image */}
      <div className="absolute bottom-0 inset-x-0 z-20 border-t border-linen/15 bg-brown/40 backdrop-blur-sm">
        <div className="max-w-editorial mx-auto px-6 md:px-10 lg:px-12 py-4 grid grid-cols-2 gap-y-3 text-[11px] uppercase tracking-editorial-wide text-linen/80">
          <span style={{ color: "#E8C067" }}>●</span>
          <span>Boutique Stays</span>
          <span>Editorial Cafés</span>
          <span>Heritage Resorts</span>
          <span>Slow Travel Studios</span>
          <span>Wellness Houses</span>
        </div>
      </div>
      {isAuditOpen && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center px-6"
    style={{ backgroundColor: "rgba(44,24,16,0.65)" }}
    onClick={() => setIsAuditOpen(false)}
  >
    <div
      className="relative w-full max-w-md bg-white rounded-lg px-8 py-8"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => setIsAuditOpen(false)}
        className="absolute top-4 right-4"
      >
        <X size={20} />
      </button>

      <h3 className="text-2xl font-bold mb-6">Get a Free Audit</h3>

      {status === "success" ? (
  <div className="text-center py-8">
    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
      <span className="text-3xl text-green-600">✓</span>
    </div>
    <h4 className="text-2xl font-bold text-green-600 mb-2">
      Submitted Successfully
    </h4>
    <p className="text-gray-600">
      We’ll contact you shortly.
    </p>
  </div>
) : (
  <form onSubmit={handleAuditSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Property Name"
          value={propertyName}
          onChange={(e) => setPropertyName(e.target.value)}
          className="w-full border p-3 rounded"
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          className="w-full border p-3 rounded"
          required
        />

        <button
  type="submit"
  disabled={status === "sending"}
  className="w-full bg-yellow-500 text-white py-3 rounded disabled:opacity-50"
>
  {status === "sending" ? "Submitting..." : "Send Audit Request"}
</button>
      
      </form>
      )}
    </div>
  </div>
)}
    </section>
  );
}
