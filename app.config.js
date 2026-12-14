const { expo } = require('./app.json');

module.exports = {
  ...expo,
  plugins: [
    ...expo.plugins.filter(plugin => plugin !== 'react-native-google-mobile-ads'),
    ['react-native-google-mobile-ads', { androidAppId: process.env.ADMOB_ANDROID_APP_ID }],
  ],
};
