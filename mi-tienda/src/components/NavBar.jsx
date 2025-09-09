import "./NavBar.css";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav>
      <h1>Mi Tienda</h1>

      <div>
        <a href="#">Inicio</a>
        <a href="#">Mates</a>
        <a href="#">Materas</a>
      </div>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
