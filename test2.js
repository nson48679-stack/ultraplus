const fs = require('fs');
const js = fs.readFileSync('kimson_files/script.js', 'utf8');
const mockDOM = `
const window = { location: { origin: "" }, isVipUser: false };
const document = {
  getElementById: (id) => {
    if (id === 'appTabNormal' || id === 'appTabVip') return null;
    return {
      style: {},
      classList: { toggle: () => {}, remove: () => {}, add: () => {} },
      addEventListener: () => {},
      appendChild: () => {}
    };
  },
  createElement: () => ({ style: {}, classList: {}, appendChild: () => {} }),
  addEventListener: () => {}
};
`;
try {
  eval(mockDOM + js);
  console.log("No top-level execution errors!");
} catch(e) {
  console.log("Execution error:", e);
}
