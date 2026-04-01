import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.voicememo.parser',
  appName: 'Dream Log',
  webDir: 'dist',
  server: { androidScheme: 'https' },
};

export default config;
