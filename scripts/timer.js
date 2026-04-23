function actualizarCronometro() {
    const ahora = new Date();
    let año = ahora.getFullYear();
    let mes = ahora.getMonth();
    
    // Definir la fecha objetivo: día 28 del mes actual
    let objetivo = new Date(año, mes, 28, 0, 0, 0);

    // Si ya pasó el 28, fijarlo para el 28 del próximo mes
    if (ahora > objetivo) {
        objetivo.setMonth(mes + 1);
    }

    // Calcular la diferencia en milisegundos
    const diferencia = objetivo - ahora;

    // Conversión a días, horas, minutos, segundos
    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);

    // Actualizar el HTML
    document.getElementById("days").innerText = dias < 10 ? '0' + dias : dias;
    document.getElementById("hours").innerText = horas < 10 ? '0' + horas : horas;
    document.getElementById("minutes").innerText = minutos < 10 ? '0' + minutos : minutos;
    document.getElementById("seconds").innerText = segundos < 10 ? '0' + segundos : segundos;

    // Si la cuenta regresiva termina (diferencia < 0), se recarga o muestra mensaje
    if (diferencia < 0) {
        clearInterval(intervalo);
        document.getElementById("countdown").innerHTML = "¡Es el día 28!";
    }
}

// Ejecutar cada segundo
const intervalo = setInterval(actualizarCronometro, 1000);
actualizarCronometro(); // Ejecutar inmediatamente para evitar retraso de 1s
