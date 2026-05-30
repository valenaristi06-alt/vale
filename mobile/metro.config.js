const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

// NativeWind's Metro watcher currently crashes under Node 24 with:
// "Cannot read properties of undefined (reading 'addedFiles')".
// Keep the Babel transform active, but avoid the unstable Metro wrapper so
// Expo Go can stay connected during development.
module.exports = config;
