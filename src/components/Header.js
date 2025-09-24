import { logoImage } from "../utils/constants"
import { Link } from "react-router-dom";

const Logo = () => {
    return (
        <img src={logoImage} alt="Logo" className="logo" />
    )
}

const SearchBar = () => {
    return (
        <input type="text" className="searchBar" placeholder="Search food / restaurant..." />
    )
}

const NavigationLinks = () => {
    return (
        <nav>
            <Link className="link" onClick={() => setLoader(true)} to="/">Home</Link> |
            <Link className="link" onClick={() => setLoader(true)} to="/about">About</Link> |
            <Link className="link" onClick={() => setLoader(true)} to="/services">Services</Link> |
            <Link className="link" onClick={() => setLoader(true)} to="/contact">Contact</Link>
        </nav>
    );
}

const Header = () => {
    return (
        <div className="header">
            <Logo />
            <SearchBar />
            <NavigationLinks />
        </div>
    )
}

export default Header;