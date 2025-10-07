import React, { useState } from "react";
import jsQR from "jsqr";
import QRCode from "qrcode";
import "./App.css";

export default function App() {
  const [text, setText] = useState("");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [scanResult, setScanResult] = useState("");

  const generateQR = async () => {
    try {
      const url = await QRCode.toDataURL(text);
      setQrDataUrl(url);
    } catch (err) {
      console.error(err);
    }
  };

  const downloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = "qr-code.png";
    link.click();
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imageData.data, canvas.width, canvas.height);
      setScanResult(code ? code.data : "No QR code found");
    };
  };

  return (
    <div className="app-container">
      <h1 className="title">QR Code Generator & Scanner</h1>

      <div className="card-container">
        {/* Left side - Generator */}
        <div className="card generator">
          <h2>Generate QR Code</h2>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter text or URL"
          />
          <button onClick={generateQR}>Generate</button>

          {qrDataUrl && (
            <div className="qr-result fade-in">
              <img src={qrDataUrl} alt="QR Code" />
              <button onClick={downloadQR}>Download</button>
            </div>
          )}
        </div>

        {/* Right side - Scanner */}
        <div className="card scanner">
          <h2>Scan QR Code</h2>
          <input type="file" accept="image/*" onChange={handleFileUpload} />
          {scanResult && (
            <p className="scan-result fade-in">✅ {scanResult}</p>
          )}
        </div>
      </div>
    </div>
  );
}
