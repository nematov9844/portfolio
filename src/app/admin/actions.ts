"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { isAdmin, loginAdmin, logoutAdmin } from "@/lib/session";
import { removeMessage, setRead } from "@/lib/db";

export type LoginState = { error?: "bad" | "locked" };
export async function login(_p: LoginState, fd: FormData): Promise<LoginState> {
  const r = await loginAdmin(String(fd.get("password") ?? ""));
  if (r !== "ok") return { error: r };
  redirect("/admin");
}
export async function logout() { await logoutAdmin(); redirect("/admin"); }
export async function toggleRead(fd: FormData) {
  if (!(await isAdmin())) return;
  setRead(Number(fd.get("id")), fd.get("read") === "1"); revalidatePath("/admin");
}
export async function remove(fd: FormData) {
  if (!(await isAdmin())) return;
  removeMessage(Number(fd.get("id"))); revalidatePath("/admin");
}
