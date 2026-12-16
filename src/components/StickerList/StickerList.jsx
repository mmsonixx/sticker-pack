import stickers from "../../data/stickers.json";
import { Sticker } from "../Sticker/Sticker";
export const StickerList = ({ selectSticker }) => {
  return (
    <ul>
      {stickers.map((sticker) => (
        <Sticker
          img={sticker.img}
          label={sticker.label}
          selectSticker={selectSticker}
        />
      ))}
    </ul>
  );
};
