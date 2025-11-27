// scripts/seedFirestore.js
// Usage: node ./scripts/seedFirestore.js
// Make sure you have installed firebase: npm install firebase
// And have a .env with REACT_APP_FIREBASE_* variables or the config constants in src/firebaseConfig.js

import('dotenv').then(dotenv => {
  dotenv.config();
  const { initializeApp } = require('firebase/app');
  const { getFirestore, collection, addDoc } = require('firebase/firestore');
  const cfg = {
    apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
    authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
    storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.REACT_APP_FIREBASE_APP_ID
  };

  const app = initializeApp(cfg);
  const db = getFirestore(app);

  (async () => {
    const products = require('../src/data/sampleProducts.json');
    const col = collection(db, 'products');
    for (const p of products) {
      try {
        const ref = await addDoc(col, p);
        console.log('Added', ref.id, p.title);
      } catch (err) {
        console.error('Error adding', p.title, err);
      }
    }
    console.log('Done seeding');
    process.exit(0);
  })();
});
