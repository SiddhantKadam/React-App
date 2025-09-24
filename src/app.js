import ReactDOM from "react-dom/client";
import Header from "./components/Header.js";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import About from "./components/About.js";
import Banner from "./components/Banner.js";
import Restaurants from "./components/Restaurants.js";
import { useEffect, useState } from "react";
import { Code } from 'react-content-loader'


const AppRoot = () => {
    const [showLoader, setLoader] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoader(false);
        }, 1000);
    }, []);

    return (
        <>
            <Header />
            {showLoader ?
                <Code />
                : <div>
                    <Outlet />
                </div>}
        </>
    )
}

const Home = () => {
    return (
        <div>
            <Banner />
            <Restaurants />
        </div>
    )
}

const routes = createBrowserRouter([
    {
        path: "/",
        element: <AppRoot />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            }
        ]
    }

])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={routes} />);