const CART_STORAGE_KEY = 'supercart-cart'
export const CART_UPDATED_EVENT = 'supercart-cart-updated'

export const getCartItems = () => {
  const savedItems = localStorage.getItem(CART_STORAGE_KEY)
  if (!savedItems) {
    return []
  }

  const items = JSON.parse(savedItems)
  if (!Array.isArray(items)) {
    throw new TypeError('Saved cart data must be an array')
  }

  return items
}

export const saveCartItems = (items) => {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event(CART_UPDATED_EVENT))
}

export const getCartItemCount = () => (
  getCartItems().reduce((total, item) => total + item.quantity, 0)
)

export const addToCart = (product, unitPrice, source = 'api') => {
  if (product.id === undefined || product.id === null) {
    throw new Error('Cannot add a product without an ID')
  }

  const items = getCartItems()
  const cartId = `${source}-${product.id}`
  const existingItemIndex = items.findIndex((item) => item.cartId === cartId)

  if (existingItemIndex >= 0) {
    items[existingItemIndex] = {
      ...items[existingItemIndex],
      quantity: items[existingItemIndex].quantity + 1,
    }
  } else {
    items.push({
      cartId,
      title: product.title || product.name,
      category: product.category,
      image: product.image,
      unitPrice: Number(unitPrice),
      quantity: 1,
    })
  }

  saveCartItems(items)
  return items
}
