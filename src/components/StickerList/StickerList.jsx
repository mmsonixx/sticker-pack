import stickers from "../../data/stickers.json";
import { Sticker } from "../Sticker/Sticker";
import "./StickerList.css";
export const StickerList = ({ selectSticker }) => {
  return (
    <ul  className="sticker-list">
      {stickers.map((sticker) => (
        <Sticker
         key={sticker.label}
          img={sticker.img}
          label={sticker.label}
          selectSticker={selectSticker}
        />
      ))}
    </ul>
  );
};
