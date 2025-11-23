import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import styles from './DetailNovel.module.scss'
import { Header } from '../../components/Header'
import { Bird } from '../../assets'

export const DetailNovel = () => {
  const { id } = useParams()
  const [selectedTab, setSelectedTab] = useState(0)
  
  // 임시 데이터 (실제로는 API로 받아올 데이터)
  const novelData = {
    id: 1,
    img: Bird,
    genre: "판타지",
    title: "눈물을 마시는 새",
    author: "이영도",
    avgStars: 4.62,
    totalReviews: 1369,
    status: "완결작",
  }
  
  const starDistribution = [
    { star: 5, count: 800 },
    { star: 4, count: 350 },
    { star: 3, count: 150 },
    { star: 2, count: 50 },
    { star: 1, count: 19 },
  ]
  
  const reviews = [
    {
      id: 1,
      user: "누르렁",
      level: 34,
      rating: 4.5,
      date: "2019년 11월 13일 3:52 오후",
      content: "리뷰 내용입니다리뷰 내용입니다리뷰 내용입니다리뷰 내용입니다",
      likes: 31,
      dislikes: 4
    }
  ]
  
  const tabs = ["리뷰", "평점", "공감순", "높은평점순", "최신순"]

  return (
    <div className={styles.pageContainer}>
      <Header/>
      <div className={styles.contentArea}>
        <div className={styles.mainLayout}>
          {/* 왼쪽: 책 이미지 */}
          <div className={styles.bookSection}>
            <div className={styles.bookCover}>
              <img src={novelData.img} alt={novelData.title} />
            </div>
            <div className={styles.bookInfo}>
              <span className={styles.genre}>{novelData.genre}</span>
              <h2 className={styles.title}>{novelData.title}</h2>
              <p className={styles.author}>{novelData.author}</p>
            </div>
          </div>
          
          {/* 오른쪽: 평점 및 리뷰 */}
          <div className={styles.reviewSection}>
            <div className={styles.ratingHeader}>
              <h3 className={styles.avgRating}>
                평균 ⭐ {novelData.avgStars} ({novelData.totalReviews}명)
              </h3>
              <button className={styles.rateButton}>컬랙션 추가</button>
            </div>
            
            {/* 별점 분포 */}
            <div className={styles.starDistribution}>
              {starDistribution.map((item) => (
                <div key={item.star} className={styles.starRow}>
                  <span className={styles.starLabel}>{"⭐".repeat(item.star)}</span>
                  <div className={styles.starBar}>
                    <div 
                      className={styles.starBarFill} 
                      style={{ width: `${(item.count / novelData.totalReviews) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            {/* 로그인 안내 */}
            <div className={styles.loginBanner}>
              <div>
                <p className={styles.loginTitle}>로그인 하시면</p>
                <p className={styles.loginSubtitle}>리뷰를 작성할 수 있어요!</p>
              </div>
              <button className={styles.loginButton}>로그인하기</button>
            </div>
            
            {/* 탭 네비게이션 */}
            <nav className={styles.tabNav}>
              {tabs.map((tab, index) => (
                <button
                  key={index}
                  className={`${styles.tabButton} ${selectedTab === index ? styles.active : ''}`}
                  onClick={() => setSelectedTab(index)}
                >
                  {tab}
                </button>
              ))}
            </nav>
            
            {/* 리뷰 목록 */}
            <div className={styles.reviewList}>
              {reviews.map((review) => (
                <div key={review.id} className={styles.reviewItem}>
                  <div className={styles.reviewHeader}>
                    <div className={styles.userInfo}>
                      <div className={styles.userAvatar}></div>
                      <div>
                        <span className={styles.userName}>{review.user}</span>
                        <span className={styles.userLevel}>LV.{review.level}</span>
                      </div>
                      <span className={styles.reviewRating}>{"⭐".repeat(Math.floor(review.rating))}</span>
                    </div>
                  </div>
                  <p className={styles.reviewContent}>{review.content}</p>
                  <div className={styles.reviewFooter}>
                    <span className={styles.reviewDate}>{review.date}</span>
                    <div className={styles.reviewActions}>
                      <button className={styles.likeButton}>👍 공감 {review.likes}</button>
                      <button className={styles.dislikeButton}>👎 비공감 {review.dislikes}</button>
                      <button className={styles.reportButton}>⚠ 신고</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
