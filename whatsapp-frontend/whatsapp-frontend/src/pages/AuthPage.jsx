import React, { useState } from 'react'
import Login from '../components/auth/Login'
import Register from '../components/auth/Register'
import styles from '../components/auth/Auth.module.css'

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className={styles.wrapper}>
      {isLogin
        ? <Login onSwitch={() => setIsLogin(false)} />
        : <Register onSwitch={() => setIsLogin(true)} />
      }
    </div>
  )
}

export default AuthPage
