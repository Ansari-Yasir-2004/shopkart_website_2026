import React, { useState } from "react";
import { Container, Card, Form, Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { loginUser, logoutUser } from "../../ReduxManager/action";
import { FaLock, FaEye, FaEyeSlash, FaPhone } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../axios";
import Swal from "sweetalert2";
import "../../assets/styles/loginPage.css";
import { jwtDecode } from 'jwt-decode'

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const mobileRegex = /^[0-9]{10}$/;
  const passwordRegex = /^.{6,}$/;

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!mobileRegex.test(number)) {
      return Swal.fire({
        icon: "warning",
        title: "Invalid Number",
        text: "Enter valid 10 digit mobile number",
      });
    }

    if (!passwordRegex.test(password)) {
      return Swal.fire({
        icon: "warning",
        title: "Password",
        text: "Password is required.",
      });
    }

    try {
      setLoading(true);

      const res = await axiosInstance.post("/loginUsers", {
        number,
        password,
      });

      console.log("login res =>", res);

      const data = res?.data;

      if (data?.token) {
        const token = data.token;
        const decode = jwtDecode(token);
        const currentTime = Date.now() / 1000;

        if (decode.exp < currentTime) {
          dispatch(logoutUser())
          return;
        }

        dispatch(
          loginUser({
            token: data.token,
            user_id: data.user_id,
          })
        );

        Swal.fire({
          icon: "success",
          title: "Login Successful",
          text: data.message,
          timer: 1500,
          showConfirmButton: false,
        });

        navigate('/');
      } else {
        throw new Error("Invalid response");
      }
    } catch (error) {
      console.log("login error =>", error);

      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text:
          error?.response?.data?.message ||
          "Something went wrong. Please try again",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <Container className="d-flex justify-content-center align-items-center px-3 py-5">
        <Card className="login-card p-3 p-md-4 w-100">
          <h4 className="text-center mb-4">Login</h4>

          <Form onSubmit={handleLogin}>
            {/* Mobile */}
            <div className="input-box mb-3">
              <FaPhone className="icon" />
              <Form.Control
                type="text"
                placeholder="Enter mobile number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                autoFocus
              />
            </div>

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

            <Button
              type="submit"
              className="login-btn w-100"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            <div className="text-center mt-3">
              Don't have an account?{" "}
              <Link to="/register" className="text-decoration-none" style={{ color: "#2e5f5b", fontWeight: "500" }}>
                Register
              </Link>
            </div>

            <div className="text-center mt-2 forgot">
              Forgot password?
            </div>
          </Form>
        </Card>
      </Container>
    </div>
  );
};

export default LoginPage;