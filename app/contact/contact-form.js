"use client";

import { useEffect, useState } from "react";
import { Button, Select, Textarea, TextInput } from "@mantine/core";
import { ArrowRight, Check } from "lucide-react";
import { pieces } from "../../lib/site-content";
import styles from "./contact.module.css";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState([]);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const slugs = `${query.get("pieces") || ""},${query.get("piece") || ""}`.split(",").filter(Boolean);
    const matches = pieces.filter((item) => slugs.includes(item.slug));
    if (matches.length) {
      setSelected(matches);
      setMessage(`I’m interested in ${matches.map((item) => item.name).join(" and ")}. Please share more about a personal commission.`);
    }
  }, []);
  async function submit(event) {
    event.preventDefault();
    setError("");
    setSending(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          occasion: formData.get("occasion"),
          message: formData.get("message"),
          website: formData.get("website"),
          pieceSlugs: selected.map((item) => item.slug),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please try again in a moment.");
      setSent(true);
      form.reset();
      setMessage("");
    } catch (submissionError) {
      setError(submissionError.message || "We could not send your note. Please try again.");
    } finally {
      setSending(false);
    }
  }
  const inputStyles = {
    label: { fontSize: ".68rem", letterSpacing: ".07em", color: "var(--color-warm-ivory)" },
    input: { height: 42, padding: ".65rem 0", border: 0, borderBottom: "1px solid rgb(248 237 218 / 48%)", borderRadius: 0, background: "transparent", fontSize: ".85rem", color: "var(--color-warm-ivory)" },
    error: { fontSize: ".7rem" },
  };
  return <form className={styles.form} onSubmit={submit}>
    <span className={styles.formTitle}>BEGIN YOUR CONSULTATION</span>
    <label className={styles.honeypot} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label>
    {selected.length > 0 && <div className={styles.shortlist}><small>YOUR ATELIER SELECTION</small><div>{selected.map((item)=><span key={item.slug}>{item.name}</span>)}</div></div>}
    <TextInput label="Your name" name="name" required placeholder="How should we address you?" styles={inputStyles}/>
    <TextInput label="Email address" name="email" type="email" required placeholder="you@example.com" styles={inputStyles}/>
    <Select label="What are you celebrating?" name="occasion" placeholder="Select an occasion" data={["Wedding", "Celebration", "Personal commission", "Something else"]} comboboxProps={{ withinPortal: true }} styles={{ ...inputStyles, dropdown: { borderRadius: 0 }, option: { fontSize: ".82rem" } }}/>
    <Textarea label="Tell us what you have in mind" name="message" value={message} onChange={(event)=>setMessage(event.currentTarget.value)} rows={4} autosize minRows={3} maxRows={6} placeholder="A date, a colour, a feeling…" styles={inputStyles}/>
    <Button type="submit" disabled={sending} className={styles.submitButton} rightSection={sent ? <Check size={15}/> : <ArrowRight size={15}/>} color="wine" radius={0} styles={{ root: { height: "48px", padding: "0 1.2rem", justifyContent: "space-between", fontSize: ".65rem", fontWeight: 600, letterSpacing: ".14em", backgroundColor: "var(--color-warm-ivory)", color: "var(--color-deep-burgundy)" }, label: { textTransform: "uppercase" } }}>{sending ? "Sending your note…" : sent ? "Message received" : "Send your note"}</Button>
    {error && <p className={styles.formError} role="alert">{error}</p>}
    {sent && <p className={styles.success} role="status">Thank you. Your message has been saved for the atelier team.</p>}
  </form>;
}
