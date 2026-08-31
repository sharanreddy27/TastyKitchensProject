import './index.css'

const SomethingWentWrong = ({onRetry}) => (
  <main className="error-container">
    <div className="error-icon">😕</div>

    <h1>Something went wrong</h1>

    <p>We are having some trouble processing your request. Please try again.</p>

    <button type="button" onClick={onRetry}>
      Try Again
    </button>
  </main>
)

export default SomethingWentWrong
