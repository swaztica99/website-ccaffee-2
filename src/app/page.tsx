import styles from './page.module.css';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

export default function Home() {
  const whatsappNumber = "628123456789"; // Ganti dengan nomor Anda (awali 62)

  return (
    <>
      <Navbar />
      <div className={styles.mainContainer}>
        {/* HERO SECTION */}
        <section className={styles.heroSection}>
          <div className={styles.imageContainer}>
            <h1 className={styles.heroTitle}>Kafe Indo</h1>
            <p className={styles.heroSubtitle}>Nikmati Rasa Kopi Terbaik Setiap Hari</p>
          </div>
        </section>

        {/* Konten selanjutnya (Menu, Gallery, dll) bisa ditaruh di bawah sini */}
        <section id="menu" className={styles.menuSection}>
          <h2>Our Signature Menu</h2>

          <div className={styles.menuGrid}>
            {/* Produk 1 */}
            <div className={styles.menuItem}>
              <div
                className={styles.menuImage}
                style={{ backgroundImage: "url('/latte-2.png')" }}
              ></div>
              <p className={styles.productName}>Signature Latte</p>
            </div>

            {/* Produk 2 */}
            <div className={styles.menuItem}>
              <div
                className={styles.menuImage}
                style={{ backgroundImage: "url('/espresso.jpg')" }}
              ></div>
              <p className={styles.productName}>Classic Espresso</p>
            </div>

            {/* Produk 3 */}
            <div className={styles.menuItem}>
              <div
                className={styles.menuImage}
                style={{ backgroundImage: "url('/croissant.jpg')" }}
              ></div>
              <p className={styles.productName}>Creamy Croissant</p>
            </div>
          </div>

          {/* Tombol More Menu */}
          <div className={styles.buttonContainer}>
            <Link href="/menu" className={styles.moreMenuBtn}>More Menu</Link>
          </div>
        </section>

        <section id="gallery" className={styles.gallerySection}>
          <h2>Atmosphere</h2>

          <div className={styles.galleryGrid}>
            {/* Ruangan 1 */}
            <div className={styles.galleryItem}>
              <img
                src="/mainhall.jpg"
                alt="Main Indoor Area"
                className={styles.galleryImg}
              />
              <div className={styles.caption}>
                <p className={styles.roomName}>Main Indoor</p>
              </div>
            </div>

            {/* Ruangan 2 */}
            <div className={styles.galleryItem}>
              <img
                src="brewingbar.jpg"
                alt="Barista Bar"
                className={styles.galleryImg}
              />
              <div className={styles.caption}>
                <p className={styles.roomName}>Brewing Bar</p>
              </div>
            </div>

            {/* Ruangan 3 */}
            <div className={styles.galleryItem}>
              <img
                src="/private.jpg"
                alt="Quiet Room"
                className={styles.galleryImg}
              />
              <div className={styles.caption}>
                <p className={styles.roomName}>Quiet Zone</p>
              </div>
            </div>

            {/* Ruangan 4 */}
            <div className={styles.galleryItem}>
              <img
                src="/outdoor.jpg"
                alt="Outdoor Area"
                className={styles.galleryImg}
              />
              <div className={styles.caption}>
                <p className={styles.roomName}>Outdoor Terrace</p>
              </div>
            </div>
          </div>
        </section>

        <section id="location" className={styles.locationSection}>
          <div className={styles.locationContainer}>

            {/* Sisi Kiri: Informasi */}
            <div className={styles.infoBox}>
              <h2>Find Us</h2>

              <div className={styles.addressDetail}>
                <h3>Location</h3>
                <p>Jl. Minimalis No. 101, Blok A7<br />Jakarta Selatan, 12110</p>
              </div>

              <div className={styles.addressDetail}>
                <h3>Opening Hours</h3>
                <p>Mon - Fri: 09:00 - 22:00</p>
                <p>Sat - Sun: 08:00 - 23:00</p>
              </div>

              <div className={styles.addressDetail}>
                <h3>Contact</h3>
                <p>hello@kafeindo.com</p>
                <p>+62 812 3456 789</p>
              </div>
            </div>

            {/* Sisi Kanan: Map */}
            <div className={styles.mapWrapper}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.2!2d106.8!3d-6.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMDAuMCJTIDEwNsKwNDgnMDAuMCJF!5e0!3m2!1sen!2sid!4v1234567890"
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>

          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerContent}>

            {/* Kolom 1: Brand */}
            <div className={styles.footerBrand}>
              <h2>KAFE INDO</h2>
              <p>Menyajikan pengalaman minum kopi yang tenang dan berkualitas sejak 2024. Tempat di mana rasa dan kenyamanan bertemu.</p>
            </div>

            {/* Kolom 2: Quick Links */}
            <div className={styles.footerColumn}>
              <h3>Navigation</h3>
              <ul className={styles.footerLinks}>
                <li><a href="#">Home</a></li>
                <li><a href="#menu">Menu</a></li>
                <li><a href="#gallery">Gallery</a></li>
                <li><a href="#location">Location</a></li>
              </ul>
            </div>

            {/* Kolom 3: Social Media */}
            <div className={styles.footerColumn}>
              <h3>Socials</h3>
              <ul className={styles.footerLinks}>
                <li><a href="https://instagram.com" target="_blank">Instagram</a></li>
                <li><a href="https://facebook.com" target="_blank">Facebook</a></li>
                <li><a href="https://tiktok.com" target="_blank">TikTok</a></li>
              </ul>
            </div>

          </div>

          {/* Bagian Bawah: Copyright */}
          <div className={styles.footerBottom}>
            <p>&copy; 2026 Kafe Indo. All rights reserved.</p>
            <p>Designed for Minimalist Branding</p>
          </div>
        </footer>
        {/* FLOATING WHATSAPP BUTTON */}
        <a
          href={`https://wa.me/${whatsappNumber}`}
          className={styles.whatsappBtn}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat via WhatsApp"
        >
          <img src="/icons8-whatsapp.svg" alt="Whatsapp" />
        </a>
      </div>
    </>
  );
}