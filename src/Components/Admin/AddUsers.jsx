import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { API_BASE_URL } from '../../api/config'

const initialFormData = {
  firstname: '',
  surname: '',
  contact: '',
  email: '',
  password: '',
  dateofbirth: '',
  place: '',
}

const AddUsers = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInput = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      await axios.post(`${API_BASE_URL}/users`, formData)
      toast.success('User added successfully')
      navigate('/adminportal/users')
    } catch (error) {
      console.error('Failed to add user:', error)
      toast.error('Unable to add user. Check that the API server is running and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="addusers">
      <h2>Add Users Details</h2>
      <div className="formbox">
        <form onSubmit={handleSubmit}>
          <label htmlFor="firstname">
            First name:
            <input
              id="firstname"
              name="firstname"
              type="text"
              placeholder="Enter the first name"
              value={formData.firstname}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="surname">
            Last name:
            <input
              id="surname"
              name="surname"
              type="text"
              placeholder="Enter the last name"
              value={formData.surname}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="contact">
            Contact number:
            <input
              id="contact"
              name="contact"
              type="tel"
              placeholder="Enter 10-digit contact number"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              value={formData.contact}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="password">
            Password:
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter the password"
              value={formData.password}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="email">
            Email address:
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter the email"
              value={formData.email}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="dateofbirth">
            Date of birth:
            <input
              id="dateofbirth"
              name="dateofbirth"
              type="date"
              value={formData.dateofbirth}
              onChange={handleInput}
              required
            />
          </label>

          <label htmlFor="place">
            Place:
            <input
              id="place"
              name="place"
              type="text"
              placeholder="Enter the place"
              value={formData.place}
              onChange={handleInput}
              required
            />
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Adding...' : 'Add User'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddUsers
