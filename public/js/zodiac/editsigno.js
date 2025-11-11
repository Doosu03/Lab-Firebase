document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        if (!firebase.apps.length) {
            console.error('Firebase no está inicializado');
            return;
        }

        var db = firebase.apps[0].firestore();
        var container = firebase.apps[0].storage().ref();

        // Obtener ID del signo desde URL
        const urlParams = new URLSearchParams(window.location.search);
        const signoId = urlParams.get('id');

        if (!signoId) {
            alert('No se especificó un signo para editar');
            window.location.href = 'lista.html';
            return;
        }

        const txtPosic = document.querySelector('#txtPosic');
        const txtSigno = document.querySelector('#txtSigno');
        const txtRango = document.querySelector('#txtRango');
        const txtElemento = document.querySelector('#txtElemento');
        const txtAstro = document.querySelector('#txtAstro');
        const txtPiedra = document.querySelector('#txtPiedra');
        const txtArchi = document.querySelector('#txtArchi');
        const btnActualizar = document.querySelector('#btnActualizar');
        const imgPreview = document.querySelector('#imgPreview');
        const loading = document.querySelector('#loading');
        const formEditar = document.querySelector('#formEditar');

        let urlActual = '';

        // Cargar datos del signo
        db.collection("datosZodiaco").doc(signoId).get()
            .then(function(doc) {
                if (doc.exists) {
                    const data = doc.data();
                    txtPosic.value = data.posic;
                    txtSigno.value = data.signo;
                    txtRango.value = data.rango;
                    txtElemento.value = data.elemento || '';
                    txtAstro.value = data.astro || '';
                    txtPiedra.value = data.piedra || '';
                    urlActual = data.url;
                    imgPreview.src = data.url;

                    loading.style.display = 'none';
                    formEditar.style.display = 'block';
                } else {
                    alert('Signo no encontrado');
                    window.location.href = 'lista.html';
                }
            })
            .catch(function(error) {
                console.error("Error al cargar signo:", error);
                alert("Error al cargar el signo: " + error.message);
            });

        // Actualizar signo
        btnActualizar.addEventListener('click', function() {
            if (!txtSigno.value || !txtRango.value || !txtElemento.value || 
                !txtAstro.value || !txtPiedra.value) {
                alert('Debe completar todos los campos');
                return;
            }

            btnActualizar.disabled = true;
            btnActualizar.innerHTML = '<i class="fa fa-spinner fa-spin me-2"></i>Guardando...';

            const archivo = txtArchi.files[0];

            if (archivo) {
                // Si hay nueva imagen, subirla primero
                const nomarch = archivo.name;
                const metadata = { contentType: archivo.type };
                const subir = container.child('zodiaco/' + nomarch).put(archivo, metadata);

                subir
                    .then(snapshot => snapshot.ref.getDownloadURL())
                    .then(url => actualizarDatos(url))
                    .catch(error => {
                        console.error("Error al subir imagen:", error);
                        alert("Error al subir la imagen: " + error.message);
                        btnActualizar.disabled = false;
                        btnActualizar.innerHTML = '<i class="fa fa-save me-2"></i>Guardar Cambios';
                    });
            } else {
                // Si no hay nueva imagen, actualizar solo los datos
                actualizarDatos(urlActual);
            }
        });

        function actualizarDatos(url) {
            db.collection("datosZodiaco").doc(signoId).update({
                "signo": txtSigno.value,
                "rango": txtRango.value,
                "elemento": txtElemento.value,
                "astro": txtAstro.value,
                "piedra": txtPiedra.value,
                "url": url
            })
            .then(function() {
                alert("Signo actualizado exitosamente");
                window.location.href = 'lista.html';
            })
            .catch(function(error) {
                console.error("Error al actualizar:", error);
                alert("Error al actualizar el signo: " + error.message);
                btnActualizar.disabled = false;
                btnActualizar.innerHTML = '<i class="fa fa-save me-2"></i>Guardar Cambios';
            });
        }
    }, 500);
});