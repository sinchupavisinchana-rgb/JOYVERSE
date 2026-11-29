
import { useState } from "react";
import { Sparkles, BookOpen, RotateCcw, ArrowRight } from "lucide-react";

const stories = [
  {
    title: "The Mystery of the Lost Kingdom",
    intro: "You discover an ancient map hidden inside an old library. It shows a mysterious kingdom that disappeared centuries ago.",
    choices: [
      { text: "Follow the glowing map", next: "forest" },
      { text: "Ask the old librarian", next: "librarian" }
    ]
  },
  {
    id: "forest",
    title: "The Enchanted Forest",
    intro: "You enter a glowing forest. A magical fox appears and offers to guide you through the trees.",
    choices: [
      { text: "Trust the magical fox", next: "castle" },
      { text: "Explore the forest alone", next: "river" }
    ]
  },
  {
    id: "librarian",
    title: "The Librarian's Secret",
    intro: "The librarian reveals that the kingdom is protected by an ancient crystal. You must find it before sunset.",
    choices: [
      { text: "Search the hidden tunnel", next: "crystal" },
      { text: "Visit the mountain temple", next: "mountain" }
    ]
  }
];

const endings = {
  castle: {
    title: "The Royal Discovery",
    text: "The fox leads you to a beautiful castle. You discover the lost kingdom and become its honorary explorer. Your adventure ends with a new beginning!"
  },
  river: {
    title: "The River of Stars",
    text: "You find a magical river filled with sparkling stars. Its water reveals the secrets of the lost kingdom. You have discovered a hidden wonder!"
  },
  crystal: {
    title: "The Crystal Guardian",
    text: "You discover the ancient crystal and restore the kingdom's magic. The people celebrate your bravery!"
  },
  mountain: {
    title: "The Mountain Legend",
    text: "At the temple, you discover an ancient legend and unlock the kingdom's greatest treasure!"
  }
};

function Dreamverse() {
  const [step, setStep] = useState("start");
  const [history, setHistory] = useState([]);

  const current = stories.find(story => story.id === step);
  const ending = endings[step];

  const choose = next => {
    setHistory(old => [...old, step]);
    setStep(next);
  };

  const restart = () => {
    setStep("start");
    setHistory([]);
  };

  return (
    <section className="universe-page dreamverse-page">
      <div className="dream-hero">
        <div className="dream-icon"><Sparkles size={38} /></div>
        <div className="eyebrow">WELCOME TO DREAMVERSE</div>
        <h1>Every choice creates a new adventure.</h1>
        <p>Enter a magical story and choose your own path.</p>
      </div>

      <div className="story-panel">
        <div className="story-label"><BookOpen size={17} /> INTERACTIVE STORY</div>

        {step === "start" ? (
          <>
            <h2>{stories[0].title}</h2>
            <p>{stories[0].intro}</p>
            <button className="primary-button" onClick={() => setStep("forest")}>
              Begin adventure <ArrowRight size={16} />
            </button>
            <div className="story-choice-list">
              {stories[0].choices.map(choice => (
                <button key={choice.next} onClick={() => choose(choice.next)}>
                  {choice.text} <ArrowRight size={15} />
                </button>
              ))}
            </div>
          </>
        ) : ending ? (
          <div className="story-ending">
            <div className="ending-symbol">🏆</div>
            <div className="eyebrow">YOUR STORY ENDING</div>
            <h2>{ending.title}</h2>
            <p>{ending.text}</p>
            <button className="primary-button" onClick={restart}>
              <RotateCcw size={16} /> Play again
            </button>
          </div>
        ) : current ? (
          <>
            <div className="eyebrow">CHAPTER {history.length + 1}</div>
            <h2>{current.title}</h2>
            <p>{current.intro}</p>
            <h3>What will you do?</h3>
            <div className="story-choice-list">
              {current.choices.map(choice => (
                <button key={choice.next} onClick={() => choose(choice.next)}>
                  {choice.text} <ArrowRight size={15} />
                </button>
              ))}
            </div>
          </>
        ) : (
          <p>Story not found. Please restart.</p>
        )}
      </div>

      <button className="story-restart" onClick={restart}>
        <RotateCcw size={15} /> Restart story
      </button>
    </section>
  );
}

export default Dreamverse;
