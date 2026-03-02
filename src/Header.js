import './App.css';
import { Link } from "react-router";
import Button from '@mui/material/Button';

function Header() {
  return (
    <div className="App-header">
      <Link style={{margin:"10px"}}  to="/">
        <Button color="primary" variant="contained">home</Button>
      </Link>
      <Link style={{margin:"10px"}} to="/Posts">
        <Button color="error" variant="contained">Posts</Button>
      </Link>
      <Link style={{margin:"10px"}} to="/MuiChallenge">
        <Button color="success" variant="contained">Mui Challenge</Button>
      </Link>
    </div>
  );
}

export default Header;
