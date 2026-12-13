import { useContext } from "react"
import { Minus, Plus } from "@phosphor-icons/react"
import { ShopContext } from "../../contex/shop-contex"
import style from "./cart.module.css"

const CartItem = ({ data }) => {
  const { id, productName, price, productImage, category } = data
  const { cartItems, addToCart, removeFromCart, updateCartItemAmount } = useContext(ShopContext)
  const quantity = cartItems[id]

  return (
    <article className={style.product}>
      <div className={style.productImage}>
        <img src={productImage} alt={productName} loading="lazy" />
      </div>
      <div className={style.description}>
        <div>
          <span className={style.productCategory}>{category} guitar</span>
          <h2>{productName}</h2>
          <p className={style.unitPrice}>Php {price.toLocaleString("en-PH")} <span>/ each</span></p>
        </div>
        <div className={style.itemControls}>
          <div className={style.quantityControl} aria-label={`Quantity for ${productName}`}>
            <button
              aria-label={`Remove one ${productName}`}
              className={style.quantityButton}
              onClick={() => removeFromCart(id)}
              type="button"
            >
              <Minus size={14} weight="bold" />
            </button>
            <input
              aria-label={`Quantity of ${productName}`}
              className={style.inputhandler}
              min="1"
              onChange={(event) => updateCartItemAmount(Number(event.target.value), id)}
              type="number"
              value={quantity}
            />
            <button
              aria-label={`Add one ${productName}`}
              className={style.quantityButton}
              onClick={() => addToCart(id)}
              type="button"
            >
              <Plus size={14} weight="bold" />
            </button>
          </div>
          <strong className={style.lineTotal}>Php {(price * quantity).toLocaleString("en-PH")}</strong>
        </div>
      </div>
    </article>
  )
}

export default CartItem
