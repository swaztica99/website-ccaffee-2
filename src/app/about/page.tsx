import styles from './about.module.css';
import Navbar from '@/components/Navbar';

export default function About() {
    const whatsappNumber = "628123456789";
    return (
        <>
            <Navbar />
            <div className={styles.mainContainer}>
                <section className={styles.aboutHero}>
                    <h1>Our Story</h1>
                    <div className={styles.aboutContent}>
                        <div className={styles.textSide}>
                            <p>Berawal dari sebuah garasi kecil di tahun 2020, Kafe Indo lahir dari kecintaan kami terhadap biji kopi lokal Indonesia yang memiliki cita rasa autentik.</p>
                            <p>Kami percaya bahwa setiap cangkir kopi memiliki cerita. Itulah mengapa kami bekerja sama langsung dengan petani lokal untuk memastikan setiap biji kopi yang kami sangrai memenuhi standar kualitas tertinggi.</p>
                            <h3>Visi Kami</h3>
                            <p>Menjadi ruang ketiga bagi setiap individu untuk berkarya, bersantai, dan menemukan inspirasi dalam setiap tegukan.</p>
                        </div>
                        <div className={styles.imageSide}>
                            <img src="/location2.jpg" alt="About us" />
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}