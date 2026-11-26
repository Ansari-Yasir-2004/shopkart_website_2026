import React, { useState } from "react";
import { Navbar, Nav, Container, Button, NavDropdown } from "react-bootstrap";
import "primeicons/primeicons.css";
import "../assets/styles/header.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../ReduxManager/action";
import Cart from "./Cart";
import UserAddressModal from "./UserAdressesModal";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAuth = useSelector((state) => state.isAuth);
  const currentUser = useSelector((state) => state.currentUser);
  const cartCount = useSelector((state) => state.cartCount) || 0;

  const [expanded, setExpanded] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showAddressModal, setShowAddressModal] = useState(false);

  const handleNavClick = () => {
    setExpanded(false);
  };

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <>
      <Navbar
        expand="lg"
        sticky="top"
        expanded={expanded}
        className="shop-header"
      >
        <Container>
          {/* Logo */}
          <Navbar.Brand
            href="/"
            className="logo d-flex align-items-center gap-2 text-white"
          >
            <i className="pi pi-shopping-cart logo-icon"></i>
            <span>ShopKart</span>
          </Navbar.Brand>

          <Navbar.Toggle onClick={() => setExpanded(!expanded)} />

          <Navbar.Collapse>
            {/* MENU */}
            <Nav className="ms-auto menu align-items-center">
              <Nav.Link as={NavLink} to={"/"} onClick={handleNavClick}>
                Home
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to={"/categories"}
                onClick={handleNavClick}
              >
                Categories
              </Nav.Link>
              <Nav.Link as={NavLink} to={"/about-us"} onClick={handleNavClick}>
                About Us
              </Nav.Link>
              <Nav.Link
                as={NavLink}
                to={"/contact-us"}
                onClick={handleNavClick}
              >
                Contact Us
              </Nav.Link>

              {/*  CART BUTTON */}
              <Button
                variant="outline-light"
                onClick={() => {
                  setShowCart(true);
                  handleNavClick();
                }}
                className="position-relative mt-2 mt-md-0"
              >
                <i className="pi pi-shopping-cart"></i>

                {/*  COUNT BADGE */}
                {cartCount > 0 && isAuth && (
                  <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle border ">
                    {cartCount}
                  </span>
                )}
              </Button>

              {isAuth ? (
                <NavDropdown
                  id="user-dropdown"
                  title={
                    <span className="d-flex align-items-center gap-2 text-white">
                      <i className="pi pi-user"></i>
                      <span className="d-none d-md-inline">
                        {currentUser?.name || "User"}
                      </span>
                      <i className="pi pi-angle-down"></i>
                    </span>
                  }
                  align="end"
                  className="user-dropdown-main"
                >
                  {/* USER INFO */}
                  <NavDropdown.Item className="user-info-item">
                    <div className="d-flex align-items-center gap-2">
                      <div
                        className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                        style={{ width: "40px", height: "40px" }}
                      >
                        <i className="pi pi-user text-dark"></i>
                      </div>

                      <div>
                        <p className="mb-0 fw-semibold text-black">
                          {currentUser?.name}
                        </p>
                        <span className="text-muted small">
                          {currentUser?.email}
                        </span>
                      </div>
                    </div>
                  </NavDropdown.Item>

                  {/* EDIT PROFILE */}
                  <NavDropdown.Item>
                    <div className="d-flex align-items-center gap-2 text-muted">
                      <i className="pi pi-user-edit"></i>
                      <p className="mb-0">Edit Profile</p>
                    </div>
                  </NavDropdown.Item>
                  <NavDropdown.Item
                    onClick={() => {
                      navigate("/my-orders");
                      handleNavClick();
                    }}
                  >
                    <div className="d-flex align-items-center gap-2 text-muted">
                      <i className="pi pi-shopping-bag"></i>
                      <p className="mb-0">My Orders</p>
                    </div>
                  </NavDropdown.Item>

                  <NavDropdown.Item
                    onClick={() => {
                      setShowAddressModal(true);
                      handleNavClick();
                    }}
                  >
                    <div className="d-flex align-items-center gap-2 text-muted">
                      <i className="pi pi-map-marker"></i>
                      <p className="mb-0">Manage Address</p>
                    </div>
                  </NavDropdown.Item>

                  {/* LOGOUT */}
                  <NavDropdown.Item onClick={handleLogout}>
                    <div className="d-flex align-items-center gap-2">
                      <i className="pi pi-sign-out text-danger"></i>
                      <p className="mb-0 text-danger">Logout</p>
                    </div>
                  </NavDropdown.Item>
                </NavDropdown>
              ) : (
                <Nav.Link as={NavLink} to={"/login"} onClick={handleNavClick}>
                  Login
                </Nav.Link>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/*  SIDE CART (OFFCANVAS) */}
      <Cart showCart={showCart} setShowCart={setShowCart} />
      <UserAddressModal
        show={showAddressModal}
        handleClose={() => setShowAddressModal(false)}
      />
    </>
  );
};

export default Header;
