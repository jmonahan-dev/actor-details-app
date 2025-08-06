const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

//Load variables from .env
dotenv.config();

const targetPath = path.join(__dirname, 'src/environments/environment.ts');

const envConfig = `
export const environment = {
  production: false,
  firebaseConfig: {
    apiKey: '${process.env.FIREBASE_API_KEY}',
    authDomain: '${process.env.AUTH_DOMAIN}',
    projectId: '${process.env.PROJECT_ID}',
    storageBucket: '${process.env.STORAGE_BUCKET}',
    messagingSenderId: '${process.env.MESSAGING_SENDER_ID}',
    appId: '${process.env.APP_ID}',
    measurementId: '${process.env.MEASUREMENT_ID}'
  },
  apiKey: '${process.env.API_KEY}'
};
`;

fs.writeFileSync(targetPath, envConfig, { encoding: 'utf8' });
console.log(`✅ Generated environment.ts from .env`);
