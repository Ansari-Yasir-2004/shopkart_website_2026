import React, { useEffect, useState } from "react";
import { Container, Row, Col, Carousel, Table, Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import "../../assets/styles/productDetail.css";
import { FaWhatsapp } from "react-icons/fa";
import AddToCartButton from "../../Components/AddToCartBtn";
import { authAxiosInstance, axiosInstance } from "../../axios";
import DefaultImage from "../../assets/images/png/no_image_available.png";
import Swal from "sweetalert2";
import { refreshCart } from "../../ReduxManager/action";
import { useDispatch, useSelector } from "react-redux";

const ProductDetail = () => {
  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const isAuth = useSelector((state) => state.isAuth);

  const [product, setProduct] = useState(null);
  const [productLoading, setProductLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [relatedProductsLoading, setRelatedProductsLoading] = useState(true);
  const user_address_id = useSelector(
    (state) => state.currentUser?.user_address_id,
  );
  const [index, setIndex] = useState(0);
  const saving = product?.original_price - product?.discount_price;
  const savingPercent = Math.round((saving / product?.original_price) * 100);

  const getProductsById = async () => {
    try {
      if (!id) return;

      setProductLoading(true);

      const res = await axiosInstance.get(`/getProductsById/${id}`);
      console.log("product res =>", res);

      if (res?.data?.data) {
        setProduct(res.data.data);
      } else {
        setProduct(null);
      }
    } catch (error) {
      console.log("product error", error);
      setProduct(null);
    } finally {
      setProductLoading(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuth) {
      await Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to add items to cart",
        showCancelButton: true,
        confirmButtonText: "Login",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
      return;
    }

    if (product?.out_of_stock) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: "This product is currently unavailable",
      });
      return;
    }
    try {
      setLoading(true);

      if (!product?.id) {
        setLoading(false);
        Swal.fire("Error", "Product not loaded", "error");
        return;
      }
      if (!user_address_id) {
        setLoading(false);
        return Swal.fire("Address Missing", "Please select address", "warning");
      }

      const res = await authAxiosInstance.post("/createOrder", {
        product_id: product.id,
        quantity: quantity,
        user_address_id: user_address_id,
      });

      if (res?.data?.status === 1) {
        dispatch(refreshCart(Date.now()));
        Swal.fire({
          icon: "success",
          title: res?.data?.message || "Order Placed",
          timer: 1200,
          showConfirmButton: false,
        });
        setQuantity(1);
      }
    } catch (error) {
      Swal.fire(
        "Error",
        error?.response?.data?.message || "Something went wrong",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuantity = (type) => {
    setQuantity((prev) => {
      if (type === "inc") {
        if (prev >= 10) {
          Swal.fire("Limit Reached", "Max 10 quantity allowed", "info");
          return prev;
        }
        return prev + 1;
      }

      if (type === "dec") {
        return Math.max(1, prev - 1);
      }

      return prev;
    });
  };

  const getProductsByCategoryId = async () => {
    try {
      if (!product.category_id) return;

      setRelatedProductsLoading(true);

      const res = await axiosInstance.get(
        `/getProductsByCategoryId/${product.category_id}`,
      );
      console.log("relatedProducts res =>", res);

      if (res?.data?.data) {
        setRelatedProducts(res.data.data);
      } else {
        setRelatedProducts(null);
      }
    } catch (error) {
      console.log("product error", error);
      setRelatedProducts(null);
    } finally {
      setRelatedProductsLoading(false);
    }
  };

  useEffect(() => {
    getProductsById();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    getProductsByCategoryId();
    // eslint-disable-next-line
  }, [product]);

  console.log("product =>", product);
  console.log("relatedProducts =>", relatedProducts);

  const handleWhatsAppClick = (product) => {
    const phoneNumber = "919067864617";
    const message = `Hello, I am interested in this product: Name: ${product.name} Price: ₹${product.price} Please share more details.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="product-detail-wrapper">
      <Container className="py-4 mt-4">
        {productLoading ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
            <div className="spinner-border text-black"></div>
            <span className="text-black fs-5 fw-bold ms-2 fst-italic">
              Loading...
            </span>
          </div>
        ) : product ? (
          <Row className="g-4">
            {/* IMAGE GALLERY */}
            <Col lg={3}>
              <div className="border rounded p-3 bg-white">
                {product?.images && product.images.length > 0 ? (
                  <Carousel
                    activeIndex={index}
                    onSelect={(selected) => setIndex(selected)}
                    interval={null}
                    indicators={false}
                  >
                    {product.images.map((img, i) => (
                      <Carousel.Item key={i}>
                        <img
                          className="w-100 product-main-img"
                          src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${img.image_id}`}
                          alt={product.name}
                          onError={(e) => (e.target.src = DefaultImage)}
                        />
                      </Carousel.Item>
                    ))}
                  </Carousel>
                ) : (
                  <img
                    className="w-100 product-main-img"
                    src={DefaultImage}
                    alt="default"
                  />
                )}

                {/* THUMBNAILS */}
                {product?.images && (
                  // <div className="d-flex gap-2 mt-3">
                  <div className="d-flex gap-2 mt-3 overflow-auto thumbnail-scroll">
                    {product?.images.map((img, i) => (
                      <img
                        key={i}
                        src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${img.image_id}`}
                        alt={product.name}
                        onError={(e) => (e.target.src = DefaultImage)}
                        className={`thumb-img ${index === i ? "active-thumb" : ""}`}
                        onClick={() => setIndex(i)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </Col>

            {/* RIGHT SIDE */}
            <Col lg={9}>
              <Row className="g-4">
                {/* PRODUCT INFO */}
                <Col md={8} className="position-relative">
                  {/* TITLE */}
                  <h2 className="fw-bold mb-1">{product?.name}</h2>

                  {/* BRAND / CATEGORY */}
                  <p className="text-muted mb-2 small">
                    {product?.brand_name} • {product?.category_name} •{" "}
                    {product?.sub_category_name}
                  </p>

                  {/* PRICE BLOCK */}
                  <div className="d-flex align-items-center flex-wrap gap-2 mb-2">
                    <h3 className="text-success fw-bold mb-0">
                      ₹ {product?.discount_price}
                    </h3>

                    <span className="text-muted text-decoration-line-through">
                      ₹ {product?.original_price}
                    </span>

                    {/* DISCOUNT BADGE */}
                    {saving > 0 && (
                      <span className="badge bg-danger position-absolute top-0 end-0 translate-middle-x">
                        {savingPercent}% OFF
                      </span>
                    )}
                  </div>

                  {/* SAVING */}
                  {saving > 0 && (
                    <p className="text-success fw-semibold mb-2">
                      You save ₹ {saving}
                    </p>
                  )}

                  {/* STOCK */}
                  <p
                    className={`fw-semibold mb-3 badge h6 ${product?.out_of_stock ? " text-bg-danger" : "text-bg-success"}`}
                  >
                    {product?.out_of_stock ? "Out of Stock" : "In Stock"}
                  </p>

                  {/* 🔥 QUANTITY SELECTOR */}
                  {!product?.out_of_stock && (
                    <div className="d-flex align-items-center gap-2 mb-3">
                      <span className="fw-semibold small">Qty:</span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleQuantity("dec")}
                      >
                        -
                      </button>

                      <span className="fw-bold px-2">{quantity}</span>

                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleQuantity("inc")}
                      >
                        +
                      </button>
                    </div>
                  )}

                  {/* SHORT HIGHLIGHTS (specs se top 2) */}
                  {/* <ul className="ps-3 mb-0">
                    {product?.specifications?.slice(0, 2).map((spec) => (
                      <li key={spec.id} className="small text-muted">
                        <b>{spec.name}:</b> {spec.value}
                      </li>
                    ))}
                  </ul> */}
                </Col>

                {/* WHATSAPP CARD */}
                <Col md={4} className="d-flex align-items-end">
                  <div className="border rounded p-3 bg-light text-center">
                    <button
                      className="btn btn-success w-100 mb-3 mt-3"
                      onClick={handleBuyNow}
                      disabled={loading}
                    >
                      {loading ? "Processing..." : "Buy Now"}
                    </button>
                    <AddToCartButton product={product} />
                    <button
                      className="btn btn-success w-100 mb-3 mt-3"
                      onClick={() => handleWhatsAppClick(product)}
                    >
                      <i className="pi pi-whatsapp me-2"></i>
                      Enquire on WhatsApp
                    </button>

                    <p className="small text-muted mb-0">
                      Have questions about this product? Click{" "}
                      <b>Enquire on WhatsApp</b> to contact us instantly!
                    </p>
                  </div>
                </Col>

                {/* SPECIFICATIONS */}
                <Col xs={12}>
                  <h4 className="mt-3">Specifications</h4>
                  <hr className="mb-0" />

                  <Table bordered responsive className="mt-3">
                    <tbody>
                      {product?.specifications &&
                        product?.specifications.map((spec) => (
                          <tr key={spec?.name}>
                            <th className="bg-light w-25">{spec?.name}</th>
                            <td>{spec?.value}</td>
                          </tr>
                        ))}
                    </tbody>
                  </Table>
                </Col>

                {/* PRODUCT DETAILS */}
                <Col xs={12}>
                  <h4>Product Details</h4>
                  <hr className="mb-0" />

                  {/* <ul className="ps-3">
                    {product.description.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul> */}
                  <div
                    className="mt-3"
                    dangerouslySetInnerHTML={{ __html: product?.description }}
                  ></div>
                </Col>
              </Row>
            </Col>
          </Row>
        ) : (
          <h3 className="text-center mt-5">Product not found</h3>
        )}

        {/* FEATURED PRODUCTS SLIDER */}
        <div className="pt-5">
          <h2 className="fw-bold">Related Products</h2>
          <hr className="mb-0" />

          <div className="horizontal-scroll px-1 py-3">
            {relatedProductsLoading ? (
              <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
                <div className="spinner-border text-black"></div>
                <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
              </div>
            ) : relatedProducts?.length > 0 ? (
              relatedProducts.map((product) => (
                <div className="scroll-item" key={product?.id}>
                  <Card className="related-card p-3 h-100">
                    <Card.Body className="p-0">
                      <Card.Title className="mb-0">{product?.name}</Card.Title>
                      <Card.Text>₹{product?.discount_price}</Card.Text>
                    </Card.Body>
                    <div className="related-card-img w-50 mx-auto h-100 my-2">
                      <Card.Img
                        src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${product.image_id}`}
                        alt={product?.name}
                        onError={(e) => (e.target.src = DefaultImage)}
                        className="related-card-img h-100 object-fit-cover"
                      />
                    </div>
                    <button className="btn btn-success w-100">
                      <FaWhatsapp /> Enquire on WhatsApp
                    </button>
                    <AddToCartButton product={product} />
                  </Card>
                </div>
              ))
            ) : (
              <p className="text-center w-100">No Related Products Found</p>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};

export default ProductDetail;
