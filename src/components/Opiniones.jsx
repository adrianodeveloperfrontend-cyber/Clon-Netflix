export function Opiniones() {
  return (
    <div className="footer-opiniones">
      <div className="opinion-content">
        <h2>Opiniones de los clientes</h2>

        {/* Contenedor flex de todas las cartas */}
        <div className="opinion-cards">
          <div className="card-opinion">
            <img
              className="user"
              src="https://img.freepik.com/foto-gratis/estilo-vida-emociones-gente-concepto-casual-confiado-agradable-sonriente-mujer-asiatica-brazos-cruzados-pecho-seguro-listo-ayudar-escuchando-companeros-trabajo-participando-conversacion_1258-59335.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Usuario-1"
            />
            <h3>Maria López Gutierrez</h3>
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>
            <p>Buena experiencia en esta plataforma, muy recomendado</p>
          </div>

          <div className="card-opinion">
            <img
              className="user"
              src="https://img.freepik.com/foto-gratis/retrato-hombre-sonriente_23-2148859448.jpg?w=740"
              alt="Usuario-2"
            />
            <h3>José Raúl Jimenez</h3>
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>
            <p>Excelente atención y rapidez, me encantó el servicio</p>
          </div>

          <div className="card-opinion">
            <img
              className="user"
              src="https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?ixlib=rb-4.1.0&fm=jpg&q=60&w=3000"
              alt="Usuario-3"
            />
            <h3>Diana Gomez Morales</h3>
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>
            <p>Muy buena recomendación, volveré a usar esta plataforma</p>
          </div>

          <div className="card-opinion">
            <img
              className="user"
              src="https://st4.depositphotos.com/1017228/20282/i/450/depositphotos_202829902-stock-photo-close-portrait-smiling-young-man.jpg"
              alt="Usuario-4"
            />
            <h3>Ignacio Pérez Rodriguez</h3>
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>
            <p>Qué buena plataforma de streaming encontré, la recomiendo</p>
          </div>

          <div className="card-opinion">
            <img
              className="user"
              src="https://upload.wikimedia.org/wikipedia/commons/2/21/Meeting_with_Bill_Gates_-_Nov._8%2C_2019_%2849054512147%29_%28cropped%29.jpg"
              alt="Usuario-5"
            />
            <h3>Bill Gates</h3>
            <div className="stars">
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
              <i className="bi bi-star-fill"></i>
            </div>
            <p>
              Deseo comprar esta página, ¿con quién me contacto? Ofrezco $500M
              💰
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
