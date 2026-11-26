// import React from "react";
// import { Container, Row, Col } from "react-bootstrap";
// import "../../assets/styles/aboutUs.css";

// const AboutUs = () => {
//   return (
//     <Container className="py-5">
//       {/* PAGE TITLE */}

//       <div className="text-center mb-5">
//         <h2 className="fw-bold">About ShopKart</h2>
//         <p className="text-muted">
//           Your one stop destination for the latest electronics, fashion and
//           lifestyle products.
//         </p>
//       </div>

//       {/* ABOUT SECTION */}

//       <Row className="align-items-center g-4 mb-5">
//         <Col md={6}>
//           <img
//             src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d"
//             alt="about"
//             className="img-fluid rounded about-img"
//           />
//         </Col>

//         <Col md={6}>
//           <h4 className="fw-semibold mb-3">Who We Are</h4>

//           <p>
//             ShopKart is an online marketplace designed to provide customers with
//             a seamless shopping experience. We offer a wide range of products
//             including electronics, fashion, home decor and more.
//           </p>

//           <p>
//             Our goal is to make online shopping simple, fast and reliable. With
//             secure payments, fast delivery and quality products, we aim to
//             provide the best shopping experience.
//           </p>
//         </Col>
//       </Row>

//       {/* FEATURES */}

//       <Row className="text-center g-4">
//         <Col md={4}>
//           <div className="about-card">
//             <i className="pi pi-truck about-icon"></i>

//             <h5>Fast Delivery</h5>

//             <p className="text-muted">
//               Get your orders delivered quickly with our trusted delivery
//               partners.
//             </p>
//           </div>
//         </Col>

//         <Col md={4}>
//           <div className="about-card">
//             <i className="pi pi-shield about-icon"></i>

//             <h5>Secure Payments</h5>

//             <p className="text-muted">
//               Your transactions are protected with industry-standard security.
//             </p>
//           </div>
//         </Col>

//         <Col md={4}>
//           <div className="about-card">
//             <i className="pi pi-thumbs-up about-icon"></i>

//             <h5>Quality Products</h5>

//             <p className="text-muted">
//               We ensure every product meets our quality standards.
//             </p>
//           </div>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default AboutUs;


import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "primeicons/primeicons.css";
import shopping from "../../assets/images/jpg/shopping-delivery.jpg"


const AboutUs = () => {
  return (
    <div className="bg-light">

      {/* MAIN SECTION */}
      <Container className="bg-white p-4 rounded shadow-sm">
        <h3 className="fw-bold mb-2">About Us</h3>
        <hr />

        <Row className="align-items-center g-4">

          {/* LEFT TEXT */}
          <Col lg={6} xs={12}>
            <h4 className="fw-bold mb-4">
              Who We Are & Our Mission
            </h4>

            <p className="text-muted">
              Welcome to ShopKart! We are dedicated to providing high-quality
              products and exceptional customer service. Our mission is to make
              online shopping easy, enjoyable, and accessible for everyone.
            </p>
          </Col>

          {/* RIGHT IMAGE */}
          <Col lg={6} xs={12} className="text-center">
            <img
              src={shopping}
              alt="about"
              className="img-fluid"
              style={{ maxHeight: "250px" }}
            />
          </Col>
        </Row>

        {/* STORY */}
        <div className="mt-3">
          <h4 className="fw-bold mb-2">Our Story</h4>

          <p className="text-muted">
            Founded in 2019, ShopKart was created with the goal of
            revolutionizing the ecommerce experience. We started as a small
            team with a big vision: to offer a wide range of products at great
            prices while providing top-notch customer service.
          </p>

          <p className="text-muted">
            Today, we have grown into a trusted online shopping destination
            serving thousands of satisfied customers across the country.
          </p>
        </div>

        {/* FEATURES */}
        <div className="mt-5">
          <h4 className="fw-bold mb-4">Why Choose Us?</h4>

          <Row className="g-3">

            {/* CARD 1 */}
            <Col md={6} lg={3}>
              <div className="p-3 bg-secondary bg-opacity-10 rounded text-center h-100">
                <i className="pi pi-check-circle text-success fs-2 mb-2"></i>
                <h6 className="fw-semibold">Quality Products</h6>
                <small className="text-muted">
                  Carefully selected products with high quality.
                </small>
              </div>
            </Col>

            {/* CARD 2 */}
            <Col md={6} lg={3}>
              <div className="p-3 bg-secondary bg-opacity-10 rounded text-center h-100">
                <i className="pi pi-wallet text-success fs-2 mb-2"></i>
                <h6 className="fw-semibold">Affordable Prices</h6>
                <small className="text-muted">
                  Best prices with great value for money.
                </small>
              </div>
            </Col>

            {/* CARD 3 */}
            <Col md={6} lg={3}>
              <div className="p-3 bg-secondary bg-opacity-10 rounded text-center h-100">
                <i className="pi pi-headphones text-success fs-2 mb-2"></i>
                <h6 className="fw-semibold">Customer Support</h6>
                <small className="text-muted">
                  Friendly and responsive support team.
                </small>
              </div>
            </Col>

            {/* CARD 4 */}
            <Col md={6} lg={3}>
              <div className="p-3 bg-secondary bg-opacity-10 rounded text-center h-100">
                <i className="pi pi-shield text-success fs-2 mb-2"></i>
                <h6 className="fw-semibold">Secure Shopping</h6>
                <small className="text-muted">
                  Your data is safe and protected.
                </small>
              </div>
            </Col>

          </Row>
        </div>

      </Container>
    </div>
  );
};

export default AboutUs;