function PopupWithForm({
  name,
  title,
  formName,
  isOpen,
  onClose,
  formSubmitClass,
  formSubmitText,
  onSubmit,
  children,
}) {
  function handleOverlayClick(evt) {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className={`modal modal-${name} ${isOpen ? 'modal_active' : ''}`}
      onClick={handleOverlayClick}>
      <div className="modal__container">
        <h2 className="modal__title">{title}</h2>
        <form className={`modal__form modal__form_${name}`} name={formName} onSubmit={onSubmit}>
          {children}
          <button type="submit" className={`modal__form-submit modal__${formSubmitClass}`}>
            {formSubmitText}
          </button>
        </form>
        <button
          type="button"
          className={`modal__close-button modal__close_${name}`}
          onClick={onClose}
          aria-label="Close"
        />
      </div>
    </div>
  );
}

export default PopupWithForm;
