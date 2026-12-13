import { useState } from "react"
import { ArrowDown, ArrowRight, MagnifyingGlass, MusicNotes } from "@phosphor-icons/react"
import Product from "../../product"
import Products from "./products"
import style from "./product.module.css"

const Shop = () => {
  const [category, setCategory] = useState("All guitars")
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("featured")
  const categories = ["All guitars", "Acoustic", "Electric"]
  const featuredProduct = Product.find((product) => product.category === "Electric")
  const filteredProducts = Product.filter((product) => {
    const matchesCategory = category === "All guitars" || product.category === category
    const matchesSearch = product.productName.toLowerCase().includes(search.trim().toLowerCase())
    return matchesCategory && matchesSearch
  })
  const visibleProducts = sort === "price-low"
    ? [...filteredProducts].sort((a, b) => a.price - b.price)
    : sort === "price-high"
      ? [...filteredProducts].sort((a, b) => b.price - a.price)
      : filteredProducts

  return (
    <div className={style.shop}>
      <section className={style.hero}>
        <div className={style.heroCopy}>
          <span className={style.eyebrow}><span /> Made for the music in you</span>
          <h1>Find your<br /><span>next sound.</span></h1>
          <p>Beautifully built guitars for wherever your music takes you. Find the one that feels like yours.</p>
          <a className={style.heroButton} href="#collection">Explore the collection <ArrowRight size={17} /></a>
          <div className={style.heroFootnote}><MusicNotes size={17} /> Curated instruments. Honest prices.</div>
        </div>
        <div className={style.heroVisual}>
          <div className={style.heroGlow} />
          <div className={style.heroImageFrame}>
            <img src={featuredProduct.productImage} alt={featuredProduct.productName} />
          </div>
          <div className={style.heroLabel}>
            <span>THE PLAYER'S PICK</span>
            <strong>{featuredProduct.productName}</strong>
            <span>From Php {featuredProduct.price.toLocaleString("en-PH")}</span>
          </div>
          <div className={style.heroStamp}>PLAY<br />YOUR<br />OWN WAY</div>
        </div>
      </section>

      <section className={style.collection} id="collection">
        <div className={style.collectionHeading}>
          <div>
            <span className={style.sectionEyebrow}>THE COLLECTION</span>
            <h2>Find your kind of sound.</h2>
            <p>Eight handpicked guitars. One perfect match.</p>
          </div>
          <span className={style.productCount}>{visibleProducts.length} instruments</span>
        </div>

        <div className={style.toolbar}>
          <div className={style.filters} aria-label="Filter by guitar type">
            {categories.map((item) => (
              <button
                className={`${style.filterButton} ${category === item ? style.selectedFilter : ""}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div className={style.controls}>
            <label className={style.searchBox}>
              <MagnifyingGlass size={18} />
              <input
                aria-label="Search guitars"
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Find a guitar"
                type="search"
                value={search}
              />
            </label>
            <label className={style.sortBox}>
              <span>Sort:</span>
              <select aria-label="Sort guitars" onChange={(event) => setSort(event.target.value)} value={sort}>
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <ArrowDown size={14} />
            </label>
          </div>
        </div>

        {visibleProducts.length > 0 ? (
          <div className={style.products}>
            {visibleProducts.map((product) => <Products data={product} key={product.id} />)}
          </div>
        ) : (
          <div className={style.emptyState}>
            <MagnifyingGlass size={26} />
            <h3>No guitars found</h3>
            <p>Try another name or switch to a different guitar type.</p>
            <button type="button" onClick={() => { setSearch(""); setCategory("All guitars") }}>Clear filters</button>
          </div>
        )}
      </section>

      <footer className={style.footer}>
        <span>guitar<span>hub</span></span>
        <p>Good guitars. Good days. Great music.</p>
      </footer>
    </div>
  )
}

export default Shop