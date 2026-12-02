import React from 'react';
import Productslist from '../Productslist';
// import Footer from '../Footer';
import Footeralter from '../Footeralter';
import './Productlist.css';


function Productlist() {
    
    return (
        <main className='product-page'>
            <div className='product-heading'>
                <p>產品列表</p>
                <h1>常用紙箱規格</h1>
            </div>
            <Productslist />
            <div className='product-notes'>
                <p>* 名稱為廠內代號，購買可直接寄信或來電詢問。</p>
                <p>** 尺寸種類眾多，可寄信或來電尋找相近規格。</p>
                <p>*** 零售需親自領貨，數量達標可送貨。</p>
                <p>**** 歡迎詢問訂製紙箱，數量達標可送貨。</p>
            </div>
            <Footeralter />
        </main>

    )
}

export default Productlist
