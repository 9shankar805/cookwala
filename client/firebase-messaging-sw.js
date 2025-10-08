// Firebase messaging service worker
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyBqe9Jy5RYaVXgCRHBX5r0Pt7aiRh-ujRE",
  authDomain: "cookwala-22bb4.firebaseapp.com",
  projectId: "cookwala-22bb4",
  storageBucket: "cookwala-22bb4.firebasestorage.app",
  messagingSenderId: "191210900359",
  appId: "1:191210900359:web:7ae87707778ef0367be122"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('Background message received:', payload);
  
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/favicon.ico'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});