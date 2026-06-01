import { auth, db } from "../../firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.6.0/firebase-firestore.js";

// কান্ট্রি লিস্ট
fetch('https://restcountries.com/v3.1/all').then(res => res.json()).then(data => {
    const s = document.getElementById("country");
    data.sort((a,b) => a.name.common.localeCompare(b.name.common)).forEach(c => {
        s.innerHTML += `<option value="${c.name.common}">${c.name.common}</option>`;
    });
});

document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", userCredential.user.uid), {
            firstName: document.getElementById("firstName").value,
            email: email, createdAt: new Date()
        });
        alert("Registration Successful!");
        window.location.href = "login.html";
    } catch (err) { alert(err.message); }
});
