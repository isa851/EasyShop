'use client'
import "./content.scss"
import Card from "./card/card"

export default function Content() {
    return (
        <div className="content container">
            <h1 className="content_h1">Раздеры и содержания</h1>
            <div className="content_card">
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
                <Card />
            </div>        
        </div>
    )
}