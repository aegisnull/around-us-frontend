function ImagePopup({ isOpen, card, onClose }) {
  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  }

  return (
    <div id="lightbox" className={`popup ${isOpen ? 'active' : ''}`} onClick={handleOverlayClick}>
      {card.link && <img className="popup__image" src={card.link} alt={card.name} />}
      <p className="popup__title">{card.name}</p>
      <button type="button" className="popup__close" onClick={onClose} aria-label="Close" />
    </div>
  );
}

export default ImagePopup;
