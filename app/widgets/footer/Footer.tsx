'use client'
import Image from "next/image";
import Link from "next/link";
import "./footer.scss";
import instagram from "../../shared/iconnetworks/ri_instagram-fill.svg";
import telegram from "../../shared/iconnetworks/streamline-logos_telegram-logo-1-block.svg";
import vk from "../../shared/iconnetworks/ri_vk-fill.svg";

export default function Footer() {
  return (
    <div className="footer">
      <div className="footer_top">
        <div className="footer_top_content">
        <Link href="/"><h1 className="footer_top_content_h1">EasyShop</h1></Link>

          <div className="footer_top_content_partners">
            <h2>Наши партнеры</h2>
            <Link href="#">Visa</Link>
            <Link href="#">Mastercard</Link>
            <Link href="#">PayPal</Link>
            <Link href="#">МИР</Link>
          </div>

          <div className="footer_top_content_brends">
            <h2>Крупные бренды на сайте</h2>
            <Link href="#">Nike</Link>
            <Link href="#">Apple</Link>
            <Link href="#">Samsung</Link>
          </div>

          <div className="footer_top_content_networks">
            <h2>Наши соц.сети</h2>
            <div className="icons">
              <Link href="#">
                <Image src={instagram} alt="Instagram" />
              </Link>
              <Link href="#">
                <Image src={telegram} alt="Telegram" />
              </Link>
              <Link href="#">
                <Image src={vk} alt="VK" />
              </Link>
            </div>
          </div>
        </div>

        <p className="footer_top_content_copyright">
          © 2025 EasyShop — ваш надежный онлайн-магазин. Все права защищены.
        </p>
      </div>
    </div>
  );
}
