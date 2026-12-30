import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import { FiVolume2, FiVolumeX, FiChevronLeft, FiChevronRight } from "react-icons/fi";

import reel1 from "../assets/videos/instaone.mp4";
import reel2 from "../assets/videos/insta7.mp4";
import reel3 from "../assets/videos/insta6.mp4";
import reel4 from "../assets/videos/insta4.mp4";
import reel5 from "../assets/videos/insta5.mp4";
import reel6 from "../assets/videos/insta3.mp4";
import reel7 from "../assets/videos/insta2.mp4";
import reel18 from "../assets/videos/skin.mp4"
import reel8 from "../assets/videos/insta8.mp4";
import reel9 from "../assets/videos/insta9.mp4";
import reel10 from "../assets/videos/insta10.mp4";
import reel11 from "../assets/videos/insta11.mp4";
import reel12 from "../assets/videos/insta12.mp4";
import reel13 from "../assets/videos/insta13.mp4";
import reel14 from "../assets/videos/insta14.mp4";
import reel21 from "../assets/videos/insta21.mp4";
import reel22 from "../assets/videos/insta22.mp4";

import { Link } from "react-router-dom";

const videoData = [
  { src: reel22, title: "Eco-friendly & reusable" },
  { src: reel21, title: "Eco-friendly & reusable" },
  { src: reel14, title: "Eco-friendly & reusable" },
  { src: reel12, title: "Eco-friendly & reusable" },
  { src: reel13, title: "Better for you and the planet" },
  { src: reel8, title: "skin health" },
  { src: reel9, title: "skin health" },
  { src: reel10, title: "skin health" },
  { src: reel11, title: "skin health" },
  { src: reel18, title: "skin health" },
  { src: reel1, title: "Tokii just took your oral hygiene routine to the next level" },
  { src: reel2, title: "This is your sign to start TONGUE SCRAPING daily!" },
  { src: reel3, title: "It has activated charcoal bristles" },
  { src: reel4, title: "TOKII – Sustainable Bamboo Toothbrush" },
  { src: reel5, title: "Ultra soft charcoal bamboo bristles" },
  { src: reel6, title: "Eco-friendly & reusable" },
  { src: reel7, title: "Better for you and the planet" },


];

const VideoCarousel = () => {
  const videoRefs = useRef([]);
  const [mutedStates, setMutedStates] = useState(
    Array(videoData.length).fill(true)
  );
  const [hoverIndex, setHoverIndex] = useState(null);

  // The reels sit right under the hero. Wait until the page has loaded (plus a moment) before any video
  // downloads or plays, so they do not slow down the first render.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let timer;
    const start = () => {
      timer = setTimeout(() => setReady(true), 1500);
    };
    if (document.readyState === "complete") {
      start();
    } else {
      window.addEventListener("load", start, { once: true });
    }
    return () => {
      window.removeEventListener("load", start);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i < 4) {
        video.play().catch(() => { });
      }
    });
  }, [ready]);

  const handleMuteToggle = (index) => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === index) {
        if (video.paused || video.muted) {
          videoRefs.current.forEach((v, j) => {
            if (v && j !== index) {
              v.muted = true;
              v.pause();
            }
          });
          video.play().catch(() => { });
          video.muted = false;
        } else {
          video.muted = true;
        }
      } else {
        video.muted = true;
      }
    });

    setMutedStates((prev) =>
      prev.map((_, i) => {
        const v = videoRefs.current[i];
        return v ? v.muted : true;
      })
    );
  };

  return (
    <div style={{ padding: "20px", position: "relative" }}>

      {/* <div className="section-title text-center mb-5">
        <span
          className="text-uppercase text-muted"
          style={{ letterSpacing: "2px", fontSize: "13px" }}
        >
          Watch & Feel
        </span>

        <h2 className="fw-bold mt-2" style={{ fontSize: "32px" }}>
          Our Videos
        </h2>

        <div
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "#000",
            margin: "12px auto 0",
          }}
        />
      </div> */}

      <div
        className="video-section-header"
        style={{
          position: "relative",
          marginBottom: "30px",
        }}
      >
        {/* CENTER TITLE */}
        <div className="section-title text-center">
          <span
            className="text-uppercase text-muted"
            style={{ letterSpacing: "2px", fontSize: "13px" }}
          >
            Watch & Feel
          </span>

          <h2 className="fw-bold mt-2" style={{ fontSize: "32px" }}>
            Our Videos
          </h2>

          <div
            style={{
              width: "60px",
              height: "3px",
              backgroundColor: "#000",
              margin: "12px auto 0",
            }}
          />
        </div>

        {/* RIGHT SIDE VIEW MORE */}
        <Link
          to="/youtube"
          className="video-view-more-btn"
          style={{
            position: "absolute",
            right: "0",
            top: "60%",
            transform: "translateY(-50%)",
            textDecoration: "none",
            padding: "10px 18px",
            borderRadius: "30px",
            border: "1.5px solid #000",
            fontWeight: "600",
            color: "rgb(37, 141, 120)",
            transition: "all 0.3s ease",
            background: "#fff",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgb(37, 141, 120)";
            e.currentTarget.style.color = "#fff";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#fff";
            e.currentTarget.style.color = "rgb(37, 141, 120)";
          }}
        >
          View More →
        </Link>
      </div>
      <Swiper
        spaceBetween={15}
        slidesPerView={1}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        modules={[Navigation]}
      >
        {videoData.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              style={{
                borderRadius: "12px",
                overflow: "hidden",
                background: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "80vh",
                  background: "#000",
                  position: "relative",
                }}
                onMouseEnter={() => setHoverIndex(index)}
                onMouseLeave={() => setHoverIndex(null)}
              >
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  src={item.src}
                  muted
                  loop
                  playsInline
                  preload={ready ? "metadata" : "none"}
                  aria-label={item.title}
                  onLoadedData={(event) => {
                    if (index < 4) {
                      event.currentTarget.play().catch(() => { });
                    }
                  }}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                >
                  <track kind="captions" src="/captions-empty.vtt" srcLang="en" label="English captions" />
                </video>

                {/* Mute/Unmute Button */}
                <button
                  onClick={() => handleMuteToggle(index)}
                  aria-label={mutedStates[index] ? `Play ${item.title}` : `Mute ${item.title}`}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    background: "rgba(0,0,0,0.6)",
                    border: "none",
                    borderRadius: "50%",
                    width: "60px",
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    opacity: hoverIndex === index ? 1 : 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
                  {mutedStates[index] ? (
                    <FiVolumeX size={28} color="#fff" />
                  ) : (
                    <FiVolume2 size={28} color="#fff" />
                  )}
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Navigation Buttons */}
        <div className="custom-prev custom-nav">
          <FiChevronLeft size={28} />
        </div>
        <div className="custom-next custom-nav">
          <FiChevronRight size={28} />
        </div>
      </Swiper>

      {/* CSS inside JS for simplicity */}
      <style>{`
        .custom-nav {
          position: absolute;
          top: 50%;
          z-index: 10;
          transform: translateY(-50%);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(0, 0, 0, 0.6);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .custom-nav:hover {
          background: rgba(255, 255, 255, 0.9);
          color: #000;
          transform: translateY(-50%) scale(1.1);
        }
        .custom-prev {
          left: 10px;
        }
        .custom-next {
          right: 10px;
        }
        @media (max-width: 768px) {
          .video-section-header {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 16px;
          }
          .video-view-more-btn {
            position: static !important;
            transform: none !important;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: fit-content;
          }
        }
      `}</style>
    </div>
  );
};

export default VideoCarousel;
