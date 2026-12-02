import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contactmail.css';

const Contactmail = () => {
  const form = useRef();
  const [status, setStatus] = useState('idle');

  const sendEmail = (event) => {
    event.preventDefault();
    setStatus('sending');

    emailjs
      .sendForm('service_93qwxig', 'template_htp3n2p', form.current, {
        publicKey: 'gg-peF-BlfVjZX3OS',
      })
      .then(
        () => {
          setStatus('success');
          event.target.reset();
        },
        () => setStatus('error'),
      );
  };

  return (
    <form className='contact-form' ref={form} onSubmit={sendEmail}>
      <div className='contact-form-heading'>
        <p>詢價表單</p>
        <h2>告訴我們您的需求</h2>
        <span>填寫完成後，我們會盡快與您聯繫。</span>
      </div>

      <div className='contact-form-grid'>
        <div className='form-field'>
          <label htmlFor='contact-name'>姓名或公司名稱</label>
          <input id='contact-name' type='text' name='user_name' placeholder='例如：王先生／日星公司' required />
        </div>

        <div className='form-field'>
          <label htmlFor='contact-email'>電子郵件</label>
          <input id='contact-email' type='email' name='user_email' placeholder='example@email.com' required />
        </div>
      </div>

      <div className='form-field'>
        <label htmlFor='contact-message'>需求內容</label>
        <textarea
          id='contact-message'
          name='message'
          placeholder='請提供尺寸、數量、裝貨重量、收貨地址及其他要求'
          required
        />
      </div>

      <button className='contact-submit' type='submit' disabled={status === 'sending'}>
        {status === 'sending' ? '寄送中…' : '送出詢問'}
        {status !== 'sending' && <span aria-hidden='true'>→</span>}
      </button>

      {status === 'success' && <p className='form-status form-status-success' role='status'>訊息已送出，謝謝您的聯繫。</p>}
      {status === 'error' && <p className='form-status form-status-error' role='alert'>訊息送出失敗，請稍後再試或直接來電。</p>}
    </form>
  );
};

export default Contactmail;
