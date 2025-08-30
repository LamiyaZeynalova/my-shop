import { Link } from "react-router-dom";
import products from "../../../db/products";
const Shop = () => {
  return (
    <section className="shop">
      <div className="container">
        <div className="row">
          <h1 className="title">My Shop</h1>
          <div className="productList">
            {products.map((item) => (
              <Link to={`/shop-details/${item.id}`} className="productCard" key={item.id}>
                <div className="image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="info">
                  <h3 className="title">{item.title}</h3>
                  <p className="price">{item.price} AZN</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Shop;
