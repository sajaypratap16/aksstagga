import SiteHeader from "../layout/SiteHeader";
import SiteFooter from "../layout/SiteFooter";
import EditorialTicker from "../ui/EditorialTicker";
import styles from "./InteriorShell.module.css";

export default function InteriorShell({ children }) {
  return <><SiteHeader /><main className={styles.main}>{children}</main><EditorialTicker tone="dark"/><SiteFooter /></>;
}
