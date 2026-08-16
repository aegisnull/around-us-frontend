import { useContext } from 'react';
import CurrentUserContext from '../contexts/CurrentUserContext';

function Card({ cardData, onCardClick, onCardLike, onCardDelete }) {
  const currentUser = useContext(CurrentUserContext);
  const isOwn = cardData.owner?._id === currentUser._id;
  const isLiked = cardData.likes?.some((like) => like._id === currentUser._id);

  const cardLikeButtonClassName = `card__like-button${isLiked ? ' card__like-button_active' : ''}`;

  function handleClick() {
    onCardClick(cardData);
  }

  function handleLikeClick() {
    onCardLike(cardData);
  }

  function handleDeleteClick() {
    onCardDelete(cardData);
  }

  return (
    <div className="card">
      {isOwn && (
        <button
          type="button"
          className="card__remove-button card__remove-button_active"
          onClick={handleDeleteClick}
          aria-label="Delete card"
        />
      )}
      <img className="card__img" src={cardData.link} alt={cardData.name} onClick={handleClick} />
      <div className="card__text-container">
        <h2 className="card__title">{cardData.name}</h2>
        <div className="card__like-container">
          <button
            type="button"
            className={cardLikeButtonClassName}
            onClick={handleLikeClick}
            aria-label={isLiked ? 'Unlike' : 'Like'}
          />
          <span className="card__like-counter">{cardData.likes?.length ?? 0}</span>
        </div>
      </div>
    </div>
  );
}

export default Card;
