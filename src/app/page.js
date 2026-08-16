'use client';

import Main from '../components/Main';
import ProtectedRoute from '../components/ProtectedRoute';
import { useApp } from '../contexts/AppContext';

export default function HomePage() {
  const {
    handleEditProfileClick,
    handleAddPlaceClick,
    handleEditAvatarClick,
    handleCardClick,
    handleCardLike,
    handleCardDelete,
  } = useApp();

  return (
    <ProtectedRoute>
      <Main
        onEditProfileClick={handleEditProfileClick}
        onAddPlaceClick={handleAddPlaceClick}
        onEditAvatarClick={handleEditAvatarClick}
        onCardClick={handleCardClick}
        onCardLike={handleCardLike}
        onCardDelete={handleCardDelete}
      />
    </ProtectedRoute>
  );
}
