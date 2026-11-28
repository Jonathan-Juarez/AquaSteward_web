// Importa los scripts base de Firebase para Service Worker
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js');

// Inicializa Firebase con la configuración de tu proyecto web
firebase.initializeApp({
    apiKey: "AIzaSyDCVXaPCmVe3h0qJ6tvUzlibU0qgE3ecEg",
    authDomain: "aquasteward-edb59.firebaseapp.com",
    projectId: "aquasteward-edb59",
    storageBucket: "aquasteward-edb59.firebasestorage.app",
    messagingSenderId: "413114762545",
    appId: "1:413114762545:web:cbb06069e72e1d6437dc10"
});

// Activa la instancia de mensajería en segundo plano
const messaging = firebase.messaging();