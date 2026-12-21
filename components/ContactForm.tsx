"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AlertCircle, CheckCircle, Mail, Send } from "lucide-react";

import { company, products, services } from "@/components/companyProfile";

// Contact form submissions are sent with Web3Forms (https://web3forms.com) from the browser.
// The access key is public by design; messages go to the inbox it was created for.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "d1f49c01-9133-4373-9989-203c4e66b49d";

type ContactFormProps = {
  /** Where the enquiry came from (shown in the email to the company), e.g. "Black River landing page". */
  source?: string;
};

// Shared enquiry form used on the Contact page and the landing pages.
export default function ContactForm({ source = "Contact page" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    solution: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Fallback when the server cannot send: opens the visitor's email app with the inquiry pre-filled.
  const mailtoHref = `mailto:${company.email}?subject=${encodeURIComponent(
    `Website Inquiry: ${formData.solution || "General Inquiry"}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nCompany: ${formData.company || "-"}\nEmail: ${formData.email}\nSolution: ${formData.solution || "General Inquiry"}\n\n${formData.message}`
  )}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      // Web3Forms' free plan only accepts browser submissions, so this is sent client-side.
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New Contact Form Submission: ${formData.solution || "General Inquiry"}`,
          from_name: "Macro Solution Website",
          name: formData.name,
          company: formData.company || "-",
          email: formData.email,
          solution: formData.solution || "General Inquiry",
          message: formData.message,
          page: source,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Send the visitor a copy of their message (see app/api/contact/route.ts). The inquiry has
        // already reached the company, so a failure here is logged but does not fail the submission.
        await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })
          .then(async (confirmation) => {
            if (!confirmation.ok) console.error("Confirmation email failed:", await confirmation.text());
          })
          .catch((error) => console.error("Confirmation email failed:", error));

        setStatus("success");
        setFormData({ name: "", company: "", email: "", solution: "", message: "" });
      } else {
        console.error("Web3Forms error:", response.status, data);
        setStatus("error");
        setErrorMessage("Sorry, our form could not send your message automatically. Your details are kept below.");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
      setErrorMessage("Sorry, our form could not send your message automatically. Your details are kept below.");
    }
  };

  return (
    <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 40, rotateX: 4 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="rounded-[2rem] border border-white/10 bg-white/8 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.22)] backdrop-blur-xl md:p-10"
            >
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-center gap-3 rounded-xl bg-green-500/20 p-4 text-green-300 border border-green-500/30"
                >
                  <CheckCircle size={20} />
                  <p>Thank you! Your inquiry has been sent successfully.</p>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 flex items-start gap-3 rounded-xl bg-red-500/20 p-4 text-red-300 border border-red-500/30"
                >
                  <AlertCircle size={20} className="mt-0.5 shrink-0" />
                  <div>
                    <p>{errorMessage}</p>
                    <a
                      href={mailtoHref}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white transition hover:bg-white/25"
                    >
                      <Mail size={16} />
                      Send with your email app instead
                    </a>
                  </div>
                </motion.div>
              )}

              <div className="grid gap-5 md:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-bold text-white/75">Name</span>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                    placeholder="Your name"
                    required
                    disabled={status === "submitting"}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-white/75">Company</span>
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                    placeholder="Company name"
                    disabled={status === "submitting"}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-white/75">Email</span>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                    placeholder="you@company.com"
                    required
                    disabled={status === "submitting"}
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-bold text-white/75">Solution</span>
                  <select
                    name="solution"
                    value={formData.solution}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                    disabled={status === "submitting"}
                  >
                    <option value="" className="text-black">Select a solution</option>
                    {products.map((product) => (
                      <option key={product.title} value={product.title} className="text-black">{product.title}</option>
                    ))}
                    {services.map((service) => (
                      <option key={service.slug} value={service.title} className="text-black">{service.title}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="mt-5 block">
                <span className="text-sm font-bold text-white/75">Message</span>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-2 min-h-40 w-full rounded-xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none transition focus:border-cyan-300"
                  placeholder="Tell us about your workflow, problem, or project."
                  required
                  disabled={status === "submitting"}
                />
              </label>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-button-blue px-7 py-4 font-bold text-white transition hover:bg-hover-blue disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? "Sending..." : "Send inquiry"}
                <Send size={18} />
              </button>
            </motion.form>
  );
}
