# Reporte: Módulo de Préstamos y Multas

Resumen muy simple del funcionamiento implementado:

- Se amplió la clase `Libro` (`src/entidades/Libro.js`):
  - `diasPrestamo` (arrow): devuelve 15 si el libro está prestado, 0 si está disponible.
  - `estaDisponible()` (tradicional): devuelve booleano de disponibilidad.
  - `validarISBN` (static arrow): valida ISBN de exactamente 6 dígitos.

- Se agregó la clase `Prestamo` (`src/entidades/Prestamo.js`):
  - Propiedades: `libro`, `usuario`, `fechaPrestamo`, `fechaDevolucion`, `multa`.
  - `registrarDevolucion()` (tradicional): marca la devolución, calcula multa y libera el libro.
  - `calcularMulta` (arrow): $2 por día de retraso (solo si ya hay fecha de devolución).
  - `_diasTranscurridos()` (privada tradicional): días entre préstamo y devolución.
  - `infoPrestamo()` usa una arrow interna para mostrar el estado.

- Se amplió `BibliotecaService` (`src/services/BibliotecaService.js`):
  - Nueva propiedad `prestamos` (array).
  - `registrarPrestamo` (arrow): registra nuevo préstamo si libro y usuario existen.
  - `buscarPrestamosPorUsuario` (tradicional con callback): filtra préstamos por usuario.
  - `calcularMultasPendientes` (arrow con reduce): suma multas actuales.

- Se actualizó `src/app.js` para simular:
  - Registrar préstamo con `registrarPrestamo`.
  - Usar `setTimeout` para simular 20 días, ajustar `fechaPrestamo` y luego `registrarDevolucion()`.
  - Buscar préstamos por usuario (callback tradicional).
  - Mostrar multas totales con `calcularMultasPendientes()`.

Cómo ejecutar (en macOS zsh):

```bash
cd "$(dirname "$0")"/..   # situarse en la raíz del proyecto si se ejecuta desde scripts
npm start
```

Archivo donde añadir tu enlace a GitHub:

- Añade la URL de tu repo de GitHub aquí: `Enlace del código en GitHub: https://github.com/usuario/tu-repo`

Nota: No he subido el código a GitHub por ti; para hacerlo desde esta carpeta:

```bash
git init
git add .
git commit -m "Agregar módulo de préstamos y multas"
git remote add origin <TU_REPO_GIT_URL>
git push -u origin main
```

Fin del reporte.
