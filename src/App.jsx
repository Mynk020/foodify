import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Components/Home";
import Restaurant from "./Components/Restaurant";
import RestaurantMenu from "./Components/RestaurantMenu";
import SearchFood from "./Components/SearchFood";
import SecondaryHome from "./Components/SecondaryHome";
import Checkout from "./Components/Checkout";
import { Provider } from "react-redux";
import { store } from "./Stored/stores";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* 👇 This is a parent route */}
          <Route path="/" element={<SecondaryHome />}>
            <Route path="restaurant" element={<Restaurant />} />
            <Route path="city/delhi/:id" element={<RestaurantMenu />} />
            <Route path="city/delhi/:id/search" element={<SearchFood />} />
          </Route>

          <Route path="/Checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
