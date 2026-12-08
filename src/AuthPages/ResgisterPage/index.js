import React, { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import { FaUser, FaEnvelope, FaPhone, FaLocationArrow, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { axiosInstance } from "../../axios";
import Swal from "sweetalert2";
import "../../assets/styles/loginPage.css";

const RegisterPage = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  // const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const nameRegex = /^[A-Za-z ]{3,}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const mobileRegex = /^[0-9]{10}$/;
  const passwordRegex = /^.{6,}$/;

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!nameRegex.test(name)) {
      return Swal.fire("Invalid Name", "Enter valid name", "warning");
    }

    if (!emailRegex.test(email)) {
      return Swal.fire("Invalid Email", "Enter valid email", "warning");
    }

    if (!mobileRegex.test(number)) {
      return Swal.fire("Invalid Number", "Enter valid 10 digit number", "warning");
    }

    if (!passwordRegex.test(password)) {
      return Swal.fire("Weak Password", "Minimum 6 characters required", "warning");
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post("/registerUsers", {
        name,
        email,
        number,
        password,
        // address,
      });

      console.log("register res =>", res);

      if (res?.data?.status === 1) {
        await Swal.fire({
          icon: "success",
          title: "Registration Successful",
          text: res?.data?.message || "Account created successfully",
          showCancelButton: true,
          confirmButtonText: "Login Now",
          cancelButtonText: "Go to home",
        }).then((result) => {
          if (result.isConfirmed) {
            navigate("/login");
          } else {
            navigate("/");
          }
        });

        setName("");
        setEmail("");
        setNumber("");
        setPassword("");
        // setAddress("");
      } else {
        Swal.fire({
          icon: "error",
          title: "Registration Failed",
          text:
            res?.data?.message?.message ||
            res?.data?.message ||
            res?.data?.error ||
            "Something went wrong",
        });
      }

    } catch (error) {
      console.log("register error =>", error);

      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text:
          error?.response?.data?.message ||
          error?.response?.data?.error ||
          "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <Container className="d-flex justify-content-center align-items-center px-3 py-5">
        <Card className="login-card p-3 p-md-4 w-100">
          <h4 className="text-center mb-4">Register</h4>

          <Form onSubmit={handleRegister}>

            {/* Name */}
            <div className="input-box mb-3">
              <FaUser className="icon" />
              <Form.Control
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoFocus
              />
            </div>

            {/* Email */}
            <div className="input-box mb-3">
              <FaEnvelope className="icon" />
              <Form.Control
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* Mobile */}
            <div className="input-box mb-3">
              <FaPhone className="icon" />
              <Form.Control
                type="text"
                placeholder="Enter mobile number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
              />
            </div>

            {/* Password */}
            <div className="input-box mb-3">
              <FaLock className="icon" />
              <Form.Control
                type={show ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {show && show ?
                <FaEyeSlash className="eye" onClick={() => setShow(!show)} /> :
                <FaEye className="eye" onClick={() => setShow(!show)} />
              }
            </div>

            {/* Address */}
            {/* <div className="input-box mb-3">
              <FaLocationArrow className="icon" />
              <Form.Control
                className="mb-3"
                type="text"
                placeholder="Enter address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div> */}

            <Button
              type="submit"
              className="login-btn w-100"
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </Button>

            <div className="text-center mt-3">
              Already have an account?{" "}
              <span
                className="text-decoration-none"
                style={{ color: "#2e5f5b", cursor: "pointer" }}
                onClick={() => navigate("/login")}
              >
                Login
              </span>
            </div>

          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default RegisterPage;