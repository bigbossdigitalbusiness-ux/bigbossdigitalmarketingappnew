import type { CapacitorConfig } from '@capacitor/cli';

const serverUrl =
  process.env.CAP_SERVER_URL || 'http://192.168.31.156:4050';

const config: CapacitorConfig = {
  appId: 'com.bigbossdigital.leadtracker',
  appName: 'Big Boss Digital Marketing',
  webDir: 'dist',
  server: {
    url: serverUrl,
    cleartext: true,
    androidScheme: 'http',
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
