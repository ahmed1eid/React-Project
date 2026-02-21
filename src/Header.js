import './App.css';
import { Link } from "react-router";

function Header() {
  return (
    <div className="App-header">
        <Link to="/">
            <button> home </button>
        </Link>
        <Link to="/Posts">
            <button> Posts </button>
        </Link>
    </div>
  );
}

export default Header;
