## 🧩 ¿Qué hacen los Simuladores? (Explicación Funcional)

Esta plataforma web aloja dos herramientas interactivas diseñadas para automatizar y visualizar cálculos complejos que, de otro modo, requerirían mucho tiempo o fórmulas manuales tediosas.

---

### 🌡️ 1. Simulador de Transferencia de Calor
Este simulador modela la **Ley de Enfriamiento de Newton**. Su objetivo es predecir cómo cambia la temperatura de un objeto caliente (o frío) a lo largo del tiempo cuando se expone a un entorno con una temperatura diferente.

* **¿Para qué sirve?** Permite saber con precisión qué temperatura tendrá un cuerpo tras dejarlo reposar un tiempo determinado en un ambiente controlado.
* **¿Cómo funciona en la práctica?** 1. El usuario introduce la temperatura del entorno ($T_s$) y la temperatura inicial del objeto ($T_0$).
  2. Define la velocidad a la que el objeto pierde calor (constante $k$) y el tiempo transcurrido ($t$).
  3. El simulador procesa la curva exponencial de enfriamiento y devuelve instantáneamente la **temperatura final exacta**, redondeada al entero más cercano para facilitar su lectura.
* **Caso de uso real:** Calcular cuánto tiempo tarda una taza de café hirviendo en enfriarse hasta ser apta para el consumo en una habitación a temperatura ambiente.

---

### 🎲 2. Calculador de Combinaciones Complejas
Es una herramienta de análisis combinatorio y estadística que resuelve el cálculo de agrupaciones de elementos donde **el orden en el que se eligen no importa**. El sistema está diseñado para calcular dos escenarios independientes al mismo tiempo y mostrar su producto final.

* **¿Para qué sirve?** Para averiguar cuántas combinaciones o "grupos" posibles se pueden formar al seleccionar una cantidad de elementos ($r$) de un total disponible ($n$).
* **¿Cómo funciona en la práctica?**
  1. El usuario ingresa los datos para dos conjuntos distintos ($C_1$ y $C_2$).
  2. El sistema valida que la cantidad a elegir no sea mayor que el total disponible (evitando errores matemáticos).
  3. Calcula el factorial de los números de forma interna y muestra el resultado parcial de cada grupo de forma limpia y formateada.
  4. Multiplica ambos resultados para entregar las **combinaciones totales acumuladas**.
* **Caso de uso real:** Si quieres saber cuántas parejas de juego diferentes se pueden formar en un torneo si tienes un grupo de 10 jugadores en la Categoría A y 8 jugadores en la Categoría B.

├── index.html          # Interfaz principal y estructura de los simuladores
├── css/
│   └── styles.css      # Estilos globales, diseño moderno y responsive
└── js/
    └── script.js       # Script único: contiene la lógica de ambos simuladores 
