import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'actor-details-app',
  webDir: 'www',
  server: {
    androidScheme: 'https',
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: true
    },
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: "#ffffffff"
    }
  }
};

export default config;