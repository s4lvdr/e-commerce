import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, ArrowRight, LockKey } from "@phosphor-icons/react"
import Product from "../../product"
import { ShopContext } from "../../contex/shop-contex"
import CartItem from "./CartItem"
import style from "./cart.module.css"

const Cart = () => {
  const { cartItems, getTotalAmount } = useContext(ShopContext)
  const totalAmount = getTotalAmount()
  const navigate = useNavigate()
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0)
  const cartProducts = Product.filter((product) => cartItems[product.id] > 0)

  return (
    <main className={style.cartPage}>
      <header className={style.pageHeader}>
        <span className={style.eyebrow}>YOUR SELECTION</span>
        <div className={style.headerRow}>
          <div>
            <h1>Shopping bag</h1>
            <p>{cartCount} {cartCount === 1 ? "instrument" : "instruments"} picked for you</p>
          </div>
          <span className={style.stepLabel}>01 <span>/</span> YOUR BAG</span>
        </div>
      </header>

      {cartCount > 0 ? (
        <div className={style.cartLayout}>
          <section className={style.items} aria-label="Items in your shopping bag">
            <div className={style.itemsHeading}>
              <span>Instrument</span>
              <span>Quantity</span>
            </div>
            {cartProducts.map((product) => (
              <CartItem data={product} key={product.id} />
            ))}
          </section>

          <aside className={style.summary} aria-label="Order summary">
            <span className={style.summaryEyebrow}>ORDER SUMMARY</span>
            <div className={style.summaryLine}>
              <span>Subtotal <span className={style.itemCount}>({cartCount} items)</span></span>
              <strong>Php {totalAmount.toLocaleString("en-PH")}</strong>
            </div>
            <p className={style.summaryNote}>Shipping and taxes calculated at checkout.</p>
            <div className={style.summaryDivider} />
            <button className={style.checkout} type="button">
              Continue to checkout <ArrowRight size={17} weight="bold" />
            </button>
            <button className={style.continueShopping} onClick={() => navigate("/")} type="button">
              <ArrowLeft size={16} /> Continue shopping
            </button>
            <div className={style.secureNote}>
              <LockKey size={15} weight="bold" /> Secure checkout
            </div>
          </aside>
        </div>
      ) : (
        <section className={style.emptyState}>
          <div className={style.emptyIcon}><LockKey size={23} /></div>
          <h2>Your bag is taking a breather</h2>
          <p>Find an instrument that feels like yours and it will show up here.</p>
          <button className={style.checkout} onClick={() => navigate("/")} type="button">
            Explore guitars <ArrowRight size={17} weight="bold" />
          </button>
        </section>
      )}
    </main>
  )
}

export default Cart
