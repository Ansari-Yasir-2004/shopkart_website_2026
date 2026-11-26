import React, { useEffect } from "react";
import { PrimeReactProvider } from "primereact/api";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import Home from "./Pages/Home";
import Categories from "./Pages/Categories";
import ProductDetail from "./Pages/ProductDetail";
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";
import ScrollToTop from "./Components/ScrollToTop";
import LoginPage from "./AuthPages/LoginPage";
import RegisterPage from "./AuthPages/ResgisterPage";
import GetUsersById from "./Components/GetUsersById";
import { authAxiosInstance } from "./axios";
import { useDispatch, useSelector } from "react-redux";
import { setCart } from "./ReduxManager/action";
import MyOrders from "./Pages/MyOrders";

const App = () => {
  const dispatch = useDispatch();
  const isAuth = useSelector((state) => state.isAuth);
  const cartItems = useSelector((state) => state.cartItems);
  const refreshCart = useSelector((state) => state.refreshCart)

  const getCart = async () => {
    try {
      const res = await authAxiosInstance.get("/getCart");
      console.log("cart res =>", res);

      if (res?.data?.data) {
        dispatch(setCart(res.data.data));
      }
    } catch (error) {
      console.log("cart error =>", error);
    }
  };

  useEffect(() => {
    if (isAuth) {
      getCart();
    }
    // eslint-disable-next-line
  }, [isAuth, refreshCart]);

  console.log("cartItems ==> ", cartItems);

  return (
    <PrimeReactProvider>
      <BrowserRouter>
        <ScrollToTop />
        <GetUsersById />
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/product/:id/:slug" element={<ProductDetail />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/my-orders" element={<MyOrders />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PrimeReactProvider>
  );
}

export default App;
