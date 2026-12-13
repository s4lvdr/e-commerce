import { useContext } from "react"
import { NavLink } from "react-router-dom"
import { Guitar, ShoppingCart } from "@phosphor-icons/react"
import { ShopContext } from "../contex/shop-contex"
import style from "./styles/NavBar.module.css"

const NavBar = () => {
  const { cartItems } = useContext(ShopContext)
  const cartCount = Object.values(cartItems).reduce((total, quantity) => total + quantity, 0)

  return (
    <header className={style.navBar}>
      <div className={style.inner}>
        <NavLink className={style.logo} to="/" aria-label="Guitar Hub home">
          <span className={style.logoMark}><Guitar size={20} weight="fill" aria-hidden="true" /></span>
          <span>Guitar<span className={style.logoAccent}>Hub</span></span>
        </NavLink>
        <nav className={style.links} aria-label="Main navigation">
          <NavLink to="/" end className={({ isActive }) => isActive ? style.activeLink : undefined}>Shop</NavLink>
          <NavLink className={style.cartLink} to="/cart" aria-label={`Shopping cart, ${cartCount} items`}>
            <ShoppingCart size={19} weight="bold" />
            <span>Bag</span>
            <span className={style.cartCount}>{cartCount}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default NavBar