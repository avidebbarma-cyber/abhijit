import { notFound } from "next/navigation";
import HomeView from "@/components/HomeView";
import { PERSONA } from "@/lib/content";

const BY_SLUG = { pm: "A", switch: "B" };

export async function generateMetadata({ params }) {
  const { path } = await params;
  const p = PERSONA[BY_SLUG[path]];
  return p ? { title: p.name, description: p.lead } : {};
}

export default async function PersonaPage({ params }) {
  const { path } = await params;
  const persona = BY_SLUG[path];
  if (!persona) notFound();
  return <HomeView persona={persona} />;
}
