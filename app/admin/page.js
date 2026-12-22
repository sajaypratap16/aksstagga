import AdminWorkspace from "./workspace";
import { redirect } from "next/navigation";
import { getSiteAdmin } from "../../lib/supabase/auth";
import { isSupabaseConfigured } from "../../lib/supabase/server";
export const metadata = { title: "Content Studio | AKSSTAGGA" };
export const dynamic = "force-dynamic";
export default async function AdminPage(){
  if (!isSupabaseConfigured()) redirect("/admin/login");
  const { user } = await getSiteAdmin();
  if (!user) redirect("/admin/login");
  return <AdminWorkspace adminEmail={user.email}/>;
}
