"use client";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Home() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/banners");

      if (!res.ok) {
        throw new Error("Failed to fetch banners");
      }

      const data = await res.json();

      // Supports both:
      // [{...}]
      // { banners: [...] }
      setBanners(data.banners || data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main>
      {/* Banner Slider */}
      <section className="container mt-4">
        {banners.length > 0 ? (
          <div
            id="homeBanner"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            {/* Indicators */}
            <div className="carousel-indicators">
              {banners.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#homeBanner"
                  data-bs-slide-to={index}
                  className={index === 0 ? "active" : ""}
                ></button>
              ))}
            </div>

            {/* Slides */}
            <div className="carousel-inner">
              {banners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`carousel-item ${index === 0 ? "active" : ""}`}
                >
                  <img
                    src={`http://localhost:5000/uploads/${banner.image}`}
                    className="d-block w-100 rounded"
                    alt={banner.title}
                    style={{
                      height: "450px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="carousel-caption d-none d-md-block">
                    <h2>{banner.title}</h2>

                    <p>{banner.subtitle}</p>

                    <Link
                      href={banner.button_link || "/products"}
                      className="btn btn-primary"
                    >
                      {banner.button_text || "Shop Now"}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Previous */}
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#homeBanner"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon"></span>
            </button>

            {/* Next */}
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#homeBanner"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon"></span>
            </button>
          </div>
        ) : (
          <div
            className="bg-light rounded d-flex align-items-center justify-content-center"
            style={{ height: "450px" }}
          >
            <h3>No Banners Available</h3>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Shop By Category</h2>

          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card shadow h-100">
                <div className="card-body text-center">
                  <h4>Electronics</h4>
                  <p>Latest gadgets and devices</p>

                  <Link
                    href="/products"
                    className="btn btn-outline-primary"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow h-100">
                <div className="card-body text-center">
                  <h4>Fashion</h4>
                  <p>Trending styles for everyone</p>

                  <Link
                    href="/products"
                    className="btn btn-outline-primary"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="card shadow h-100">
                <div className="card-body text-center">
                  <h4>Accessories</h4>
                  <p>Complete your lifestyle</p>

                  <Link
                    href="/products"
                    className="btn btn-outline-primary"
                  >
                    View Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row text-center">
            <div className="col-md-4">
              <h3>🚚 Fast Delivery</h3>
              <p>Quick and reliable shipping.</p>
            </div>

            <div className="col-md-4">
              <h3>🔒 Secure Payment</h3>
              <p>Safe and protected checkout.</p>
            </div>

            <div className="col-md-4">
              <h3>⭐ Quality Products</h3>
              <p>Carefully selected products.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}