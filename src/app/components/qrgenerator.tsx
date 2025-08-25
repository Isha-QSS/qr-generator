"use client";
import React, { useState, useRef, ChangeEvent } from "react";
import { QRCodeCanvas } from "qrcode.react";
import html2canvas from "html2canvas";
import "@/app/styles/qr.css";

export function QRGenerator() {
  const [url, setUrl] = useState<string>("");
  const [brandName, setBrandName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [logo, setLogo] = useState<string | null>(null);

  const qrCardRef = useRef<HTMLDivElement | null>(null);

  // Handle logo upload
  const handleLogoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Download QR card as image
  const handleDownload = async () => {
    if (!qrCardRef.current) return;
    const canvas = await html2canvas(qrCardRef.current, {
      useCORS: true,
      scale: 2,
    });
    const link = document.createElement("a");
    link.download = `${brandName || "QR_Code"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="qr-page">
      {/* QR CARD */}
      <div className="qr-card" ref={qrCardRef}>
        {/* LEFT SIDE - QR CODE */}
        <div className="qr-left">
          <QRCodeCanvas
            value={url || "https://example.com"}
            size={180}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
            includeMargin={true}
            imageSettings={
              logo
                ? {
                    src: logo,
                    x: undefined,
                    y: undefined,
                    height: 40,
                    width: 40,
                    excavate: true,
                  }
                : undefined
            }
          />
        </div>

        {/* RIGHT SIDE - BRAND DETAILS */}
        <div className="qr-right">
          {logo && <img src={logo} alt="Logo" className="qr-logo" />}
          <h2 className="brand">{brandName || "Brand Name"}</h2>
          <p className="desc">{description || "Brand description goes here"}</p>
        </div>
      </div>

      {/* FORM */}
      <div className="form-container ">
        <input
          type="text"
          placeholder="Enter brand name"
          value={brandName}
          onChange={(e) => setBrandName(e.target.value)}
          maxLength={15}
        />
        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          maxLength={25}
        />
        <input
          type="text"
          placeholder="Enter URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <input type="file" accept="image/*" onChange={handleLogoChange} />
      </div>

      {/* DOWNLOAD BUTTON */}
      <button className="download-btn" onClick={handleDownload}>
        Download QR Card
      </button>
    </div>
  );
}
