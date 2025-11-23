import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './MyPage.module.scss'
import { Header } from '../../components/Header'
import { Bird } from '../../assets'

export const MyPage = () => {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState(0)
  const [isLoggedIn, setIsLoggedIn] = useState(true) // TODO: 실제 인증 상태로 변경
  
  // 임시 사용자 데이터
  const userData = {
    username: '독서왕',
    email: 'reader@novelnet.com',
    joinDate: '2024.01.15',
    reviewCount: 15,
    ratingCount: 42,
    collectionCount: 3
  }
  
  // 임시 리뷰 데이터
  const myReviews = [
    {
      id: 1,
      bookTitle: '눈물을 마시는 새',
      bookImg: Bird,
      rating: 4.5,
      content: '정말 재미있게 읽었습니다. 판타지 소설의 정석!',
      date: '2024.03.15',
      likes: 12
    },
    {
      id: 2,
      bookTitle: '피를 마시는 새',
      bookImg: Bird,
      rating: 4.0,
      content: '전편보다는 조금 아쉬웠지만 그래도 좋았어요.',
      date: '2024.03.10',
      likes: 8
    }
  ]
  
  // 임시 별점 데이터
  const myRatings = [
    {
      id: 1,
      bookTitle: '달빛 조각사',
      bookImg: Bird,
      rating: 5.0,
      date: '2024.03.20'
    },
    {
      id: 2,
      bookTitle: '전지적 독자 시점',
      bookImg: Bird,
      rating: 4.5,
      date: '2024.03.18'
    },
    {
      id: 3,
      bookTitle: '나 혼자만 레벨업',
      bookImg: Bird,
      rating: 4.0,
      date: '2024.03.16'
    }
  ]
  
  // 임시 컬렉션 데이터
  const myCollections = [
    {
      id: 1,
      name: '좋아하는 판타지',
      count: 15,
      coverImages: [Bird, Bird, Bird],
      description: '내가 가장 좋아하는 판타지 소설 모음'
    },
    {
      id: 2,
      name: '완독한 작품들',
      count: 8,
      coverImages: [Bird, Bird],
      description: '끝까지 완독한 작품들'
    },
    {
      id: 3,
      name: '읽을 예정',
      count: 23,
      coverImages: [Bird, Bird, Bird, Bird],
      description: '나중에 읽을 작품 목록'
    }
  ]
  
  const tabs = ['내 리뷰', '내 별점', '내 컬렉션']
  
  useEffect(() => {
    // TODO: 실제 로그인 체크 로직
    if (!isLoggedIn) {
      alert('로그인이 필요합니다')
      navigate('/login')
    }
  }, [isLoggedIn, navigate])
  
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0
    
    return (
      <>
        {"⭐".repeat(fullStars)}
        {hasHalfStar && "✨"}
      </>
    )
  }

  return (
    <div className={styles.pageContainer}>
      <Header />
      <div className={styles.contentArea}>
        {/* 사용자 프로필 */}
        <div className={styles.profileSection}>
          <div className={styles.profileAvatar}>
            <div className={styles.avatarCircle}>
              {userData.username.charAt(0)}
            </div>
          </div>
          <div className={styles.profileInfo}>
            <h2 className={styles.username}>{userData.username}</h2>
            <p className={styles.email}>{userData.email}</p>
            <p className={styles.joinDate}>가입일: {userData.joinDate}</p>
          </div>
          <div className={styles.profileStats}>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{userData.reviewCount}</span>
              <span className={styles.statLabel}>리뷰</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{userData.ratingCount}</span>
              <span className={styles.statLabel}>별점</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statNumber}>{userData.collectionCount}</span>
              <span className={styles.statLabel}>컬렉션</span>
            </div>
          </div>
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
        
        {/* 컨텐츠 영역 */}
        <div className={styles.contentSection}>
          {/* 내 리뷰 */}
          {selectedTab === 0 && (
            <div className={styles.reviewList}>
              {myReviews.map((review) => (
                <div key={review.id} className={styles.reviewCard}>
                  <img src={review.bookImg} alt={review.bookTitle} className={styles.bookCover} />
                  <div className={styles.reviewContent}>
                    <h3 className={styles.bookTitle}>{review.bookTitle}</h3>
                    <div className={styles.reviewRating}>
                      {renderStars(review.rating)}
                      <span className={styles.ratingValue}>{review.rating}</span>
                    </div>
                    <p className={styles.reviewText}>{review.content}</p>
                    <div className={styles.reviewFooter}>
                      <span className={styles.reviewDate}>{review.date}</span>
                      <span className={styles.reviewLikes}>👍 {review.likes}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* 내 별점 */}
          {selectedTab === 1 && (
            <div className={styles.ratingList}>
              {myRatings.map((rating) => (
                <div key={rating.id} className={styles.ratingCard}>
                  <img src={rating.bookImg} alt={rating.bookTitle} className={styles.bookCover} />
                  <div className={styles.ratingContent}>
                    <h3 className={styles.bookTitle}>{rating.bookTitle}</h3>
                    <div className={styles.ratingStars}>
                      {renderStars(rating.rating)}
                      <span className={styles.ratingValue}>{rating.rating}</span>
                    </div>
                    <span className={styles.ratingDate}>{rating.date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          
          {/* 내 컬렉션 */}
          {selectedTab === 2 && (
            <div className={styles.collectionList}>
              {myCollections.map((collection) => (
                <div key={collection.id} className={styles.collectionCard}>
                  <div className={styles.collectionCovers}>
                    {collection.coverImages.map((img, idx) => (
                      <img key={idx} src={img} alt={`book ${idx}`} className={styles.coverImg} />
                    ))}
                  </div>
                  <div className={styles.collectionInfo}>
                    <h3 className={styles.collectionName}>{collection.name}</h3>
                    <p className={styles.collectionDescription}>{collection.description}</p>
                    <span className={styles.collectionCount}>{collection.count}권</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

