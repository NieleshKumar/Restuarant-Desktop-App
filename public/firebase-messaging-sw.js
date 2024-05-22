importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing in
// your app's Firebase config object.
// https://firebase.google.com/docs/web/setup#config-object
  firebase.initializeApp({
    apiKey: "AIzaSyDMEAz5epAALnxKUeVZ48UrMtJyXi9QKgI",
    authDomain: "fudeaze-restaurant-web.firebaseapp.com",
    projectId: "fudeaze-restaurant-web",
    storageBucket: "fudeaze-restaurant-web.appspot.com",
    messagingSenderId: "823253299876",
    appId: "1:823253299876:web:eaf6c96a3f88b108506c31"
  });

// Retrieve an instance of Firebase Messaging so that it can handle background
// messages.

// Open IndexedDB
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("FCMDatabase", 1);

    request.onerror = event => reject(event.target.error);
    request.onsuccess = event => resolve(event.target.result);

    request.onupgradeneeded = event => {
      const db = event.target.result;
      db.createObjectStore("Messages", { keyPath: "id", autoIncrement: true });
    };
  });
}

// Save message to IndexedDB
function saveMessage(message) {
  return openDatabase().then(db => {
    const transaction = db.transaction(["Messages"], "readwrite");
    const objectStore = transaction.objectStore("Messages");
    objectStore.add(message);
  });
}


const messaging = firebase.messaging();
messaging.onBackgroundMessage((payload) => {
    saveMessage(payload).then(() => {
    }).catch(error => {
      console.error('Error saving message to IndexedDB', error);
    });
    // Customize notification here
    const notificationTitle = 'Background Message Title';
    const notificationOptions = {
      body: 'Background Message body.',
      icon: '/firebase-logo.png'
    };
  
    self.registration.showNotification(notificationTitle, notificationOptions);
  });