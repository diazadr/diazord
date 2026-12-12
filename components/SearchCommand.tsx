"use client";

import { Link } from "@/i18n/routing";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowUpRight,
    Award,
    BriefcaseBusiness,
    Cpu,
    GraduationCap,
    Home,
    Mail,
    Search,
    Share2,
    Trophy,
    UserRound,
    UsersRound,
    X,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

type SearchKind =
    | "home"
    | "about"
    | "experience"
    | "education"
    | "organization"
    | "skills"
    | "project"
    | "certification"
    | "appreciation"
    | "social"
    | "contact";

type SearchItem = {
    title: string;
    category: string;
    excerpt: string;
    href: string;
    keywords: string;
    kind: SearchKind;
    image?: string;
};

type TranslatedRecord = Record<string, unknown>;

function compactText(value: unknown): string {
    if (Array.isArray(value)) {
        return value.map(compactText).filter(Boolean).join(" ");
    }

    if (value && typeof value === "object") {
        return Object.values(value).map(compactText).filter(Boolean).join(" ");
    }

    return typeof value === "string" ? value : "";
}

function resultScore(item: SearchItem, query: string) {
    const haystack = `${item.title} ${item.category} ${item.excerpt} ${item.keywords}`.toLowerCase();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    return terms.reduce((score, term) => {
        if (item.title.toLowerCase().includes(term)) return score + 5;
        if (item.category.toLowerCase().includes(term)) return score + 3;
        if (haystack.includes(term)) return score + 1;
        return score;
    }, 0);
}

const kindIcons: Record<SearchKind, typeof Home> = {
    home: Home,
    about: UserRound,
    experience: BriefcaseBusiness,
    education: GraduationCap,
    organization: UsersRound,
    skills: Cpu,
    project: Cpu,
    certification: Award,
    appreciation: Trophy,
    social: Share2,
    contact: Mail,
};

function SearchResultIcon({
    kind,
    size = 17,
}: {
    kind: SearchKind;
    size?: number;
}) {
    const Icon = kindIcons[kind];
    return <Icon size={size} />;
}

export default function SearchCommand({
    triggerClassName,
}: {
    triggerClassName?: string;
}) {
    const searchT = useTranslations("search");
    const navT = useTranslations("nav");
    const heroT = useTranslations("hero");
    const aboutT = useTranslations("about");
    const experienceT = useTranslations("experience");
    const educationT = useTranslations("education");
    const organizationalT = useTranslations("organizational");
    const skillsT = useTranslations("skills");
    const projectsT = useTranslations("projects");
    const certificationT = useTranslations("certification");
    const socialT = useTranslations("socialMedia");
    const contactT = useTranslations("contact");

    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [activeKey, setActiveKey] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const searchItems = useMemo<SearchItem[]>(() => {
        const experienceItems = experienceT.raw("items") as Array<TranslatedRecord>;
        const educationItems = educationT.raw("items") as Array<TranslatedRecord>;
        const organizationItems = organizationalT.raw("items") as Array<TranslatedRecord>;
        const certifications = certificationT.raw("certifications") as Array<TranslatedRecord>;
        const appreciations = certificationT.raw("appreciations") as Array<TranslatedRecord>;

        return [
            {
                title: navT("home"),
                category: searchT("category.section"),
                excerpt: `${heroT("name")} - ${heroT("subtitle")}`,
                href: "/#home",
                keywords: compactText(heroT.raw("roles")) + " " + heroT("description"),
                kind: "home",
                image: "/images/first-form.webp",
            },
            {
                title: aboutT("title"),
                category: searchT("category.section"),
                excerpt: aboutT("subtitle"),
                href: "/#about",
                keywords: `${aboutT("bio1")} ${aboutT("bio2")} ${aboutT("university")} ${aboutT("program")}`,
                kind: "about",
                image: "/images/first-form.webp",
            },
            ...experienceItems.map((item, index) => ({
                title: String(item.role ?? ""),
                category: experienceT("title"),
                excerpt: `${String(item.company ?? "")} - ${String(item.period ?? "")}`,
                href: `/experience/${String(index + 1).padStart(2, "0")}`,
                keywords: compactText(item),
                kind: "experience" as const,
                image: typeof item.image === "string" ? item.image : undefined,
            })),
            ...educationItems.map((item, index) => ({
                title: String(item.university ?? ""),
                category: educationT("title"),
                excerpt: [item.department, item.program, item.period].filter(Boolean).join(" - "),
                href: `/education/${String(index + 1).padStart(2, "0")}`,
                keywords: compactText(item),
                kind: "education" as const,
                image: typeof item.image === "string" ? item.image : undefined,
            })),
            ...organizationItems.map((item, index) => ({
                title: String(item.role ?? ""),
                category: organizationalT("title"),
                excerpt: `${String(item.company ?? "")} - ${String(item.period ?? "")}`,
                href: `/organization/${String(index + 1).padStart(2, "0")}`,
                keywords: compactText(item),
                kind: "organization" as const,
                image: typeof item.image === "string" ? item.image : undefined,
            })),
            {
                title: skillsT("title"),
                category: searchT("category.section"),
                excerpt: skillsT("subtitle"),
                href: "/#skills",
                keywords: compactText(skillsT.raw("groups")) + " " + compactText(skillsT.raw("labels")) + " " + skillsT("description"),
                kind: "skills",
            },
            {
                title: projectsT("title"),
                category: searchT("category.section"),
                excerpt: projectsT("subtitle"),
                href: "/#projects",
                keywords: `${projectsT("description")} ${projectsT("ctaDescription")}`,
                kind: "project" as const,
            },
            ...certifications.map((item) => ({
                title: String(item.title ?? ""),
                category: certificationT("certBtn"),
                excerpt: `${String(item.issuer ?? "")} - ${String(item.date ?? "")}`,
                href: "/certification?tab=certification",
                keywords: compactText(item),
                kind: "certification" as const,
                image: typeof item.image === "string" ? item.image : undefined,
            })),
            ...appreciations.map((item) => ({
                title: String(item.title ?? ""),
                category: certificationT("apprBtn"),
                excerpt: `${String(item.from ?? "")} - ${String(item.date ?? "")}`,
                href: "/certification?tab=appreciation",
                keywords: compactText(item),
                kind: "appreciation" as const,
                image: typeof item.image === "string" ? item.image : undefined,
            })),
            {
                title: socialT("title"),
                category: searchT("category.section"),
                excerpt: socialT("subtitle"),
                href: "/#social-media",
                keywords: `${socialT("description")} ${socialT("youtube")} ${socialT("linkedin")} ${socialT("github")}`,
                kind: "social",
            },
            {
                title: contactT("title"),
                category: searchT("category.section"),
                excerpt: contactT("subtitle"),
                href: "/#contact",
                keywords: `${contactT("description")} ${contactT("info")} ${contactT("location")} ${contactT("availability")}`,
                kind: "contact",
            },
        ];
    }, [
        aboutT,
        certificationT,
        contactT,
        educationT,
        experienceT,
        heroT,
        navT,
        organizationalT,
        projectsT,
        searchT,
        skillsT,
        socialT,
    ]);

    const results = useMemo(() => {
        const normalizedQuery = query.trim();

        if (!normalizedQuery) {
            return searchItems.slice(0, 6);
        }

        return searchItems
            .map((item) => ({ item, score: resultScore(item, normalizedQuery) }))
            .filter(({ score }) => score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 8)
            .map(({ item }) => item);
    }, [query, searchItems]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setOpen((current) => !current);
            }

            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        if (!open) return;

        const id = window.setTimeout(() => inputRef.current?.focus(), 80);
        document.body.style.overflow = "hidden";

        return () => {
            window.clearTimeout(id);
            document.body.style.overflow = "";
        };
    }, [open]);

    const activeItem =
        results.find((item) => `${item.href}-${item.title}` === activeKey) ?? results[0];
    const resolvedActiveKey = activeItem ? `${activeItem.href}-${activeItem.title}` : "";

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className={cn(
                    "h-10 w-10 flex items-center justify-center transition-colors cursor-pointer",
                    triggerClassName
                )}
                aria-label={searchT("open")}
                title={searchT("open")}
            >
                <Search size={18} />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[100] bg-blue-950/35 dark:bg-black/55 backdrop-blur-sm px-4 py-20 md:py-24"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onMouseDown={() => setOpen(false)}
                    >
                        <motion.div
                            className="mx-auto w-full max-w-4xl overflow-hidden border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
                            initial={{ opacity: 0, y: -12, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                            onMouseDown={(event) => event.stopPropagation()}
                        >
                            <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-700">
                                <Search size={20} className="shrink-0 text-blue-950 dark:text-blue-400" />
                                <input
                                    ref={inputRef}
                                    value={query}
                                    onChange={(event) => setQuery(event.target.value)}
                                    placeholder={searchT("placeholder")}
                                    className="h-10 min-w-0 flex-1 bg-transparent text-base text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                                />
                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    className="flex h-9 w-9 items-center justify-center text-slate-400 transition-colors hover:bg-slate-100 hover:text-blue-950 dark:hover:bg-slate-800 dark:hover:text-white"
                                    aria-label={searchT("close")}
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="grid md:grid-cols-[1fr_320px]">
                                <div className="max-h-[60vh] overflow-y-auto p-3">
                                    {results.length > 0 ? (
                                        <div className="space-y-2">
                                            {results.map((item) => {
                                                const itemKey = `${item.href}-${item.title}`;
                                                const isActive = resolvedActiveKey === itemKey;

                                                return (
                                                    <Link
                                                        key={itemKey}
                                                        href={item.href}
                                                        onClick={() => setOpen(false)}
                                                        onFocus={() => setActiveKey(itemKey)}
                                                        onMouseEnter={() => setActiveKey(itemKey)}
                                                        className={cn(
                                                            "group flex items-start gap-4 border px-4 py-4 transition-colors",
                                                            isActive
                                                                ? "border-blue-950/10 bg-slate-50 dark:border-blue-400/20 dark:bg-slate-800/70"
                                                                : "border-transparent hover:border-blue-950/10 hover:bg-slate-50 dark:hover:border-blue-400/20 dark:hover:bg-slate-800/70"
                                                        )}
                                                    >
                                                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center bg-blue-950 text-white dark:bg-blue-500/20 dark:text-blue-300">
                                                            <SearchResultIcon kind={item.kind} />
                                                        </span>
                                                        <span className="min-w-0 flex-1">
                                                            <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-blue-950/45 dark:text-blue-400/65">
                                                                {item.category}
                                                            </span>
                                                            <span className="block truncate text-base font-bold text-blue-950 dark:text-white">
                                                                {item.title}
                                                            </span>
                                                            <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                                                                {item.excerpt}
                                                            </span>
                                                        </span>
                                                        <ArrowUpRight
                                                            size={17}
                                                            className="mt-1 shrink-0 text-slate-300 transition-colors group-hover:text-blue-950 dark:text-slate-600 dark:group-hover:text-blue-400"
                                                        />
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <div className="px-6 py-12 text-center">
                                            <p className="text-base font-semibold text-blue-950 dark:text-white">
                                                {searchT("emptyTitle")}
                                            </p>
                                            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                                                {searchT("emptyDescription")}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="hidden border-l border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-950/40 md:block">
                                    {activeItem && (
                                        <Link
                                            href={activeItem.href}
                                            onClick={() => setOpen(false)}
                                            className="group block h-full"
                                        >
                                            <div className="relative mb-5 flex aspect-[4/3] items-center justify-center overflow-hidden bg-blue-950 text-white">
                                                {activeItem.image ? (
                                                    <Image
                                                        src={activeItem.image}
                                                        alt={activeItem.title}
                                                        fill
                                                        sizes="320px"
                                                        className="object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <SearchResultIcon kind={activeItem.kind} size={56} />
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/30 to-transparent" />
                                                <div className="absolute bottom-4 left-4 right-4">
                                                    <span className="text-xs font-semibold uppercase tracking-widest text-blue-100/70">
                                                        {activeItem.category}
                                                    </span>
                                                    <h3 className="mt-1 line-clamp-2 text-xl font-bold leading-tight text-white">
                                                        {activeItem.title}
                                                    </h3>
                                                </div>
                                            </div>

                                            <p className="line-clamp-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                                                {activeItem.excerpt}
                                            </p>
                                            <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-950 dark:text-blue-300">
                                                {searchT("previewAction")}
                                                <ArrowUpRight size={16} />
                                            </div>
                                        </Link>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
