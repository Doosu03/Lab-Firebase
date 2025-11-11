// JavaScript Document - Timeout de sesión
(function() {
    let tiempoInactividad;
    const TIEMPO_LIMITE = 3 * 60 * 1000; // 3 minutos en milisegundos

    function reiniciarTimer() {
        clearTimeout(tiempoInactividad);
        tiempoInactividad = setTimeout(cerrarSesionPorInactividad, TIEMPO_LIMITE);
    }

    function cerrarSesionPorInactividad() {
        var auth = firebase.apps[0].auth();
        auth.signOut().then(() => {
            alert('Sesión cerrada por inactividad (3 minutos sin actividad)');
            window.location.href = 'login.html';
        }).catch((error) => {
            console.error('Error al cerrar sesión:', error);
            window.location.href = 'login.html';
        });
    }

    // Eventos que reinician el timer
    window.onload = reiniciarTimer;
    document.onmousemove = reiniciarTimer;
    document.onkeypress = reiniciarTimer;
    document.onscroll = reiniciarTimer;
    document.onclick = reiniciarTimer;
    document.ontouchstart = reiniciarTimer;
})();