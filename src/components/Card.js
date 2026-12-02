import React from 'react';
import CardItem from './CardItem';
import './Card.css';

function Card() {
    return (
        <section className='cards'>
            <div className='cards__heading'>
                <p>認識日星</p>
                <h1>為您的產品找到合適的包裝</h1>
            </div>
            <div className='cards__container'>
                <div className='cards__wrapper'>
                    <ul className='cards__items'>
                        <CardItem
                            src="images/book.jpg"
                            text="我們的故事"
                            label="公司歷史"
                            path="/story"
                        />
                        <CardItem
                            src="images/cartonbox.jpg"
                            text="紙板的種類"
                            label="材料介紹"
                            path="/cartonintro"
                        />
                        <CardItem
                            src="images/boxitem.png"
                            text="尺寸計算"
                            label="線上工具"
                            path="/calculator"
                        />
                    </ul>
                    <ul className='cards__items'>
                        <CardItem
                            src="images/privacypolicy.jpg"
                            text="隱私權政策"
                            label="服務條款"
                            path="/services"
                        />
                        <CardItem
                            src="images/socialicon.jpg"
                            text="加入社群"
                            label="連線社群"
                            path="/linesocial"
                        />
                        <CardItem
                            src="images/highway.jpg"
                            text="交通資訊"
                            label="廠房地點"
                            path="/locate"
                        />
                    </ul>
                </div>
            </div>
        </section>
    )
}

export default Card
