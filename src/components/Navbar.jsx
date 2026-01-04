import { Link } from "react-router-dom";
import { useStore } from "../store/useStore";

export default function Navbar() {
  const toggleTheme = useStore((state) => state.toggleTheme);

  return (
    <nav>
      <Link to="/">Home</Link>
      <Link to="/cart">Cart</Link>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </nav>
  );
}
