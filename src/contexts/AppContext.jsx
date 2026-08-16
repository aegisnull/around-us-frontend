'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '../utils/api';
import auth from '../utils/auth';
import CurrentUserContext from './CurrentUserContext';
import CardsContext from './CardsContext';

const AppContext = createContext(null);

export function useApp() {
  const value = useContext(AppContext);
  if (!value) {
    throw new Error('useApp must be used within AppProvider');
  }
  return value;
}

export function AppProvider({ children }) {
  const [cards, setCards] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAuthChecked, setIsAuthChecked] = useState(false);
  const [isEditProfilePopupOpen, setIsEditProfilePopupOpen] = useState(false);
  const [isAddPlacePopupOpen, setIsAddPlacePopupOpen] = useState(false);
  const [isEditAvatarPopupOpen, setIsEditAvatarPopupOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState({});
  const [isImagePopupOpen, setIsImagePopupOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState({});
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [userEmail, setEmail] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const router = useRouter();

  const closeAllPopups = useCallback(() => {
    setIsEditAvatarPopupOpen(false);
    setIsEditProfilePopupOpen(false);
    setIsAddPlacePopupOpen(false);
    setIsImagePopupOpen(false);
    setIsInfoTooltipOpen(false);
    setSelectedCard({});
  }, []);

  function handleCardLike(card) {
    const isLiked = card.likes.some((like) => like._id === currentUser._id);

    api
      .changeLikeCardStatus(card._id, !isLiked)
      .then((newCard) => {
        setCards((state) => state.map((c) => (c._id === card._id ? newCard : c)));
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleCardDelete(card) {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) => state.filter((c) => c._id !== card._id));
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleCardClick(cardData) {
    setSelectedCard(cardData);
    setIsImagePopupOpen(true);
  }

  function handleEditAvatarClick() {
    setIsEditAvatarPopupOpen(true);
  }

  function handleEditProfileClick() {
    setIsEditProfilePopupOpen(true);
  }

  function handleAddPlaceClick() {
    setIsAddPlacePopupOpen(true);
  }

  function handleUpdateUser(userData) {
    api
      .setUserInfo(userData)
      .then((res) => {
        setCurrentUser(res);
        closeAllPopups();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleUpdateAvatar(avatarData) {
    api
      .setUserAvatar(avatarData)
      .then((res) => {
        setCurrentUser(res);
        closeAllPopups();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleAddPlaceSubmit(cardData) {
    api
      .addCard(cardData)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        closeAllPopups();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleLogout() {
    localStorage.removeItem('jwt');
    setIsLoggedIn(false);
    setEmail('');
    setCurrentUser({});
    setCards([]);
    router.push('/signin');
  }

  function handleLogin(userData) {
    auth
      .authenticate(userData)
      .then((user) => {
        localStorage.setItem('jwt', user.token);
        setIsLoggedIn(true);
        setEmail(userData.email);
        router.push('/');
      })
      .catch((err) => {
        setIsSuccess(false);
        setIsInfoTooltipOpen(true);
        console.error(err);
      });
  }

  function handleSignup(userData) {
    auth
      .register(userData)
      .then((user) => {
        if (user?.data?._id) {
          setIsSuccess(true);
          router.push('/signin');
        } else {
          setIsSuccess(false);
        }
      })
      .catch((err) => {
        console.error(err);
        setIsSuccess(false);
      })
      .finally(() => {
        setIsInfoTooltipOpen(true);
      });
  }

  useEffect(() => {
    if (!isLoggedIn) {
      return;
    }

    Promise.all([api.getUserInfo(), api.getInitialCards()])
      .then(([user, initialCards]) => {
        setCurrentUser(user);
        setCards(initialCards);
      })
      .catch((err) => {
        console.error(err);
      });
  }, [isLoggedIn]);

  const isAnyPopupOpen =
    isEditAvatarPopupOpen ||
    isEditProfilePopupOpen ||
    isAddPlacePopupOpen ||
    isImagePopupOpen ||
    isInfoTooltipOpen;

  useEffect(() => {
    if (!isAnyPopupOpen) {
      return undefined;
    }

    const closeByEscape = (evt) => {
      if (evt.key === 'Escape') {
        closeAllPopups();
      }
    };

    document.addEventListener('keydown', closeByEscape);
    return () => document.removeEventListener('keydown', closeByEscape);
  }, [isAnyPopupOpen, closeAllPopups]);

  useEffect(() => {
    const jwt = localStorage.getItem('jwt');
    if (!jwt) {
      setIsAuthChecked(true);
      return;
    }

    auth
      .validateToken(jwt)
      .then((res) => {
        if (res) {
          setEmail(res.data.email);
          setIsLoggedIn(true);
        }
      })
      .catch((err) => {
        localStorage.removeItem('jwt');
        console.error(err);
      })
      .finally(() => {
        setIsAuthChecked(true);
      });
  }, []);

  const value = {
    isLoggedIn,
    isAuthChecked,
    userEmail,
    isSuccess,
    isEditProfilePopupOpen,
    isAddPlacePopupOpen,
    isEditAvatarPopupOpen,
    isImagePopupOpen,
    isInfoTooltipOpen,
    selectedCard,
    handleLogout,
    handleLogin,
    handleSignup,
    handleCardLike,
    handleCardDelete,
    handleCardClick,
    handleEditAvatarClick,
    handleEditProfileClick,
    handleAddPlaceClick,
    handleUpdateUser,
    handleUpdateAvatar,
    handleAddPlaceSubmit,
    closeAllPopups,
  };

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <CardsContext.Provider value={cards}>
        <AppContext.Provider value={value}>{children}</AppContext.Provider>
      </CardsContext.Provider>
    </CurrentUserContext.Provider>
  );
}
