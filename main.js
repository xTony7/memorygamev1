// ─────────────────────────────────────────────
// MAPA de números a emojis
// Cada número del 1 al 8 representa una pareja
// ─────────────────────────────────────────────
const emojis = {
    1: '🧜‍♀️',  // sirena
    2: '🦄',    // unicornio
    3: '🌈',    // arcoíris
    4: '🚗',    // carro
    5: '❤️',    // corazón
    6: '🕷️',    // araña
    7: '🌟',    // estrella (extra por si amplías)
    8: '🎃'     // calabaza (extra por si amplías)
};

// ─────────────────────────────────────────────
// VARIABLES DE ESTADO
// ─────────────────────────────────────────────
let tarjetasDestapadas = 0;
let tarjeta1 = null;
let tarjeta2 = null;
let primerResultado = null;
let segundoResultado = null;
let movimientos = 0;
let aciertos = 0;
let bloqueado = false;     // evita clics mientras se compara
let intervalo = null;
let tiempoRestante = 120;

// ─────────────────────────────────────────────
// GENERACIÓN DEL MAZO ALEATORIO
// 8 pares = 16 cartas
// ─────────────────────────────────────────────
let numeros = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
numeros = numeros.sort(() => Math.random() - 0.5);

// ─────────────────────────────────────────────
// TEMPORIZADOR
// Arranca al cargar la página y descuenta 1 seg
// cada segundo. Si llega a 0, muestra Game Over.
// ─────────────────────────────────────────────
function iniciarTemporizador() {
    intervalo = setInterval(() => {
        tiempoRestante--;
        document.getElementById('tiempo').textContent = tiempoRestante;

        if (tiempoRestante <= 0) {
            clearInterval(intervalo);
            bloquearTodo();
            mostrarModal('⏰ ¡Se acabó el tiempo! Inténtalo de nuevo.');
        }
    }, 1000);
}

// ─────────────────────────────────────────────
// FUNCIÓN PRINCIPAL: destapar(id)
// Se llama con el id del botón presionado (0-15)
// ─────────────────────────────────────────────
function destapar(id) {
    // Si el juego está bloqueado (comparando pareja) no hacer nada
    if (bloqueado) return;

    const boton = document.getElementById(id);

    // Evitar doble clic en la misma carta
    if (boton.disabled) return;

    tarjetasDestapadas++;

    if (tarjetasDestapadas === 1) {
        // ── PRIMERA CARTA ──
        tarjeta1 = boton;
        primerResultado = numeros[id];

        // Mostrar emoji y marcar visualmente
        tarjeta1.innerHTML = emojis[primerResultado];
        tarjeta1.classList.add('destapada');
        tarjeta1.disabled = true;

    } else if (tarjetasDestapadas === 2) {
        // ── SEGUNDA CARTA ──
        tarjeta2 = boton;
        segundoResultado = numeros[id];

        // Mostrar emoji y marcar visualmente
        tarjeta2.innerHTML = emojis[segundoResultado];
        tarjeta2.classList.add('destapada');
        tarjeta2.disabled = true;

        // Incrementar movimientos y actualizar DOM
        movimientos++;
        document.getElementById('movimientos').textContent = movimientos;

        // Bloquear mientras se evalúa la pareja
        bloqueado = true;

        // ── COMPARAR ──
        if (primerResultado === segundoResultado) {
            // ✅ ACIERTO
            aciertos++;
            document.getElementById('aciertos').textContent = aciertos;

            tarjeta1.classList.add('acierto');
            tarjeta2.classList.add('acierto');

            // Resetear estado para la siguiente pareja
            resetearTurno();

            // Verificar si ganó (8 pares encontrados)
            if (aciertos === 8) {
                clearInterval(intervalo);
                setTimeout(() => {
                    mostrarModal(`🎉 ¡Ganaste en ${movimientos} movimientos!`);
                }, 300);
            }
        } else {
            // ❌ NO COINCIDEN — tapar después de 1 segundo
            setTimeout(() => {
                tarjeta1.innerHTML = '?';
                tarjeta2.innerHTML = '?';
                tarjeta1.classList.remove('destapada');
                tarjeta2.classList.remove('destapada');
                tarjeta1.disabled = false;
                tarjeta2.disabled = false;

                resetearTurno();
            }, 1000);
        }
    }
}

// ─────────────────────────────────────────────
// RESETEAR estado entre turnos
// ─────────────────────────────────────────────
function resetearTurno() {
    tarjetasDestapadas = 0;
    tarjeta1 = null;
    tarjeta2 = null;
    primerResultado = null;
    segundoResultado = null;
    bloqueado = false;
}

// ─────────────────────────────────────────────
// BLOQUEAR TODOS LOS BOTONES (fin del juego)
// ─────────────────────────────────────────────
function bloquearTodo() {
    for (let i = 0; i < 16; i++) {
        document.getElementById(i).disabled = true;
    }
}

// ─────────────────────────────────────────────
// MODAL de victoria / game over
// ─────────────────────────────────────────────
function mostrarModal(mensaje) {
    document.getElementById('mensajeModal').textContent = mensaje;
    document.getElementById('overlay').classList.remove('oculto');
}

// ─────────────────────────────────────────────
// REINICIAR el juego desde cero
// ─────────────────────────────────────────────
function reiniciar() {
    // Detener temporizador actual
    clearInterval(intervalo);

    // Resetear variables
    tarjetasDestapadas = 0;
    tarjeta1 = null;
    tarjeta2 = null;
    primerResultado = null;
    segundoResultado = null;
    movimientos = 0;
    aciertos = 0;
    bloqueado = false;
    tiempoRestante = 120;

    // Nuevo mazo aleatorio
    numeros = [1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8];
    numeros = numeros.sort(() => Math.random() - 0.5);

    // Resetear botones
    for (let i = 0; i < 16; i++) {
        const btn = document.getElementById(i);
        btn.innerHTML = '?';
        btn.disabled = false;
        btn.className = '';
    }

    // Resetear DOM estadísticas
    document.getElementById('aciertos').textContent = '0';
    document.getElementById('movimientos').textContent = '0';
    document.getElementById('tiempo').textContent = '120';

    // Ocultar modal
    document.getElementById('overlay').classList.add('oculto');

    // Arrancar nuevo temporizador
    iniciarTemporizador();
}

// ─────────────────────────────────────────────
// INICIO al cargar la página
// ─────────────────────────────────────────────
iniciarTemporizador();
