"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "../../../lib/supabase/browser";
import styles from "./login.module.css";

export default function AdminLoginForm({ configured }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event) {
    event.preventDefault();
    setError("");
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured. Add the project URL and publishable key to .env.local.");
      return;
    }

    setBusy(true);
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
    if (authError) {
      setError("Those sign-in details could not be verified.");
      setBusy(false);
      return;
    }
    if (data.user?.app_metadata?.role !== "admin") {
      await supabase.auth.signOut();
      setError("This account is not enabled for the content studio.");
      setBusy(false);
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return <form className={styles.card} onSubmit={signIn}>
    <a className={styles.wordmark} href="/">AKSSTAGGA <span>CONTENT STUDIO</span></a>
    <small>PRIVATE ADMIN ACCESS</small>
    <h1>Welcome back.</h1>
    {!configured && <p className={styles.notice}>Supabase setup is incomplete. Copy .env.example to .env.local, then add your project URL and publishable key.</p>}
    <label>Email address<input type="email" value={email} onChange={(event)=>setEmail(event.target.value)} autoComplete="username" required/></label>
    <label>Password<input type="password" value={password} onChange={(event)=>setPassword(event.target.value)} autoComplete="current-password" required/></label>
    {error && <p className={styles.error} role="alert">{error}</p>}
    <button disabled={!configured || busy}>{busy ? "Signing in…" : "Sign in to the atelier"}</button>
    <a className={styles.back} href="/">Return to the website</a>
  </form>;
}
