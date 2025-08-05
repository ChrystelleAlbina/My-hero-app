import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.1/firebase-app.js";

import {
  getFirestore,
  collection,
  addDoc,
  onSnapshot,
  updateDoc,
  deleteDoc,
  doc,
} from "https://www.gstatic.com/firebasejs/9.22.1/firebase-firestore.js";

// config de l'app firebase
const firebaseConfig = {
  apiKey: "AIzaSyDeKmpjFTHtpdnhIimTZN5SN8i8WdCkRr4", // cle API publique
  authDomain: "super-heroine.firebaseapp.com", //domaine d'autenthification
  projectId: "super-heroine", // ID du projet
  storageBucket: "super-heroine.firebasestorage.app", // bucket de stockage pour les fichiers
  messagingSenderId: "834269429817", //ID de l'expediteur de message
  appId: "1:834269429817:web:d792a2990412566f024de8", // ID de l'application
  //   measurementId: "G-4THC66VT8P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// recuperation du service Firestone pour interagir avec les bases de données
const db = getFirestore(app);

// reference a la collection "super heroine"
const colRef = collection(db, "superheroes");

// interagir avec le DOM
const form = document.getElementById("hero-form");
const nameIn = document.getElementById("name");
const powerIn = document.getElementById("power");
const liste1 = document.getElementById("hero-list");

// create
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = nameIn.value.trim();
  const power = powerIn.value.trim();
  if (name && power) {
    // si tout est present
    await addDoc(colRef, {
      name,
      power,
      createAt: new Date(),
    });
    form.reset(); // reset formulaire
  }
});

// read affichage en temps réel
onSnapshot(colRef, (snapshot) => {
  liste1.innerHTML = ""; // vide liste
  snapshot.docs.forEach((docSnap) => {
    //parcours docs
    const data = docSnap.data(); //affiche docs
    const li = document.createElement("li"); //extrait dans une liste
    li.innerHTML = `
        <span><strong>${data.name}</strong> - ${data.power}</span>
        <div>
<button class="edit">modifier</button>
    <button class="delete">supprimer</button>    
</div>
 `;

    // update

    li.querySelector(".edit").onclick = async () => {
      //clique sur bouton
      const newPower = prompt("Nouveau pouvoir:", data.power); //demande new power
      if (newPower) {
        await updateDoc(doc(db, "superheroes", docSnap.id), {
          power: newPower,
        });
      }
    };

    //delete

    li.querySelector(".delete").onclick = async () => {
      if (confirm(`Supprimer ${data.name} ?`)) {
        // Supprime le document correspondant dans Firestore
        await deleteDoc(doc(db, "superheroes", docSnap.id));
      }
    };

    // Ajoute l'élément <li> construit à la liste HTML
    liste1.appendChild(li);
  });
});
