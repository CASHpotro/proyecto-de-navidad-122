import React from "react";

function Bartty() {

  const logo =
    "https://scontent.flpb1-2.fna.fbcdn.net/v/t39.30808-6/327406643_896788701544518_7572801939328222684_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=3a1ebe&_nc_eui2=AeF1hHkRnHQZUGW0iWbC18RNM8GN4Ff7sk2eHjF0pE--w2RjN2k5C73RXRvIcOpR92g&_nc_ohc=X_gN9_5YkJ8Q7kNvgHqtW6A&_nc_ht=scontent.flpb1-2.fna&oh=00_AYCDpoIGQngY2vP4-L8rOGu5q-oZ-3FJquRaCF4ZVgTW8A&oe=676B9D52";

  const cards = [
    {
      titulo: "Baño Profesional",
      img: "https://images.unsplash.com/photo-1612531384445-478e26871c1a?auto=format&fit=crop&w=800&q=80",
      desc: "Baños completos con productos especiales para cada tipo de pelaje."
    },
    {
      titulo: "Corte Estético",
      img: "https://images.unsplash.com/photo-1629909615184-74f4950f6d87?auto=format&fit=crop&w=800&q=80",
      desc: "Cortes detallados para resaltar la belleza de tu mascota."
    },
    {
      titulo: "Spa y Aromaterapia",
      img: "https://images.unsplash.com/photo-1596496059654-fad5c9f45877?auto=format&fit=crop&w=800&q=80",
      desc: "Tratamientos relajantes para reducir estrés y ansiedad."
    },
    {
      titulo: "Cepillado Profesional",
      img: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80",
      desc: "Eliminación de nudos y cuidado profundo del pelaje."
    },
    {
      titulo: "Limpieza Dental Canina",
      img: "https://images.unsplash.com/photo-1601758124099-0c6f8e5d2773?auto=format&fit=crop&w=800&q=80",
      desc: "Higiene bucal para prevenir enfermedades."
    },
    {
      titulo: "Decoración Navideña",
      img: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80",
      desc: "Accesorios temáticos navideños para tu mascota."
    }
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>

      {/* LOGO SOLO COMO IMAGEN */}
      <div style={{ width: "100%", textAlign: "center", marginBottom: "20px" }}>
        <img src={logo} alt="Bartty Logo" style={{ width: "200px", borderRadius: "15px" }} />
      </div>

      {/* CARTILLAS */}
      <div
        style={{
          display: "flex",
          gap: "20px",
          justifyContent: "center",
          flexWrap: "wrap"
        }}
      >
        {cards.map((c, i) => (
          <div
            key={i}
            style={{
              width: "280px",
              background: "#fff",
              borderRadius: "15px",
              boxShadow: "0 0 10px rgba(0,0,0,0.2)",
              padding: "15px",
              textAlign: "center"
            }}
          >
            <img
              src={c.img}
              alt={c.titulo}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px"
              }}
            />
            <h3 style={{ marginTop: "10px" }}>{c.titulo}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Bartty;
