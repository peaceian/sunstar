import React from 'react';
import '../App.css';
import './Section.css';
import BgVideo from '../videos/solarsystem.mp4';
import { Link } from 'react-router-dom';


function Section() {
  return (
    <section className='section-container' aria-label='SunStar Enterprise introduction'>
      <video autoPlay loop muted playsInline className='video'>
        <source src={BgVideo} type="video/mp4"/>
      </video>
      <div className='section-overlay' />
      <div className='hero-content'>
        <p className='hero-eyebrow'>SUNSTAR Enterprise</p>
        <h1 className='title'>日星紙器企業有限公司</h1>
        <p className='hero-subtitle'>高品質紙箱．客製化包裝．可靠交期</p>
        <p className='subslogan'>專業瓦楞紙箱與紙器製造，為您的產品打造合適的包裝方案。</p>
        <div className='hero-actions'>
          <Link className='hero-button hero-button-primary' to='/productlist'>瀏覽產品</Link>
          <Link className='hero-button hero-button-secondary' to='/contact'>聯絡洽詢</Link>
        </div>
      </div>
    </section>
  );
}

export default Section;
