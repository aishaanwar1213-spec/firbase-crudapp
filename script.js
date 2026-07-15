
// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
    import {getFirestore,
addDoc,
collection,
getDocs, deleteDoc ,doc, getDoc, updateDoc
    } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
  import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-analytics.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDwdtE-8TrGwf1Y7WNGdkbyfhflSBNm9jw",
    authDomain: "core-crowbar-493822-q9.firebaseapp.com",
    projectId: "core-crowbar-493822-q9",
    storageBucket: "core-crowbar-493822-q9.firebasestorage.app",
    messagingSenderId: "668894135956",
    appId: "1:668894135956:web:6c1d91b448671b7af21681",
    measurementId: "G-N3ZTPRCN3R"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
const db = getFirestore(app)
  const notif = document.querySelector('.notify');


  //create data in firestore
async function addData() {
    try {
        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;

        const refDoc = await addDoc(collection(db, "smit"), {
            name: name,
            email: email
        });

        notif.innerHTML = `✅ Data added successfully!`;
        console.log(refDoc.id);

    } catch (error) {
        console.error(error);
        notif.innerHTML = error.message;
    }
    notif.innerHTML = "✅ Todo added successfully!";
}
// Clear input fields
document.querySelector("#name").value = "";
document.querySelector("#email").value = "";

// Refresh table
await getData();
  let submit = document.querySelector('#add_data');
  submit.addEventListener('click', addData);

  // Read all the data 

  async function getData() {
    
    let getuser = await getDocs(collection(db,"smit"));
let html = ''
  getuser.forEach((doc)=>{
let data = doc.data();

html += `<tr> <td>${data.name}</td>
<td>${data.email}</td>
<td>
  <button class="delete" onclick="deleteData('${doc.id}')">
    Delete
  </button>
</td>
<td>
    <button class="update" onclick="updateData('${doc.id}')">
        Update
    </button>
</td>
</tr>`

  })
  document.querySelector('.table table').innerHTML = html
  }

  getData()
 // delete data

   window.deleteData =async function (id) {
  await deleteDoc(doc(db, "smit", id));

            notif.innerHTML = `✅ Datadeleted successfully!`;
           notif.classList.add("show");
           setTimeout(()=>{
            notif.classList.remove("show");

           },2000);
 await getData();
     } 
///update data
let updateId = "";

window.updateData = async function (id) {

    updateId = id;

    const updatedDoc = await getDoc(doc(db, "smit", id));
    const data = updatedDoc.data();

    document.querySelector("#name").value = data.name;
    document.querySelector("#email").value = data.email;

    // Show Update button
    document.querySelector("#update_data").style.display = "inline-block";

    // Hide Add button
    document.querySelector("#add_data").style.display = "none";
}
async function updateTodo() {

    try {

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;

        await updateDoc(doc(db, "smit", updateId), {
            name,
            email
        });

        notif.innerHTML = "✅ Todo updated successfully!";

        // Clear inputs
        document.querySelector("#name").value = "";
        document.querySelector("#email").value = "";

        // Reset update id
        updateId = "";

        // Hide Update button
        document.querySelector("#update_data").style.display = "none";

        // Show Add button
        document.querySelector("#add_data").style.display = "inline-block";

        // Refresh table
        await getData();

    } catch (error) {
        console.log(error);
        notif.innerHTML = error.message;
    }
}
document
    .querySelector("#update_data")
    .addEventListener("click", updateTodo);