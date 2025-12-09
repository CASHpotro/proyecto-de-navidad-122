import React from "react";

function Principal() {
  return (
    <>
      <div
        style={{
          textAlign: "center",
          margin: "30px 0",
          color: "#b30000",
        }}
      >
        <h1>Centro de Navidad en Bolivia</h1>
        <p
          style={{
            color: "#0f8a2d",
            fontSize: "1.2rem",
            maxWidth: "600px",
            margin: "10px auto",
          }}
        >
          Bienvenido a nuestra página web dedicada a celebrar la Navidad en Bolivia. 
          Aquí encontrarás información sobre tradiciones, decoraciones, comidas típicas y actividades festivas que llenan de alegría a las familias.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "30px",
          marginTop: "20px",
        }}
      >
        {/* Tarjeta Facebook */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#3b5998",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            textAlign: "center",
          }}
        >
          <h3>Facebook</h3>
          <p>cash gomez</p>
          <a
            href="https://facebook.com/cashgomez"
            target="_blank"
            style={{ color: "gold", textDecoration: "none", fontWeight: "bold" }}
          >
            Visitar perfil
          </a>
        </div>

        {/* Tarjeta Instagram */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#e4405f",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            textAlign: "center",
          }}
        >
          <h3>Instagram</h3>
          <p>xlash714</p>
          <a
            href="https://instagram.com/xlash714"
            target="_blank"
            style={{ color: "gold", textDecoration: "none", fontWeight: "bold" }}
          >
            Visitar perfil
          </a>
        </div>
      </div>
    </>
  );
}

export default Principal;
