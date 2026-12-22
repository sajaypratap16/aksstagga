import { pageSeo } from "../../lib/seo";
import InteriorShell from "../../components/site/InteriorShell";
import ContactForm from "./contact-form";
import styles from "./contact.module.css";
import { getPublicSettings } from "../../lib/supabase/content";
export const metadata = pageSeo("Private Consultation | AKSSTAGGA", "Begin a private couture consultation with AKSSTAGGA.", "/contact");
export const dynamic="force-dynamic";
export default async function ContactPage(){const settings=await getPublicSettings();const email=settings?.contact_email||"hello@aksstagga.com";const location=settings?.atelier_location||"New Delhi, India";return <InteriorShell><section className={styles.layout}><div className={styles.copy}><small>YOUR STORY, OUR ATELIER</small><h1>Let’s make<br/><em>something meaningful.</em></h1><p>Tell us a little about what you have in mind. Our atelier will be in touch to begin a personal conversation.</p><div className={styles.details}><div><small>VISIT THE ATELIER</small><p>By appointment<br/>{location}</p></div><div><small>WRITE TO US</small><p>{email}<br/>Tuesday — Saturday</p></div></div></div><ContactForm/></section></InteriorShell>}
