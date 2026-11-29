
import { useState } from "react";
import { Palette, Download, Sparkles, Type, RotateCcw } from "lucide-react";

const backgrounds = [
  { name: "Midnight", value: "#17152e" },
  { name: "Ocean", value: "#123b57" },
  { name: "Sunset", value: "#713b62" },
  { name: "Forest", value: "#174b40" },
  { name: "Dream", value: "#513c78" },
  { name: "Rose", value: "#793f57" }
];

const fonts = [
  { name: "Modern", value: "Arial, sans-serif" },
  { name: "Elegant", value: "Georgia, serif" },
  { name: "Classic", value: "'Times New Roman', serif" },
  { name: "Bold", value: "Impact, sans-serif" }
];

function Createverse() {
  const [text, setText] = useState("Create your own magic.");
  const [background, setBackground] = useState(backgrounds[0].value);
  const [font, setFont] = useState(fonts[0].value);
  const [textColor, setTextColor] = useState("#ffffff");
  const [fontSize, setFontSize] = useState(32);

  const downloadDesign = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 1200;

    const context = canvas.getContext("2d");

    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.fillStyle = textColor;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `bold ${fontSize * 2}px ${font}`;

    const words = text.split(" ");
    const lines = [];
    let line = "";

    words.forEach(word => {
      const testLine = line ? `${line} ${word}` : word;

      if (context.measureText(testLine).width > 950 && line) {
        lines.push(line);
        line = word;
      } else {
        line = testLine;
      }
    });

    if (line) lines.push(line);

    const lineHeight = fontSize * 2.5;
    const startY = canvas.height / 2 - ((lines.length - 1) * lineHeight) / 2;

    lines.forEach((item, index) => {
      context.fillText(item, canvas.width / 2, startY + index * lineHeight);
    });

    const link = document.createElement("a");
    link.download = "my-joyverse-wallpaper.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  const resetDesign = () => {
    setText("Create your own magic.");
    setBackground(backgrounds[0].value);
    setFont(fonts[0].value);
    setTextColor("#ffffff");
    setFontSize(32);
  };

  return (
    <section className="universe-page createverse-page">
      <div className="create-hero">
        <div className="create-icon"><Palette size={38} /></div>
        <div className="eyebrow">WELCOME TO CREATEVERSE</div>
        <h1>Your imagination. Your creation.</h1>
        <p>Design a beautiful wallpaper with your own words and style.</p>
      </div>

      <div className="create-layout">
        <div className="create-controls">
          <h2><Sparkles size={20} /> Design Studio</h2>

          <label htmlFor="design-text">Your message</label>
          <textarea
            id="design-text"
            value={text}
            maxLength={120}
            onChange={event => setText(event.target.value)}
            placeholder="Write something inspiring..."
          />

          <div className="control-group">
            <label>Background theme</label>
            <div className="background-options">
              {backgrounds.map(item => (
                <button
                  key={item.name}
                  title={item.name}
                  aria-label={item.name}
                  className={`background-swatch ${background === item.value ? "swatch-active" : ""}`}
                  style={{ background: item.value }}
                  onClick={() => setBackground(item.value)}
                />
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Font style</label>
            <select value={font} onChange={event => setFont(event.target.value)}>
              {fonts.map(item => (
                <option key={item.name} value={item.value}>{item.name}</option>
              ))}
            </select>
          </div>

          <div className="control-group">
            <label>Text color</label>
            <input
              type="color"
              value={textColor}
              onChange={event => setTextColor(event.target.value)}
            />
          </div>

          <div className="control-group">
            <label>Text size: {fontSize}px</label>
            <input
              type="range"
              min="18"
              max="48"
              value={fontSize}
              onChange={event => setFontSize(Number(event.target.value))}
            />
          </div>

          <div className="create-actions">
            <button className="primary-button" onClick={downloadDesign}>
              <Download size={17} /> Download Wallpaper
            </button>
            <button className="reset-design" onClick={resetDesign}>
              <RotateCcw size={16} /> Reset
            </button>
          </div>
        </div>

        <div className="create-preview-panel">
          <div className="preview-heading"><Type size={17} /> LIVE PREVIEW</div>
          <div
            className="wallpaper-preview"
            style={{ background }}
          >
            <div
              className="wallpaper-text"
              style={{
                color: textColor,
                fontFamily: font,
                fontSize: `clamp(18px, ${fontSize / 1.4}px, 42px)`
              }}
            >
              {text || "Your design appears here..."}
            </div>
            <div className="wallpaper-brand">✦ JOYVERSE ✦</div>
          </div>
          <p className="preview-note">Your design updates instantly as you edit it.</p>
        </div>
      </div>
    </section>
  );
}

export default Createverse;
