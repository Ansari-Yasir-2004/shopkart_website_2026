import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "../assets/styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="gy-4">
          {/* ABOUT */}

          <Col lg={3} md={6}>
            <h5 className="footer-title">About Us</h5>

            <ul className="footer-links">
              <li>Who We Are</li>

              <li>Our Story</li>
            </ul>
          </Col>

          {/* CUSTOMER SERVICE */}

          <Col lg={3} md={6}>
            <h5 className="footer-title">Customer Service</h5>

            <ul className="footer-links">
              <li>FAQ</li>

              <li>Contact Support</li>
            </ul>
          </Col>

          {/* SOCIAL */}

          <Col lg={3} md={6}>
            <h5 className="footer-title">Follow Us</h5>

            <div className="footer-social">
              <i className="pi pi-facebook"></i>

              <i className="pi pi-instagram"></i>

              <i className="pi pi-twitter"></i>
            </div>
          </Col>

          {/* CONTACT */}

          <Col lg={3} md={6}>
            <h5 className="footer-title">Contact Us</h5>

            <p className="footer-contact">
              <i className="pi pi-phone"></i>
              +91 9876543210
            </p>

            <p className="footer-contact">
              <i className="pi pi-envelope"></i>
              info@shopkart.com
            </p>
          </Col>
        </Row>
      </Container>

      {/* COPYRIGHT */}

      <div className="footer-bottom">
        <p className="mb-0">Copyright © 2019 Shopkart. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
