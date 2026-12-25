import React, { useEffect, useRef, useState } from "react";

const themeColor = "rgb(37, 141, 120)";
const themeShadow = "rgba(37, 141, 120, 0.14)";
const themeBorder = "rgba(37, 141, 120, 0.12)";
const themeSoftBg = "linear-gradient(180deg, rgba(37, 141, 120, 0.10) 0%, #ffffff 100%)";

const youtubeShorts = [
  { id: "ierRKN8DwqM", title: "Chocking while coughing" },
  { id: "osBHMWCMc4g", title: "Casuing food poisoning" },
  { id: "SNjFVz6tqow", title: "Homeopathy medicine for trembling in body" },
  { id: "plPVMgSfBSk", title: 'Thyroid symptoms: real or just overthinking?"' },
  { id: "jghmdBb4FUM", title: "Calcium rich source" },
  { id: "D9-aIZDfnaA", title: "Homeopathy is art and science" },
  { id: "D_DKHh0onaw", title: "Over use of nebulization cause" },
  { id: "xUnlJrDiI74", title: "Constant and continous vomiting" },
  { id: "0A4CmNP-tP4", title: "Choose Homeopathy & avoid surgeries" },
  { id: "-6K46AWh1eU", title: "Ravenous Hunger" },
  { id: "thhCfucq7yg", title: "Sweat while eating" },
  { id: "YtEzBqZDCFI", title: "Twitching while sleeping" },
  { id: "BRQfrcFRSLw", title: "" },
  { id: "N0JvEoKCKhI", title: "" },
  { id: "HjzFKGAXolY", title: "" },
  { id: "rt3uNvgu_zQ", title: "" },
  { id: "y_sMgW1F0rg", title: "" },
  { id: "PzHwSarfHYE", title: "" },
  { id: "wJZIbOoMUBw", title: "" },
  { id: "zcGXkfRk3jY", title: "" },
  { id: "ce8H4SveMsg", title: "" },
  { id: "o-CpraTTqKk", title: "" },
  { id: "1z39vp2mZjk", title: "" },
  { id: "Q-iYpiFaRmI", title: "" },
  { id: "V1f8-OUHCz4", title: "" },
  { id: "nitEHfpMXzM", title: "" },
  { id: "50pRVq5_zEc", title: "" },
  { id: "UDAdNczvw5Y", title: "" },
  { id: "3BMHkX1aJlQ", title: "" },
  { id: "8mo3uLgdiGo", title: "" },
  { id: "mRAj2TFVtMs", title: "" },
  { id: "k-hT_b6o_ic", title: "" },
  { id: "yX7PMg3wc7Y", title: "" },
  { id: "4T5Gw0mNm0Q", title: "" },
  { id: "qxlhBSeyEH4", title: "" },
  { id: "STjgDZAoAIw", title: "" },
  { id: "Cmp_gY-Jpso", title: "" },
  { id: "kslc5PjEQEo", title: "" },
  { id: "KC0eropvMmg", title: "" },
  { id: "It-phqZDjBo", title: "" },
  { id: "5jUwTXOACaM", title: "" },
  { id: "Uh57TvSI-TE", title: "" },
  { id: "k3coFWH_00I", title: "" },
  { id: "5mNAe6wCu6k", title: "" },
  { id: "_Dzn5L3uMRw", title: "" },
  { id: "O1u5WAWkX20", title: "" },
  { id: "ni4a2BFJv2g", title: "" },
  { id: "W8XjBHr_-4M", title: "" },
  { id: "4sUy905JmvI", title: "" },
  { id: "62ZNiNUXlL8", title: "" },
  { id: "jIDNeYED0JQ", title: "" },
  { id: "tQN5zecbJXY", title: "" },
  { id: "_8m2iWJXOZw", title: "" },
  { id: "imtP3_MolpE", title: "" },
  { id: "yM4W5OlovGs", title: "" },
  { id: "D2IMKTchtQg", title: "" },
  { id: "mUZdkVpo2mg", title: "" },
  { id: "1EWzhHVF2W0", title: "" },
  { id: "ZAoo1zrnsXs", title: "" },
  { id: "p2W7bdf5z4k", title: "" },
  { id: "W2eEOCztqwc", title: "" },
  { id: "gc2Y48AB5ko", title: "" },
  { id: "CU4wlyDtfNY", title: "" },
  { id: "nP7Nx0utnvQ", title: "" },
  { id: "bCzf7Mo0Li8", title: "" },
  { id: "g-8LMxhu5RQ", title: "" },
  { id: "PXG4gz9mRrw", title: "" },
  { id: "gpaqdk8VatE", title: "" },
  { id: "MO5KVGzMCmQ", title: "" },
  { id: "TL2D3QULhPo", title: "" },
  { id: "hG1TsrY9seA", title: "" },
  { id: "CU4wlyDtfNY", title: "" },
  { id: "8vem52Rm33s", title: "" },
  { id: "r_4rxDkdApk", title: "" },
  { id: "ormft3OSwJw", title: "" },
  { id: "rHgjxPpOJvg", title: "" },
  { id: "_Ufglk7WnwM", title: "" },
  { id: "nk256H04Tg4", title: "" },
  { id: "eRh-WNurvxE", title: "" },
  { id: "VixV1KR-9MM", title: "" },
  { id: "Fj_2lbnrh-s", title: "" },
];

export function YoutubePage() {
  const [activeVideo, setActiveVideo] = useState(null);

  const handleSelect = (id) => {
    setActiveVideo((prev) => (prev === id ? null : id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <div className="section-title text-center my-4">
        <h1 className="fw-bold" style={{ color: themeColor }}>Health Shorts &amp; Videos</h1>
        <p className="text-muted">Quick health tips and homeopathic insights by Dr. Kapil Singh</p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {youtubeShorts.map(({ id, title }, index) => (
          <YouTubeShortCard
            key={`${id}-${index}`}
            id={id}
            title={title}
            active={activeVideo === id}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}

function YouTubeShortCard({ id, title, active, onSelect }) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || isVisible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px" },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  const shouldRenderIframe = isVisible && active;

  return (
    <div
      role="presentation"
      onClick={() => onSelect(id)}
      style={{
        background: "#ffffff",
        borderRadius: "22px",
        overflow: "hidden",
        cursor: "pointer",
        boxShadow: `0 18px 45px ${themeShadow}`,
        border: `1px solid ${themeBorder}`,
      }}
    >
      <div
        ref={ref}
        style={{
          position: "relative",
          paddingTop: "177%",
          background: "#000",
        }}
      >
        {shouldRenderIframe ? (
          <iframe
            loading="lazy"
            src={`https://www.youtube-nocookie.com/embed/${id}?playsinline=1&autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              border: "0",
            }}
          />
        ) : (
          <>
            <img
              src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
              alt={title}
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
             loading="lazy"/>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0.45) 100%)",
                pointerEvents: "none",
              }}
              aria-hidden="true"
            >
              <div
                style={{
                  width: "68px",
                  height: "68px",
                  borderRadius: "50%",
                  background: "rgba(255,255,255,0.92)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 14px 35px rgba(0,0,0,0.28)",
                }}
              >
                <span
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "11px solid transparent",
                    borderBottom: "11px solid transparent",
                    borderLeft: `18px solid ${themeColor}`,
                    marginLeft: "4px",
                  }}
                />
              </div>
            </div>
            <button
              type="button"
              aria-label={`Play video: ${title}`}
              onClick={() => onSelect(id)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                border: 0,
                padding: 0,
                background: "transparent",
                cursor: "pointer",
              }}
            />
          </>
        )}
      </div>

      {title ? (
        <div
          style={{
            padding: "18px 18px 20px",
            background: themeSoftBg,
          }}
        >
          <h2
            style={{
              margin: 0,
              color: themeColor,
              fontSize: "1rem",
              fontWeight: 700,
              lineHeight: 1.5,
              letterSpacing: "0.01em",
            }}
          >
            {title}
          </h2>
        </div>
      ) : null}
    </div>
  );
}
