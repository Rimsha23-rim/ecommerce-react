import ProductCard from "./ProductCard";
import product1 from "../Assets/e.png";
import product5 from "../Assets/pro5.jpg";
import bag2 from "../Assets/bag2.jpg";
import bag4 from "../Assets/bag4.jpg";
import shoes2 from "../Assets/shoes2.jpg";
import shoe5 from "../Assets/shoe5.jpg";

function BestSelling(props) {
    return (
        <div className="products" id="best-selling">
            <h2>Best Selling Products</h2>
            <p>Discover our most popular items!</p>
            <br />


            <div className="product-list">
                <ProductCard
                    image={product1}
                    name="Ethnic Maroon Silk"
                    description="kafttan"
                    price={6000}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={product5}
                    name="Cross Stitch  Embroidery "
                    description="3 Pcs Stitched"
                    price={9000}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={bag2}
                    name="Canvas Tote Bag"
                    description="Durable and stylish"
                    price={3500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={bag4}
                    name="Leather Handbag"
                    description="Classic and versatile"
                    price={4000}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={shoes2}
                    name="Elegant Heels"
                    description="Perfect for special occasions"
                    price={4500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={shoe5}
                    name="Formal Oxfords"
                    description="Elegant and professional"
                    price={4000}
                    onAdd={props.onAdd}
                />
            </div>

        </div>
    );
}

export default BestSelling;