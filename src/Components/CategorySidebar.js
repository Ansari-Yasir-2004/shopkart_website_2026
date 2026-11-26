import React, { useEffect, useState } from "react";
import { Accordion, Form } from "react-bootstrap";
import { filters } from "../data";
import { axiosInstance } from "../axios";
import "../assets/styles/sidebar.css";

const CategorySidebar = ({
  selectedCategoryId,
  setSelectedCategoryId,
  selectedSubCategoryId,
  setSelectedSubCategoryId,
  setSelectedCategoryName,
}) => {
  const [categories, setCategories] = useState([])
  const [categoryLoading, setCategoryLoading] = useState(true)

  const getAllActiveCategories = async () => {
    try {
      setCategoryLoading(true);

      const res = await axiosInstance.get("getAllActiveCategories")
      console.log("categories res =>", res)

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setCategories(res.data.data)
      } else {
        setCategories([])
      }
    } catch (error) {
      console.log("categories error =>", error)
      setCategories([])
    } finally {
      setCategoryLoading(false);
    }
  }

  useEffect(() => {
    getAllActiveCategories();
  }, [])

  console.log("categories =>", categories)

  return (
    <div className="sidebar shadow-sm">
      <h4 className="sidebar-title mb-3">Categories</h4>

      {/* Categories Accordion */}
      <Accordion
        className="category-accordion mb-3"
        activeKey={categories.findIndex((cat) => cat?.id === selectedCategoryId)?.toString()}
      >
        {categoryLoading ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
            <div className="spinner-border text-black"></div>
            <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
          </div>
        ) : categories && categories?.length > 0 ? (
          categories.map((cat, index) => (
            <Accordion.Item eventKey={index.toString()} key={cat?.id}>
              <Accordion.Header
                onClick={() => {
                  setSelectedCategoryId(cat?.id);
                  setSelectedCategoryName(cat?.name)
                  setSelectedSubCategoryId(null);
                }}
              >
                <i className={`${cat?.icon} me-2`} />
                {cat?.name}
              </Accordion.Header>

              <Accordion.Body>
                {cat?.sub_categories && cat?.sub_categories.length > 0 ? (
                  cat.sub_categories.map((sub) => (
                    <div
                      key={sub?.sub_cat_id}
                      className={`subcategory ${selectedSubCategoryId === sub?.sub_cat_id ? "active-sub" : ""}`}
                      onClick={() => {
                        setSelectedSubCategoryId(sub?.sub_cat_id);
                        setSelectedCategoryId(cat?.id);
                      }}
                    >
                      {sub?.sub_cat_name}
                    </div>
                  ))
                ) : (
                  <p className="text-center w-100">No Sub Categories Found</p>
                )}
              </Accordion.Body>
            </Accordion.Item>
          ))
        ) : (
          <p className="text-center w-100">No Categories Found</p>
        )}
      </Accordion>

      {/* FILTERS */}
      <h4 className="sidebar-title mb-3">Filters</h4>

      <Accordion
        className="filter-accordion mt-3"
        defaultActiveKey={["0", "1", "2"]}
        alwaysOpen
      >
        {/* MODELS */}

        <Accordion.Item eventKey="0">
          <Accordion.Header>Models</Accordion.Header>
          <Accordion.Body>
            {filters.models.map((item, i) => (
              <Form.Check key={i} id={item} label={item} />
            ))}
          </Accordion.Body>
        </Accordion.Item>

        {/* PRICE */}

        <Accordion.Item eventKey="1">
          <Accordion.Header>Price Range</Accordion.Header>
          <Accordion.Body>
            {filters.priceRange.map((item, i) => (
              <Form.Check key={i} id={item} label={item} />
            ))}
          </Accordion.Body>
        </Accordion.Item>

        {/* STORAGE */}

        <Accordion.Item eventKey="2">
          <Accordion.Header>Storage</Accordion.Header>
          <Accordion.Body>
            {filters.storage.map((item, i) => (
              <Form.Check key={i} id={item} label={item} />
            ))}
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      <button className="clear-btn">Clear Filters</button>
    </div>
  );
};

export default CategorySidebar;
