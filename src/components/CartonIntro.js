import React from 'react';
import './CartonIntro.css';
import Footeralter from './Footeralter';

const CartonIntro = () => {
  return (
    <main className='cartonintro_container'>
      <div className='intro_table'>
        <div className='page-heading'>
          <p>材料介紹</p>
          <h1>選擇適合的紙板材質</h1>
        </div>
        <div className='table-scroll'>
        <table>
          <caption>紙板種類</caption>
          <thead>
            <tr>
              <th className='type'>類型</th>
              <th>厚度</th>
              <th>說明</th>
              <th>相片</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>三層A浪</td>
              <td>5mm</td>
              <td>玻璃瓶等防撞需求產品使用。</td>
              <td><img src='images/3A.png' alt='3A' /></td>
            </tr>
            <tr>
              <td>三層B浪</td>
              <td>3mm</td>
              <td>多為內盒及零件包裝所使用的紙板。</td>
              <td><img src='images/3B.png' alt='3B' /></td>
            </tr>
            <tr>
              <td>五層AB浪</td>
              <td>8mm</td>
              <td>最泛用紙箱材質，適合大部分產品的包裝運送用途。</td>
              <td><img src='images/5AB.png' alt='5AB' /></td>
            </tr>
          </tbody>
        </table>
        </div>
        <h3>*圖片以紙箱垂直面拍攝，稍有誤差，請以實物為主。</h3>
      </div>
      <Footeralter />
    </main>

  );
}

export default CartonIntro;
