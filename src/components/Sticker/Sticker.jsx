import "../StickerList/StickerList.css";
export const Sticker = ({ img, label, selectSticker }) => {
  return (
    <li
      className="sticker-list__item"
      onClick={() => selectSticker({ img, label })}
    >
      <img className="sticker-list__image" src={img} alt={label} />
      <p className="sticker-list__label">{label}</p>
    </li>
  );
};
