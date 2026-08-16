import { useEffect, useState } from 'react';
import PopupWithForm from './PopupWithForm';

function AddPlacePopup({ isOpen, onClose, onAddPlaceSubmit }) {
  const [pictureName, setPictureName] = useState('');
  const [pictureLink, setPictureLink] = useState('');

  function handlePictureNameChange(e) {
    setPictureName(e.target.value);
  }

  function handlePictureLinkChange(e) {
    setPictureLink(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    onAddPlaceSubmit({
      name: pictureName,
      link: pictureLink,
    });
  }

  useEffect(() => {
    setPictureName('');
    setPictureLink('');
  }, [isOpen]);

  return (
    <PopupWithForm
      name="post"
      title="Nuevo Lugar"
      formName="newPlace"
      isOpen={isOpen}
      onClose={onClose}
      formSubmitText="Crear"
      formSubmitClass="form-create"
      onSubmit={handleSubmit}>
      <input
        className="modal__input modal__profile-cardtitle"
        id="new-place-title"
        name="name"
        type="text"
        placeholder="Título"
        minLength="2"
        maxLength="30"
        value={pictureName}
        onChange={handlePictureNameChange}
        required
      />
      <span className="modal__error" id="new-place-title-error">
        Por favor, rellena este campo.
      </span>
      <input
        className="modal__input modal__profile-cardurl"
        id="new-place-url"
        name="link"
        type="url"
        placeholder="Enlace a la imagen"
        value={pictureLink}
        onChange={handlePictureLinkChange}
        required
      />
      <span className="modal__error" id="new-place-url-error">
        Por favor, rellena este campo.
      </span>
    </PopupWithForm>
  );
}

export default AddPlacePopup;
