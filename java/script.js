/**
 * =========================================================================
 * FUNCIONES PURAS Y MATEMÁTICAS
 * =========================================================================
 */

// 1. Función obligatoria para calcular el factorial de forma iterativa limpia [Requisito Técnico 2.2]
function calcularFactorial(num) {
    let n = BigInt(num);
    if (n < 0n) return 0n;
    if (n === 0n || n === 1n) return 1n;
    
    let resultado = 1n;
    for (let i = 2n; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

// 2. Función matemática combinatoria C(n, r) utilizando BigInt [Requisito Técnico 2.2]
function calcularCombinacion(n, r) {
    if (r < 0 || n < 0 || r > n) return 0n; // Validación matemática
    
    const numerador = calcularFactorial(n);
    const denominador = calcularFactorial(r) * calcularFactorial(n - r);
    return numerador / denominador;
}

// 3. Función matemática de la Ley de Enfriamiento (Transferencia de Calor) [Requisito Técnico 2.1]
function calcularTransferenciaCalor(ts, t0, k, t) {
    // Fórmula: T = Ts + (T0 - Ts) * e^(-k * t)
    return ts + (t0 - ts) * Math.exp(-k * t);
}


/**
 * =========================================================================
 * PROCESADORES INTERACTIVOS Y MANIPULACIÓN DEL DOM
 * =========================================================================
 */

// --- PROCESADOR DEL EJERCICIO 1 (CALOR) ---
function ejecutarSimulacionCalor() {
    // Estricta captura de datos mediante document.getElementById().value [Requisito Técnico 3]
    const tsValue = document.getElementById("ts").value;
    const t0Value = document.getElementById("t0").value;
    const kValue  = document.getElementById("k_const").value;
    const tValue  = document.getElementById("t_time").value;

    // Conversión a punto flotante numérico estándar
    const ts = parseFloat(tsValue);
    const t0 = parseFloat(t0Value);
    const k  = parseFloat(kValue);
    const t  = parseFloat(tValue);

    // Validación nativa preventiva en caso de datos corruptos o vacíos
    if (isNaN(ts) || isNaN(t0) || isNaN(k) || isNaN(t)) {
        alert("Por favor, rellene todos los campos del simulador de calor de forma válida.");
        return;
    }

    // Estructurar los parámetros obligatoriamente en un vector (arreglo indexado)
    const vectorCalor = [ts, t0, k, t];

    // Extracción limpia desde los índices de nuestro vector para procesar la fórmula
    const resultadoExacto = calcularTransferenciaCalor(vectorCalor[0], vectorCalor[1], vectorCalor[2], vectorCalor[3]);

    // Redondear el resultado final al entero más cercano con Math.round() [Requisito Técnico 2.1]
    const resultadoRedondeado = Math.round(resultadoExacto);

    // Renderizar dinámicamente en el contenedor visual correspondiente
    document.getElementById("resultado-calor").innerText = `${resultadoRedondeado} °F`;
}


// --- PROCESADOR DEL EJERCICIO 2 (COMBINACIONES) ---
function ejecutarSimulacionCombinaciones() {
    // Captura estricta de datos desde el formulario HTML [Requisito Técnico 3]
    const n1 = parseInt(document.getElementById("n1").value);
    const r1 = parseInt(document.getElementById("r1").value);
    const n2 = parseInt(document.getElementById("n2").value);
    const r2 = parseInt(document.getElementById("r2").value);

    const pantallaTotal = document.getElementById("resultado-comb");

    // Almacenamiento directo en una estructura de vector de objetos
    const vectorComponentes = [
        { n: n1, r: r1 },
        { n: n2, r: r2 }
    ];

    // Validación requerida para evitar desbordamientos o valores incompatibles (r > n) [Requisito Técnico 3]
    if (vectorComponentes[0].r > vectorComponentes[0].n || vectorComponentes[1].r > vectorComponentes[1].n) {
        document.getElementById("badge-c1").innerText = "Error en datos";
        document.getElementById("badge-c2").innerText = "Error en datos";
        pantallaTotal.innerText = "❌ Error obligatorio: 'r' no puede ser mayor que 'n'";
        pantallaTotal.style.color = "#ff3333";
        pantallaTotal.style.borderColor = "#ff3333";
        pantallaTotal.style.textShadow = "0 0 10px #ff3333";
        return;
    }

    // Restablecer estilos en caso de éxito
    pantallaTotal.style.color = "var(--neon-green)";
    pantallaTotal.style.borderColor = "rgba(57, 255, 20, 0.3)";
    pantallaTotal.style.textShadow = "var(--glow-green)";

    // Resolver operaciones invocando las posiciones fijas del vector
    const combinacion1 = calcularCombinacion(vectorComponentes[0].n, vectorComponentes[0].r);
    const combinacion2 = calcularCombinacion(vectorComponentes[1].n, vectorComponentes[1].r);
    
    // Producto final de la ecuación combinada (BigInt con BigInt) [Requisito Técnico 2.2]
    const granTotalCombinaciones = combinacion1 * combinacion2;

    // Renderizado en los badges parciales de la interfaz
    document.getElementById("badge-c1").innerHTML = `C(${vectorComponentes[0].n}, ${vectorComponentes[0].r}) = <strong>${combinacion1.toLocaleString()}</strong>`;
    document.getElementById("badge-c2").innerHTML = `C(${vectorComponentes[1].n}, ${vectorComponentes[1].r}) = <strong>${combinacion2.toLocaleString()}</strong>`;

    // Renderizar la respuesta final formateada [Requisito Técnico 2.2]
    pantallaTotal.innerText = `${granTotalCombinaciones.toLocaleString()} combinaciones totales`;
}


/**
 * =========================================================================
 * INICIALIZACIÓN DE EVENTOS DEL DOM
 * =========================================================================
 */
document.addEventListener("DOMContentLoaded", () => {
    // Ejecutar simulaciones automáticas de prueba al cargar por primera vez la página [Requisitos 2.1 y 2.2]
    ejecutarSimulacionCalor(); // Debe dar 59 °F
    ejecutarSimulacionCombinaciones(); // Debe dar 175,223,510

    // Vincular la escucha de eventos 'click' de los botones con sus respectivas funciones [Requisito Técnico 3]
    document.getElementById("btn-calcular-calor").addEventListener("click", ejecutarSimulacionCalor);
    document.getElementById("btn-calcular-comb").addEventListener("click", ejecutarSimulacionCombinaciones);
});