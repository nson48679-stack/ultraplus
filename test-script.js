const fs = require('fs');
const jsdom = require("jsdom");
const { JSDOM } = jsdom;

const html = fs.readFileSync('index.html', 'utf8');
const dom = new JSDOM(html, {
  url: "https://kimson.vip/",
  runScripts: "dangerously"
});

const window = dom.window;
const document = window.document;

// Mock some things
window.alert = console.log;
window.localStorage = {
  getItem: () => null,
  setItem: () => {}
};
window.AudioContext = class {
  createBuffer() { return { getChannelData: () => [] }; }
  createBufferSource() { return { connect: () => {}, start: () => {} }; }
  createGain() { return { connect: () => {}, gain: { value: 0 } }; }
  createBiquadFilter() { return { connect: () => {}, frequency: { value: 0 } }; }
  close() {}
};
window.webkitAudioContext = window.AudioContext;

// Mock Firebase
window._db = { ref: () => ({ on: () => {} }) };

try {
  const code = fs.readFileSync('kimson_files/script.js', 'utf8');
  window.eval(code);
  console.log("Script executed successfully without throwing!");
} catch(e) {
  console.log("ERROR RUNNING SCRIPT:", e.message, e.stack);
}
