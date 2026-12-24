// Each entry: [greeting, language name, language code]
const greetings = [
  ["Hello, world", "English", "en"],
  ["Hola, mundo", "Spanish", "es"],
  ["Bonjour, le monde", "French", "fr"],
  ["Hallo, Welt", "German", "de"],
  ["Olá, mundo", "Portuguese", "pt"],
  ["こんにちは世界", "Japanese", "ja"],
  ["안녕, 세상", "Korean", "ko"],
  ["你好，世界", "Chinese", "zh"],
];

const heading = document.getElementById("greeting");
const label = document.getElementById("language");
let index = 0;

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % greetings.length; // wrap back to the start
  const [text, name, code] = greetings[index];
  heading.textContent = text;
  heading.lang = code;
  label.textContent = name;

  // Restart the CSS animation: remove the class, force a reflow, add it back
  heading.classList.remove("pop");
  void heading.offsetWidth;
  heading.classList.add("pop");
});
