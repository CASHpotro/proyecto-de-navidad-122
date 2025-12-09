function Cursos() {
  return (
    <>
      <div
        id="carouselExampleIndicators"
        className="carousel slide christmas-carousel"
        style={{ maxWidth: "700px", margin: "0 auto" }}
      >
        {/* Indicadores */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active indicator-x"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" className="indicator-x"></button>
          <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" className="indicator-x"></button>
        </div>

        {/* Imágenes */}
        <div className="carousel-inner">

          <div className="carousel-item active">
            <img
              src="https://images.pexels.com/photos/1729797/pexels-photo-1729797.jpeg"
              className="d-block w-100"
              alt="Navidad árbol"
              style={{ height: "300px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/1303098/pexels-photo-1303098.jpeg"
              className="d-block w-100"
              alt="Navidad decoraciones"
              style={{ height: "300px", objectFit: "cover" }}
            />
          </div>

          <div className="carousel-item">
            <img
              src="https://images.pexels.com/photos/1661901/pexels-photo-1661901.jpeg"
              className="d-block w-100"
              alt="Navidad regalos"
              style={{ height: "300px", objectFit: "cover" }}
            />
          </div>

        </div>

        {/* Botón anterior */}
        <button
          className="carousel-control-prev christmas-btn"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>

        {/* Botón siguiente */}
        <button
          className="carousel-control-next christmas-btn"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>

      </div>
      <div 
  className="container p-4 mt-4 border rounded shadow-sm" 
  style={{ background: "linear-gradient(120deg, #ffe134ff, #49ff43ff)", borderLeft: "8px solid #b30000" }}
>
  <h2 className="fw-bold mb-3" style={{ color: "#b30000" }}>🎄 Navidad en Bolivia</h2>

  <p className="mb-3">
    La Navidad en Bolivia es una de las celebraciones más importantes del año, marcada por 
    tradiciones familiares, música, fe y sabores únicos. Durante esta época, las familias se reúnen 
    para asistir a la <strong>Misa de Gallo</strong> el 24 de diciembre, una tradición que simboliza 
    la llegada de Jesús al mundo. Las calles y casas se llenan de luces, pesebres y árboles navideños 
    decorados con colores típicos de la temporada.
  </p>

  <p className="mb-3">
    Entre los elementos más característicos de la Navidad boliviana se encuentra la 
    <strong>picana</strong>, un caldo festivo preparado con diferentes tipos de carne como res, 
    pollo o cordero, acompañado de choclo, papa y especias que le dan su sabor tradicional. 
    También es común compartir <strong>buñuelos con miel</strong>, panetón y 
    <strong>chocolate caliente</strong>.
  </p>

  <p>
    Además, en algunas regiones se realizan danzas, villancicos y representaciones del nacimiento, 
    conocidas como <strong>“nacimientos”</strong> o pesebres, que forman parte esencial de la 
    decoración de los hogares. Es una época llena de unión, esperanza y alegría para todas las familias.
  </p>
</div>
<div style={{ display: "flex", gap: "10px", flexWrap: "wrap", justifyContent: "center" }}>

  {/* Card 1: Árbol de Navidad */}
  <div className="card" style={{ 
    width: "10rem", 
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",               // texto blanco
    border: "2px solid gold",     // borde dorado
    borderRadius: "10px"          // bordes redondeados
}}>
    <img 
      src="https://images.pexels.com/photos/1889713/pexels-photo-1889713.jpeg" 
      className="card-img-top" 
      alt="Árbol de Navidad" 
    />
    <div className="card-body">
      <p className="card-text">
        Las familias decoran sus casas con árboles de Navidad y luces brillantes.
      </p>
    </div>
  </div>

  {/* Card 2: Pesebre */}
  <div className="card" style={{ 
    width: "10rem", 
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",               // texto blanco
    border: "2px solid gold",     // borde dorado
    borderRadius: "10px"          // bordes redondeados
}}>
    <img 
      src="https://images.pexels.com/photos/615704/pexels-photo-615704.jpeg" 
      className="card-img-top" 
      alt="Pesebre" 
    />
    <div className="card-body">
      <p className="card-text">
        Es tradicional armar pesebres representando el nacimiento de Jesús.
      </p>
    </div>
  </div>

  {/* Card 3: Misa de Gallo */}
<div className="card" style={{
    width: "10rem",
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",
    border: "2px solid gold",
    borderRadius: "10px"
}}>
  <img
    src="https://images.pexels.com/photos/1889713/pexels-photo-1889713.jpeg"
    className="card-img-top"
    alt="Árbol de Navidad"
  />
  <div className="card-body">
    <p className="card-text" style={{ fontSize: "0.9rem" }}>
      Las familias decoran sus casas con árboles de Navidad y luces brillantes.
    </p>
  </div>
</div>

  {/* Card 4: Picana */}
  <div className="card" style={{ 
    width: "10rem", 
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",               // texto blanco
    border: "2px solid gold",     // borde dorado
    borderRadius: "10px"          // bordes redondeados
}}>
    <img 
      src="https://images.pexels.com/photos/3298667/pexels-photo-3298667.jpeg" 
      className="card-img-top" 
      alt="Picana" 
    />
    <div className="card-body">
      <p className="card-text">
        La picana es un plato típico que se sirve en Nochebuena, con carnes y especias.
      </p>
    </div>
  </div>

  {/* Card 5: Buñuelos con miel */}
  <div className="card" style={{ 
    width: "10rem", 
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",               // texto blanco
    border: "2px solid gold",     // borde dorado
    borderRadius: "10px"          // bordes redondeados
}}>
    <img 
      src="https://images.pexels.com/photos/302681/pexels-photo-302681.jpeg" 
      className="card-img-top" 
      alt="Buñuelos con miel" 
    />
    <div className="card-body">
      <p className="card-text">
        Se preparan buñuelos con miel y chocolate caliente para compartir en familia.
      </p>
    </div>
  </div>

  {/* Card 6: Villancicos */}
  <div className="card" style={{ 
    width: "10rem", 
    backgroundColor: "#b30000",  // rojo navideño
    color: "white",               // texto blanco
    border: "2px solid gold",     // borde dorado
    borderRadius: "10px"          // bordes redondeados
}}>
    <img 
      src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg" 
      className="card-img-top" 
      alt="Villancicos" 
    />
    <div className="card-body">
      <p className="card-text">
        Los villancicos alegran la Navidad; niños y familias cantan juntos.
      </p>
    </div>
  </div>

</div>

    </>
  );
}

export default Cursos;
