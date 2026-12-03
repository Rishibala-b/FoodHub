import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
    getAuth,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Reuse the existing FoodHub Firebase project configuration.
const firebaseConfig = {
    apiKey: "AIzaSyASuS_4lfAz3qei4aEcoDgQQcfN7MYWCt0",
    authDomain: "foodhub-5efbf.firebaseapp.com",
    projectId: "foodhub-5efbf",
    storageBucket: "foodhub-5efbf.appspot.com",
    messagingSenderId: "831378176970",
    appId: "1:831378176970:web:a1db277043722a12426d33"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Wait until Firebase restores the signed-in user's session.
function getSignedInUser() {
    return new Promise((resolve, reject) => {
        const unsubscribe = onAuthStateChanged(
            auth,
            (user) => {
                unsubscribe();
                if (user) {
                    resolve(user);
                } else {
                    reject(new Error("Please sign in before placing an order."));
                }
            },
            (error) => {
                unsubscribe();
                reject(error);
            }
        );
    });
}

// Expose a small helper for the existing non-module cart.js file.
window.saveFoodHubOrder = async function (orderData) {
    const user = await getSignedInUser();

    return addDoc(collection(db, "orders"), {
        ...orderData,
        userId: user.uid,
        customerEmail: user.email,
        createdAt: serverTimestamp(),
        status: "pending"
    });
};
