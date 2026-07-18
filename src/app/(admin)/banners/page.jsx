"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BannerPage() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await fetch("http://`${process.env.NEXT_PUBLIC_API_URL}/api/banners");

      const data = await res.json();

      setBanners(data.banners || data);

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const deleteBanner = async (id) => {
    const confirmDelete = confirm("Delete this banner?");

    if (!confirmDelete) return;

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/banners/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await res.json();

      alert(data.message || "Banner Deleted");

      fetchBanners();
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Banners</h2>

        <Link
          href="/banners/add"
          className="btn btn-primary"
        >
          + Add Banner
        </Link>
      </div>

      <div className="card shadow">
        <div className="card-body">
          {loading ? (
            <div className="text-center py-5">
              <h5>Loading...</h5>
            </div>
          ) : (
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-dark">
                <tr>
                  <th width="80">#</th>
                  <th width="160">Image</th>
                  <th>Title</th>
                  <th>Subtitle</th>
                  <th>Button</th>
                  <th>Status</th>
                  <th width="180">Action</th>
                </tr>
              </thead>

              <tbody>
                {banners.length > 0 ? (
                  banners.map((banner, index) => (
                    <tr key={banner.id}>
                      <td>{index + 1}</td>

                      <td>
                        <img
                          src={`${process.env.NEXT_PUBLIC_API_URL}/uploads/${banner.image}`}
                          alt={banner.title}
                          className="img-thumbnail"
                          style={{
                            width: "140px",
                            height: "80px",
                            objectFit: "cover",
                          }}
                        />
                      </td>

                      <td>{banner.title}</td>

                      <td>{banner.subtitle}</td>

                      <td>{banner.button_text}</td>

                      <td>
                        {banner.status == 1 ? (
                          <span className="badge bg-success">
                            Active
                          </span>
                        ) : (
                          <span className="badge bg-danger">
                            Inactive
                          </span>
                        )}
                      </td>

                      <td>
                        <Link
                          href={`/banners/edit/${banner.id}`}
                          className="btn btn-warning btn-sm me-2"
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => deleteBanner(banner.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="7"
                      className="text-center"
                    >
                      No banners found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}