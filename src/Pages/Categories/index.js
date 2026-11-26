import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import { Sidebar as PrimeSidebar } from "primereact/sidebar";
import { Button as PrimeButton } from "primereact/button";
import CategorySidebar from "../../Components/CategorySidebar";
import ProductGrid from "../../Components/ProductGrid";
import "../../assets/styles/category.css";
import { useLocation } from "react-router-dom";

const Categories = () => {
  const location = useLocation();

  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const [selectedCategoryName, setSelectedCategoryName] = useState("")
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);

  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  useEffect(() => {
    if (location.state?.categoryId) {
      setSelectedCategoryId(location.state.categoryId);
      setSelectedCategoryName(location.state.categoryName);
    }
  }, [location.state])

  return (
    <Container className="categories-wrapper my-4">
      <Row>
        {/* DESKTOP SIDEBAR */}
        <Col lg={3} md={4} className="d-none d-xl-block">
          <CategorySidebar
            selectedCategoryId={selectedCategoryId}
            setSelectedCategoryId={setSelectedCategoryId}
            setSelectedCategoryName={setSelectedCategoryName}
            selectedSubCategoryId={selectedSubCategoryId}
            setSelectedSubCategoryId={setSelectedSubCategoryId}
          />
        </Col>

        {/* MOBILE FILTER BUTTON */}
        <div className="d-xl-none mb-3">
          <Button
            variant="outline-success"
            onClick={() => setShowMobileSidebar(true)}
          >
            <i className="pi pi-filter me-2"></i>
            Filters
          </Button>
        </div>

        {/* PRODUCTS */}
        <Col xl={9} lg={12}>
          <ProductGrid
            selectedCategoryId={selectedCategoryId}
            selectedCategoryName={selectedCategoryName}
            selectedSubCategoryId={selectedSubCategoryId}
          />
        </Col>
      </Row>

      {/* MOBILE SIDEBAR */}
      <PrimeSidebar
        visible={showMobileSidebar}
        onHide={() => setShowMobileSidebar(false)}
        position="left"
        className="mobile-sidebar"
        content={({ closeIconRef, hide }) => (
          <div className="overflow-scroll position-relative">
            <div className="d-flex justify-content-end px-4 py-3 position-absolute top-0 end-0">
              <PrimeButton
                type="button"
                ref={closeIconRef}
                onClick={(e) => hide(e)}
                icon="pi pi-times"
                className="px-2 py-1 w-auto shadow-none rounded-circle fs-sm"
              ></PrimeButton>
            </div>
            <CategorySidebar
              selectedCategoryId={selectedCategoryId}
              setSelectedCategoryId={setSelectedCategoryId}
              setSelectedCategoryName={setSelectedCategoryName}
              selectedSubCategoryId={selectedSubCategoryId}
              setSelectedSubCategoryId={setSelectedSubCategoryId}
            />
          </div>
        )}
      ></PrimeSidebar>
    </Container>
  );
};

export default Categories;
