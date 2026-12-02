
"use client";

import { useEffect, useState } from "react";

export default function PopupImage() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      onClick={() => setIsOpen(false)}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        backgroundColor: "rgba(0, 0, 0, 0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Alianza institucional con la Universidad Católica del Norte"
        onClick={(event) => event.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1100px",
          maxHeight: "90vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          animation: "popupAppear 0.35s ease",
        }}
      >
        {/* Botón para cerrar */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar ventana"
          style={{
            position: "absolute",
            top: "-16px",
            right: "-16px",
            zIndex: 2,
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            border: "2px solid white",
            backgroundColor: "#064b85",
            color: "white",
            fontSize: "25px",
            fontWeight: "bold",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 3px 12px rgba(0,0,0,0.3)",
          }}
        >
          ×
        </button>

        {/* Imagen del anuncio */}
        <img
          src="/images/Virtual.JPG"
          alt="Alianza entre el Colegio La Sagrada Familia y la Universidad Católica del Norte"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            maxHeight: "85vh",
            objectFit: "contain",
            borderRadius: "12px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.4)",
          }}
        />
      </div>

      <style>{`
        @keyframes popupAppear {
          from {
            opacity: 0;
            transform: scale(0.94);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
