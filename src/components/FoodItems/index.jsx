import {useEffect, useState} from 'react'

import './index.css'

const FoodItems = ({foodItem}) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem('cartData')) || []

    const existingItem = cartData.find(item => item.id === foodItem.id)

    setCount(existingItem ? existingItem.count : 0)
  }, [foodItem.id])

  const updateCart = newCount => {
    const cartData = JSON.parse(localStorage.getItem('cartData')) || []

    const existingItemIndex = cartData.findIndex(
      item => item.id === foodItem.id,
    )

    let updatedCart

    if (newCount <= 0) {
      updatedCart = cartData.filter(item => item.id !== foodItem.id)
    } else if (existingItemIndex === -1) {
      updatedCart = [
        ...cartData,
        {
          id: foodItem.id,
          name: foodItem.name,
          image_url: foodItem.image_url,
          cost: foodItem.cost,
          count: newCount,
        },
      ]
    } else {
      updatedCart = cartData.map(item =>
        item.id === foodItem.id ? {...item, count: newCount} : item,
      )
    }

    localStorage.setItem('cartData', JSON.stringify(updatedCart))

    window.dispatchEvent(new Event('cartUpdated'))
  }

  const onClickAdd = () => {
    setCount(1)
    updateCart(1)
  }

  const onIncrement = () => {
    const newCount = count + 1
    setCount(newCount)
    updateCart(newCount)
  }

  const onDecrement = () => {
    const newCount = count - 1

    setCount(newCount > 0 ? newCount : 0)
    updateCart(newCount)
  }

  return (
    <li data-testid="foodItem" className="food-item">
      <img
        src={foodItem.image_url}
        alt={foodItem.name}
        className="food-item-image"
      />

      <div className="food-item-details">
        <h1>{foodItem.name}</h1>

        <p className="food-price">₹{foodItem.cost}</p>

        <p className="food-rating">⭐ {foodItem.rating}</p>

        {count === 0 ? (
          <button type="button" className="add-button" onClick={onClickAdd}>
            Add +
          </button>
        ) : (
          <div className="quantity-container">
            <button
              type="button"
              data-testid="decrement-count"
              onClick={onDecrement}
            >
              −
            </button>

            <span data-testid="active-count">{count}</span>

            <button
              type="button"
              data-testid="increment-count"
              onClick={onIncrement}
            >
              +
            </button>
          </div>
        )}
      </div>
    </li>
  )
}

export default FoodItems
