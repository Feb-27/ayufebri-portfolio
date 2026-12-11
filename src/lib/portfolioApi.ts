import { projects as starterProjects, type Project } from "@/data/config";
import { isSupabaseConfigured, supabase, supabaseBucket } from "./supabase";

type ProjectRow = { id: string; title: string; description: string; tags: string[]; image_url: string | null; video_url: string | null; asset_type: "photo" | "video"; year: string; category: string; created_at?: string };
function fromRow(row: ProjectRow): Project { return { id: row.id, title: row.title, description: row.description, tags: row.tags || [], image: row.image_url || undefined, video: row.video_url || undefined, assetType: row.asset_type, year: row.year, category: row.category }; }
export async function fetchProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured || !supabase) return starterProjects;
  const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return (data as ProjectRow[]).map(fromRow);
}
export async function uploadAsset(file: File, folder: string) {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
  const extension = file.name.split(".").pop() || "bin";
  const path = folder + "/" + crypto.randomUUID() + "." + extension;
  const { error } = await supabase.storage.from(supabaseBucket).upload(path, file, { upsert: false, contentType: file.type });
  if (error) throw error;
  return supabase.storage.from(supabaseBucket).getPublicUrl(path).data.publicUrl;
}
export async function createProject(project: Omit<Project, "id">) {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
  const { data, error } = await supabase.from("projects").insert({ title: project.title, description: project.description, tags: project.tags, image_url: project.image || null, video_url: project.video || null, asset_type: project.assetType || "photo", year: project.year || "", category: project.category || "Photography" }).select().single();
  if (error) throw error;
  return fromRow(data as ProjectRow);
}
export async function updateProject(project: Project) {
  if (!supabase || !project.id) throw new Error("Supabase belum dikonfigurasi atau aset tidak memiliki ID.");
  const { data, error } = await supabase.from("projects").update({ title: project.title, description: project.description, tags: project.tags, image_url: project.image || null, video_url: project.video || null, asset_type: project.assetType || "photo", year: project.year || "", category: project.category || "Photography" }).eq("id", project.id).select().single();
  if (error) throw error;
  return fromRow(data as ProjectRow);
}
export async function deleteProject(id: string) {
  if (!supabase) throw new Error("Supabase belum dikonfigurasi.");
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw error;
}
