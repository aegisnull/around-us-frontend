'use client';

import { AppProvider, useApp } from '../contexts/AppContext';
import Header from './Header';
import Footer from './Footer';
import ImagePopup from './ImagePopup';
import EditProfilePopup from './EditProfilePopup';
import AddPlacePopup from './AddPlacePopup';
import EditAvatarPopup from './EditAvatarPopup';
import InfoTooltip from './InfoTooltip';

function Shell({ children }) {
  const {
    isLoggedIn,
    userEmail,
    isSuccess,
    isEditProfilePopupOpen,
    isAddPlacePopupOpen,
    isEditAvatarPopupOpen,
    isImagePopupOpen,
    isInfoTooltipOpen,
    selectedCard,
    handleLogout,
    handleUpdateUser,
    handleUpdateAvatar,
    handleAddPlaceSubmit,
    closeAllPopups,
  } = useApp();

  return (
    <div className="page__content">
      <Header isLoggedIn={isLoggedIn} userEmail={userEmail} handleLogout={handleLogout} />
      {children}
      <Footer />
      <ImagePopup isOpen={isImagePopupOpen} onClose={closeAllPopups} card={selectedCard} />
      <EditProfilePopup
        isOpen={isEditProfilePopupOpen}
        onClose={closeAllPopups}
        onUpdateUser={handleUpdateUser}
      />
      <AddPlacePopup
        isOpen={isAddPlacePopupOpen}
        onClose={closeAllPopups}
        onAddPlaceSubmit={handleAddPlaceSubmit}
      />
      <EditAvatarPopup
        isOpen={isEditAvatarPopupOpen}
        onClose={closeAllPopups}
        onUpdateAvatar={handleUpdateAvatar}
      />
      <InfoTooltip isOpen={isInfoTooltipOpen} onClose={closeAllPopups} isSuccess={isSuccess} />
    </div>
  );
}

export default function AppShell({ children }) {
  return (
    <AppProvider>
      <Shell>{children}</Shell>
    </AppProvider>
  );
}
