import React, { useState, useRef } from "react";
import { Container, Row, Col, Form, Button, Card, Badge, Spinner } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaSearch, FaAmazon, FaCheckCircle, FaRobot, FaImage, FaTimes } from "react-icons/fa";
import "../assets/css/style.css"; // Using existing styles

const AiAdvisor = () => {
  const [query, setQuery] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!query && !image) return;

    setLoading(true);
    setResults(null);

    // Mock API Call delay
    setTimeout(() => {
      setLoading(false);
      setResults([
        {
          productName: "Apple MacBook Air M1",
          reasonToBuy: "Perfect for everyday coding, lightweight, and has amazing battery life. Best value in this range.",
          keyword: "Apple MacBook Air M1"
        },
        {
          productName: "Acer Swift Go 14",
          reasonToBuy: "Offers a beautiful OLED display and latest Intel processor, great for media and coding.",
          keyword: "Acer Swift Go 14"
        },
        {
          productName: "Lenovo IdeaPad Slim 5",
          reasonToBuy: "Solid build quality, great keyboard for typing, and reliable performance for mid-range budget.",
          keyword: "Lenovo IdeaPad Slim 5"
        }
      ]);
    }, 2500);
  };

  const getAmazonLink = (keyword) => {
    const affiliateTag = "rahul007-21"; // Replace with actual tag
    const searchUrl = `https://www.amazon.in/s?k=${encodeURIComponent(keyword)}&tag=${affiliateTag}`;
    return searchUrl;
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#f8f9fa", padding: "50px 0" }}>
      <Container>
        {/* Header Section */}
        <Row className="justify-content-center text-center mb-5">
          <Col md={8}>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="d-flex justify-content-center align-items-center mb-3">
                <FaRobot size={40} color="#0d6efd" className="me-3" />
                <h1 className="fw-bold mb-0" style={{ color: "#2c3e50" }}>AI Product Advisor</h1>
              </div>
              <p className="text-muted fs-5">
                Not sure what to buy? Tell our AI what you need, and get the top 3 recommendations instantly!
              </p>
            </motion.div>
          </Col>
        </Row>

        {/* Search Bar Section */}
        <Row className="justify-content-center mb-5">
          <Col md={8}>
            <motion.Card 
              className="border-0 shadow-sm rounded-4 p-4"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Form onSubmit={handleSearch}>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-semibold">Describe what you need, or upload a picture!</Form.Label>
                  <div className="d-flex align-items-center bg-white border rounded-4 p-2" style={{ boxShadow: "inset 0 1px 3px rgba(0,0,0,0.05)" }}>
                    <Form.Control
                      type="text"
                      placeholder="e.g. Best laptop for coding and video editing"
                      className="border-0 shadow-none bg-transparent"
                      size="lg"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <Button 
                      variant="light" 
                      className="rounded-circle d-flex justify-content-center align-items-center ms-2 text-primary" 
                      style={{ width: "45px", height: "45px", flexShrink: 0 }}
                      onClick={() => fileInputRef.current.click()}
                      title="Upload an image"
                    >
                      <FaImage size={20} />
                    </Button>
                    <input 
                      type="file" 
                      accept="image/*" 
                      ref={fileInputRef} 
                      style={{ display: "none" }} 
                      onChange={handleImageChange}
                    />
                  </div>
                </Form.Group>

                {image && (
                  <div className="mb-4 position-relative d-inline-block">
                    <img src={image} alt="Preview" style={{ height: "100px", borderRadius: "10px", objectFit: "cover" }} />
                    <Button 
                      variant="danger" 
                      size="sm" 
                      className="position-absolute top-0 start-100 translate-middle rounded-circle p-1"
                      onClick={() => setImage(null)}
                    >
                      <FaTimes />
                    </Button>
                  </div>
                )}

                <div className="d-grid">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    type="submit"
                    disabled={loading || (!query && !image)}
                    style={{ borderRadius: "10px", padding: "12px", background: "linear-gradient(90deg, #0d6efd, #0b5ed7)", border: "none" }}
                  >
                    {loading ? (
                      <><Spinner as="span" animation="border" size="sm" role="status" aria-hidden="true" className="me-2" /> Analyzing 10,000+ products...</>
                    ) : (
                      <><FaSearch className="me-2" /> Find Best Products</>
                    )}
                  </Button>
                </div>
              </Form>
            </motion.Card>
          </Col>
        </Row>

        {/* Results Section */}
        {results && (
          <Row className="justify-content-center">
            <Col md={10}>
              <h2 className="fw-bold mb-4 text-center fs-3">Top 3 Recommendations</h2>
              <Row>
                {results.map((product, index) => (
                  <Col md={4} key={index} className="mb-4">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                      className="h-100"
                    >
                      <Card className="h-100 border-0 shadow-sm rounded-4 overflow-hidden product-card-hover">
                        <Card.Body className="d-flex flex-column p-4">
                          <Badge bg="success" className="align-self-start mb-3 px-3 py-2 rounded-pill">
                            Option {index + 1}
                          </Badge>
                          <Card.Title className="fw-bold fs-5 mb-3" style={{ color: "#2c3e50" }}>
                            {product.productName}
                          </Card.Title>
                          <div className="mb-3 flex-grow-1">
                            <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>
                              <FaCheckCircle color="#198754" className="me-2" />
                              {product.reasonToBuy}
                            </p>
                          </div>
                          <a 
                            href={getAmazonLink(product.keyword)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-warning w-100 fw-bold d-flex align-items-center justify-content-center"
                            style={{ borderRadius: "8px", padding: "10px" }}
                          >
                            <FaAmazon className="me-2" /> Check on Amazon
                          </a>
                        </Card.Body>
                      </Card>
                    </motion.div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        )}
      </Container>
      
      {/* Basic CSS for hover effects injected locally */}
      <style>{`
        .product-card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .product-card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1) !important;
        }
      `}</style>
    </div>
  );
};

export default AiAdvisor;
