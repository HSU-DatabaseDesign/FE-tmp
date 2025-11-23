import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styles from './Login.module.scss'
import { Header } from '../../components/Header'
import { authAPI } from '../../api'

export const Login = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await authAPI.login({
        email: formData.email,
        password: formData.password
      })

      console.log('Login successful:', response)
      alert('로그인 성공!')
      navigate('/')
    } catch (err) {
      console.error('Login failed:', err)
      setError(err.message || '로그인에 실패했습니다. 이메일과 비밀번호를 확인해주세요.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.pageContainer}>
      <Header />
      <div className={styles.contentArea}>
        <div className={styles.loginBox}>
          <h1 className={styles.title}>로그인</h1>
          <p className={styles.subtitle}>소설넷에 오신 것을 환영합니다!</p>
          
          <form className={styles.form} onSubmit={handleSubmit}>
            {error && (
              <div className={styles.errorMessage}>
                {error}
              </div>
            )}

            <div className={styles.inputGroup}>
              <label htmlFor="email">이메일</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="이메일을 입력하세요"
                required
                disabled={loading}
              />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="password">비밀번호</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="비밀번호를 입력하세요"
                required
                disabled={loading}
              />
            </div>

            <div className={styles.options}>
              <label className={styles.checkbox}>
                <input type="checkbox" />
                <span>로그인 상태 유지</span>
              </label>
              <button type="button" className={styles.linkButton}>
                비밀번호 찾기
              </button>
            </div>

            <button type="submit" className={styles.submitButton} disabled={loading}>
              {loading ? '로그인 중...' : '로그인'}
            </button>
          </form>

          <div className={styles.signupLink}>
            <span>계정이 없으신가요?</span>
            <button 
              type="button" 
              className={styles.linkButton}
              onClick={() => navigate('/register')}
            >
              회원가입
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

