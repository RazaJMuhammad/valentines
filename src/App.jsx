import { useState } from "react";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noClickCount, setNoClickCount] = useState(0);
  const [isShaking, setIsShaking] = useState(false);

  const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really?",
    "Think again!",
    "Are you certain?",
    "Maybe reconsider?",
    "Give it another thought?",
    "You might regret this...",
    "Absolutely certain?",
    "This is a mistake!",
    "Final answer?",
    "Don't break my heart 💔",
    "Pretty please?",
    "You're breaking my heart!",
    "One more chance?",
  ];

  const sadTexts = [
    "woww you're so mean 😢",
    "ouch... that hurts 💔",
    "my heart is breaking 😭",
    "really? meanie! 😿",
    "you're cruel 😔",
    "why do you hate love? 💔",
    "cupid is crying now 😢",
    "even roses are wilting 🥀",
    "you monster! 😱",
    "my tears could fill an ocean 🌊",
    "love is dead 💀",
    "how could you? 😭",
    "this is tragic 🎭",
    "Shakespeare cried 📖",
    "even puppies are sad now 🐶",
  ];

  const handleNoClick = () => {
    setNoClickCount((prev) => prev + 1);
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500);
  };

  const handleYesClick = () => {
    setAccepted(true);
    // Trigger confetti and celebration
  };

  const getYesButtonSize = () => {
    const baseSize = 1;
    const increment = 0.3;
    return baseSize + noClickCount * increment;
  };

  const getNoButtonSize = () => {
    const baseSize = 1;
    const decrement = 0.05;
    return Math.max(0.4, baseSize - noClickCount * decrement);
  };

  if (accepted) {
    return <CelebrationScreen />;
  }

  return (
    <div className="app-container">
      <div className="hearts-background">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="floating-heart"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              fontSize: `${Math.random() * 20 + 10}px`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      <div className={`content-wrapper ${isShaking ? "shake" : ""}`}>
        <div className="image-container">
          <div className="cute-image">
            {/* <span className="emoji-large">🥺</span> */}
            <div className="heart-eyes">
              <span>💖</span>
              <span>💖</span>
            </div>
          </div>
        </div>

        <h1 className="question">Will you be my Valentine? 💝</h1>

        {noClickCount > 0 && (
          <p className="sad-text pulse">
            {sadTexts[Math.min(noClickCount - 1, sadTexts.length - 1)]}
          </p>
        )}

        <div className="buttons-container">
          <button
            className="yes-button"
            onClick={handleYesClick}
            style={{
              transform: `scale(${getYesButtonSize()})`,
              transition: "transform 0.3s ease",
            }}
          >
            Yes! 💕
          </button>

          <button
            className="no-button"
            onClick={handleNoClick}
            style={{
              transform: `scale(${getNoButtonSize()})`,
              transition: "transform 0.3s ease",
            }}
          >
            {noButtonTexts[Math.min(noClickCount, noButtonTexts.length - 1)]}
          </button>
        </div>

        {noClickCount > 3 && (
          <p className="hint-text bounce">
            👆 The YES button is looking pretty good, isn't it? 👆
          </p>
        )}
      </div>
    </div>
  );
}

function CelebrationScreen() {
  const [fallingItems] = useState(() => {
    const items = [];
    const emojis = ["🌹", "💐", "🌸", "🧸", "💖", "💕", "💝", "🎀", "🌺", "💗"];
    for (let i = 0; i < 50; i++) {
      items.push({
        id: i,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 3 + 3,
      });
    }
    return items;
  });

  return (
    <div className="celebration-container">
      <div className="falling-items">
        {fallingItems.map((item) => (
          <div
            key={item.id}
            className="falling-item"
            style={{
              left: `${item.left}%`,
              animationDelay: `${item.delay}s`,
              animationDuration: `${item.duration}s`,
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      <div className="celebration-content">
        <div className="success-animation">
          <div className="heart-burst">
            {[...Array(12)].map((_, i) => (
              <span
                key={i}
                className="burst-heart"
                style={{
                  transform: `rotate(${i * 30}deg) translateY(-100px)`,
                }}
              >
                💖
              </span>
            ))}
          </div>
          <h1 className="yay-text">Yayyyy! 🎉</h1>
        </div>

        <div className="celebration-message">
          <p className="main-message">
            You are the best person in the whole world! 💕 (I have to drive to
            Benoni again...){" "}
          </p>
          <div className="love-gif">
            <span className="beating-heart">❤️</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
