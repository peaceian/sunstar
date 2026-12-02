import React from 'react';
import { Link } from 'react-router-dom';

function CardItem(props) {
  return (
    <li className='cards__item'>
      <Link className='cards__item__link' to={props.path} aria-label={`${props.text}：${props.label}`}>
        <figure className='cards__item__pic-wrap'>
          <img src={props.src} alt={props.text} className='cards__item__img' />
          <span className='cards__item__label'>{props.label}</span>
        </figure>
        <div className='cards__item__info'>
          <h2 className='cards__item__text'>{props.text}</h2>
          <span className='cards__item__arrow' aria-hidden='true'>→</span>
        </div>
      </Link>
    </li>
  )
}

export default CardItem
