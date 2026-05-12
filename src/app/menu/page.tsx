import styles from './menu.module.css';
import Navbar from '@/components/Navbar';

const fullMenu = [
    {
        category: "Coffee",
        items: [
            {
                name: "Flat White",
                price: "35k",
                desc: "Double shot espresso with velvety steamed milk.",
                image: "capuccino-classic.jpg"
            },
            {
                name: "Iced Americano",
                price: "30k",
                desc: "Refreshment of clean espresso and cold water.",
                image: "americano-2.png"
            },
            {
                name: "Caramel Macchiato",
                price: "38k",
                desc: "Layered milk and espresso with vanilla and caramel.",
                image: "caramel.jpg"
            }
        ]
    },
    {
        category: "Pastry",
        items: [
            {
                name: "Cinnamon Roll",
                price: "32k",
                desc: "Warm spiced pastry with sweet cream cheese frosting.",
                image: "cinammonroll.jpg"
            },
            {
                name: "Strawberry Danish",
                price: "35k",
                desc: "Flaky pastry filled with fresh strawberries and custard.",
                image: "stroberidanish.jpg"
            }
        ]
    }
];

export default function MenuPage() {
    const whatsappNumber = "628123456789";

    return (
        <>
            <Navbar />
            <div className={styles.mainContainer}>
                <section className={styles.menuPageContainer}>
                    <h1 className={styles.title}>Menu Selection</h1>

                    {fullMenu.map((cat, idx) => (
                        <div key={idx} className={styles.categoryBlock}>
                            <h2 className={styles.categoryTitle}>{cat.category}</h2>
                            <div className={styles.menuGrid}>
                                {cat.items.map((item, i) => (
                                    <div key={i} className={styles.menuItemCard}>
                                        {/* Bagian Gambar */}
                                        <div className={styles.imageWrapper}>
                                            <img src={item.image} alt={item.name} className={styles.itemImage} />
                                        </div>

                                        {/* Bagian Detail */}
                                        <div className={styles.itemInfo}>
                                            <span className={styles.itemName}>{item.name}</span>
                                            <span className={styles.itemPrice}>{item.price}</span>
                                        </div>
                                        <p className={styles.itemDesc}>{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </section>
            </div>
        </>
    );
}