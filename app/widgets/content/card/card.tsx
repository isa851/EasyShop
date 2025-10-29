'use client'
import "./card.scss"
import Image from "next/image"
import logoCard from "../../../shared/fa6-solid_handshake-simple.svg"
import Link from "next/link"

export default function Card() {
    return (
        <div className="card">
            <Link className="card_link" href="/">
            <h1 className="card_h1">Гарантия</h1>
            <div className="card_content">
                <p className="card_content_p">Все покупки на нашей платформе защищены.Мы гарантируем возврат денег в случае брака, утери или несоответствия товара.</p>
                <Image className="card_content_img" src={logoCard} alt="logoCard" />
            </div>
            </Link>
        </div>
    )
}