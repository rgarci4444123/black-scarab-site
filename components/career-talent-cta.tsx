import Link from 'next/link';
import styles from './career-talent-cta.module.css';

export function CareerTalentCta() {
  return (
    <Link className={styles.button} href="/talent">
      Explore the Talent Network
    </Link>
  );
}
