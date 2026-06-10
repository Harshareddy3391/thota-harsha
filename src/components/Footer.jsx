
import React from "react";
//import "bootstrap-icons/font/bootstrap-icons.css";

const Footer = () => {
  return (
    <footer
      className="text-light py-5"
      style={{
        background: "#111827",
      }}
    >
      <div className="container">
        <div className="row align-items-center text-center text-md-start">

          {/* Left Side */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h3
              className="fw-bold"
              style={{
                fontSize: "28px",
              }}
            >
              My Portfolio
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                marginTop: "10px",
              }}
            >
              Frontend Developer | React Developer
            </p>
          </div>

          {/* Right Side */}
          <div className="col-md-6">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">

              <a
                href="#"
                className="text-light d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  borderRadius: "50%",
                  background: "#1f2937",
                  textDecoration: "none",
                  fontSize: "20px",
                  transition: "0.3s",
                }}
              >
                <i className="bi bi-github"></i>
              </a>

              <a
                href="#"
                className="text-light d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  borderRadius: "50%",
                  background: "#1f2937",
                  textDecoration: "none",
                  fontSize: "20px",
                  transition: "0.3s",
                }}
              >
                <i className="bi bi-linkedin"></i>
              </a>

              <a
                href="#"
                className="text-light d-flex align-items-center justify-content-center"
                style={{
                  width: "45px",
                  height: "45px",
                  borderRadius: "50%",
                  background: "#1f2937",
                  textDecoration: "none",
                  fontSize: "20px",
                  transition: "0.3s",
                }}
              >
                <i className="bi bi-instagram"></i>
              </a>

            </div>
          </div>
        </div>

        {/* Line */}
        <hr
          style={{
            borderColor: "rgba(255,255,255,0.2)",
            margin: "30px 0",
          }}
        />

        {/* Bottom */}
        <div className="text-center">
          <p
            style={{
              color: "#94a3b8",
              fontSize: "14px",
              marginBottom: "0",
            }}
          >
            © {new Date().getFullYear()} My Portfolio | All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

