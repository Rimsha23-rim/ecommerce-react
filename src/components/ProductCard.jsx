
import { useState } from "react";

function ProductCard(props) {

  const [quantity, setQuantity] = useState(0);

  function handleAdd() {

    props.onAdd({
      name: props.name,
      price: Number(props.price),
      image: props.image,
      description: props.description,
      quantity: quantity
    });

  }
  return (
    <div className="product-card">

      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p>{props.description}</p>
      <p>Rs. {props.price}</p>

      <div className="quantity">

        <button onClick={() => {
          if (quantity > 1) {
            setQuantity(quantity - 1);
          }
        }}>
          -
        </button>

        <span>{quantity}</span>
        <button onClick={() => {
          setQuantity(quantity + 1);
        }}>
          +
        </button>

      </div>
      <div className="addtocart">
      <button onClick={handleAdd}>
        Add to Cart
      </button>
      </div>
      
      

    </div>
  );
}

export default ProductCard;