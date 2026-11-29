
import { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Gamepad2, Bot, Laugh, Sparkles, Palette, Moon, Users,
  Trophy, Search, Bell, Compass, Star, Heart,
  Menu, X, Zap, ArrowRight, Clock, RotateCcw,
  Brain, Medal, Shuffle, ThumbsUp, Smile
} from "lucide-react";

import Dreamverse from "./Dreamverse";
import Createverse from "./Createverse";
import Calmverse from "./Calmverse";
import Friendverse from "./Friendverse";
import Togetherverse from "./Togetherverse";
import "./App.css";

const API = "http://127.0.0.1:8000";

const zones = [
  { name: "PLAYVERSE", desc: "Games, puzzles and challenges", icon: Gamepad2, color: "#a78bfa", tag: "PLAY NOW", detail: "Play games, solve puzzles and challenge yourself." },
  { name: "FRIENDVERSE", desc: "Meet your AI companions", icon: Bot, color: "#67e8f9", tag: "MEET AI", detail: "Discover virtual companions and intelligent conversations." },
  { name: "LAUGHVERSE", desc: "Jokes, memes and funny stories", icon: Laugh, color: "#fbbf24", tag: "GET FUNNY", detail: "Explore jokes, memes and funny stories." },
  { name: "DREAMVERSE", desc: "Explore magical adventures", icon: Sparkles, color: "#f0abfc", tag: "EXPLORE", detail: "Enter imaginative worlds and interactive adventures." },
  { name: "CREATEVERSE", desc: "Create art, avatars and ideas", icon: Palette, color: "#fb91b8", tag: "CREATE", detail: "Express your imagination with creative activities." },
  { name: "CALMVERSE", desc: "Relax, breathe and recharge", icon: Moon, color: "#86efac", tag: "UNWIND", detail: "Relax with peaceful activities." },
  { name: "TOGETHERVERSE", desc: "Connect, share and play together", icon: Users, color: "#93c5fd", tag: "CONNECT", detail: "Connect with friends and communities." },
  { name: "REWARDVERSE", desc: "Earn rewards and unlock levels", icon: Trophy, color: "#fcd34d", tag: "VIEW REWARDS", detail: "Collect badges and track your achievements." }
];

const jokeData = {
  All: [
    ["Why did the computer go to the doctor?", "Because it had a virus! 😂"],
    ["What do you call a sleeping dinosaur?", "A dino-snore! 🦖"],
    ["Why did the math book look sad?", "Because it had too many problems! 📚"],
    ["What do clouds wear under their clothes?", "Thunderwear! ☁️"],
    ["Why was the bicycle tired?", "Because it was two-tired! 🚲"]
  ],
  Programming: [
    ["Why do programmers prefer dark mode?", "Because light attracts bugs! 🐛"],
    ["Why did the developer go broke?", "Because they used up all their cache! 💻"],
    ["What is a programmer's favorite place?", "The Foo Bar! 😄"],
    ["Why did the function break up with the variable?", "It needed more space!"]
  ],
  Animals: [
    ["Why are fish so smart?", "Because they live in schools! 🐟"],
    ["What do you call a bear with no teeth?", "A gummy bear! 🐻"],
    ["Why did the cat sit on the computer?", "To keep an eye on the mouse! 🐱"],
    ["What do you call an alligator in a vest?", "An investigator! 🐊"]
  ],
  OneLiners: [
    ["I told my computer I needed a break.", "Now it won't stop sending me KitKat ads! 🍫"],
    ["I used to hate facial hair.", "But then it grew on me! 😄"],
    ["My bed is a magical place.", "I suddenly remember everything I forgot to do! 🛏️"],
    ["I asked the librarian if the library had books on paranoia.", "She whispered, 'They're right behind you.'"]
  ]
};

const createCards = () => {
  const values = ["🚀", "🌈", "🎮", "🦄", "🌟", "🎨"];
  return [...values, ...values]
    .sort(() => Math.random() - 0.5)
    .map((value, index) => ({ id: index, value, matched: false }));
};

function App() {
  const [apiStatus, setApiStatus] = useState("Connecting...");
  const [active, setActive] = useState("Discover");
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);

  const [cards, setCards] = useState(createCards);
  const [flipped, setFlipped] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [gameRunning, setGameRunning] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const [jokeCategory, setJokeCategory] = useState("All");
  const [jokeIndex, setJokeIndex] = useState(0);
  const [likedJokes, setLikedJokes] = useState([]);

  useEffect(() => {
    axios.get(`${API}/health`)
      .then(() => setApiStatus("Connected"))
      .catch(() => setApiStatus("Offline"));
  }, []);

  useEffect(() => {
    if (!gameRunning || gameWon) return;
    const timer = setInterval(() => setSeconds(value => value + 1), 1000);
    return () => clearInterval(timer);
  }, [gameRunning, gameWon]);

  const navItems = [
    { name: "Discover", icon: Compass },
    { name: "My Universe", icon: Star },
    { name: "Favorites", icon: Heart },
    { name: "Achievements", icon: Trophy }
  ];

  const displayedZones = zones.filter(zone =>
    (active === "Favorites" ? favorites.includes(zone.name) : true) &&
    (active !== "Discover" ||
      zone.name.toLowerCase().includes(search.toLowerCase()) ||
      zone.desc.toLowerCase().includes(search.toLowerCase()))
  );

  const goHome = () => {
    setSelectedZone(null);
    setActive("Discover");
    setSearch("");
  };

  const openZone = zone => {
    setSelectedZone(zone);
    setActive(zone.name);
    setSearch("");
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleFavorite = name => {
    setFavorites(old => old.includes(name)
      ? old.filter(item => item !== name)
      : [...old, name]);
  };

  const startGame = () => {
    setCards(createCards());
    setFlipped([]);
    setMoves(0);
    setGameScore(0);
    setSeconds(0);
    setGameWon(false);
    setGameRunning(true);
  };

  const flipCard = card => {
    if (!gameRunning || card.matched || flipped.includes(card.id) || flipped.length === 2) return;

    const next = [...flipped, card.id];
    setFlipped(next);

    if (next.length === 2) {
      setMoves(value => value + 1);

      const first = cards.find(item => item.id === next[0]);
      const second = cards.find(item => item.id === next[1]);

      if (first.value === second.value) {
        setTimeout(() => {
          setCards(old => {
            const updated = old.map(item =>
              next.includes(item.id) ? { ...item, matched: true } : item
            );

            if (updated.every(item => item.matched)) {
              setGameWon(true);
              setGameRunning(false);
            }

            return updated;
          });

          setGameScore(value => value + 100);
          setFlipped([]);
        }, 450);
      } else {
        setTimeout(() => setFlipped([]), 850);
      }
    }
  };

  const formatTime = value =>
    `${Math.floor(value / 60).toString().padStart(2, "0")}:${(value % 60).toString().padStart(2, "0")}`;

  const currentJokes = jokeData[jokeCategory];
  const currentJoke = currentJokes[jokeIndex % currentJokes.length];
  const jokeKey = `${jokeCategory}-${jokeIndex}`;

  const nextJoke = () => {
    setJokeIndex(value => (value + 1) % currentJokes.length);
  };

  const changeJokeCategory = category => {
    setJokeCategory(category);
    setJokeIndex(0);
  };

  const toggleLikeJoke = () => {
    setLikedJokes(old => old.includes(jokeKey)
      ? old.filter(item => item !== jokeKey)
      : [...old, jokeKey]);
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Sparkles size={23} /></div>
          <span>JOY<span className="brand-light">VERSE</span></span>
          <button className="mobile-close" onClick={() => setMenuOpen(false)}><X /></button>
        </div>

        <div className="sidebar-label">YOUR UNIVERSE</div>

        <nav>
          {navItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? "nav-active" : ""}`}
                onClick={() => {
                  setActive(item.name);
                  setSelectedZone(null);
                  setMenuOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
                {item.name === "Favorites" && favorites.length > 0 &&
                  <span className="nav-count">{favorites.length}</span>}
                {active === item.name && <span className="nav-dot" />}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <div className="upgrade-icon"><Zap size={20} /></div>
            <h3>Your universe awaits!</h3>
            <p>Discover something wonderful every day.</p>
            <button onClick={goHome}>Explore more <ArrowRight size={15} /></button>
          </div>

          <div className="profile">
            <div className="avatar">J</div>
            <div><strong>Joy Explorer</strong><small>Free Explorer</small></div>
            <span className="profile-menu">•••</span>
          </div>
        </div>
      </aside>

      {menuOpen && <div className="mobile-overlay" onClick={() => setMenuOpen(false)} />}

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}><Menu /></button>

          <div className="breadcrumb">
            Universe <span>/</span> <strong>{selectedZone?.name || active}</strong>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={17} />
              <input
                placeholder="Search your universe..."
                value={search}
                onChange={event => {
                  setSearch(event.target.value);
                  setActive("Discover");
                  setSelectedZone(null);
                }}
              />
              {search && <button onClick={() => setSearch("")}><X size={15} /></button>}
            </div>

            <button className="notification"><Bell size={19} /><i /></button>
            <div className="top-avatar">J</div>
          </div>
        </header>

        {selectedZone?.name === "TOGETHERVERSE" ? (
          <>
            <button className="back-button" onClick={goHome}>← Back to Discover</button>
            <Togetherverse />
          </>
        ) : selectedZone?.name === "FRIENDVERSE" ? (
          <>
            <button className="back-button" onClick={goHome}>← Back to Discover</button>
            <Friendverse />
          </>
        ) : selectedZone?.name === "CALMVERSE" ? (
          <>
            <button className="back-button" onClick={goHome}>← Back to Discover</button>
            <Calmverse />
          </>
        ) : selectedZone?.name === "CREATEVERSE" ? (
          <section className="universe-page">
            <button className="back-button" onClick={goHome}>← Back to Discover</button>
            <Createverse />
          </section>
        ) : selectedZone?.name === "DREAMVERSE" ? (
          <section className="universe-page">
            <button className="back-button" onClick={goHome}>← Back to Discover</button>
            <Dreamverse />
          </section>
        ) : selectedZone?.name === "LAUGHVERSE" ? (
          <section className="universe-page">
            <button className="back-button" onClick={goHome}>← Back to Discover</button>

            <div className="laugh-hero">
              <div className="laugh-icon"><Laugh size={38} /></div>
              <div className="eyebrow">WELCOME TO LAUGHVERSE</div>
              <h1>Let the laughter begin!</h1>
              <p>A little laughter makes every day brighter.</p>
            </div>

            <div className="joke-panel">
              <div className="eyebrow">CHOOSE YOUR HUMOUR</div>

              <div className="joke-categories">
                {Object.keys(jokeData).map(category => (
                  <button
                    key={category}
                    className={jokeCategory === category ? "category-active" : ""}
                    onClick={() => changeJokeCategory(category)}
                  >
                    {category === "Programming" ? "💻" :
                      category === "Animals" ? "🐾" :
                      category === "OneLiners" ? "⚡" : "🎭"}
                    {" "}{category === "OneLiners" ? "One-liners" : category}
                  </button>
                ))}
              </div>

              <div className="joke-card">
                <div className="joke-card-icon"><Smile size={27} /></div>
                <span className="joke-number">JOKE {jokeIndex + 1} / {currentJokes.length}</span>
                <h2>{currentJoke[0]}</h2>
                <div className="joke-divider" />
                <p>{currentJoke[1]}</p>

                <div className="joke-actions">
                  <button className="primary-button" onClick={nextJoke}>
                    <Shuffle size={16} /> Next Joke
                  </button>
                  <button
                    className={`like-joke ${likedJokes.includes(jokeKey) ? "liked" : ""}`}
                    onClick={toggleLikeJoke}
                  >
                    <ThumbsUp size={17} />
                    {likedJokes.includes(jokeKey) ? "Liked" : "Like"}
                  </button>
                </div>
              </div>

              <div className="joke-likes">
                <Heart size={15} /> Your liked jokes: {likedJokes.length}
              </div>
            </div>
          </section>
        ) : selectedZone?.name === "PLAYVERSE" ? (
          <section className="universe-page">
            <button className="back-button" onClick={goHome}>← Back to Discover</button>

            <div className="universe-hero" style={{ "--zone-color": selectedZone.color }}>
              <div className="universe-icon"><Gamepad2 size={45} /></div>
              <div className="eyebrow">WELCOME TO PLAYVERSE</div>
              <h1>Let the games begin!</h1>
              <p>Train your memory, beat your best score and have fun.</p>
            </div>

            <div className="game-panel">
              <div className="game-heading">
                <div>
                  <div className="eyebrow">MINI GAME 01</div>
                  <h2><Brain size={23} /> Memory Match</h2>
                </div>
                <span className="game-label">EASY · 6 PAIRS</span>
              </div>

              <div className="game-stats">
                <div><Clock /><span>TIME</span><strong>{formatTime(seconds)}</strong></div>
                <div><Gamepad2 /><span>MOVES</span><strong>{moves}</strong></div>
                <div><Star /><span>SCORE</span><strong>{gameScore}</strong></div>
                <div><Medal /><span>PAIRS</span><strong>{cards.filter(card => card.matched).length / 2}/6</strong></div>
              </div>

              {!gameRunning && !gameWon && (
                <div className="game-start">
                  <p>Find all matching pairs of symbols to win!</p>
                  <button className="primary-button" onClick={startGame}>
                    <Gamepad2 size={17} /> Start Game
                  </button>
                </div>
              )}

              {gameRunning && (
                <div className="memory-grid">
                  {cards.map(card => (
                    <button
                      key={card.id}
                      className={`memory-card ${flipped.includes(card.id) || card.matched ? "memory-revealed" : ""} ${card.matched ? "memory-matched" : ""}`}
                      onClick={() => flipCard(card)}
                      disabled={card.matched || flipped.includes(card.id)}
                    >
                      {flipped.includes(card.id) || card.matched ? card.value : "?"}
                    </button>
                  ))}
                </div>
              )}

              {gameWon && (
                <div className="game-won">
                  <div className="win-icon">🏆</div>
                  <h2>You did it!</h2>
                  <p>You matched all pairs in {moves} moves.</p>
                  <strong>{gameScore} POINTS</strong>
                  <button className="primary-button" onClick={startGame}>
                    <RotateCcw size={16} /> Play Again
                  </button>
                </div>
              )}

              {gameRunning && (
                <button className="restart-button" onClick={startGame}>
                  <RotateCcw size={15} /> Restart Game
                </button>
              )}
            </div>
          </section>
        ) : selectedZone ? (
          <section className="universe-page">
            <button className="back-button" onClick={goHome}>← Back to Discover</button>

            <div className="universe-hero" style={{ "--zone-color": selectedZone.color }}>
              <div className="universe-icon">
                {(() => {
                  const Icon = selectedZone.icon;
                  return <Icon size={45} />;
                })()}
              </div>

              <div className="eyebrow">WELCOME TO YOUR WORLD</div>
              <h1>{selectedZone.name}</h1>
              <p>{selectedZone.detail}</p>

              <button className="favorite-button" onClick={() => toggleFavorite(selectedZone.name)}>
                <Heart
                  size={17}
                  fill={favorites.includes(selectedZone.name) ? "currentColor" : "none"}
                />
                {favorites.includes(selectedZone.name) ? "Saved to Favorites" : "Add to Favorites"}
              </button>
            </div>

            <div className="universe-feature">
              <Sparkles size={34} />
              <h2>Your adventure starts here!</h2>
              <p>We will build the interactive {selectedZone.name} experience in the next stages.</p>
              <button className="primary-button" onClick={goHome}>
                Explore other universes <ArrowRight size={16} />
              </button>
            </div>
          </section>
        ) : active === "Achievements" ? (
          <section className="universe-page">
            <div className="eyebrow">YOUR PROGRESS</div>
            <h1>Achievements</h1>

            <div className="achievement-grid">
              <div className="achievement-card"><Star /><h3>First Explorer</h3><p>Discover your universe.</p><span>UNLOCKED</span></div>
              <div className="achievement-card"><Heart /><h3>Joy Collector</h3><p>Save a favorite universe.</p><span>{favorites.length ? "UNLOCKED" : "LOCKED"}</span></div>
              <div className="achievement-card"><Trophy /><h3>Universe Master</h3><p>Explore all eight universes.</p><span>IN PROGRESS</span></div>
            </div>
          </section>
        ) : (
          <>
            {active === "Discover" && (
              <section className="welcome-section">
                <div className="welcome-copy">
                  <div className="eyebrow">
                    <span className="live-dot" /> YOUR PERSONAL HAPPINESS UNIVERSE
                  </div>
                  <h1>Welcome to your<br /><span>JOYVERSE.</span></h1>
                  <p>
                    A little world of wonder, creativity and happiness.<br className="desktop-break" />
                    What would you like to explore today?
                  </p>
                  <button
                    className="primary-button"
                    onClick={() => document.getElementById("zones")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Explore universe <ArrowRight size={17} />
                  </button>
                </div>

                <div className="hero-art">
                  <div className="orbit orbit-one" />
                  <div className="orbit orbit-two" />
                  <div className="planet planet-main"><Sparkles size={57} /></div>
                  <div className="planet planet-small"><Star size={25} /></div>
                  <div className="floating-star star-one">✦</div>
                  <div className="floating-star star-two">✧</div>
                  <div className="floating-star star-three">✦</div>
                  <div className="hero-caption">✧ YOUR WORLD. YOUR MAGIC.</div>
                </div>
              </section>
            )}

            {active === "Discover" && (
              <section className="stats-row">
                <div className="stat-card"><div className="stat-icon purple"><Compass /></div><div><strong>8</strong><span>Unique universes</span></div></div>
                <div className="stat-card"><div className="stat-icon pink"><Heart /></div><div><strong>∞</strong><span>Ways to have fun</span></div></div>
                <div className="stat-card"><div className="stat-icon blue"><Zap /></div><div><strong>24/7</strong><span>Ready to explore</span></div></div>
                <div className="stat-card"><div className="stat-icon gold"><Star /></div><div><strong>1</strong><span>Universe for you</span></div></div>
              </section>
            )}

            <section className="zones-section" id="zones">
              <div className="section-heading">
                <div>
                  <div className="eyebrow">FIND YOUR HAPPY PLACE</div>
                  <h2>
                    {active === "Favorites" ? "Favorite universes" :
                      active === "My Universe" ? "My universe" : "Explore the universes"}
                  </h2>
                  <p>Eight amazing worlds. Endless possibilities.</p>
                </div>
                <div className="zone-count"><Sparkles size={15} /> {displayedZones.length} WORLDS</div>
              </div>

              <div className="zones-grid">
                {displayedZones.map((zone, index) => {
                  const Icon = zone.icon;

                  return (
                    <motion.article
                      className="zone-card"
                      key={zone.name}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * .05 }}
                      whileHover={{ y: -6 }}
                      style={{ "--zone-color": zone.color }}
                    >
                      <div className="zone-card-top">
                        <div className="zone-icon"><Icon size={25} /></div>
                        <span className="zone-number">0{index + 1}</span>
                      </div>

                      <h3>{zone.name}</h3>
                      <p>{zone.desc}</p>

                      <div className="zone-actions">
                        <button className="zone-link" onClick={() => openZone(zone)}>
                          {zone.tag} <ArrowRight size={15} />
                        </button>
                        <button
                          className="zone-favorite"
                          onClick={() => toggleFavorite(zone.name)}
                        >
                          <Heart
                            size={17}
                            fill={favorites.includes(zone.name) ? "currentColor" : "none"}
                          />
                        </button>
                      </div>
                      <div className="zone-glow" />
                    </motion.article>
                  );
                })}
              </div>

              {displayedZones.length === 0 && (
                <div className="empty-search">No universes found. Try another search.</div>
              )}
            </section>
          </>
        )}

        <footer>
          <div className="footer-brand"><Sparkles size={16} /> JOYVERSE</div>
          <span>Explore. Play. Laugh. Relax.</span>
          <span className={`api-status ${apiStatus === "Connected" ? "api-online" : ""}`}>
            <i /> API {apiStatus}
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;
