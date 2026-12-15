const fs = require('fs');
const { expo } = require('./app.json');

const hasGoogleServices = fs.existsSync('./google-services.json');

module.exports = {
  ...expo,
  android: {
    ...expo.android,
    ...(hasGoogleServices ? { googleServicesFile: './google-services.json' } : {}),
  },
  plugins: [
    ...expo.plugins.filter(
      plugin => plugin !== 'react-native-google-mobile-ads' && plugin !== 'expo-notifications',
    ),
    'expo-notifications',
    ['react-native-google-mobile-ads', { androidAppId: process.env.ADMOB_ANDROID_APP_ID }],
  ],
};
