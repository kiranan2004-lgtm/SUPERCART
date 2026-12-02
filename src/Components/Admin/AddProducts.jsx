import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { API_BASE_URL } from '../../api/config'

const initialFormData = {
  title: '',
  price: '',
  description: '',
  category: '',
  image: '',
  rating: {
    rate: '',
    count: '',
  },
}

const AddProducts = () => {
  const navigate = useNavigate()
  const [formdata, setFormdata] = useState(initialFormData)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleInput = (event) => {
    const { name, value } = event.target

    if (name === 'rate' || name === 'count') {
      setFormdata((current) => ({
        ...current,
        rating: {
          ...current.rating,
          [name]: value,
        },
      }))
      return
    }

    setFormdata((current) => ({
      ...current,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    const newProduct = {
      ...formdata,
      price: Number(formdata.price),
      rating: {
        rate: Number(formdata.rating.rate),
        count: Number(formdata.rating.count),
      },
    }

    try {
      await axios.post(`${API_BASE_URL}/products`, newProduct)
      toast.success('Product added successfully')
      navigate('/adminportal/products')
    } catch (error) {
      console.error('Failed to add product:', error)
      toast.error('Unable to add product. Check that the API server is running and try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="addproducts">
      <div className="head">
        <h1>Add Product</h1>
        <button
          className="addproducts-back"
          type="button"
          onClick={() => navigate('/adminportal/products')}
        >
          Back to Products
        </button>
      </div>

      <form className="addproducts-form" onSubmit={handleSubmit}>
        <label className="addproducts-field">
          Title
          <input
            name="title"
            type="text"
            placeholder="Enter product title"
            required
            onChange={handleInput}
            value={formdata.title}
          />
        </label>

        <label className="addproducts-field">
          Price
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter product price"
            required
            onChange={handleInput}
            value={formdata.price}
          />
        </label>

        <label className="addproducts-field addproducts-field--wide">
          Description
          <textarea
            name="description"
            rows="5"
            placeholder="Describe the product"
            required
            onChange={handleInput}
            value={formdata.description}
          />
        </label>

        <label className="addproducts-field">
          Category
          <select
            name="category"
            onChange={handleInput}
            required
            value={formdata.category}
          >
            <option value="" disabled>Select a category</option>
            <option value="men's clothing">Men&apos;s clothing</option>
            <option value="jewelery">Jewelry</option>
            <option value="electronics">Electronics</option>
            <option value="women's clothing">Women&apos;s clothing</option>
          </select>
        </label>

        <label className="addproducts-field addproducts-field--wide">
          Image URL
          <input
            name="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            required
            onChange={handleInput}
            value={formdata.image}
          />
        </label>

        <label className="addproducts-field">
          Rate
          <input
            name="rate"
            type="number"
            min="0"
            max="5"
            step="0.1"
            required
            onChange={handleInput}
            value={formdata.rating.rate}
          />
        </label>

        <label className="addproducts-field">
          Rating count
          <input
            name="count"
            type="number"
            min="0"
            step="1"
            placeholder="0"
            required
            onChange={handleInput}
            value={formdata.rating.count}
          />
        </label>

        <button
          className="addproducts-submit"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Adding...' : 'Add Product'}
        </button>
      </form>
    </div>
  )
}

export default AddProducts
