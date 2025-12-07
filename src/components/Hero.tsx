"use client";

import React from "react";

export default function Hero() {
  return (
    <section
      style={{
        height: "70vh",
        backgroundImage: "url('/setupBg.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.25))",
        }}
      />

      <div
        style={{
          position: "relative",
          color: "white",
          textAlign: "center",
          maxWidth: "700px",
          padding: "0 20px",
        }}
      >
        <h1 style={{ fontSize: "3rem", fontWeight: 800 }}>
          Crie o Setup dos Seus Sonhos
        </h1>

        <p
          style={{
            marginTop: 15,
            fontSize: "1.25rem",
            opacity: 0.95,
            lineHeight: 1.5,
          }}
        >
          Compare peças, analise desempenho e monte sua configuração perfeita em
          poucos minutos. Rápido, intuitivo e totalmente personalizado.
        </p>

        {/* Botão estilizado sem eventos */}
        <a
          href="#setup"
          style={{
            marginTop: 30,
            display: "inline-block",
            backgroundColor: "#4A90E2",
            padding: "14px 34px",
            fontSize: "1.1rem",
            fontWeight: 600,
            color: "white",
            borderRadius: "8px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "0.2s ease",
          }}
          className="heroButton"
        >
          Começar a Montar Meu Setup 🚀
        </a>
      </div>

      {/* CSS para hover */}
      <style>{`
        .heroButton:hover {
          background-color: #6BB5FF;
          transform: translateY(-2px);
        }
      `}</style>
    </section>
  );
}
