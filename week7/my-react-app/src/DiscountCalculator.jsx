import { useState } from 'react'

const DiscountCalculator = ({ productName, price }) => {
  const [discountPercentage, setDiscountPercentage] = useState('')
  const [discountedPrice, setDiscountedPrice] = useState(null)

  const calculateDiscount = () => {
    const discount = Number(discountPercentage)
    const result = Number(price) - (Number(price) * discount / 100)
    setDiscountedPrice(result)
  }

  return (
    <div className="discount-calculator">
      <h2>{productName}</h2>
      <p>Price: £{price}</p>
      <label htmlFor="discountPercentage">Enter Discount (%): </label>
      <input
        id="discountPercentage"
        type="number"
        min="0"
        max="100"
        value={discountPercentage}
        onChange={(event) => setDiscountPercentage(event.target.value)}
      />
      <br /><br />
      <button onClick={calculateDiscount}>
        Calculate Discount
      </button>
      {discountedPrice !== null && (
        <p style={{ color: 'green', fontWeight: 'bold' }} aria-live="polite">
          Discounted price: £{discountedPrice.toFixed(2)}
        </p>
      )}
    </div>
  )
}

export default DiscountCalculator
