import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { API_BASE_URL } from '../../api/config'

const USERS_API_URL = `${API_BASE_URL}/users`

const Users = () => {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])

  useEffect(() => {
    axios.get(USERS_API_URL)
      .then((response) => setUsers(response.data))
      .catch((error) => {
        console.error('Failed to load users:', error)
        toast.error('Unable to load users. Check that the API server is running.')
      })
  }, [])

  const handleDelete = async (user) => {
    const fullName = `${user.firstname} ${user.surname}`.trim()

    if (!window.confirm(`Do you want to delete ${fullName}'s data?`)) {
      return
    }

    try {
      await axios.delete(`${USERS_API_URL}/${user.id}`)
      setUsers((currentUsers) => currentUsers.filter((item) => item.id !== user.id))
      toast.success(`${fullName}'s data was deleted`)
    } catch (error) {
      console.error('Failed to delete user:', error)
      toast.error('Unable to delete user. Please try again.')
    }
  }

  return (
    <>
      <section className="users">
        <div className="head">
          <div>
            <h1>Users</h1>
            <p>Manage registered users</p>
          </div>
          <button type="button" onClick={() => navigate('/adminportal/addusers')}>
            Add User
          </button>
        </div>
      </section>

      <div className="display-users">
        <table>
          <thead>
            <tr>
              <th>SL No</th>
              <th>Username</th>
              <th>Contact</th>
              <th>Password</th>
              <th>Place</th>
              <th>Date of birth</th>
              <th>Age</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="8">No users found.</td>
              </tr>
            ) : users.map((user, index) => {
              const age = user.dateofbirth
                ? new Date().getFullYear() - new Date(user.dateofbirth).getFullYear()
                : ''

              return (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.firstname} {user.surname}</td>
                  <td>{user.contact}</td>
                  <td>{user.password}</td>
                  <td>{user.place}</td>
                  <td>{user.dateofbirth}</td>
                  <td>{age}</td>
                  <td>
                    <button type="button" onClick={() => handleDelete(user)}>
                      Delete
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default Users
