"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { Clock, Mail, MapPin, Phone, Send, Settings, ShieldCheck, CheckCircle, AlertCircle } from "lucide-react";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import DataNetworkBackground from "@/components/DataNetworkBackground";
import TechPageBackground from "@/components/TechPageBackground";
import { company, products } from "@/components/companyProfile";
import { fadeUp, stagger } from "@/components/motion";

const ContactScrollHero3D = dynamic(() => import("@/components/ContactScrollHero3D"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="min-h-[34rem] md:min-h-[42rem]" />,
});

// EmailJS (https://www.emailjs.com) is used when these are set; otherwise the form posts to /api/contact.
// The IDs and public key are public by design, since EmailJS is called from the browser.
const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

// Web3Forms (https://web3forms.com) is used when EmailJS is not configured. The key is public by design;
// messages go to the inbox it was created for. Override with NEXT_PUBLIC_WEB3FORMS_KEY if it changes.
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "d1f49c01-9133-4373-9989-203c4e66b49d";

async function sendWithEmailJs(templateId: string, templateParams: Record<string, string>) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_SERVICE_ID,
      template_id: templateId,
      user_id: EMAILJS_PUBLIC_KEY,
      template_params: templateParams,
    }),
  });

  if (!response.ok) {
    throw new Error(`EmailJS error (HTTP ${response.status}): ${await response.text()}`);
  }
}

const contactCards = [
  {
    icon: Mail,
    label: "Email",
    value: company.email,
  },
  {
    icon: Phone,
    label: "Phone",
    value: company.phone,
  },
  {
    icon: MapPin,
    label: "Location",
    value: company.location,
  },
];

const responseItems = [
  { icon: Clock, title: "Business Discovery", text: "We clarify your business vision, workflows, users, timelines, and system requirements." },
  { icon: Settings, title: "Tailored Solution", text: "You get a focused plan for ERP, POS, payroll, HRMS, DMS, cloud, security, or custom software." },
  { icon: ShieldCheck, title: "Reliable Implementation", text: "Implementation, support, security, training, hardware, and network guidance stay aligned with your business." },
];

export default function ContactPage() {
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
      if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
        // Sent from the browser with EmailJS. The recipient (info@macrosolution.mu) is set in the template.
        const templateParams = {
          name: formData.name,
          company: formData.company || "-",
          email: formData.email,
          solution: formData.solution || "General Inquiry",
          message: formData.message,
        };

        await sendWithEmailJs(EMAILJS_TEMPLATE_ID, templateParams);

        // Confirmation to the visitor. The inquiry has already been delivered, so a failure here
        // is logged but does not fail the submission.
        if (EMAILJS_AUTOREPLY_TEMPLATE_ID) {
          await sendWithEmailJs(EMAILJS_AUTOREPLY_TEMPLATE_ID, templateParams).catch((error) =>
            console.error("EmailJS confirmation email failed:", error)
          );
        }

        setStatus("success");
        setFormData({ name: "", company: "", email: "", solution: "", message: "" });
        return;
      }

      if (WEB3FORMS_ACCESS_KEY) {
        // Web3Forms delivers to the inbox the access key was created for (info@macrosolution.mu).
        // Its free plan only accepts browser submissions, so this is sent client-side.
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
          }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
          setStatus("success");
          setFormData({ name: "", company: "", email: "", solution: "", message: "" });
        } else {
          console.error("Web3Forms error:", response.status, data);
          setStatus("error");
          setErrorMessage("Sorry, our form could not send your message automatically. Your details are kept below.");
        }
        return;
      }

      // Sent server-side with Mailtrap or SMTP (see app/api/contact/route.ts).
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setFormData({ name: "", company: "", email: "", solution: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to send message");
      }
    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
      setErrorMessage("Sorry, our form could not send your message automatically. Your details are kept below.");
    }
  };

  return (
    <main className="relative isolate overflow-x-clip bg-[#0000FF] text-white">
      <TechPageBackground variant="ecosystem" />

      <Navbar />

      <section className="relative overflow-hidden pb-14 pt-40 text-white [perspective:1800px] md:pb-16 md:pt-48">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto grid gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }}>
            <motion.h2 variants={fadeUp} className="text-4xl font-bold">
              Let&apos;s talk about your next system
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-lg leading-8 text-white/72">
              Whether you need POS software, payroll compliance, ERP, mobile apps, document management, fuel industry software, IT security, hardware, networks, or infrastructure support, we can help you define the right path.
            </motion.p>

            <div className="mt-10 space-y-4">
              {contactCards.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.label}
                    variants={fadeUp}
                    whileHover={{ y: -6, rotateX: 4, rotateY: index % 2 === 0 ? -4 : 4 }}
                    className="flex items-center gap-4 rounded-[1.8rem] border border-white/10 bg-white/8 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-button-blue/10 text-cyan-200">
                      <Icon size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-widest text-white/50">{item.label}</p>
                      <p className="mt-1 font-bold text-white">{item.value}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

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
                    <option value="Mobile Application Development" className="text-black">Mobile Application Development</option>
                    <option value="Web Application Development" className="text-black">Web Application Development</option>
                    <option value="Custom Software Development" className="text-black">Custom Software Development</option>
                    <option value="IT Security, Hardware & Networks" className="text-black">IT Security, Hardware & Networks</option>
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
        </div>
      </section>

      <ContactScrollHero3D />

      <section className="relative overflow-hidden py-14 text-white md:py-20">
        <DataNetworkBackground variant="dark" className="opacity-72" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="grid gap-6 md:grid-cols-3">
            {responseItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, rotateY: index % 2 === 0 ? 6 : -6, rotateX: 5 }}
                  viewport={{ once: true }}
                  className="rounded-[2rem] border border-white/10 bg-white/8 p-8 backdrop-blur-xl"
                >
                  <Icon className="text-hover-blue" size={32} />
                  <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-7 text-white/72">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-16 text-white [perspective:1800px] md:py-20">
        <DataNetworkBackground variant="light" className="opacity-85" />
        <div className="container relative z-10 mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-300">Connection Points</p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">A dynamic communication grid for starting your next project.</h2>
          </div>
          <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-3">
            {[
              "Tell us your goals",
              "Share your workflow",
              "Plan the right solution",
            ].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30, rotateX: 12 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -12, rotateY: index % 2 === 0 ? -8 : 8 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="rounded-[2rem] border border-white/12 bg-white/8 p-8 shadow-[0_30px_100px_rgba(0,0,0,0.22)] backdrop-blur-xl"
              >
                <div className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Step 0{index + 1}</div>
                <h3 className="mt-6 text-2xl font-bold">{item}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}



