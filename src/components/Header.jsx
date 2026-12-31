import  logo from "../Assets/logo.png";
function Header(props) {
  return (
    <header className="header">
   <img src={logo} alt="Glamora Logo"
   className="logo-img" />

      <nav>
        <a href="#">Home</a>
        <a href="#clothing">Product</a>
        <a href="#categories">Categories</a>
        <a href="#footer">Contact</a>
      </nav>

      <div className="header-search">
        <input type="text" placeholder="Search Products..."
       
         />
       
        <button type="button" onClick={props.onCartClick}>
          Cart 🛒({props.cartCount})
        </button>
        </div>


    </header>
  );
}
export default Header;
