// JavaScript Document
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        if (!firebase.apps.length) {
            console.error('Firebase no está inicializado');
            return;
        }

        var db = firebase.apps[0].firestore();
        var container = firebase.apps[0].storage().ref();

        const txtPosic = document.querySelector('#txtPosic');
        const txtSigno = document.querySelector('#txtSigno');
        const txtRango = document.querySelector('#txtRango');
        const txtElemento = document.querySelector('#txtElemento');
        const txtAstro = document.querySelector('#txtAstro');
        const txtPiedra = document.querySelector('#txtPiedra');
        const txtArchi = document.querySelector('#txtArchi');
        const btnLoad = document.querySelector('#btnLoad');

        btnLoad.addEventListener('click', function(){
            const archivo = txtArchi.files[0];
            
            if(!archivo){
                alert('Debe seleccionar una imagen');
                return;
            }
            
            if(!txtPosic.value || !txtSigno.value || !txtRango.value || 
               !txtElemento.value || !txtAstro.value || !txtPiedra.value){
                alert('Debe completar todos los campos');
                return;
            }

            const nomarch = archivo.name;
            const metadata = {
                contentType: archivo.type
            };
            
            btnLoad.disabled = true;
            btnLoad.innerHTML = '<i class="fa fa-spinner fa-spin me-2"></i>Subiendo...';
            
            const subir = container.child('zodiaco/' + nomarch).put(archivo, metadata);
            
            subir
                .then(snapshot => snapshot.ref.getDownloadURL())
                .then(url => {
                    return db.collection("datosZodiaco").add({
                        "posic": parseInt(txtPosic.value),
                        "signo": txtSigno.value,
                        "rango": txtRango.value,
                        "elemento": txtElemento.value,
                        "astro": txtAstro.value,
                        "piedra": txtPiedra.value,
                        "url": url
                    });
                })
                .then(function(docRef) {
                    alert("Signo agregado exitosamente. ID: " + docRef.id);
                    limpiar();
                })
                .catch(function(error) {
                    console.error("Error completo:", error);
                    alert("Error al agregar signo: " + error.message);
                })
                .finally(function() {
                    btnLoad.disabled = false;
                    btnLoad.innerHTML = '<i class="fa fa-cloud-upload-alt me-2"></i>Insertar';
                });
        });

        function limpiar(){
            txtPosic.value = '';
            txtSigno.value = '';
            txtRango.value = '';
            txtElemento.value = '';
            txtAstro.value = '';
            txtPiedra.value = '';
            txtArchi.value = '';
            txtPosic.focus();
        }
    }, 500);
});