import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './HomePage.module.scss'
import { Bird } from '../../assets'
import { Header } from '../../components/Header'
import { Title } from './components/Title'
import { GenreList } from './components/GenreList'
import { Card } from './components/Card'
import { novelsAPI } from '../../api'
export const titleList = [
  {
    navTitle:"TOP 30",
    title: "TOP 30", 
    content: `소설넷의 웹소설 중 가장 인기있는 웹소설이에요!
여기에 있는 작품들을 먼저 읽어보시겠어요?`
  }, 
  {
    navTitle:"플랫폼",
    title: "플랫폼 BEST", 
    content: `웹소설 대표 플랫폼 내의 웹소설 순위를 확인해보세요!
각 플랫폼의 대표작들을 소개해드립니다.`
  }, 
  {
    navTitle:"리뷰어",
    title: "리뷰어 BEST", 
    content: `소설넷을 통해 리뷰를 공유해주신 분들입니다!
작품에 대한 다양한 의견을 다른 사람들에게 공유해주세요!`
  }, 
  {
    navTitle:"작가",
    title: "작가 BEST", 
    content: `많은 분들이 찾고 있는 작가를 찾아보세요!
관심있는 작가분이 계신가요? 작가의 다른 작품도 한번 읽어보세요!`
  }, 

];

export const genreList = [
  "로맨스", "로판", "판타지", "현판", "무협", "미스터리",
  "대체역사", "라이트노벨", "게임", "스포츠", "SF"
];
export const initialCardData = [
  {
    id: 1,
    img : Bird,
    genre : "판타지",
    title : "눈물을 마시는 새",
    author : "이영도",
    stars : 4.5,
    reviews : 100,
    status : "완결작",
  },  
  {
    id: 2,
    img : Bird,
    genre : "판타지",
    title : "피를 마시는 새",
    author : "이영도",
    stars : 4.5,
    reviews : 111,
    status : "완결작",
  },
]

export const HomePage = () => {
  const navigate = useNavigate()
  const [cardList, setCardList] = useState(initialCardData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const handleCardClick = (id) => {
    console.log('handleCardClick called with id:', id)
    navigate(`/detail/${id}`)
  }

  console.log('HomePage rendered, cardList:', cardList)

  // API 호출을 통해 소설 리스트 가져오기
  useEffect(() => {
    const fetchNovels = async () => {
      try {
        setLoading(true);
        setError('');

        // TOP 30 소설 목록 가져오기
        const response = await novelsAPI.getTop30();

        if (response && response.data) {
          setCardList(response.data);
        }
      } catch (err) {
        console.error('Failed to fetch novels:', err);
        setError('소설 목록을 불러오는데 실패했습니다.');
        // 에러 발생 시 초기 데이터 사용
        setCardList(initialCardData);
      } finally {
        setLoading(false);
      }
    };

    fetchNovels();
  }, []);
  return (
    <div className={styles.pageContainer}>
      <Header/>
      <div className={styles.contentArea}>
        <Title titleList={titleList} />
        <GenreList genreList={genreList} />
      </div>
      <div className={styles.cardArea}>
        {loading ? (
          <div>로딩 중...</div>
        ) : error ? (
          <div>{error}</div>
        ) : (
          cardList.map((card, index) => (
            <Card key={card.id || index} card={card}
            onClick={() => handleCardClick(card.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}
