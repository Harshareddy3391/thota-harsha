import React, { useState } from "react";
import linkedin from "../images/linkedin.png";
import github from "../images/github.png";
import naukari from "../images/naukari.png";

const Footer = () => {
  const [hovered, setHovered] = useState(null);

  const iconStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textDecoration: "none",
    transition: "all 0.3s ease",
  };

  const imageStyle = {
    width: "24px",
    height: "24px",
  };

  return (
    <footer
      className="text-light py-5"
      style={{
        background: "#0f1728",
      }}
    >
      <div className="container">
        <div className="row align-items-center text-center">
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
              Python Full Stack Developer + GenAI
            </p>
          </div>

          {/* Right Side */}
          <div className="col-md-6">
            <div
              className="d-flex flex-column align-items-center justify-content-center gap-3"
            >
              <div
                className="text-center"
                style={{
                  color: "#cbd5e1",
                  fontSize: "15px",
                  lineHeight: "1.7",
                }}
              >
                <a
                  href="#contact"
                  style={{
                    color: "#ffffff",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  Contact
                </a>
                <br />
                {/* Phone Number */}
                <a
                  href="tel:12343"
                  style={{
                    color: "#cbd5e1",
                    textDecoration: "none",
                  }}
                >
                  📞 7396683427
                </a>
                <br />
                {/* Email */}
                <a
                  href="mailto:thotaharshareddy@gmail.com"
                  style={{
                    color: "#cbd5e1",
                    textDecoration: "none",
                  }}
                >
                  thotaharshareddy@gmail.com
                </a>
              </div>

              <div className="d-flex justify-content-center gap-3">
                {/* GitHub */}
                <a
                  href="https://github.com/Harshareddy3391"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...iconStyle,
                    transform:
                      hovered === "github"
                        ? "translateY(-5px) scale(1.1)"
                        : "translateY(0) scale(1)",
                    boxShadow:
                      hovered === "github"
                        ? "0 8px 20px rgba(255,255,255,0.4)"
                        : "none",
                  }}
                  onMouseEnter={() => setHovered("github")}
                  onMouseLeave={() => setHovered(null)}
                >
                  <img
                    src={github}
                    alt="GitHub"
                    style={imageStyle}
                  />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/thotaharshavardhanreddy"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...iconStyle,
                    transform:
                      hovered === "linkedin"
                        ? "translateY(-5px) scale(1.1)"
                        : "translateY(0) scale(1)",
                    boxShadow:
                      hovered === "linkedin"
                        ? "0 8px 20px rgba(255,255,255,0.4)"
                        : "none",
                  }}
                  onMouseEnter={() => setHovered("linkedin")}
                  onMouseLeave={() => setHovered(null)}
                >
                  <img
                    src={linkedin}
                    alt="LinkedIn"
                    style={imageStyle}
                  />
                </a>

                {/* Naukri */}
                <a
                  href="https://www.naukri.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    ...iconStyle,
                    transform:
                      hovered === "naukri"
                        ? "translateY(-5px) scale(1.1)"
                        : "translateY(0) scale(1)",
                    boxShadow:
                      hovered === "naukri"
                        ? "0 8px 20px rgba(255,255,255,0.4)"
                        : "none",
                  }}
                  onMouseEnter={() => setHovered("naukri")}
                  onMouseLeave={() => setHovered(null)}
                >
                  <img
                    src={naukari}
                    alt="Naukri"
                    style={imageStyle}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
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
              marginBottom: 0,
            }}
          >
            © {new Date().getFullYear()} Harshavardhan Reddy | All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;