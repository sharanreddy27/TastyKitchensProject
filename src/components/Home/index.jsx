import {useEffect, useState} from 'react'

import Header from '../Header'
import AllRestaurants from '../AllRestaurants'
import RestaurantsHeader from '../RestaurantsHeader'
import Footer from '../Footer'

import './index.css'

const demoRestaurants = [
  {
    id: '220043',
    name: 'Paradise Biryani',
    cuisine: 'Biryani, North Indian',
    rating: 4.5,
    reviews_count: 1200,
    image_url:
      'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220044',
    name: 'Spice Garden',
    cuisine: 'South Indian, Chinese',
    rating: 4.3,
    reviews_count: 980,
    image_url:
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220045',
    name: 'Burger House',
    cuisine: 'Burgers, Fast Food',
    rating: 4.6,
    reviews_count: 1500,
    image_url:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220046',
    name: 'Pizza Palace',
    cuisine: 'Pizza, Italian',
    rating: 4.4,
    reviews_count: 1100,
    image_url:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220047',
    name: 'Royal Andhra',
    cuisine: 'Andhra, South Indian',
    rating: 4.7,
    reviews_count: 2100,
    image_url:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220048',
    name: 'Sweet & Spice',
    cuisine: 'Indian, Desserts',
    rating: 4.2,
    reviews_count: 760,
    image_url:
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220049',
    name: 'Dosa Delight',
    cuisine: 'South Indian, Breakfast',
    rating: 4.8,
    reviews_count: 1850,
    image_url:
      'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220050',
    name: 'Chinese Wok',
    cuisine: 'Chinese, Asian',
    rating: 4.1,
    reviews_count: 640,
    image_url:
      'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220051',
    name: 'The Curry House',
    cuisine: 'Indian, Punjabi',
    rating: 4.6,
    reviews_count: 1320,
    image_url:
      'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220052',
    name: 'Pasta Street',
    cuisine: 'Italian, Continental',
    rating: 4.3,
    reviews_count: 870,
    image_url:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220053',
    name: 'Chai & Snacks',
    cuisine: 'Snacks, Beverages',
    rating: 4.0,
    reviews_count: 510,
    image_url:
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '220054',
    name: 'Ocean Bites',
    cuisine: 'Seafood, Continental',
    rating: 4.7,
    reviews_count: 1670,
    image_url:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=800&q=80',
  },
]

const Home = () => {
  const [restaurants, setRestaurants] = useState([])
  const [sortBy, setSortBy] = useState('Lowest')
  const [page, setPage] = useState(1)

  const restaurantsPerPage = 9

  useEffect(() => {
    const sortedRestaurants = [...demoRestaurants].sort((a, b) => {
      if (sortBy === 'Lowest') {
        return a.rating - b.rating
      }

      return b.rating - a.rating
    })

    const startIndex = (page - 1) * restaurantsPerPage

    setRestaurants(
      sortedRestaurants.slice(startIndex, startIndex + restaurantsPerPage),
    )
  }, [sortBy, page])

  const onChangeSort = event => {
    setSortBy(event.target.value)
    setPage(1)
  }

  const totalPages = Math.ceil(demoRestaurants.length / restaurantsPerPage)

  return (
    <>
      <Header />

      <main className="home-container">
        <section className="hero-section">
          <div className="hero-content">
            <p className="hero-tag">DELIVERING HAPPINESS</p>

            <h1>
              Delicious food,
              <br />
              delivered to your doorstep.
            </h1>

            <p className="hero-description">
              Discover amazing restaurants and order your favourite food in just
              a few clicks.
            </p>

            <button
              type="button"
              className="hero-button"
              onClick={() =>
                document
                  .getElementById('restaurants-section')
                  .scrollIntoView({behavior: 'smooth'})
              }
            >
              Explore Restaurants
            </button>
          </div>

          <div className="hero-image-container">
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
              alt="delicious food"
              className="hero-image"
            />
          </div>
        </section>

        <section id="restaurants-section" className="restaurants-section">
          <RestaurantsHeader sortBy={sortBy} onChangeSort={onChangeSort} />

          <AllRestaurants restaurants={restaurants} />

          <div className="pagination">
            <button
              type="button"
              data-testid="pagination-left-button"
              onClick={() =>
                setPage(previousPage =>
                  previousPage > 1 ? previousPage - 1 : previousPage,
                )
              }
              disabled={page === 1}
            >
              Previous
            </button>

            <p data-testid="active-page-number">{page}</p>

            <button
              type="button"
              data-testid="pagination-right-button"
              onClick={() =>
                setPage(previousPage =>
                  previousPage < totalPages ? previousPage + 1 : previousPage,
                )
              }
              disabled={page === totalPages}
            >
              Next
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home
