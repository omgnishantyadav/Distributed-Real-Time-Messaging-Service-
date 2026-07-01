import React from 'react'
import { getInitials, stringToColor } from '../../utils/helpers'
import styles from './Avatar.module.css'

const Avatar = ({ firstName = '', lastName = '', avatar = null, size = 42, online = false }) => {
  const initials = getInitials(firstName, lastName)
  const color = stringToColor(`${firstName}${lastName}`)

  return (
    <div className={styles.wrapper} style={{ width: size, height: size, minWidth: size }}>
      {avatar ? (
        <img src={avatar} alt={initials} className={styles.img} />
      ) : (
        <div className={styles.initials} style={{ background: color, fontSize: size * 0.36 }}>
          {initials}
        </div>
      )}
      {online && <span className={styles.dot} />}
    </div>
  )
}

export default Avatar
