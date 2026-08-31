import {useState} from 'react'
import {useParams} from 'react-router-dom'

import Header from '../Header'
import FoodItems from '../FoodItems'

import './index.css'

const restaurantsData = {
  220043: {
    name: 'Paradise Biryani',
    cuisine: 'Biryani, North Indian',
    location: 'Hyderabad',
    rating: 4.5,
    reviews_count: 1200,
    cost_for_two: 600,
    image_url:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1200&q=80',
    food_items: [
      {
        id: '220043-1',
        name: 'Chicken Dum Biryani',
        cost: 299,
        rating: 4.7,
        image_url:
          'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: '220043-2',
        name: 'Mutton Biryani',
        cost: 349,
        rating: 4.8,
        image_url:
          'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=600&q=80',
      },
      {
        id: '220043-3',
        name: 'Veg Biryani',
        cost: 249,
        rating: 4.4,
        image_url:
          'https://images.unsplash.com/photo-1642821373181-696a6eaf7f6b?auto=format&fit=crop&w=600&q=80',
      },
    ],
  },

  220044: {
    name: 'Spice Garden',
    cuisine: 'South Indian, Chinese',
    location: 'Hyderabad',
    rating: 4.3,
    reviews_count: 980,
    cost_for_two: 500,
    image_url:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=80',
  },

  220045: {
    name: 'Burger House',
    cuisine: 'Burgers, Fast Food',
    location: 'Hyderabad',
    rating: 4.6,
    reviews_count: 1500,
    cost_for_two: 450,
    image_url:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80',
  },

  220046: {
    name: 'Pizza Palace',
    cuisine: 'Pizza, Italian',
    location: 'Hyderabad',
    rating: 4.4,
    reviews_count: 1100,
    cost_for_two: 550,
    image_url:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
  },

  220047: {
    name: 'Royal Andhra',
    cuisine: 'Andhra, South Indian',
    location: 'Hyderabad',
    rating: 4.7,
    reviews_count: 2100,
    cost_for_two: 650,
    image_url:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=1200&q=80',
  },

  220048: {
    name: 'Sweet & Spice',
    cuisine: 'Indian, Desserts',
    location: 'Hyderabad',
    rating: 4.2,
    reviews_count: 760,
    cost_for_two: 400,
    image_url:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
  },

  220049: {
    name: 'Dosa Delight',
    cuisine: 'South Indian, Breakfast',
    location: 'Hyderabad',
    rating: 4.8,
    reviews_count: 1850,
    cost_for_two: 350,
    image_url:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=1200&q=80',
  },

  220050: {
    name: 'Chinese Wok',
    cuisine: 'Chinese, Asian',
    location: 'Hyderabad',
    rating: 4.1,
    reviews_count: 640,
    cost_for_two: 500,
    image_url:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=80',
  },

  220051: {
    name: 'The Curry House',
    cuisine: 'Indian, Punjabi',
    location: 'Hyderabad',
    rating: 4.6,
    reviews_count: 1320,
    cost_for_two: 550,
    image_url:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1200&q=80',
  },

  220052: {
    name: 'Pasta Street',
    cuisine: 'Italian, Continental',
    location: 'Hyderabad',
    rating: 4.3,
    reviews_count: 870,
    cost_for_two: 600,
    image_url:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80',
  },

  220053: {
    name: 'Chai & Snacks',
    cuisine: 'Snacks, Beverages',
    location: 'Hyderabad',
    rating: 4.0,
    reviews_count: 510,
    cost_for_two: 250,
    image_url:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80',
  },

  220054: {
    name: 'Ocean Bites',
    cuisine: 'Seafood, Continental',
    location: 'Hyderabad',
    rating: 4.7,
    reviews_count: 1670,
    cost_for_two: 700,
    image_url:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80',
  },
}

const defaultFoodItems = [
  {
    id: 'food-1',
    name: 'Chef Special',
    cost: 299,
    rating: 4.5,
    image_url:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'food-2',
    name: 'Delicious Combo',
    cost: 349,
    rating: 4.4,
    image_url:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'food-3',
    name: 'Special Meal',
    cost: 399,
    rating: 4.6,
    image_url:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'food-4',
    name: 'House Favourite',
    cost: 249,
    rating: 4.3,
    image_url:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
  },
]

const RestaurantDetails = () => {
  const {id} = useParams()
  const [restaurant] = useState(restaurantsData[id])

  if (!restaurant) {
    return (
      <>
        <Header />
        <div className="restaurant-not-found">
          <h1>Restaurant Not Found</h1>
          <p>Please go back and select a restaurant.</p>
        </div>
      </>
    )
  }

  const foodItems =
    restaurant.food_items ||
    defaultFoodItems.map((item, index) => ({
      ...item,
      id: `${id}-food-${index}`,
    }))

  return (
    <>
      <Header />

      <main className="restaurant-page">
        <section className="restaurant-banner">
          <img
            src={restaurant.image_url}
            alt="restaurant"
            className="restaurant-banner-image"
          />

          <div className="restaurant-banner-details">
            <h1>{restaurant.name}</h1>

            <p>{restaurant.cuisine}</p>

            <p>{restaurant.location}</p>

            <div className="restaurant-info-row">
              <div>
                <strong>⭐ {restaurant.rating}</strong>
                <p>Rating</p>
              </div>

              <div>
                <strong>{restaurant.reviews_count}</strong>
                <p>Reviews</p>
              </div>

              <div>
                <strong>₹ {restaurant.cost_for_two}</strong>
                <p>Cost for two</p>
              </div>
            </div>
          </div>
        </section>

        <section className="restaurant-menu">
          <h2>Menu</h2>

          <ul className="food-items-list">
            {foodItems.map(foodItem => (
              <FoodItems key={foodItem.id} foodItem={foodItem} />
            ))}
          </ul>
        </section>
      </main>
    </>
  )
}

export default RestaurantDetails
