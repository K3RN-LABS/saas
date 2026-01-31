import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>k0 Skeleton — Brique 2</h1>
          <p>
            <Link href="/k0/demo-project">Ouvrir k0 (demo)</Link>
          </p>
          <p>Next.js App Router + Supabase + k0 API.</p>
        </div>
      </main>
    </div>
  );
}
