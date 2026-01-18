// /lib/site.ts
import fs from "fs";
import path from "path";
import { z } from "zod";

/* ---------- Schemas ---------- */
export const ServiceSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  blurb: z.string().default(""),
  icon: z.string().default("✨"),
  color: z.string().default("#1e40af"),
  videoPoster: z.string().optional().default(""),
  videoSrc: z.string().optional().default(""),
});

export const TeamMemberSchema = z.object({
  name: z.string().min(1),
  role: z.string().default(""),
  bio: z.string().default(""),
  photo: z.string().optional().default(""),
});

export const DepartmentSchema = z.object({
  name: z.string().min(1),
  team: z.array(TeamMemberSchema).default([]),
});

export const ProjectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().default(""),
  tags: z.array(z.string()).default([]),
  thumb: z.string().optional().default(""),
  link: z.string().optional().default(""),
  // NEW: public/private flag (default true so old data stays public)
  isPublic: z.boolean().default(true),
});

export const ContactSchema = z.object({
  email: z.string().optional().default(""),
  phone: z.string().optional().default(""),
  location: z.string().optional().default(""),
});

export const CompanySchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  tagline: z.string().optional().default(""),
  heroImage: z.string().optional().default(""),
  introTitle: z.string().optional().default(""),
  introText: z.string().optional().default(""),
  skills: z.array(z.string()).default([]),
  services: z.array(ServiceSchema).default([]),
  departments: z.array(DepartmentSchema).default([]),
  projects: z.array(ProjectSchema).default([]),
  contact: ContactSchema.default({ email: "", phone: "", location: "" }),
});

export const SiteSchema = z.object({
  companies: z.array(CompanySchema).min(1),
});

/* ---------- Types ---------- */
export type Service = z.infer<typeof ServiceSchema>;
export type TeamMember = z.infer<typeof TeamMemberSchema>;
export type Department = z.infer<typeof DepartmentSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Company = z.infer<typeof CompanySchema>;
export type SiteData = z.infer<typeof SiteSchema>;

/* ---------- Storage helpers ---------- */
const DATA_FILE = path.join(process.cwd(), "data", "site.json");

function ensureDataFile() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    const initial: SiteData = {
      companies: [
        {
          slug: "pcity-tech",
          name: "Pcity Tech",
          tagline: "",
          heroImage: "",
          introTitle: "",
          introText: "",
          skills: [],
          services: [],
          departments: [],
          projects: [],
          contact: { email: "", phone: "", location: "" },
        },
      ],
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), "utf-8");
  }
}

export function readSite(): SiteData {
  ensureDataFile();
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  // Parse & hydrate defaults (this also backfills isPublic=true for old data)
  return SiteSchema.parse(JSON.parse(raw));
}

export function writeSite(site: SiteData) {
  ensureDataFile();
  const data = SiteSchema.parse(site); // validate before save
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}
