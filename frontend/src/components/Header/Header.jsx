import React from 'react';
import './Header.css';

const Header = () => {
  const whatsappNumber = '+923188007835'; // Replace with your WhatsApp number
  const socialMediaLinks = [
    { name: 'TikTok', icon: 'fab fa-tiktok', url: 'https://tiktok.com' },
    { name: 'Instagram', icon: 'fab fa-instagram', url: 'https://instagram.com' },
    { name: 'WhatsApp', icon: 'fab fa-whatsapp', url: `https://wa.me/${whatsappNumber.replace('+', '')}?text=Hello!` },
    { name: 'Facebook', icon: 'fab fa-facebook-f', url: 'https://facebook.com' },
  ];

  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${whatsappNumber.replace('+', '')}?text=Hello!`, '_blank');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="whatsapp-section">
          <i className="fab fa-whatsapp"></i>
          <span onClick={handleWhatsAppClick} className="whatsapp-number">
            {whatsappNumber}
          </span>
        </div>
        <div className="social-media">
          {socialMediaLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              title={social.name}
            >
              <i className={social.icon}></i>
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Header;