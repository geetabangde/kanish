import React, { useRef, useState } from "react";
import { FaPlay, FaPause, FaCheckCircle } from "react-icons/fa";
import { Link } from "react-router-dom";
import aboutVideo from "../assets/videos/aboutsection.mp4"; // your local video

export default function AboutSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;

    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <section className="about spad main-content mb-5">
      <div className="container-fluid">
        <div className="row mt-mobile-n5">

          {/* LEFT VIDEO SECTION */}
          <div className="col-lg-6 col-md-6 mt-4">
            <div
              className="about__video set-bg"
              style={{
                width: "100%",
                height: "auto",
                position: "relative",
                borderRadius: "10px",
                overflow: "hidden",
                padding: 0,
              }}
            >
              {/* LOCAL VIDEO */}
              <video
                ref={videoRef}
                src={aboutVideo}
                preload="auto"
                playsInline
                aria-label="About Kanishk Homeopathy clinic video"
                style={{
                  width: "100%",
                  height: "auto",
                  objectFit: "contain",
                }}
              //             style={{
              //     height: "100%",
              //     width: "auto",
              //     maxWidth: "none",
              //     position: "absolute",
              //     top: "50%",
              //     left: "50%",
              //     transform: "translate(-50%, -50%)",
              //     backgroundColor: "#000",
              //   }}
              >
                <track kind="captions" src="/captions-empty.vtt" srcLang="en" label="English captions" />
              </video>

              {/* CENTER BUTTON */}
              <button
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause clinic video" : "Play clinic video"}
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  background: "rgba(0,0,0,0.6)",
                  border: "none",
                  borderRadius: "50%",
                  width: "70px",
                  height: "70px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "white",
                  fontSize: "24px",
                }}
              >
                {isPlaying ? <FaPause /> : <FaPlay />}
              </button>
            </div>
          </div>

          {/* RIGHT TEXT SECTION */}
          <div className="col-lg-6 col-md-6">
            <div className="about__text">
              <div className="section-title">
                <span>ABOUT OUR CLINIC</span>
                <h1 className="section-title-text">Welcome to the Kanishk Homeopathy</h1>
              </div>

              <p>
                At Kanishk Homeopathy, we are dedicated to providing personalized, natural healing
                solutions that address the root cause of illness. Our gentle and holistic approach
                ensures safe, effective care for individuals of all ages.
              </p>

              <ul>
                <li>
                  <FaCheckCircle style={{ color: "#28a745", marginRight: "8px" }} /> Personalized
                  homeopathic treatments
                </li>
                <li>
                  <FaCheckCircle style={{ color: "#28a745", marginRight: "8px" }} /> Safe remedies
                  with no side effects
                </li>
                <li>
                  <FaCheckCircle style={{ color: "#28a745", marginRight: "8px" }} /> Healing mind,
                  body, and spirit naturally
                </li>
              </ul>

              <Link to="/contact" className="primary-btn normal-btn">
                Contact us
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
