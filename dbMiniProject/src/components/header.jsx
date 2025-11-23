import React from 'react'
import styles from './header.module.scss'
import { useNavigate } from 'react-router-dom'
import { MainIcon } from '../assets'
export const Header = () => {
  const navigate = useNavigate()
  return (
    <header className={styles.header}>
      <img src={MainIcon} className={styles.title}  
      alt='icon' onClick={() => navigate('/')} />
      <nav className={styles.nav}>
        <div className={styles.navWrapper}>
          <div className={styles.navLeftItem}>
            <a>랭킹</a>
            <a>리뷰</a>
            <a>추천</a>
            <a>컬렉션</a>
            <a>웹소설 찾기</a>
          </div>
          <div className={styles.navRightItem}>
            <a>로그인</a>
            <a>회원가입</a>
          </div>
        </div>
      </nav>
    </header>
  )
}
