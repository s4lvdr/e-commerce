import style from "./product.module.css"
import { ShopContext } from "../../contex/shop-contex";
import { useContext } from "react";
import { ShoppingCart } from "@phosphor-icons/react"

const Products = (props) => {
    const { id, productName, price, productImage, category } = props.data;
    const {addToCart, cartItems} = useContext(ShopContext)
    const cartItemAmount = cartItems[id]
  return (
    <article className={style.product}>
      <div className={style.productImage}>
        <span className={style.productCategory}>{category}</span>
        <img src={productImage} alt={productName} loading="lazy" />
      </div>
        <div className={style.description}>
            <h3 className={style.productName}>{productName}</h3>
            <p className={style.productPrice}>Php {price.toLocaleString("en-PH")}</p>
            <button
              aria-label={`Add ${productName} to cart`}
              className={style.handleAdd}
              onClick={() => addToCart(id)}
              type="button"
            >
              <ShoppingCart size={15} weight="bold" />
              {cartItemAmount > 0 ? `Added · ${cartItemAmount}` : "Add to bag"}
            </button>
        </div>
    </article>
  )
}

export default Products