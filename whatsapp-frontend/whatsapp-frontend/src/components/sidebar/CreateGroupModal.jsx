import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { searchByPhoneAPI } from '../../api/authAPI'
import { createGroupChat } from '../../store/slices/chatSlice'
import Avatar from '../common/Avatar'
import styles from './CreateGroupModal.module.css'

const CreateGroupModal = ({ onClose }) => {
  const dispatch = useDispatch()
  const [groupName, setGroupName] = useState('')
  const [phone, setPhone] = useState('')
  const [members, setMembers] = useState([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [creating, setCreating] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!phone.trim()) return
    setSearching(true)
    setError('')
    try {
      const res = await searchByPhoneAPI(phone.trim())
      const user = res.data
      if (members.find(m => m._id === user._id)) {
        setError('Already added')
      } else {
        setMembers(p => [...p, user])
        setPhone('')
      }
    } catch {
      setError('User not found')
    } finally {
      setSearching(false)
    }
  }

  const removeMember = (id) => {
    setMembers(p => p.filter(m => m._id !== id))
  }

  const handleCreate = async () => {
    if (!groupName.trim() || members.length < 1) return
    setCreating(true)
    await dispatch(createGroupChat({
      groupName: groupName.trim(),
      members: members.map(m => m._id),
    }))
    setCreating(false)
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h3>Create Group</h3>
          <button className={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Group Name</label>
          <input
            className={styles.input}
            placeholder="Enter group name..."
            value={groupName}
            onChange={e => setGroupName(e.target.value)}
            autoFocus
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label}>Add Members by Phone</label>
          <form onSubmit={handleSearch} className={styles.searchForm}>
            <input
              className={styles.input}
              placeholder="Phone number..."
              value={phone}
              onChange={e => setPhone(e.target.value)}
            />
            <button className={styles.searchBtn} type="submit" disabled={searching}>
              Add
            </button>
          </form>
          {error && <p className={styles.error}>{error}</p>}
        </div>

        {members.length > 0 && (
          <div className={styles.membersList}>
            {members.map(m => (
              <div key={m._id} className={styles.member}>
                <Avatar firstName={m.firstName} lastName={m.lastName} size={34} />
                <span className={styles.memberName}>{m.firstName} {m.lastName}</span>
                <button className={styles.removeBtn} onClick={() => removeMember(m._id)}>✕</button>
              </div>
            ))}
          </div>
        )}

        <button
          className={styles.createBtn}
          onClick={handleCreate}
          disabled={!groupName.trim() || members.length < 1 || creating}
        >
          {creating ? 'Creating…' : `Create Group (${members.length + 1} members)`}
        </button>
      </div>
    </div>
  )
}

export default CreateGroupModal
