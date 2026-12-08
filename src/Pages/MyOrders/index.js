import React, { useEffect, useState } from "react";
import { Row, Col, Card, Button, Badge } from "react-bootstrap";
import { authAxiosInstance } from "../../axios";
import Swal from "sweetalert2";
import { Offcanvas } from "react-bootstrap";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  // 🔥 GET ALL ORDERS
  const getOrders = async () => {
    try {
      const res = await authAxiosInstance.get("/getOrders");

      if (res?.data?.status === 1) {
        setOrders(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 GET ORDER DETAILS
  const getOrderDetails = async (id) => {
    try {
      const res = await authAxiosInstance.get(`/getOrdersById/${id}`);

      if (res?.data?.status === 1) {
        setSelectedOrder(res.data.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // 🔥 CANCEL ORDER
  const cancelOrder = async (id) => {
    const confirm = await Swal.fire({
      title: "Cancel Order?",
      text: "Are you sure you want to cancel this order?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Cancel",
    });

    if (!confirm.isConfirmed) return;

    try {
      const res = await authAxiosInstance.put(`/cancelOrderById/${id}`);

      if (res?.data?.status === 1) {
        Swal.fire("Cancelled", "Order cancelled successfully", "success");
        getOrders();
        setSelectedOrder(null);
      }
    } catch (err) {
      Swal.fire("Error", "Something went wrong", "error");
    }
  };

  useEffect(() => {
    getOrders();
  }, []);

  // 🔥 STATUS COLOR
  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING":
        return <Badge bg="secondary">PENDING</Badge>;
      case "ORDERED":
        return <Badge bg="warning">Ordered</Badge>;
      case "ACCEPT":
        return <Badge bg="info">ACCEPT</Badge>;
      case "PROGRESS":
        return <Badge bg="primary">PROGRESS</Badge>;
      case "COMPLETED":
        return <Badge bg="success">COMPLETED</Badge>;
      case "CANCELLED":
        return <Badge bg="danger">Cancelled</Badge>;
      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <>
      <div className="container my-4">
        <Row>
          {/* LEFT SIDE */}
          <Col md={5}>
            <h4 className="mb-3">My Orders</h4>

            <div className="orders-scroll">
              {orders.map((order) => (
                <Card key={order.id} className="mb-3 shadow-sm">
                  <Card.Body className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6>Order #{order.id}</h6>
                      <small>{new Date(order.created_at).toLocaleString()}</small>
                      <p className="mb-1">
                        Total: ₹{order.total || order?.invoice?.total_amount || 0}
                      </p>
                      {getStatusBadge(order.status)}
                    </div>

                    <div className="d-flex flex-column gap-2">
                      <Button
                        size="sm"
                        variant="outline-success"
                        onClick={() => {
                          getOrderDetails(order.id);
                          setShowDetails(true); // 🔥 ADD
                        }}
                      >
                        View Details
                      </Button>

                      {order.status !== "CANCELLED" && (
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => cancelOrder(order.id)}
                        >
                          Cancel
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          </Col>

          {/* RIGHT SIDE DETAILS */}
          <Col md={7}>
            {selectedOrder ? (
              <Card className="shadow-sm">
                <Card.Body>
                  {/* HEADER */}
                  <div className="d-flex justify-content-between align-items-center">
                    <h5>Order #{selectedOrder.id}</h5>
                    {getStatusBadge(selectedOrder.status)}
                  </div>

                  <small className="text-muted">
                    Placed on{" "}
                    {new Date(selectedOrder.created_at).toLocaleString()}
                  </small>

                  <hr />

                  {/* ADDRESS */}
                  <h6>Delivery Address</h6>
                  <p className="mb-1 fw-semibold">{selectedOrder.address}</p>
                  <small className="text-muted">
                    {selectedOrder.city}, {selectedOrder.state},{" "}
                    {selectedOrder.country}
                  </small>

                  <hr />

                  {/* ITEMS */}
                  <h6>Order Items</h6>

                  {selectedOrder.items?.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between mb-2"
                    >
                      <div>
                        <p className="mb-0 fw-semibold">{item.name}</p>
                        <small className="text-muted">Qty: {item.quantity}</small>
                      </div>

                      <div className="text-end">
                        <p className="mb-0">
                          ₹{item.discount_price} × {item.quantity}
                        </p>
                        <small className="text-success fw-semibold">
                          ₹{item.total_price}
                        </small>
                      </div>
                    </div>
                  ))}

                  <hr />

                  {/* INVOICE */}
                  <h6 className="mt-4">Order Status</h6>

                  <div className="order-track">
                    {[
                      {
                        key: "ORDERED",
                        label: "Order Placed",
                        icon: "pi pi-check",
                      },
                      { key: "ACCEPT", label: "ACCEPT", icon: "pi pi-check" },
                      { key: "PROGRESS", label: "PROGRESS", icon: "pi pi-truck" },
                      {
                        key: "COMPLETED",
                        label: "COMPLETED",
                        icon: "pi pi-check-circle",
                      },
                    ].map((step, index) => {
                      const isActive = selectedOrder.timeline?.some(
                        (t) => t.status === step.key,
                      );

                      return (
                        <div key={index} className="track-step">
                          <div
                            className={`track-icon ${isActive ? "active" : ""}`}
                          >
                            <i className={step.icon}></i>
                          </div>

                          <div className="track-label">{step.label}</div>
                        </div>
                      );
                    })}
                  </div>
                </Card.Body>
              </Card>
            ) : (
              <p>Select an order to view details</p>
            )}
          </Col>
        </Row>
      </div>
      <div className="d-none">

        <Offcanvas
          show={showDetails}
          onHide={() => setShowDetails(false)}
          placement="end"
          responsive="lg"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              Order #{selectedOrder?.id}
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>

            {selectedOrder && (
              <>
                {/* STATUS */}
                <div className="mb-3">
                  {getStatusBadge(selectedOrder.status)}
                </div>

                {/* ADDRESS */}
                <h6>Delivery Address</h6>
                <p className="mb-1 fw-semibold">{selectedOrder.address}</p>
                <small className="text-muted">
                  {selectedOrder.city}, {selectedOrder.state}, {selectedOrder.country}
                </small>

                <hr />

                {/* ITEMS */}
                <h6>Order Items</h6>

                {selectedOrder.items?.map((item) => (
                  <div key={item.id} className="d-flex justify-content-between mb-2">
                    <div>
                      <p className="mb-0">{item.name}</p>
                      <small className="text-muted">Qty: {item.quantity}</small>
                    </div>

                    <div>
                      ₹{item.discount_price} × {item.quantity}
                    </div>
                  </div>
                ))}

                <hr />

                {/* TOTAL */}
                <h6 className="fw-bold">
                  Total: ₹{selectedOrder.invoice?.total_amount}
                </h6>
              </>
            )}

          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
};

export default MyOrders;
