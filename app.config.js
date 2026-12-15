const fs = require('fs');
const path = require('path');
const { withDangerousMod } = require('@expo/config-plugins');
const { expo } = require('./app.json');

const hasGoogleServices = fs.existsSync('./google-services.json');

const ROOM_PROGUARD_RULES = `
# Preserva classes geradas do Room/WorkManager no R8 em builds release
-keep class * extends androidx.room.RoomDatabase { *; }
-keep class androidx.work.** { *; }
-keep class com.google.android.gms.ads.** { *; }
`;

function withWorkManagerProguard(config) {
  return withDangerousMod(config, [
    'android',
    async cfg => {
      const proguardPath = path.join(
        cfg.modRequest.platformProjectRoot,
        'app',
        'proguard-rules.pro',
      );
      const current = fs.existsSync(proguardPath) ? fs.readFileSync(proguardPath, 'utf8') : '';
      if (!current.includes('androidx.room.RoomDatabase')) {
        fs.writeFileSync(proguardPath, `${current}\n${ROOM_PROGUARD_RULES}`, 'utf8');
      }
      return cfg;
    },
  ]);
}

const baseConfig = {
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

module.exports = withWorkManagerProguard(baseConfig);
