import "./Choice.css";
export const Choice = ({ selectedSticker }) => {
  return (
    <div className="choice">
  <h2 className="choice__title">My choice</h2>

  {selectedSticker ? (
    <>
      <img
        className="choice__image"
        src={selectedSticker.img}
        alt={selectedSticker.label}
      />
      <p className="choice__label">{selectedSticker.label}</p>
    </>
  ) : (
    <p className="choice__empty">Choose your sticker</p>
  )}
</div>
  );
};
