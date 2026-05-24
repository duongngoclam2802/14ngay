import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Since we only have the DB URL, we can initialize with just the databaseURL.
// For a fully secure app, you'd need apiKey, projectId, etc., but for Realtime DB only 
// without auth (if rules are open), databaseURL is often enough to connect.
const firebaseConfig = {
  databaseURL: "https://kjhgfd-da37e-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "kjhgfd-da37e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
