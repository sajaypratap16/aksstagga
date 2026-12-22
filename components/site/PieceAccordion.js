"use client";

import { Accordion } from "@mantine/core";
import { Plus } from "lucide-react";
import styles from "./PieceAccordion.module.css";

const entries = [
  ["piece", "The piece", "Thoughtfully developed in our atelier with hand-finished embroidery and considered construction. Each garment is made to order for your measurements and preferences."],
  ["craft", "Craft & materials", "Our team will guide you through fabric, colour and artisan finish options during your private consultation."],
  ["made-to-order", "Made to order", "We begin with a conversation, then schedule fittings around your location and occasion. Timelines are confirmed personally by the atelier."],
];

export default function PieceAccordion() {
  return <Accordion className={styles.accordion} defaultValue="piece" order={3} chevron={<Plus size={14}/>} styles={{item:{border:0,borderBottom:"1px solid var(--color-border)",borderRadius:0,background:"transparent"},control:{padding:"1.05rem 0",background:"transparent"},itemTitle:{margin:0},label:{fontSize:".77rem",fontWeight:400,color:"var(--color-text)"},chevron:{color:"var(--color-deep-burgundy)"},panel:{},content:{padding:"0 1.5rem 1rem 0",fontSize:".8rem",lineHeight:1.8,color:"var(--color-text-muted)"}}}>{entries.map(([value,label,content])=><Accordion.Item value={value} key={value}><Accordion.Control>{label}</Accordion.Control><Accordion.Panel>{content}</Accordion.Panel></Accordion.Item>)}</Accordion>;
}
