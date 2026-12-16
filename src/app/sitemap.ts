import type { MetadataRoute } from "next";
import { allLessons, tracks } from "@/content";
import { allExerciseIds, exerciseById } from "@/content/exercises-bank";
import { trackForSkill } from "@/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const base = site.url;
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/aprender`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/roadmap`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/mentor`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...tracks.map((t) => ({ url: `${base}/aprender/${t.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...allLessons.map((l) => ({ url: `${base}/aprender/${l.trackSlug}/${l.slug}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.7 })),
    ...allExerciseIds.flatMap((id) => {
      const t = trackForSkill(exerciseById.get(id)!.skillId);
      return t ? [{ url: `${base}/aprender/${t.slug}/practica/${id}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.6 }] : [];
    }),
    { url: `${base}/seguridad`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${base}/terminos`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
