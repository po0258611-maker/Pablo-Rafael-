import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.superclipe.app',
  appName: 'SuperClipe',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
