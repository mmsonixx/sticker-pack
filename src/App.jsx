import { StickerList } from "./components/StickerLIst/StickerList";
import { Component } from "react";
import { Choice } from "./components/Choiсe/Choiсe";
import "./App.css";

export class App extends Component {
  state = { selectedSticker: null };

  handleSelectSticker = (sticker) => {
    this.setState({
      selectedSticker: sticker,
    });
  };
  render() {
    return (
      <>
        <div className="app">
          <h1 className="app__title">Sticker Pack</h1>
          <div className="app__content">
            <StickerList selectSticker={this.handleSelectSticker} />
            <Choice selectedSticker={this.state.selectedSticker} />
          </div>
        </div>
      </>
    );
  }
}

export default App;
