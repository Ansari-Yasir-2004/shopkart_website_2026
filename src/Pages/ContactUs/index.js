// import React from "react";
// import { Container, Row, Col, Form, Button } from "react-bootstrap";
// import "../../assets/styles/contactUs.css";

// const ContactUs = () => {
//   return (
//     <Container className="py-5">
//       {/* TITLE */}

//       <div className="text-center mb-5">
//         <h2 className="fw-bold">Contact Us</h2>
//         <p className="text-muted">
//           Have questions? We'd love to hear from you.
//         </p>
//       </div>

//       <Row className="g-4">
//         {/* CONTACT FORM */}

//         <Col md={7}>
//           <div className="contact-card">
//             <h5 className="mb-3">Send us a message</h5>

//             <Form>
//               <Form.Group className="mb-3">
//                 <Form.Label>Name</Form.Label>
//                 <Form.Control type="text" placeholder="Enter your name" />
//               </Form.Group>

//               <Form.Group className="mb-3">
//                 <Form.Label>Email</Form.Label>
//                 <Form.Control type="email" placeholder="Enter your email" />
//               </Form.Group>

//               <Form.Group className="mb-3">
//                 <Form.Label>Message</Form.Label>
//                 <Form.Control
//                   as="textarea"
//                   rows={4}
//                   placeholder="Write your message..."
//                 />
//               </Form.Group>

//               <Button className="contact-btn">Send Message</Button>
//             </Form>
//           </div>
//         </Col>

//         {/* CONTACT INFO */}

//         <Col md={5}>
//           <div className="contact-info">
//             <h5 className="mb-3">Get in touch</h5>

//             <p>
//               <i className="pi pi-phone me-2"></i>
//               +91 9876543210
//             </p>

//             <p>
//               <i className="pi pi-envelope me-2"></i>
//               support@shopkart.com
//             </p>

//             <p>
//               <i className="pi pi-map-marker me-2"></i>
//               Mumbai, India
//             </p>
//           </div>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default ContactUs;


import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import "primeicons/primeicons.css";

const ContactUs = () => {

  const handleWhatsAppClick = (product) => {
    const phoneNumber = "919067864617";

    const message = `Hello, I want to enquire about your services, Please share more details.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="bg-light py-4">

      <Container>

        {/* HEADER */}
        <h3 className="fw-bold mb-2">Contact Us</h3>
        <p className="text-muted mb-2">
          Get in touch with us
        </p>
        <p className="text-muted mb-2">
          If you have any Questions or assistance, feel free to contact us through the following methods.
        </p>

        <Row className="g-4">

          {/* LEFT SIDE - CONTACT INFO */}
          <Col lg={5} xs={12}>
            <div className="bg-white p-4 rounded shadow-sm h-100">

              <h5 className="fw-bold mb-4">Contact Information</h5>

              {/* PHONE */}
              <div className="d-flex align-items-center mb-3">
                <i className="pi pi-phone me-3 fs-4 text-success"></i>
                <span>+91 9876543210</span>
              </div>

              <hr />

              {/* EMAIL */}
              <div className="d-flex align-items-center mb-3">
                <i className="pi pi-envelope me-3 fs-4 text-success"></i>
                <span>info@shopkart.com</span>
              </div>

              <hr />

              {/* ADDRESS */}
              <div className="d-flex align-items-center mb-4">
                <i className="pi pi-map-marker me-3 fs-4 text-success"></i>
                <span>125 Market Street, Mumbai, India</span>
              </div>

              {/* WHATSAPP BUTTON */}
              <button
                className="btn btn-success w-100"
                onClick={handleWhatsAppClick}
              >
                <i className="pi pi-whatsapp me-2"></i>
                Chat on WhatsApp
              </button>

            </div>
          </Col>

          {/* RIGHT SIDE - FORM */}
          <Col lg={7} xs={12}>
            <div className="bg-white p-4 rounded shadow-sm">

              <h5 className="fw-bold mb-4">Send Us a Message</h5>

              <Form>

                <Form.Group className="mb-3">
                  <Form.Label>Your Name</Form.Label>
                  <Form.Control type="text" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Your Email</Form.Label>
                  <Form.Control type="email" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Subject</Form.Label>
                  <Form.Control type="text" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Message</Form.Label>
                  <Form.Control as="textarea" rows={4} />
                </Form.Group>

                <Button variant="success">
                  Send Message
                </Button>

              </Form>

            </div>
          </Col>

        </Row>

      </Container>
    </div>
  );
};

export default ContactUs;