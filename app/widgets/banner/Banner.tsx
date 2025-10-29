'use client';
import './banner.scss';

export default function Banner() {
    return (
        <div className="banner">
            <div className='container'>   
            <h1 className="banner__title">
                Скидка до 40% на запуске! Присоединяйтесь первыми!
            </h1>
            <button className="banner__button">Узнать больше</button>
        </div>
        </div>
    );
}   