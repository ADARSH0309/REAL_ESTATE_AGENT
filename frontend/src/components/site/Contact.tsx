import { useState } from "react";
import { MaskReveal, Reveal } from "@/components/Reveal";
import { Loader2 } from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    res: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ message: string; type: "success" | "error" | null }>({
    message: "",
    type: null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setStatus({
        message: "Please enter your name and telephone number.",
        type: "error",
      });
      return;
    }

    setLoading(true);
    setStatus({
      message: "Initiating AI voice callback request...",
      type: null,
    });

    try {
      const response = await fetch("https://chuphun123.app.n8n.cloud/webhook/vapi-call", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          res: formData.res,
          // Support structure for direct Vapi forwarding
          phoneNumberId: "3cdda61f-47d7-4790-9776-0b1638aae437",
          assistantId: "aec127e2-6879-47df-b9f1-dc2d724bfc4e",
          customer: {
            number: formData.phone,
            name: formData.name,
          },
          assistantOverrides: {
            variableValues: {
              property_address: formData.res || "General Enquiry (Miami / Delhi NCR)",
              lead_name: formData.name,
            },
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => "");
        console.error("Webhook Error Data:", errorText);
        throw new Error("Webhook returned error status");
      }

      setStatus({
        message: "✅ Callback request submitted! Please check your phone.",
        type: "success",
      });
      setFormData({ name: "", email: "", phone: "", res: "" });
    } catch (err: any) {
      console.error("Call error:", err);
      setStatus({
        message: `❌ Callback failed: ${err.message || "Please make sure to enter the country code (e.g. +91 9999999999 or +1 555-555-5555)."}`,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-ink-deep px-6 py-32 text-paper md:px-12 md:py-48">
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 gap-8">
        <div className="col-span-12 md:col-span-2">
          <Reveal>
            <span className="eyebrow text-paper/70">06 — Enquire</span>
          </Reveal>
        </div>
        <div className="col-span-12 md:col-span-7">
          <h2 className="display-xl">
            <MaskReveal>Instant AI</MaskReveal>
            <br />
            <MaskReveal delay={0.1}><em className="italic">callback</em>.</MaskReveal>
          </h2>
          <p className="mt-6 text-paper/75 font-sans max-w-lg">
            Experience the future of real estate. Fill in your phone number below and our AI Agent will call you back instantly to answer questions and book viewings.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2"
          >
            {[
              { label: "Name", type: "text", name: "name", placeholder: "John Doe" },
              { label: "Email", type: "email", name: "email", placeholder: "john@example.com" },
              { label: "Telephone (with Country Code)", type: "tel", name: "phone", placeholder: "+91 99999 99999" },
              { label: "Residence interest / Address", type: "text", name: "res", placeholder: "e.g. Sports City Greens, Noida" },
            ].map((f) => (
              <label key={f.name} className="block">
                <span className="eyebrow text-paper/60">{f.label}</span>
                <input
                  type={f.type}
                  name={f.name}
                  value={formData[f.name as keyof typeof formData]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  required={f.name === "name" || f.name === "phone"}
                  className="mt-3 block w-full border-b border-paper/30 bg-transparent pb-3 font-sans text-lg text-paper outline-none transition-colors placeholder:text-paper/20 focus:border-paper"
                />
              </label>
            ))}
            
            <div className="md:col-span-2 space-y-4">
              <button
                type="submit"
                disabled={loading}
                className="group mt-4 inline-flex items-center gap-4 text-sm uppercase tracking-[0.28em] text-paper disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-paper" />
                    <span>Calling...</span>
                  </>
                ) : (
                  <>
                    <span className="relative">
                      Request AI Call
                      <span className="absolute -bottom-1 left-0 h-px w-full bg-paper transition-transform duration-700 group-hover:scale-x-50" />
                    </span>
                    <span aria-hidden className="block h-px w-12 bg-paper transition-all duration-500 group-hover:w-20" />
                  </>
                )}
              </button>

              {status.message && (
                <div
                  className={`mt-4 font-sans text-sm ${
                    status.type === "success"
                      ? "text-emerald-400"
                      : status.type === "error"
                      ? "text-rose-400"
                      : "text-paper/80 animate-pulse"
                  }`}
                >
                  {status.message}
                </div>
              )}
            </div>
          </form>
        </div>
        <aside className="col-span-12 mt-12 space-y-10 border-t border-paper/15 pt-10 md:col-span-3 md:mt-0 md:border-l md:border-t-0 md:pl-10 md:pt-0">
          <div>
            <div className="eyebrow text-paper/60">Sales Gallery</div>
            <p className="mt-3 font-serif text-2xl leading-snug">
              DLF Cyber City, Phase 3
              <br />
              Gurugram, Haryana
              <br />
              By appointment only
            </p>
          </div>
          <div>
            <div className="eyebrow text-paper/60">Direct Line</div>
            <p className="mt-3 font-serif text-2xl">+91 (124) 4888-210</p>
            <p className="mt-2 text-sm text-paper/70">sales@platinumarch.com</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
