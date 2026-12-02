"use client";

import { useEffect, useState } from "react";

export default function PopupImage() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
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
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "1100px",
          animation: "popupAppear 0.35s ease",
        }}
      >
        {/* Botón para cerrar */}
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar anuncio"
          style={{
            position: "absolute",
            top: "-16px",
            right: "-12px",
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            border: "2px solid white",
            background: "#073b78",
            color: "white",
            fontSize: "28px",
            cursor: "pointer",
            zIndex: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ×
        </button>

        {/* Imagen institucional */}
        <img
          src="/images/Virtualidad.JPG"
          alt="Alianza entre el Colegio La Sagrada Familia y la Universidad Católica del Norte"
          style={{
            display: "block",
            width: "100%",
            height: "auto",
            maxHeight: "88vh",
            objectFit: "contain",
            borderRadius: "12px",
            boxShadow: "0 10px 50px rgba(0,0,0,0.35)",
          }}
        />
      </div>

      <style jsx>{`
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
