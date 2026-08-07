"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiVite,
  SiExpress,
  SiLaravel,
  SiFastapi,
  SiDocker,
  SiPodman,
  SiMysql,
  SiPostgresql,
  SiInfluxdb,
  SiSqlite,
  SiFlutter,
  SiKotlin,
  SiNodered,
  SiGrafana,
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiTypescript,
  SiPostman,
  SiVisualstudiocode,
  SiPython,
  SiCplusplus,
  SiDart,
  SiAndroidstudio,
  SiLinux,
  SiGnubash,
  SiNginx,
  SiGit,
  SiMongodb,
  SiFigma,
  SiAdobexd,
  SiArduino,
  SiEclipsemosquitto,
  SiBlender,
  SiTailwindcss,
  SiGo
} from "react-icons/si";
import { useTranslations } from "next-intl";
import SectionHeading from "./ui/SectionHeading";
import AnimatedReveal from "./ui/AnimatedReveal";
import { Database, Cpu, PenTool, Box, Zap, Network, Bot, ChevronDown } from "lucide-react";

const brandColors: Record<string, string> = {
  "Vite": "#646CFF",
  "React JS": "#61DAFB",
  "Next JS": "#000000",
  "Express JS": "#000000",
  Laravel: "#FF2D20",
  FastAPI: "#009688",
  Docker: "#2496ED",
  Podman: "#892CA0",
  MySQL: "#4479A1",
  PostgreSQL: "#4169E1",
  InfluxDB: "#22ADF6",
  SQLite: "#003B57",
  MongoDB: "#47A248",
  Flutter: "#02569B",
  Kotlin: "#7F52FF",
  Dart: "#0175C2",
  "Android Studio": "#3DDC84",
  NodeRed: "#8F0000",
  Grafana: "#F46800",
  MQTT: "#660066",
  FOCAS: "#1a6b3c",
  MTConnect: "#2563eb",
  Modbus: "#d97706",
  AMQP: "#e11d48",
  PLC: "#4b5563",
  HTML: "#E34F26",
  CSS: "#1572B6",
  JavaScript: "#F7DF1E",
  TypeScript: "#3178C6",
  Python: "#3776AB",
  "C++": "#00599C",
  Postman: "#FF6C37",
  "VS Code": "#007ACC",
  Linux: "#FCC624",
  Bash: "#4EAA25",
  Nginx: "#009639",
  Git: "#F05032",
  Figma: "#F24E1E",
  "Adobe XD": "#FF61F6",
  "UI/UX Design": "#194581",
  "Wireframing": "#194581",
  "Arduino": "#00979D",
  "Mosquitto": "#3C5280",
  "PlatformIO": "#F6822B",
  "EMQX": "#00B173",
  "Shiftr.io": "#000000",
  "Ladder Logic": "#194581",
  "Blender 3D": "#F5792A",
  "FreeCAD": "#273AA5",
  "2D & 3D Drafting": "#194581",
  "SolidWorks": "#C32C27",
  "Golang": "#00ADD8",
  "Tailwind CSS": "#06B6D4",
  "ESP8266": "#000000",
  "MIT App Inventor": "#FF8800"
};

type TechItem = { name: string; icon: React.FC<any> | null; type: "skill" | "tool" };

const categoriesData = [
  {
    key: "website",
    items: [
      { name: "React JS", icon: SiReact, type: "skill" },
      { name: "Next JS", icon: SiNextdotjs, type: "skill" },
      { name: "Laravel", icon: SiLaravel, type: "skill" },
      { name: "Express JS", icon: SiExpress, type: "skill" },
      { name: "FastAPI", icon: SiFastapi, type: "skill" },
      { name: "Golang", icon: SiGo, type: "skill" },
      { name: "HTML", icon: SiHtml5, type: "skill" },
      { name: "CSS", icon: SiCss3, type: "skill" },
      { name: "JavaScript", icon: SiJavascript, type: "skill" },
      { name: "TypeScript", icon: SiTypescript, type: "skill" },
      { name: "Vite", icon: SiVite, type: "tool" },
      { name: "Tailwind CSS", icon: SiTailwindcss, type: "tool" },
      { name: "VS Code", icon: SiVisualstudiocode, type: "tool" },
      { name: "Postman", icon: SiPostman, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "iiot",
    items: [
      { name: "Python", icon: SiPython, type: "skill" },
      { name: "C++", icon: SiCplusplus, type: "skill" },
      { name: "Ladder Logic", icon: Zap, type: "skill" },
      { name: "NodeRed", icon: SiNodered, type: "tool" },
      { name: "Grafana", icon: SiGrafana, type: "tool" },
      { name: "Arduino", icon: SiArduino, type: "tool" },
      { name: "PlatformIO", icon: Cpu, type: "tool" },
      { name: "ESP8266", icon: Cpu, type: "tool" },
      { name: "Mosquitto", icon: SiEclipsemosquitto, type: "tool" },
      { name: "EMQX", icon: Network, type: "tool" },
      { name: "Shiftr.io", icon: Network, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "mobile",
    items: [
      { name: "Flutter", icon: SiFlutter, type: "skill" },
      { name: "Kotlin", icon: SiKotlin, type: "skill" },
      { name: "Dart", icon: SiDart, type: "skill" },
      { name: "Android Studio", icon: SiAndroidstudio, type: "tool" },
      { name: "MIT App Inventor", icon: Bot, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "database",
    items: [
      { name: "SQL", icon: Database, type: "skill" },
      { name: "MySQL", icon: SiMysql, type: "tool" },
      { name: "PostgreSQL", icon: SiPostgresql, type: "tool" },
      { name: "InfluxDB", icon: SiInfluxdb, type: "tool" },
      { name: "SQLite", icon: SiSqlite, type: "tool" },
      { name: "MongoDB", icon: SiMongodb, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "infrastructure",
    items: [
      { name: "Linux", icon: SiLinux, type: "skill" },
      { name: "Bash", icon: SiGnubash, type: "skill" },
      { name: "Docker", icon: SiDocker, type: "tool" },
      { name: "Podman", icon: SiPodman, type: "tool" },
      { name: "Nginx", icon: SiNginx, type: "tool" },
      { name: "Git", icon: SiGit, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "design",
    items: [
      { name: "UI/UX Design", icon: PenTool, type: "skill" },
      { name: "Figma", icon: SiFigma, type: "tool" },
      { name: "Blender 3D", icon: SiBlender, type: "tool" },
    ] as TechItem[],
  },
  {
    key: "engineering_design",
    items: [
      { name: "2D & 3D Drafting", icon: PenTool, type: "skill" },
      { name: "SolidWorks", icon: Box, type: "tool" },
      { name: "FreeCAD", icon: Box, type: "tool" },
    ] as TechItem[],
  },
];

function TechBadge({ tech }: { tech: TechItem }) {
  const TechIcon = tech.icon;
  const color = brandColors[tech.name] || "#194581";

  if (!TechIcon) return null;

  return (
    <div 
      className="flex items-center gap-3 group cursor-default"
      title={tech.name}
    >
      <div className="text-blue-900 dark:text-white opacity-60 group-hover:opacity-100 transition-opacity duration-300">
        <TechIcon size={40} className="group-hover:hidden" />
        <TechIcon size={40} style={{ color }} className="hidden group-hover:block" />
      </div>
      <span className="text-lg font-semibold text-slate-700 dark:text-slate-300">{tech.name}</span>
    </div>
  );
}

function CategoryDropdown({
  catKey,
  items,
  isOpen,
  onToggle,
  t,
}: {
  catKey: string;
  items: TechItem[];
  isOpen: boolean;
  onToggle: () => void;
  t: ReturnType<typeof useTranslations>;
}) {
  const skills = items.filter((item) => item.type === "skill");
  const tools = items.filter((item) => item.type === "tool");
  const isLanguageCategory = ["website", "mobile", "database", "iiot"].includes(catKey);
  const skillLabel = isLanguageCategory ? t("labels.languages") : t("labels.skills");

  return (
    <div className="border-b border-slate-200 dark:border-slate-700">
      {/* Dropdown Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 cursor-pointer group"
      >
        <div className="text-left">
          <h3 className="text-2xl md:text-3xl font-bold font-heading text-blue-950 dark:text-white group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">
            {t(`${catKey}.title`)}
          </h3>
          <p className="text-base text-gray-500 dark:text-slate-400 mt-1">
            {t(`${catKey}.description`)}
          </p>
        </div>

        {/* Arrow box on the right */}
        <div
          className={`w-10 h-10 flex items-center justify-center shrink-0 ml-6 transition-colors ${
            isOpen
              ? "bg-blue-950 dark:bg-blue-500/30 text-white"
              : "bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400 group-hover:bg-slate-300 dark:group-hover:bg-slate-600"
          }`}
        >
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <ChevronDown size={20} />
          </motion.div>
        </div>
      </button>

      {/* Dropdown Content */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-8 pt-2 flex flex-col gap-8">
              {/* Skills/Languages Section */}
              {skills.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest pl-1">
                    {skillLabel}
                  </h4>
                  <div className="flex flex-wrap gap-x-10 gap-y-6 px-1">
                    {skills.map((skill, idx) => (
                      <TechBadge key={`${skill.name}-${idx}`} tech={skill} />
                    ))}
                  </div>
                </div>
              )}

              {/* Tools Section */}
              {tools.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-blue-950/50 dark:text-blue-400/70 uppercase tracking-widest pl-1">
                    {t("labels.tools")}
                  </h4>
                  <div className="flex flex-wrap gap-x-10 gap-y-6 px-1">
                    {tools.map((tool, idx) => (
                      <TechBadge key={`${tool.name}-${idx}`} tech={tool} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Skills() {
  const t = useTranslations("skills");
  const [openCategories, setOpenCategories] = useState<Set<string>>(new Set(["website"]));

  const toggleCategory = (key: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const groups = [
    {
      title: t("groups.software"),
      categories: categoriesData.filter((c) => !["iiot", "engineering_design"].includes(c.key)),
    },
    {
      title: t("groups.iiot"),
      categories: categoriesData.filter((c) => ["iiot", "engineering_design"].includes(c.key)),
    },
  ];

  return (
    <section className="relative py-28 md:py-36 bg-white dark:bg-slate-900 overflow-hidden">
      <div className="max-w-[1536px] mx-auto px-6 md:px-12">
        <SectionHeading 
          title={t("title")} 
          subtitle={t("subtitle")} 
          description={t("description")} 
          align="right"
        />

        <div className="space-y-20">
          {groups.map((group, groupIdx) => (
            <AnimatedReveal key={groupIdx} delay={groupIdx * 0.1}>
              <div>
                <h2 className="text-4xl md:text-5xl font-bold font-heading text-blue-950 dark:text-white mb-8 border-b-2 border-slate-100 dark:border-slate-700 pb-5">
                  {group.title}
                </h2>
                <div>
                  {group.categories.map((cat) => (
                    <CategoryDropdown
                      key={cat.key}
                      catKey={cat.key}
                      items={cat.items}
                      isOpen={openCategories.has(cat.key)}
                      onToggle={() => toggleCategory(cat.key)}
                      t={t}
                    />
                  ))}
                </div>
              </div>
            </AnimatedReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
