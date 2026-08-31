import {Link} from 'react-router-dom'

import './index.css'

const AllRestaurants = ({restaurants}) => (
  <ul className="restaurants-list">
    {restaurants.map(restaurant => (
      <li
        key={restaurant.id}
        data-testid="restaurant-item"
        className="restaurant-item"
      >
        <Link to={`/restaurant/${restaurant.id}`}>
          <div className="restaurant-image-wrapper">
            <img
              src={restaurant.image_url}
              alt={restaurant.name}
              className="restaurant-image"
            />

            <span className="rating-badge">⭐ {restaurant.rating}</span>
          </div>

          <div className="restaurant-details">
            <h1>{restaurant.name}</h1>

            <p>{restaurant.cuisine}</p>

            <p className="restaurant-location">📍 {restaurant.location}</p>

            <span className="view-menu">View Menu →</span>
          </div>
        </Link>
      </li>
    ))}
  </ul>
)

export default AllRestaurants
