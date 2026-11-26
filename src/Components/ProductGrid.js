import React, { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import Select from "react-select";
import { Paginator } from "primereact/paginator";
import ProductCard from "./ProductCard";
import { axiosInstance } from "../axios";

const ProductGrid = ({ selectedCategoryId, selectedCategoryName, selectedSubCategoryId }) => {
  const [products, setProducts] = useState([]);
  const [productLoading, setProductLoading] = useState(true);

  const sortOptions = [
    { value: "newest", label: "Newest" },
    { value: "priceLow", label: "Price: Low → High" },
    { value: "priceHigh", label: "Price: High → Low" },
  ];

  const getProductsByCategoryAndSubCategoryId = async () => {
    try {
      if (!selectedCategoryId) return;

      setProductLoading(true);

      const res = await axiosInstance.get(`/getProductsByCategoryAndSubCategoryId?category_id=${selectedCategoryId}&sub_category_id=${selectedSubCategoryId}`);
      console.log("products res =>", res);

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setProducts(res.data.data);
      } else {
        setProducts([]);
      }
    } catch (error) {
      console.log("products error =>", error);
      setProducts([]);
    } finally {
      setProductLoading(false);
    }
  }

  useEffect(() => {
    getProductsByCategoryAndSubCategoryId();
    // eslint-disable-next-line
  }, [selectedCategoryId, selectedSubCategoryId])

  console.log("products =>", products)

  if (!selectedCategoryName) {
    return (
      <div className="empty-state">
        <h4>Select a category</h4>
        <p>Please select a category from sidebar</p>
      </div>
    );
  }

  return (
    <div className="px-xl-3">
      {/* HEADER */}
      <div className="product-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-end gap-2 mb-3">
        <div>
          <h2 className="category-title">{selectedCategoryName}</h2>

          <p className="product-count mb-0">
            Showing 1 – {products.length} of {products.length} {selectedCategoryName}
          </p>
        </div>

        <div style={{ width: "220px" }}>
          <Select
            options={sortOptions}
            placeholder="Sort By : Newest"
            defaultValue={sortOptions[0]}
          />
        </div>
      </div>

      {/* CATEGORY CARD */}
      <div className="category-card bg-white rounded-3 p-3 d-flex align-items-center gap-2 mb-3">
        <i className="pi pi-mobile"></i>

        <span className="fs-5 fw-bold">{selectedCategoryName}</span>
      </div>

      {/* PRODUCT GRID */}
      <Row>
        {productLoading ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
            <div className="spinner-border text-black"></div>
            <span className="text-black fs-5 fw-bold ms-2 fst-italic">Loading...</span>
          </div>
        ) : products && products?.length > 0 ? (
          products.map((product) => (
            <Col lg={4} md={6} sm={12} key={product.id} className="mb-4">
              <ProductCard product={product} />
            </Col>
          ))
        ) : (
          <div className="empty-state">
            <h5>Product Not Available</h5>
          </div>
        )}
      </Row>

      {/* PAGINATION */}

      <div className="mt-5">
        <Paginator rows={6} totalRecords={products.length} />
      </div>
    </div>
  );
};

export default ProductGrid;
