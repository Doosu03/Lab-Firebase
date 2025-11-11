// JavaScript Document
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        if (!firebase.apps.length) {
            console.error('Firebase no está inicializado');
            return;
        }

        var db = firebase.apps[0].firestore();
        var auth = firebase.apps[0].auth();

        const txtEmail = document.querySelector('#txtEmail');
        const txtContra = document.querySelector('#txtContra');
        const btnLogin = document.querySelector('#btnLogin');

        btnLogin.addEventListener('click', function () {
            auth.signInWithEmailAndPassword(txtEmail.value, txtContra.value)
                .then((userCredential) => {
                    const user = userCredential.user;
                    const dt = new Date();
                    db.collection("datosUsuarios").where('idemp', '==', user.uid).get()
                        .then(function (docRef) {
                            docRef.forEach(function (doc){
                                doc.ref.update({ultAcceso: dt}).then(function (){
                                    document.location.href = 'index.html';
                                });
                            });
                        })
                        .catch(function (FirebaseError) {
                            alert("Error adding document: " + FirebaseError);
                        });
                })
                .catch((error) => {
                    alert("Error user access: " + error.message);
                });
        });
    }, 500);
});