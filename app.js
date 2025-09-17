import ReactDOM from "react-dom/client";
import restaurantsList from "./restaurants.js";

const NavigationLinks = () => {
    return (
        <nav>
            <a href="#home">Home</a> |
            <a href="#about">About</a> |
            <a href="#services">Services</a> |
            <a href="#contact">Contact</a>
        </nav>
    );
}

const SearchBar = () => {
    return (
        <input type="text" className="searchBar" placeholder="Search food / restaurant..." />
    )
}

const Logo = () => {
    return (
        <img src="https://cdn-icons-png.flaticon.com/512/1046/1046784.png" alt="Logo" className="logo" />
    )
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

const Banner = () => {
    return (
        <img src="https://images.template.net/445592/Food-Delivery-Banner-Template-edit-online.png" width="100%" height={700} alt="Banner" />
    )
}

const Restaurants = ({ image, name, rating, short_address, cuisines, delivery_time }) => {
    return (
        <div className="restaurants">
            <img src={image} width="100%" height="130" alt="Banner" />
            <div className="content">
                <h3>{name}</h3>
                <div>
                    <span className="rating">{rating} ☆</span>
                    <span style={{ marginLeft: "5px" }}>| {delivery_time}</span>
                </div>
                <div style={{ marginTop: "12px" }}><span className="cuisines">{cuisines.join(", ")}</span></div>
                <div className="short_address" style={{ marginTop: "10px" }}><span>{short_address}</span></div>
            </div>
        </div>
    )
}

const RestaurantsList = () => {
    return (
        <div className="restaurant-list">
            {
                restaurantsList.map((restaurant) => {
                    return <Restaurants key={restaurant.id} {...restaurant} />
                })
            }
        </div>
    )
}

const AppRoot = () => {
    return (
        <div>
            <Header />
            <Banner />
            <RestaurantsList />
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppRoot />);