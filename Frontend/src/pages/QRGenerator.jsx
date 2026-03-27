import { useState } from "react";

export default function QRGenerator() {
  const [url, setUrl] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [qrCodePNG, setQrCodePNG] = useState("");
  const [error, setError] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);

  const isLoggedIn = () => !!localStorage.getItem("token");

  const handleGenerate = async () => {
    if (!url) return;

    if (!isLoggedIn()) {
      setShowAuthModal(true);
      return;
    }

    setError("");
    setIsGenerating(true);

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        "https://brandforgebackend.onrender.com/api/qr/generate",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: token ? `Bearer ${token}` : "",
          },
          body: JSON.stringify({ url }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "QR generation failed");
      }

      setQrCodePNG(data.qrCodePNG);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to generate QR code");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadPNG = () => {
    if (!qrCodePNG) return;
    const link = document.createElement("a");
    link.href = qrCodePNG;
    link.download = "qr-code.png";
    link.click();
  };

  return (
    <div style={{ minHeight: "100vh", padding: "50px 20px", background: "#f8f8f8" }}>
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          
          <h1 style={{ fontSize: "2rem", marginBottom: "10px" }}>
            Generate QR Codes Instantly
          </h1>
          <p>Create scannable QR codes for your website, business card, or marketing materials.</p>
        </div>

        {/* Form */}
        <div style={{ background: "#fff", padding: "20px", borderRadius: "15px", boxShadow: "0 2px 10px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
          <label>
            Website URL
            <input
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError("");
              }}
              style={{ width: "100%", padding: "8px", marginTop: "5px", borderRadius: "5px", border: "1px solid #ccc" }}
            />
          </label>
          {error && <div style={{ color: "red", marginTop: "5px" }}>{error}</div>}

          <button
            onClick={handleGenerate}
            disabled={!url || isGenerating}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "15px",
              background: "#ff6f00",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: isGenerating ? "not-allowed" : "pointer",
            }}
          >
            {isGenerating ? "Generating..." : "Generate QR Code"}
          </button>
        </div>

        {/* QR Code Display */}
        {qrCodePNG && (
          <div style={{ background: "#fff", padding: "20px", borderRadius: "15px", textAlign: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}>
            <img src={qrCodePNG} alt="QR Code" style={{ width: "200px", height: "200px", marginBottom: "15px" }} />
            <p style={{ wordBreak: "break-all", marginBottom: "15px" }}>{url}</p>
            <button
              onClick={downloadPNG}
              style={{
                padding: "10px 20px",
                background: "#ff6f00",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Download PNG
            </button>
          </div>
        )}

        {/* Auth Modal */}
        {showAuthModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div style={{ background: "#fff", padding: "30px", borderRadius: "15px", textAlign: "center" }}>
              <p>Please login to generate QR codes</p>
              <button
                onClick={() => setShowAuthModal(false)}
                style={{
                  marginTop: "15px",
                  padding: "8px 20px",
                  background: "#ff6f00",
                  color: "#fff",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}