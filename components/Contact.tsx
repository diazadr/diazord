"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Clock, Linkedin, Instagram, Youtube } from "lucide-react";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { CHAMFER_TR, CHAMFER_SM } from "./ui/ChamferCard";
import { sendEmail } from "@/app/actions/sendEmail";
import { cn } from "@/lib/utils";

const contactLinks = [
  { icon: Mail, value: "diazadr.dev@gmail.com", href: "mailto:diazadr.dev@gmail.com" },
  { icon: MapPin, value: "Bandung, Indonesia", href: null },
];

const contactSocials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/diazadr/", label: "LinkedIn", hoverColor: "hover:bg-[#0A66C2]" },
  { icon: Instagram, href: "https://www.instagram.com/diazord_/", label: "Instagram", hoverColor: "hover:bg-[#E1306C]" },
  { icon: Youtube, href: "https://youtube.com/@DiazordArchive", label: "YouTube", hoverColor: "hover:bg-[#FF0000]" },
];

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export default function Contact() {
  const t = useTranslations("contact");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data: FormValues) => {
    setError(null);
    setSuccess(false);
    startTransition(async () => {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("message", data.message);

      const result = await sendEmail(null, formData);
      if (result.success) {
        setSuccess(true);
        reset();
        setTimeout(() => setSuccess(false), 5000);
      } else {
        setError(result.error || "Something went wrong.");
      }
    });
  };

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-slate-900">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} description={t("description")} align="right" />

        <div className="grid grid-cols-1 md:grid-cols-2 bg-white dark:bg-slate-800 shadow-lg overflow-hidden" style={{ clipPath: CHAMFER_TR }}>
          <AnimatedReveal direction="right">
            <div
              className="bg-blue-950 text-white px-8 py-12 md:p-14 h-full"
              style={{ clipPath: CHAMFER_TR }}
            >
              <h3 className="text-xl md:text-2xl font-bold font-heading mb-4">
                {t("title")}
              </h3>
              <p className="text-white/60 mb-8 text-base md:text-lg leading-relaxed">
                {t("info")}
              </p>

              <div className="space-y-4 mb-8">
                {contactLinks.map((link, i) => (
                  <motion.div
                    key={i}
                    className="flex items-center gap-3 text-base"
                  >
                    <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0 rounded-none">
                      <link.icon size={18} />
                    </div>
                    {link.href ? (
                      <a
                        href={link.href}
                        className="text-white/70 hover:text-white transition-colors cursor-pointer"
                      >
                        {link.value}
                      </a>
                    ) : (
                      <span className="text-white/70">{link.value}</span>
                    )}
                  </motion.div>
                ))}
                <motion.div
                  className="flex items-center gap-3 text-sm"
                >
                  <div className="w-10 h-10 bg-white/10 flex items-center justify-center shrink-0 rounded-none">
                    <Clock size={18} />
                  </div>
                  <span className="text-white/70">{t("availability")}</span>
                </motion.div>
              </div>

              <div className="flex gap-3">
                {contactSocials.map((s) => (
                  <div
                    key={s.label}
                    className="w-12 h-12 bg-white/20 p-[1px] rounded-none"
                  >
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full h-full bg-blue-950 flex items-center justify-center text-white ${s.hoverColor} transition-colors duration-200 rounded-none cursor-pointer`}
                    >
                      <s.icon size={18} />
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedReveal>

          <AnimatedReveal delay={0.1}>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="px-8 py-12 md:p-14 space-y-6 md:space-y-7"
            >
              <div className="relative">
                <label
                  className={`block text-xs md:text-sm mb-2 font-medium transition-colors duration-200 ${
                    errors.name ? "text-red-500" : focused === "name" ? "text-[#194581] dark:text-blue-400" : "text-gray-700 dark:text-slate-300"
                  }`}
                >
                  {t("nameLabel")}
                </label>
                <input
                  {...register("name")}
                  onFocus={() => setFocused("name")}
                  onBlur={() => setFocused(null)}
                  className={cn(
                    "w-full bg-slate-50 dark:bg-slate-700 dark:text-white dark:border-slate-600 px-5 py-3.5 border focus:outline-none focus:ring-1 transition-colors duration-200 text-base",
                    errors.name ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" : "border-slate-200 focus:border-[#194581] focus:ring-[#194581]/10"
                  )}
                />
                {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name.message}</span>}
              </div>

              <div className="relative">
                <label
                  className={`block text-xs md:text-sm mb-2 font-medium transition-colors duration-200 ${
                    errors.email ? "text-red-500" : focused === "email" ? "text-[#194581] dark:text-blue-400" : "text-gray-700 dark:text-slate-300"
                  }`}
                >
                  {t("emailLabel")}
                </label>
                <input
                  {...register("email")}
                  onFocus={() => setFocused("email")}
                  onBlur={() => setFocused(null)}
                  className={cn(
                    "w-full bg-slate-50 dark:bg-slate-700 dark:text-white dark:border-slate-600 px-5 py-3.5 border focus:outline-none focus:ring-1 transition-colors duration-200 text-base",
                    errors.email ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" : "border-slate-200 focus:border-[#194581] focus:ring-[#194581]/10"
                  )}
                />
                {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
              </div>

              <div className="relative">
                <label
                  className={`block text-xs md:text-sm mb-2 font-medium transition-colors duration-200 ${
                    errors.message ? "text-red-500" : focused === "message" ? "text-[#194581] dark:text-blue-400" : "text-gray-700 dark:text-slate-300"
                  }`}
                >
                  {t("messageLabel")}
                </label>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder={t("messagePlaceholder")}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={cn(
                    "w-full bg-slate-50 dark:bg-slate-700 dark:text-white dark:border-slate-600 px-5 py-3.5 border resize-none focus:outline-none focus:ring-1 transition-colors duration-200 text-base",
                    errors.message ? "border-red-400 focus:border-red-500 focus:ring-red-500/10" : "border-slate-200 focus:border-[#194581] focus:ring-[#194581]/10"
                  )}
                />
                {errors.message && <span className="text-xs text-red-500 mt-1 block">{errors.message.message}</span>}
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="bg-blue-950 text-white px-8 py-3.5 text-base hover:bg-blue-900 transition-colors rounded-none cursor-pointer disabled:cursor-not-allowed"
              >
                {isPending ? t("sending") : t("send")}
              </button>

              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-green-600 text-xs md:text-sm font-medium bg-green-50 px-4 py-2"
                    style={{ clipPath: CHAMFER_SM }}
                  >
                    {t("success")}
                  </motion.div>
                )}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-red-600 text-xs md:text-sm font-medium bg-red-50 px-4 py-2"
                    style={{ clipPath: CHAMFER_SM }}
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </AnimatedReveal>
        </div>
      </div>
    </section>
  );
}
