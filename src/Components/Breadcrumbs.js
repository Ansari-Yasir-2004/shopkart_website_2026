import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../assets/styles/breadcrumb.css";
import { Container } from "react-bootstrap";

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (location.pathname === "/") return null;

  return (
    <div className="breadcrumb-wrapper">
      <Container className="breadcrumb-container d-flex flex-wrap align-items-center gap-2 py-2 py-md-3">
        <Link to="/" className="breadcrumb-link home-link">
          <i className="pi pi-home me-1"></i> Home
        </Link>

        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join("/")}`;
          const isLast = index === pathnames.length - 1;

          const label = value.charAt(0).toUpperCase() + value.slice(1);

          return (
            <React.Fragment key={to}>
              <i className="pi pi-angle-right breadcrumb-separator"></i>

              {isLast ? (
                <span className="breadcrumb-active">{label}</span>
              ) : (
                <Link to={to} className="breadcrumb-link">
                  {label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </Container>
    </div>
  );
};

export default Breadcrumbs;
