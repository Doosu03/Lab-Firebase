// Esperar a que Firebase esté completamente inicializado
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        if (!firebase.apps.length) {
            console.error('Firebase no está inicializado');
            return;
        }
        
        var db = firebase.apps[0].firestore();
        const tabla = document.querySelector('#tabla');

        function cargarSignos() {
            db.collection("datosZodiaco").orderBy('posic', 'asc').get()
                .then(function(query){
                    tabla.innerHTML = "";
                    var salida = "";
                    query.forEach(function(doc){
                        const data = doc.data();
                        salida += '<div class="divAnuncio m-3" onclick="editarSigno(\'' + doc.id + '\')">';
                        salida += '<div class="imgBlock"><img src="' + data.url + '" width="100%" alt="' + data.signo + '" /></div>';
                        salida += '<div class="signo-nombre">' + data.signo + '</div>';
                        salida += '<div class="signo-rango">' + data.rango + '</div>';
                        salida += '<div class="signo-detalles">';
                        salida += '<div class="signo-detalle-item"><span class="signo-detalle-label">Elemento:</span> <span>' + (data.elemento || 'N/A') + '</span></div>';
                        salida += '<div class="signo-detalle-item"><span class="signo-detalle-label">Astro:</span> <span>' + (data.astro || 'N/A') + '</span></div>';
                        salida += '<div class="signo-detalle-item"><span class="signo-detalle-label">Piedra:</span> <span>' + (data.piedra || 'N/A') + '</span></div>';
                        salida += '</div>';
                        salida += '</div>';
                    });
                    tabla.innerHTML = salida;
                })
                .catch(function(error) {
                    console.error("Error al cargar signos:", error);
                    tabla.innerHTML = '<div class="alert alert-danger">Error al cargar los signos: ' + error.message + '</div>';
                });
        }

        cargarSignos();
    }, 500);
});

function editarSigno(id) {
    window.location.href = 'editar.html?id=' + id;
}