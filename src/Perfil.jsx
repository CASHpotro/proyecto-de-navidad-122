import React from "react";

function Perfil() {
  return (
    <>
      <div style={{ textAlign: "center", margin: "20px 0", color: "#b30000" }}>
        <h1>Decoraciones Navideñas</h1>
        <p style={{ color: "#0f8a2d", fontSize: "1.1rem" }}>
          Algunas formas clásicas de decorar en Navidad
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          padding: "10px",
        }}
      >
        {/* Card 1: Árbol de Navidad */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#b30000",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-2025-12-01-2000x3000-christmas-tree-lights?auto=format&fit=crop&w=250&q=80"
            alt="Árbol de Navidad"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Árbol de Navidad</h3>
          <p>
            Árbol decorado con luces, estrellas y regalos — símbolo central de la Navidad.
          </p>
        </div>

        {/* Card 2: Luces Navideñas */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#0f8a2d",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-2025-11-21-ornaments-and-christmas-lights?auto=format&fit=crop&w=250&q=80"
            alt="Luces navideñas"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Luces Navideñas</h3>
          <p>
            Luces que adornan hogares y calles, creando ambiente festivo en las noches.
          </p>
        </div>

        {/* Card 3: Pesebre / Decoración interior */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#b30000",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.pexels.com/photos/34932734/pexels-photo-34932734.jpeg"
            alt="Pesebre navideño"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Pesebre / Decoración Interior</h3>
          <p>
            Pesebres y decoraciones internas representan tradición y calidez en Navidad.
          </p>
        </div>

        {/* Card 4: Adornos y Esferas */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#0f8a2d",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-2025-12-02-christmas-ornaments-closeup?auto=format&fit=crop&w=250&q=80"
            alt="Adornos navideños"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Adornos y Esferas</h3>
          <p>
            Esferas, cintas y decoraciones que embellecen árboles y espacios festivos.
          </p>
        </div>

        {/* Card 5: Guirnaldas y decoraciones exteriores */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#b30000",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.pexels.com/photos/34967663/pexels-photo-34967663.jpeg"
            alt="Guirnaldas navideñas"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Guirnaldas y Decoración Exterior</h3>
          <p>
            Guirnaldas, luces y adornos que decoran puertas y fachadas en Navidad.
          </p>
        </div>

        {/* Card 6: Decoración general del hogar */}
        <div
          style={{
            flex: "0 1 250px",
            backgroundColor: "#0f8a2d",
            color: "white",
            padding: "15px",
            borderRadius: "10px",
            border: "2px solid gold",
            boxSizing: "border-box",
          }}
        >
          <img
            src="https://images.unsplash.com/photo-2025-12-03-cozy-christmas-interior?auto=format&fit=crop&w=250&q=80"
            alt="Interior decorado Navidad"
            style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px" }}
          />
          <h3 style={{ marginTop: "10px" }}>Decoración Interior Navideña</h3>
          <p>
            Decorar la casa con detalles festivos crea un ambiente acogedor para compartir en familia.
          </p>
        </div>
      </div>
    </>
  );
}

export default Perfil;




