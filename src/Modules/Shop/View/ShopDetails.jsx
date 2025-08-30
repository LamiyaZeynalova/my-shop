import React from "react";
import { useParams } from "react-router-dom";
import products from "../../../db/products";

const ShopDetails = () => {
  const { productId } = useParams();

  const data = products.find((item) => item.id === Number(productId));

  return (
    <section className="shopDetails">
      <div className="container">
        <div className="row">
          <div className="leftSide">
            <div className="image">
              <img src={data.image} alt={data.title} />
            </div>
          </div>
          <div className="rightSide">
            <h2 className="title">{data.title}</h2>
            <p className="details">{data.description}</p>
            <p className="category">{data.category}</p>
            <p className="price">{data.price}AZN</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShopDetails;
