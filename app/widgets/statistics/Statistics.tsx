'use client';
import "./statistics.scss";
import Image from "next/image";
import one from "../../shared/iconsStatistics/fluent_people-community-32-filled.svg"
import two from "../../shared/iconsStatistics/streamline-ultimate_e-commerce-touch-buy-bold.svg"
import three from "../../shared/iconsStatistics/fluent-mdl2_product-variant.svg"

export default function Statistics() {
    return (
        <div className="statistics">
            <div className="statistics__title">
                <h1>Статистика пользователей и товаров </h1>
            </div>
            <div className="statistics__card">
                <div className="statistics__card_one">
                    <Image className="statistics__card_img" src={one} alt="one" />
                    <h2 className="statistics__card_one_h2">125 000</h2>
                    <p className="statistics__card_one_p">Пользователи</p>
                </div>
                <div className="statistics__card_two">
                    <Image className="statistics__card_img" src={two} alt="two" />
                    <h2 className="statistics__card_two_h2">100 000</h2>
                    <p className="statistics__card_two_p">Купили товары</p>
                </div>
                <div className="statistics__card_three">
                    <Image className="statistics__card_img" src={three} alt="three" />
                    <h2 className="statistics__card_three_h2">820 000</h2>
                    <p className="statistics__card_three_p">Всего товаров</p>
                </div>
            </div>
        </div>
    );
}