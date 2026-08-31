import './index.css'

const RestaurantsHeader = ({sortBy, onChangeSort}) => (
  <section className="restaurants-header">
    <div>
      <span className="orange-label">EXPLORE RESTAURANTS</span>

      <h1>Popular Restaurants 🍴</h1>

      <p>
        Select your favourite restaurant and discover something delicious today.
      </p>
    </div>

    <div className="sort-container">
      <span>Sort by rating:</span>

      <select value={sortBy} onChange={onChangeSort}>
        <option value="Lowest">Lowest</option>
        <option value="Highest">Highest</option>
      </select>
    </div>
  </section>
)

export default RestaurantsHeader
