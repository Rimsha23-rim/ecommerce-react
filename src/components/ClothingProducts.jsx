import ProductCard from "./ProductCard";
import product1 from "../Assets/e.png";
import product2 from "../Assets/pro2.png";
import product3 from "../Assets/pro3.png";
import product4 from "../Assets/pro4.jpeg";
import product5 from "../Assets/pro5.jpg";
import product6 from "../Assets/pro6.jpg";
import bag1 from "../Assets/bag1.jpg";
import bag2 from "../Assets/bag2.jpg";
import bag3 from "../Assets/bag3.jpg";
import bag4 from "../Assets/bag4.jpg";
import bag5 from "../Assets/bag5.jpg";
import bag6 from "../Assets/bag6.jpg";
import shoes1 from "../Assets/shoes1.jpg";
import shoes2 from "../Assets/shoes2.jpg";
import shoes3 from "../Assets/shoes3.jpg";
import shoes4 from "../Assets/shoes4.jpg";
import shoe5 from "../Assets/shoe5.jpg";
import shoes6 from "../Assets/shoes6.jpg";
function ClothingProducts(props) {
    return (
        <div className="products" id="clothing">
            <h2>Clothing Collection</h2>
            <div className="product-list">
                
                <ProductCard 
                    image={product1}
                    name="Ethnic Maroon Silk Embroidery "
                    description="kafttan"
                    price={6000}
                    onAdd={props.onAdd}
                />

                <ProductCard
                image={product2}
                    name="Ethnic Raw Silk off White Embroidery "
                    description="3 Pcs Unstitched"
                    price={8000}
                    onAdd={props.onAdd}
                />
                
                
                <ProductCard
                    image={product3}
                    name="Saya Embroidery Lawn Collection"
                    description="3 Pcs Stitched"
                    price={5000}
                    onAdd={props.onAdd}
                />

                <ProductCard
                    image={product4}
                    name="Qalamkar – EC697 – 3 Pcs Unstitched"
                    description="Luxury 3 Piece"
                    price={6500}
                    onAdd={props.onAdd}
                />

                <ProductCard
                    image={product5}
                    name="Cross Stitch Ethnic blue Embroidery Collection"
                    description="3 Pcs Stitched"
                    price={9000}
                    onAdd={props.onAdd}
                />
                
                <ProductCard
                    image={product6}
                    name="Maria.B Luxury Swiss Lawn Embroidery"
                    description="3 Pcs Unstitched"
                    price={8000}
                    onAdd={props.onAdd}
                />
            </div>
            

              <div className="products" id="bags">
            <h2>Bags Collection</h2>
            <div className="product-list">
                <ProductCard
                    image={bag1}
                    name="Korean Stylish Tote bag"
                    description="Elegant and spacious"
                    price={3000}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={bag2}
                    name="Canvas Tote Bag"
                    description="Durable and stylish"
                    price={1500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={bag3}
                    name="Designer Crossbody Bag"
                    description="Trendy and functional"
                    price={2500}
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
                    image={bag5}
                    name=" Tote Bag"
                    description="Spacious and stylish"
                    price={3500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={bag6}
                    name="Mini Backpack"
                    description="Compact and trendy"
                    price={2000}
                    onAdd={props.onAdd}
                />
            </div>
              </div>
           
                
                 <div className="products" id="shoes">
            <h2>Shoes Collection</h2>
            <div className="product-list">
                <ProductCard
                    image={shoes1}
                    name="Stylish Sneakers"
                    description="Comfortable and trendy"
                    price={3000}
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
                    image={shoes3}
                    name="Casual Loafers"
                    description="Easy to wear and maintain"
                    price={2500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={shoes4}
                    name="Running Shoes"
                    description="Designed for comfort"
                    price={5500}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={shoe5}
                    name="Formal Oxfords"
                    description="Elegant and professional"
                    price={4000}
                    onAdd={props.onAdd}
                />
                <ProductCard
                    image={shoes6}
                    name="Sandals"
                    description="Comfortable and stylish"
                    price={2500}
                    onAdd={props.onAdd}
                />

            </div>
        </div>
            </div>
    );
}
export default ClothingProducts;