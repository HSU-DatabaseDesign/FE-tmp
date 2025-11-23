import React from 'react'
import styles from './Card.module.scss'

export const Card = ({ card }) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardImage}>
        <img src={card.img} alt={card.title} />
      </div>
      <div className={styles.cardContent}>
        <div className={styles.cardTitle}>{card.title}</div>
        <div className={styles.cardAuthor}>{card.author}</div>
        <div className={styles.cardGenre}>{card.genre}</div>
        <div className={styles.cardStars}>⭐ {card.stars}</div>
        <div className={styles.cardReviews}>리뷰 {card.reviews}개</div>
      </div>
    </div>
  )
}
