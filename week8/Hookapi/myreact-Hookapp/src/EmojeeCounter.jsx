import { useEffect, useState } from "react";
import Love from "./assets/Love.png";
import Sad from "./assets/sad.png";
import Like from "./assets/like.png";
import "./App.css";

function EmojiCounter({ pic: selectedEmoji }) {
  const [image, setImage] = useState(Love);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const emojiImages = {
      Love,
      Like,
      Sad,
    };

    
    setImage(emojiImages[selectedEmoji] || Love);
  }, [selectedEmoji]);

  const handleClick = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="App">
      <p>
        {selectedEmoji}
        <button type="button" onClick={handleClick}>
          {count}
          <img src={image} alt={selectedEmoji} />
        </button>
      </p>
      <p>&nbsp;</p>
    </div>
  );
}

export default EmojiCounter;
