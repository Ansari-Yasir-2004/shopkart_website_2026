import React, { useEffect, useState } from "react";
import { Modal, Button, Form, Row, Col, Card } from "react-bootstrap";
import { authAxiosInstance } from "../axios";
import Swal from "sweetalert2";

const AddressModal = ({ show, handleClose }) => {
  const [addresses, setAddresses] = useState([]);

  //  BACKEND KE HISAAB SE FORM
  const [form, setForm] = useState({
    country: "India",
    state: "",
    city: "",
    building: "",
    area: "",
    landmark: "",
    address: "",
  });

  //  GET ALL
  const fetchAddresses = async () => {
    try {
      const res = await authAxiosInstance.get("getAllUserAddresses");
      console.log("DATA 👉", res.data);
      setAddresses(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (show) fetchAddresses();
  }, [show]);

  //  INPUT HANDLE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  //  ADD ADDRESS
  const handleAdd = async () => {
    try {
      await authAxiosInstance.post("/addUserAddress", form);

      Swal.fire({
      icon: "success",
      title: "Success",
      text: "Address added successfully",
      timer: 1500,
      showConfirmButton: false,
    });


      setForm({
        country: "India",
        state: "",
        city: "",
        building: "",
        area: "",
        landmark: "",
        address: "",
      });

      fetchAddresses();
    } catch (err) {
      console.log(err);
    }
  };

  //  DELETE
const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You want to delete this address?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    try {
      await authAxiosInstance.delete(`/deleteUserAddress/${id}`);

      Swal.fire("Deleted!", "Address deleted successfully.", "success");

      fetchAddresses();
    } catch (err) {
      console.log(err);
    }
  }
};
  //  SET DEFAULT
const handleDefault = async (id) => {
  try {
    await authAxiosInstance.put(`/setDefaultUserAddress/${id}`);

    setAddresses((prev) =>
      prev.map((addr) =>
        addr.id === id
          ? { ...addr, is_default: 1 }
          : { ...addr, is_default: 0 }
      )
    );

    Swal.fire({
      icon: "success",
      title: "Updated",
      text: "Default address changed",
      timer: 1200,
      showConfirmButton: false,
    });

  } catch (err) {
    console.log(err);
  }
};

  return (
    <Modal show={show} onHide={handleClose} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>Manage Addresses</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {/*  ADD FORM */}
        <h6 className="mb-3 fw-semibold">Add New Address</h6>

        <Form>
          <Row>
            <Col md={4}>
              <Form.Group>
                <Form.Label>State</Form.Label>
                <Form.Control
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group>
                <Form.Label>City</Form.Label>
                <Form.Control
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={4}>
              <Form.Group>
                <Form.Label>Area</Form.Label>
                <Form.Control
                  name="area"
                  value={form.area}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Building</Form.Label>
                <Form.Control
                  name="building"
                  value={form.building}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={6}>
              <Form.Group>
                <Form.Label>Landmark</Form.Label>
                <Form.Control
                  name="landmark"
                  value={form.landmark}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>

            <Col md={12}>
              <Form.Group>
                <Form.Label>Full Address</Form.Label>
                <Form.Control
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>

          <div className="text-end">
            <Button className="mt-3" onClick={handleAdd}>
              Add Address
            </Button>
          </div>
        </Form>

        <hr />

        {/*  LIST */}
        <h6 className="mt-4 mb-3 fw-semibold">
          Your Saved Addresses ({addresses.length})
        </h6>

        {addresses.length > 0 ? (
          addresses.map((addr) => (
            <Card
              key={addr.id}
              className="mb-3 border-0 shadow-sm rounded-3 p-3"
              style={{ background: "#f8f9fa" }}
            >
              <Row className="align-items-center">
                {/* ICON */}
                <Col md={1} className="text-center">
                  <div
                    className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                    style={{ width: "50px", height: "50px" }}
                  >
                    <i className="pi pi-home text-success"></i>
                  </div>
                </Col>

                {/* INFO */}
                <Col md={7}>
                  <div className="fw-bold">
                    {addr.building}, {addr.area}
                  </div>

                  <div className="small">
                    {addr.address}, {addr.city}, {addr.state}
                  </div>

                  <div className="small text-muted">
                    Landmark: {addr.landmark}
                  </div>

                  {addr.is_default === 1 && (
                    <span className="badge bg-success mt-2">
                      Default Address
                    </span>
                  )}
                </Col>

                {/* BUTTONS */}
                <Col md={4} className="text-end">
                  <Button
                    size="sm"
                    variant={
                      addr.is_default === 1 ? "success" : "outline-success"
                    }
                    className="me-2"
                    disabled={addr.is_default === 1}
                    onClick={() => handleDefault(addr.id)}
                  >
                    {addr.is_default === 1 ? "Default" : "Set Default"}
                  </Button>

                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => handleDelete(addr.id)}
                  >
                    Delete
                  </Button>
                </Col>
              </Row>
            </Card>
          ))
        ) : (
          <div className="text-center text-muted py-3">No address found</div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AddressModal;
