import product from "../product";

function Price() {
  return <p className="product-price">${product.price}.00</p>;
}

export default Price;
