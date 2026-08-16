function InfoTooltip({ isOpen, onClose, isSuccess }) {
  const image = isSuccess ? '/images/success-mark.svg' : '/images/failed-mark.svg';
  const text = isSuccess
    ? 'Success! You have now been registered.'
    : 'Oops, something went wrong! Please try again.';
  const imageAlt = isSuccess ? 'Success' : 'Fail';

  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal modal_tooltip ${isOpen ? 'modal_active' : ''}`}
      onClick={handleOverlayClick}>
      <div className="modal__container">
        <img className="modal__tooltip-image" src={image} alt={imageAlt} />
        <h3 className="modal__title modal__tooltip-text">{text}</h3>
        <button
          type="button"
          className="modal__close-button modal__close_tooltip"
          onClick={onClose}
          aria-label="Close"
        />
      </div>
    </div>
  );
}

export default InfoTooltip;
