import React, { useEffect, useState } from "react";
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { FaWhatsapp, FaAngleRight } from "react-icons/fa";
import "../../assets/styles/home.css";
import { Link, useNavigate } from "react-router-dom";
import AddToCartButton from "../../Components/AddToCartBtn";
import { axiosInstance } from "../../axios";
import DefaultImage from '../../assets/images/png/no_image_available.png'

const Home = () => {
  const navigate = useNavigate();

  const [appBanners, setAppBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isFeaturedProducts, setIsFeaturedProducts] = useState([])
  const [isNewArrivalProducts, setIsNewArrivalProducts] = useState([])

  // LOADING STATES
  const [bannerLoading, setBannerLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);
  const [featuredLoading, setFeaturedLoading] = useState(true);
  const [arrivalLoading, setArrivalLoading] = useState(true);

  const getAllAppBanners = async () => {
    try {
      setBannerLoading(true);

      const res = await axiosInstance.get("getActiveAppBanners");
      console.log("app banners res =>", res);

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setAppBanners(res.data.data);
      } else {
        setAppBanners([]);
      }
    } catch (error) {
      console.log("app banners error =>", error);
      setAppBanners([]);
    } finally {
      setBannerLoading(false);
    }
  };

  const getActiveCategories = async () => {
    try {
      setCategoryLoading(true);

      const res = await axiosInstance.get("getActiveCategories");
      console.log("categories res =>", res);

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setCategories(res.data.data);
      } else {
        setCategories([]);
      }
    } catch (error) {
      console.log("categories error =>", error);
      setCategories([]);
    } finally {
      setCategoryLoading(false);
    }
  };

  const getIsFeaturedProducts = async () => {
    try {
      setFeaturedLoading(true);

      const res = await axiosInstance.get("getIsFeaturedProducts");
      console.log("isFeaturedProducts res =>", res);

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setIsFeaturedProducts(res.data.data);
      } else {
        setIsFeaturedProducts([]);
      }
    } catch (error) {
      console.log("isFeaturedProducts error =>", error);
      setIsFeaturedProducts([]);
    } finally {
      setFeaturedLoading(false);
    }
  };

  const getIsNewArrivalProducts = async () => {
    try {
      setArrivalLoading(true);

      const res = await axiosInstance.get("getIsNewArrivalProducts");
      console.log("isNewArrivalProducts res =>", res);

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setIsNewArrivalProducts(res.data.data);
      } else {
        setIsNewArrivalProducts([]);
      }
    } catch (error) {
      console.log("isNewArrivalProducts error =>", error);
      setIsNewArrivalProducts([]);
    } finally {
      setArrivalLoading(false);
    }
  };

  useEffect(() => {
    getAllAppBanners();
    getActiveCategories();
    getIsFeaturedProducts();
    getIsNewArrivalProducts();
  }, []);

  console.log("app banners ==> ", appBanners);
  console.log("categories ==> ", categories);
  console.log("isFeaturedProducts ==> ", isFeaturedProducts);
  console.log("isNewArrivalProducts ==> ", isNewArrivalProducts);

  const handleWhatsAppClick = (product) => {
    const phoneNumber = "919067864617";
    const message = `Hello, I am interested in this product: Name: ${product.name} Price: ₹${product.price} Please share more details.`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  };

  return (
    <div className="home-wrapper">
      {/* HERO SLIDER */}
      <div className="hero-section">
        {bannerLoading ? (
          <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
            <div className="spinner-border text-black"></div>
            <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
          </div>
        ) : appBanners && appBanners?.length > 0 ? (
          <Swiper
            pagination={{ clickable: true }}
            autoplay={appBanners?.length > 1 ? {
              delay: 3500,
              disableOnInteraction: false,
            } : false}
            modules={[Pagination, Autoplay]}
            loop={appBanners?.length > 1}
          >
            {appBanners.map((banner) => (
              <SwiperSlide key={banner.id}>
                <Container>
                  <Row className="align-items-center py-5">
                    <Col md={6}>
                      <h1 className="hero-title">{banner.title}</h1>

                      <p className="hero-text">{banner.description}</p>

                      <Link to={banner.link || "/categories"}>
                        <Button className="hero-btn shadow mb-4">
                          {banner.buttonText || "Shop Now"}
                        </Button>
                      </Link>
                    </Col>

                    <Col md={6} className="d-flex justify-content-center">
                      <div className="hero-img-box">
                        <div className="rounded-3 overflow-hidden">
                          <img
                            src={`${process.env.REACT_APP_SERVER_URL}getAppBannersImageById/${banner.id}`}
                            alt={banner.title}
                            onError={(e) => (e.target.src = DefaultImage)}
                          />
                        </div>
                      </div>
                    </Col>
                  </Row>
                </Container>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <p className="text-white p-5 text-center">No Banner Found</p>
        )}
      </div>

      {/* SHOP BY CATEGORY */}
      <Container className="pt-5">
        <h2 className="fw-bold">Shop by Categories</h2>
        <hr className="mb-0" />

        <div className="horizontal-scroll px-1 py-3">
          {categoryLoading ? (
            <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
              <div className="spinner-border text-black"></div>
              <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
            </div>
          ) : categories?.length > 0 ? (
            categories.map((cat) => (
              <div className="scroll-item" key={cat?.id}>
                <Card
                  className="category-card"
                  role="button"
                  onClick={() => {
                    navigate("/categories", {
                      state: {
                        categoryId: cat?.id,
                        categoryName: cat?.name,
                      }
                    });
                  }}
                >
                  <Card.Img
                    variant="top"
                    src={`${process.env.REACT_APP_SERVER_URL}getCategoriesImageById/${cat.id}`}
                    alt={cat?.name || "category"}
                    // className="h-100"
                    onError={(e) => (e.target.src = DefaultImage)}
                  />
                  <Card.Body className="p-0">
                    <Card.Title className="text-center p-3 mb-0">
                      {cat?.name || "No Name"}
                    </Card.Title>
                  </Card.Body>

                </Card>
              </div>
            ))
          ) : (
            <p className="text-center w-100">No Categories Found</p>
          )
          }
        </div>
      </Container>

      {/* FEATURED PRODUCTS SLIDER */}
      <Container className="pt-5">
        <h2 className="fw-bold">Featured Products</h2>
        <hr className="mb-0" />

        <div className="horizontal-scroll px-1 py-3">
          {featuredLoading ? (
            <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
              <div className="spinner-border text-black"></div>
              <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
            </div>
          ) : isFeaturedProducts && isFeaturedProducts?.length > 0 ? (
            isFeaturedProducts.map((feaProd) => (
              <div className="scroll-item" key={feaProd?.id}>
                <Card className="featured-card p-3 h-100">
                  <Card.Body className="p-0">
                    <Card.Title className="mb-0">{feaProd?.name}</Card.Title>
                    {/* <Card.Text className="text-decoration-line-through mb-0">₹{feaProd?.original_price}</Card.Text> */}
                    <Card.Text>₹{feaProd?.discount_price}</Card.Text>
                  </Card.Body>
                  <div className="featured-card-img w-50 mx-auto h-100 my-2">
                    <Card.Img
                      src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${feaProd.image_id}`}
                      alt={feaProd?.name}
                      onError={(e) => (e.target.src = DefaultImage)}
                      className="featured-card-img h-100 object-fit-cover"
                    />
                  </div>
                  <Link
                    to={`/product/${feaProd?.id}/${feaProd?.slug}`}
                    className="text-decoration-none"
                  >
                    <Button
                      variant="primary"
                      className="btn btn-success w-100 d-flex justify-content-between align-items-center mt-2"
                    >
                      View Details <FaAngleRight />
                    </Button>
                  </Link>
                  <Button
                    variant="outline-success"
                    className="w-100 d-flex justify-content-center align-items-center gap-1 mt-2"
                    onClick={() => handleWhatsAppClick(feaProd)}
                  >
                    <FaWhatsapp /> Enquire on WhatsApp
                  </Button>
                  <AddToCartButton product={feaProd} />
                </Card>
              </div>
            ))
          ) : (
            <p className="text-center w-100">No Featured Products Found</p>
          )}
        </div>
      </Container>

      {/* NEW ARRIVALS */}
      <Container className="py-5">
        <h2 className="fw-bold">New Arrivals</h2>
        <hr className="mb-0" />

        <div className="horizontal-scroll px-1 py-3">
          {arrivalLoading ? (
            <div className="d-flex justify-content-center align-items-center flex-grow-1 py-5">
              <div className="spinner-border text-black"></div>
              <span className="text-black fs-5 fw-bold ms-2">Loading...</span>
            </div>
          ) : isNewArrivalProducts && isNewArrivalProducts?.length > 0 ? (
            isNewArrivalProducts.map((newArProd) => (
              <div className="scroll-item" key={newArProd?.id}>
                <Card className="arrival-card">
                  <Card.Img
                    variant="top"
                    src={`${process.env.REACT_APP_SERVER_URL}getProductImageById/${newArProd.image_id}`}
                    alt={newArProd?.name}
                    onError={(e) => (e.target.src = DefaultImage)}
                    className="object-fit-cover"
                  />
                  <Card.Body>
                    <Card.Title>{newArProd?.name}</Card.Title>
                    <Card.Text>₹{newArProd?.discount_price}</Card.Text>
                    <Link
                      to={`/product/${newArProd?.id}/${newArProd?.slug}`}
                      className="text-decoration-none"
                    >
                      <Button
                        variant="primary"
                        className="btn btn-success w-100 d-flex justify-content-between align-items-center mt-2"
                      >
                        View Details <FaAngleRight />
                      </Button>
                    </Link>
                    <Button
                      variant="outline-success"
                      className="w-100 d-flex justify-content-center align-items-center gap-1 mt-2"
                      onClick={() => handleWhatsAppClick(newArProd)}
                    >
                      <FaWhatsapp /> Enquire on WhatsApp
                    </Button>
                    <AddToCartButton product={newArProd} />
                  </Card.Body>
                </Card>
              </div>
            ))
          ) : (
            <p className="text-center w-100">No New Arrival Products Found</p>
          )}
        </div>
      </Container>
    </div>
  );
};

export default Home;
