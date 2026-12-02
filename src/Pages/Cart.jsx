import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { getCartItems, saveCartItems } from '../api/cart'

const formatPrice = (price) => (
  `₹${Number(price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}`
)

const Cart = () => {
  const navigate = useNavigate()
  const [items, setItems] = useState([])

  useEffect(() => {
    const loadCart = () => {
      try {
        setItems(getCartItems())
      } catch (error) {
        console.error('Failed to read cart:', error)
        toast.error('Unable to load your cart.')
      }
    }

    loadCart()
  }, [])

  const updateCart = (nextItems) => {
    try {
      saveCartItems(nextItems)
      setItems(nextItems)
    } catch (error) {
      console.error('Failed to update cart:', error)
      toast.error('Unable to update your cart.')
    }
  }

  const changeQuantity = (cartId, amount) => {
    updateCart(items.map((item) => (
      item.cartId === cartId
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    )))
  }

  const removeItem = (cartId) => {
    updateCart(items.filter((item) => item.cartId !== cartId))
  }

  const total = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  )

  return (
    <main className="cart-page">
      <div className="cart-page__container">
        <header className="cart-page__header">
          <div>
            <p className="cart-page__eyebrow">YOUR SUPERCART</p>
            <h1>Shopping cart</h1>
            <p className="cart-page__subtitle">
              {items.length === 0
                ? 'Your cart is waiting for something good.'
                : `${items.reduce((count, item) => count + item.quantity, 0)} items ready for you`}
            </p>
          </div>
          <button
            className="cart-page__continue"
            type="button"
            onClick={() => navigate('/usersportal/products')}
          >
            Continue shopping
          </button>
        </header>

        {items.length === 0 ? (
          <section className="cart-page__empty">
            <span className="cart-page__empty-icon" aria-hidden="true">🛒</span>
            <h2>Your cart is empty</h2>
            <p>Add a product and it will appear here.</p>
            <button
              type="button"
              onClick={() => navigate('/usersportal/products')}
            >
              Explore products
            </button>
          </section>
        ) : (
          <div className="cart-page__layout">
            <section className="cart-page__items" aria-label="Cart items">
              {items.map((item) => (
                <article className="cart-item" key={item.cartId}>
                  <div className="cart-item__image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="cart-item__details">
                    <span className="cart-item__category">{item.category}</span>
                    <h2>{item.title}</h2>
                    <p className="cart-item__price">{formatPrice(item.unitPrice)}</p>
                    <div className="cart-item__actions">
                      <div className="cart-item__quantity" aria-label="Quantity">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.title}`}
                          onClick={() => changeQuantity(item.cartId, -1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.title}`}
                          onClick={() => changeQuantity(item.cartId, 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="cart-item__remove"
                        type="button"
                        onClick={() => removeItem(item.cartId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <strong className="cart-item__subtotal">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </strong>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Order summary</h2>
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <div className="cart-summary__row">
                <span>Delivery</span>
                <strong className="cart-summary__free">Free</strong>
              </div>
              <div className="cart-summary__total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <p>Delivery charges are included in this demo.</p>
            </aside>
          </div>
        )}
      </div>
    </main>
  )
}

export default Cart
