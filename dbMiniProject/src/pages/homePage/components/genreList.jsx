import React, { useState } from 'react'
import styles from './GenreList.module.scss'

export const GenreList = ({ genreList }) => {
  const [currentGenre, setCurrentGenre] = useState(0);
  const [currentStatus, setCurrentStatus] = useState(0);
  
  // "TOP 30 전체"를 포함한 전체 리스트
  const fullGenreList = ["TOP 30 전체", ...genreList];
  const statusList = ["전체", "미완결작", "완결작"];
  
  return (
    <div className={styles.wrapper}>
      <nav className={styles.genreNav}>
        {fullGenreList.map((genre, index) => (
          <button
            key={index}
            className={`${styles.genreButton} ${currentGenre === index ? styles.active : ''}`}
            onClick={() => setCurrentGenre(index)}
          >
            {genre}
          </button>
        ))}
      </nav>
      <nav className={styles.genreNav2}>
        {statusList.map((status, index) => (
          <button
            key={index}
            className={`${styles.genreButton} ${currentStatus === index ? styles.active : ''}`}
            onClick={() => setCurrentStatus(index)}
          >
            {status}
          </button>
        ))}
      </nav>
    </div>
  )
}
