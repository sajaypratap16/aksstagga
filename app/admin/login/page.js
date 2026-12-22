import AdminLoginForm from "./login-form";

export const metadata = { title: "Admin sign in | AKSSTAGGA" };

export default function AdminLoginPage() {
  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
  return <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", padding: "2rem", background: "#f6f1e9" }}><AdminLoginForm configured={configured}/></main>;
}
