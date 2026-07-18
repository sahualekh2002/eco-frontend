"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AddBannerPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [buttonText, setButtonText] = useState("");
  const [buttonLink, setButtonLink] = useState("");
  const [status, setStatus] = useState(1);
  const [image, setImage] = useState(null);

  const [loading, setLoading] = useState(false);

  const submitHandler = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Please select an image");
      return;
    }

    setLoading(true);

    const formData = new FormData();

    formData.append("title", title);
    formData.append("subtitle", subtitle);
    formData.append("button_text", buttonText);
    formData.append("button_link", buttonLink);
    formData.append("status", status);
    formData.append("image", image);

    try {
      const res = await fetch("http://`${process.env.NEXT_PUBLIC_API_URL}/api/banners", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      alert(data.message || "Banner Added");

      router.push("/banners");
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div className="container py-4">
      <div className="card shadow">
        <div className="card-header">
          <h3>Add Banner</h3>
        </div>

        <div className="card-body">
          <form onSubmit={submitHandler}>
            <div className="mb-3">
              <label className="form-label">Banner Image</label>

              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Title</label>

              <input
                type="text"
                className="form-control"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Subtitle</label>

              <textarea
                className="form-control"
                rows="3"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              ></textarea>
            </div>

            <div className="mb-3">
              <label className="form-label">Button Text</label>

              <input
                type="text"
                className="form-control"
                value={buttonText}
                onChange={(e) => setButtonText(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Button Link</label>

              <input
                type="text"
                className="form-control"
                placeholder="/products"
                value={buttonLink}
                onChange={(e) => setButtonLink(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Status</label>

              <select
                className="form-select"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value={1}>Active</option>
                <option value={0}>Inactive</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Banner"}
            </button>

            <button
              type="button"
              className="btn btn-secondary ms-2"
              onClick={() => router.push("/banners")}
            >
              Cancel
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}