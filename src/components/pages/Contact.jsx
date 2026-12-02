import React from 'react';
import Contactmail from '../Contactmail';
import './Contact.css';
import LineSocial from '../LineSocial';
import Footeralter from '../Footeralter';

const Contact = () => {
  return (
    <main className='contact-page'>
      <div className='contact_title'>
        <h1>聯繫我們</h1>
        <p className='contact-lead'>透過電子郵件或電話洽詢，您也可以直接填寫需求表單。</p>
        <div className='quote-guide'>
          <h2>報價所需資料</h2>
          <p>尺寸（L cm × W cm × H cm）</p>
          <p>估計裝貨重量（kg）</p>
          <p>數量</p>
          <p>收貨地址</p>
          <p>其他備註要求</p>
        </div>
      </div>
      <div className='contact-form-wrap'>
        <Contactmail />
        <LineSocial />
      </div>
      <Footeralter/>
    </main>
  );
}

export default Contact;
