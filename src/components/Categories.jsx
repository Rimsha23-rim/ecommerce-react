function Categories() {
    return (
        <section className="Categories" id="categories">
            
            <h2>Shop By Category</h2>
            <p>Explore Our Collections</p>

               <div className="category-list">

                <div className="category-card">
                    <a href="#clothing">
                    <h3>Clothing</h3> 
                    </a>
                </div>

                <div className="category-card">
                    <a href="#bags">
                    <h3>Bags</h3>
                    </a>
                </div>

                <div className="category-card">
                    <a href="#shoes">
                    <h3>Shoes</h3>
                    </a>
                </div>

                </div>
        </section>
    );
}

export default Categories;