"use client";
import { useState } from 'react';
import Link from 'next/link';
import styles from './navbar.module.css';

export default function Navbar() {
    const whatsappNumber = "628123456789";
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className={styles.navbar}>
            <div className={styles.logo}>KAFE INDO</div>

            {/* Desktop Menu */}
            <div className={styles.navLinks}>
                <Link href="/">Home</Link>
                <Link href="/about">About</Link>
                <Link href="/menu">Menu</Link>
                <Link href={`https://wa.me/${whatsappNumber}`}>Contact</Link>
            </div>

            {/* Hamburger Icon */}
            <button
                className={`${styles.hamburger} ${isOpen ? styles.open : ''}`}
                onClick={toggleMenu}
                aria-label="Menu"
            >
                <span className={styles.line}></span>
                <span className={styles.line}></span>
                <span className={styles.line}></span>
            </button>

            {/* Mobile Menu Overlay */}
            <div className={`${styles.mobileMenu} ${isOpen ? styles.open : ''}`}>
                <Link href="/" onClick={toggleMenu}>Home</Link>
                <Link href="/about" onClick={toggleMenu}>About</Link>
                <Link href="/menu" onClick={toggleMenu}>Menu</Link>
                <Link href={`https://wa.me/${whatsappNumber}`}>Contact</Link>
            </div>
        </nav>
    );
}