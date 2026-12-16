export const Sticker = ({ img, label, selectSticker }) => {
  return (
    <li onClick={selectSticker}>
      <img src={img}></img>
      <p>{label}</p>
    </li>
  );
};
