import Link from "next/link";
import Container from "../Container";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <Container>
                <div className={styles.grid}>
                    <div>
                        <p className={styles.logo}>✈️ TravelGo</p>

                        <p className="mt-3 max-w-sm">
                            Plan your next trip with us. Find the best
                            destinations, tours and prices in one place.
                        </p>
                    </div>

                    <div>
                        <p className={styles.title}>Pages</p>
                        <Link href="/" className={styles.link}>Home</Link>
                        <Link href="/destinations" className={styles.link}>Destinations</Link>
                        <Link href="/favorites" className={styles.link}>Favorites</Link>
                    </div>

                    <div>
                        <p className={styles.title}>Company</p>
                        <Link href="/about" className={styles.link}>About</Link>
                        <Link href="/contact" className={styles.link}>Contact</Link>
                    </div>
                </div>

                <p className={styles.bottom}>
                    TravelGo - All rights reserved.
                </p>
            </Container>
        </footer>
    );
}
