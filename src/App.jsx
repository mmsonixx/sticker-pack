import { StickerList } from "./components/StickerLIst/StickerList";
import { Component } from "react";
import "./App.css";

export class App extends Component {
  state = { selectedSticker: null };

  selectSticker = (event) => {
    console.log(event.target)
    this.setState({ selectSticker: sticker });

  };

  render() {
    return (
      <>
        <StickerList selectSticker={this.selectSticker} />
      </>
    );
  }
}

export default App;
