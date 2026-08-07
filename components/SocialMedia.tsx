"use client";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { CHAMFER_TR, CHAMFER_MD_TR } from "./ui/ChamferCard";
import { Youtube, Instagram, Linkedin, ExternalLink, Globe, Github } from "lucide-react";

export default function SocialMedia() {
  const t = useTranslations("socialMedia");
  const [githubData, setGithubData] = useState<{ followers: number, public_repos: number, avatar_url: string } | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/diazadr")
      .then((res) => res.json())
      .then((data) => setGithubData(data))
      .catch((err) => console.error("Error fetching github data:", err));
  }, []);

  return (
    <section className="py-24 md:py-32 bg-white dark:bg-slate-900" id="social-media">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        <SectionHeading title={t("title")} subtitle={t("subtitle")} description={t("description")} />

        <div className="space-y-8 md:space-y-12">
          {/* YouTube Embed */}
          <AnimatedReveal>
            <motion.div
              className="group bg-blue-950/10 p-[1px] shadow-sm"
              style={{ clipPath: CHAMFER_TR }}
              whileHover={{
                boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                transition: { duration: 0.25 },
              }}
            >
              <div className="bg-white dark:bg-slate-800 p-8 md:p-10" style={{ clipPath: CHAMFER_TR }}>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-blue-950 group-hover:bg-[#FF0000] transition-colors duration-200 flex items-center justify-center">
                    <Youtube size={24} className="text-white" />
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-heading text-blue-950 dark:text-white">{t("youtube")}</h3>
                </div>
                <div className="w-full aspect-video bg-blue-950/5">
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/JxLdhduIHl8"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
              </div>
            </motion.div>
          </AnimatedReveal>

          {/* GitHub Profile Card */}
          <AnimatedReveal delay={0.1}>
            <motion.div
              className="group bg-blue-950/10 p-[1px] shadow-sm"
              style={{ clipPath: CHAMFER_TR }}
              whileHover={{
                boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                transition: { duration: 0.25 },
              }}
            >
              <div className="bg-white dark:bg-slate-800 p-8 md:p-10" style={{ clipPath: CHAMFER_TR }}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-950 group-hover:bg-[#333] transition-colors duration-200 flex items-center justify-center shrink-0">
                      <Github size={28} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold font-heading text-blue-950 dark:text-white">diazadr</h3>
                      <p className="text-base text-gray-500 dark:text-slate-400">{t("github")}</p>
                    </div>
                  </div>

                  <a
                    href="https://github.com/diazadr"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-950 text-white py-3.5 px-7 flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors font-medium text-base w-full md:w-auto cursor-pointer"
                  >
                    <span>{t("viewGithub")}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-6">
                  {/* Avatar */}
                  <div className="w-24 h-24 bg-blue-950/5 dark:bg-slate-700 overflow-hidden shrink-0 border border-slate-100 dark:border-slate-600 shadow-sm">
                    {githubData?.avatar_url ? (
                      <img src={githubData.avatar_url} alt="GitHub Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-blue-950/10 flex items-center justify-center text-blue-950 font-bold text-3xl">D</div>
                    )}
                  </div>

                  <div className="flex-1 flex flex-col justify-center gap-3">
                    {githubData && (
                      <div className="flex flex-wrap gap-4">
                        <span className="bg-blue-950/5 dark:bg-blue-400/10 text-blue-950/70 dark:text-blue-300 text-sm font-medium px-4 py-2 border border-blue-950/10 dark:border-blue-400/20">
                          <strong>{githubData.public_repos}</strong> Repositories
                        </span>
                        <span className="bg-blue-950/5 dark:bg-blue-400/10 text-blue-950/70 dark:text-blue-300 text-sm font-medium px-4 py-2 border border-blue-950/10 dark:border-blue-400/20">
                          <strong>{githubData.followers}</strong> Followers
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatedReveal>

          {/* Instagram & LinkedIn Embeds + Google Sites */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Instagram Embed */}
            <AnimatedReveal delay={0.2}>
              <motion.div
                className="group/card bg-blue-950/10 p-[1px] shadow-sm h-full"
                style={{ clipPath: CHAMFER_MD_TR }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                  transition: { duration: 0.25 },
                }}
              >
                <div className="bg-white dark:bg-slate-800 h-full flex flex-col" style={{ clipPath: CHAMFER_MD_TR }}>
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-950 group-hover/card:bg-[#E1306C] transition-colors duration-200 flex items-center justify-center">
                        <Instagram size={22} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-heading text-blue-950 dark:text-white">{t("instagram")}</h3>
                        <p className="text-xs text-gray-400 dark:text-slate-500">@diaz.ord</p>
                      </div>
                    </div>

                    {/* Instagram Embed */}
                    <div className="flex-1 bg-blue-950/[0.02] dark:bg-slate-700/50 border border-blue-950/10 dark:border-slate-600 overflow-hidden mb-4">
                      <iframe
                        src="https://www.instagram.com/diazord_/embed"
                        width="100%"
                        height="100%"
                        scrolling="no"
                        allowTransparency={true}
                        className="w-full min-h-[380px]"
                      ></iframe>
                    </div>

                    <div className="mt-auto">
                      <a
                        href="https://www.instagram.com/diazord_/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-950 text-white py-3.5 px-5 flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors font-medium text-base w-full cursor-pointer"
                      >
                        <span>{t("followInstagram")}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedReveal>

            {/* LinkedIn Embed */}
            <AnimatedReveal delay={0.3}>
              <motion.div
                className="group/card bg-blue-950/10 p-[1px] shadow-sm h-full"
                style={{ clipPath: CHAMFER_MD_TR }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                  transition: { duration: 0.25 },
                }}
              >
                <div className="bg-white dark:bg-slate-800 h-full flex flex-col" style={{ clipPath: CHAMFER_MD_TR }}>
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-950 group-hover/card:bg-[#0A66C2] transition-colors duration-200 flex items-center justify-center">
                        <Linkedin size={22} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-heading text-blue-950 dark:text-white">{t("linkedin")}</h3>
                        <p className="text-xs text-gray-400 dark:text-slate-500">Diaz Adriansyah</p>
                      </div>
                    </div>

                    {/* LinkedIn Embed */}
                    <div className="flex-1 bg-blue-950/[0.02] dark:bg-slate-700/50 border border-blue-950/10 dark:border-slate-600 overflow-hidden mb-4">
                      <iframe
                        src="https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:diazadr"
                        width="100%"
                        height="100%"
                        frameBorder="0"
                        allowFullScreen
                        className="w-full min-h-[380px]"
                      ></iframe>
                    </div>

                    <div className="mt-auto">
                      <a
                        href="https://www.linkedin.com/in/diazadr/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-950 text-white py-3.5 px-5 flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors font-medium text-base w-full cursor-pointer"
                      >
                        <span>{t("connectLinkedin")}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedReveal>

            {/* Google Sites Embed */}
            <AnimatedReveal delay={0.4}>
              <motion.div
                className="group/card bg-blue-950/10 p-[1px] shadow-sm h-full"
                style={{ clipPath: CHAMFER_MD_TR }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 50px rgba(23,37,84,0.1)",
                  transition: { duration: 0.25 },
                }}
              >
                <div className="bg-white dark:bg-slate-800 h-full flex flex-col" style={{ clipPath: CHAMFER_MD_TR }}>
                  <div className="p-6 md:p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-950 group-hover/card:bg-[#4285F4] transition-colors duration-200 flex items-center justify-center">
                        <Globe size={22} className="text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold font-heading text-blue-950 dark:text-white">{t("googleSites")}</h3>
                        <p className="text-xs text-gray-400 dark:text-slate-500">diazadr</p>
                      </div>
                    </div>

                    {/* Google Sites Fallback Placeholder */}
                    <div className="flex-1 flex flex-col items-center justify-center bg-blue-950/[0.02] dark:bg-slate-700/50 border border-blue-950/10 dark:border-slate-600 overflow-hidden mb-4 p-8 text-center min-h-[380px]">
                      <Globe size={48} className="text-blue-950/20 mb-4" />
                      <h4 className="text-blue-950 dark:text-white font-bold mb-2">Google Sites</h4>
                      <p className="text-xs text-blue-950/60 dark:text-slate-400 leading-relaxed max-w-[220px]">
                        {t("googleSitesFallback")}
                      </p>
                    </div>

                    <div className="mt-auto">
                      <a
                        href="https://sites.google.com/view/diazadr/home"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-blue-950 text-white py-3.5 px-5 flex items-center justify-center gap-2 hover:bg-blue-900 transition-colors font-medium text-base w-full cursor-pointer"
                      >
                        <span>{t("openGoogleSites")}</span>
                        <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
