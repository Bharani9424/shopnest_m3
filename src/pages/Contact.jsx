
import { useState } from "react";

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    e.target.reset();
    setSubmitted(true);
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-7">
          <h2 className="fw-bold mb-4">Contact Us</h2>

          {submitted && (
            <div className="alert alert-success" role="status">
              Thank you for contacting ShopNest!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Name</label>

              <input
                type="text"
                className="form-control"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>

              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>

              <textarea
                className="form-control"
                rows="5"
                placeholder="Enter your message"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
