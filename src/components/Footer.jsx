import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Coluna 1 — Sobre */}
        <div className="footer-col">
          <h3>Virtual Shop</h3>
          <p>
            A Virtual Shop é sua loja online de confiança, oferecendo produtos de qualidade com entrega rápida e atendimento personalizado.
          </p>
        </div>

        {/* Coluna 2 — Contato */}
        <div className="footer-col">
          <h4>Contato</h4>
          <ul>
            <li><FaMapMarkerAlt /> Rua das Inovações, 123 - São Paulo, SP</li>
            <li><FaPhoneAlt /> (11) 99999-9999</li>
            <li><FaEnvelope /> contato@virtualshop.com</li>
          </ul>
        </div>

        {/* Coluna 3 — Links úteis */}
        <div className="footer-col">
          <h4>Links úteis</h4>
          <ul>
            <li><a href="#">Sobre nós</a></li>
            <li><a href="#">Termos de uso</a></li>
            <li><a href="#">Política de privacidade</a></li>
            <li><a href="#">Ajuda</a></li>
          </ul>
        </div>

        {/* Coluna 4 — Redes sociais */}
        <div className="footer-col">
          <h4>Siga-nos</h4>
          <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      {/* Barra inferior */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Virtual Shop — Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
