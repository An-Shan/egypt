'use client';

import dynamic from 'next/dynamic';
import styles from "./page.module.css";

const Map = dynamic(() => import('../components/Map'), {
  ssr: false,
  loading: () => <p>Loading Map...</p>
});

export default function Home() {
  return (
    <main className={styles.main}>
      <h1 className={styles.title}>Egypt Historical Attractions</h1>
      <div className={styles.mapContainer}>
        <Map />
      </div>
    </main>
  );
}
