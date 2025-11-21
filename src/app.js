import { BibliotecaService } from './services/BibliotecaService.js';
import { mostrarInfoFlecha } from './helpers/Funciones.js';
import { Libro } from './entidades/Libro.js';
import { Prestamo } from './entidades/Prestamo.js';


// Demostración función helper
console.log(mostrarInfoFlecha());

// Crear instancia del servicio
const biblioteca = new BibliotecaService();
console.log(biblioteca.infoSistema());

// Agregar datos usando diferentes métodos
biblioteca.agregarLibro("Cien años de soledad", "García Márquez", "123456");
biblioteca.registrarUsuario("Ana Torres", "001");

// Uso de método estático con función flecha
const libroDemo = Libro.crearLibroDemo();
biblioteca.libros.push(libroDemo);

// Buscar libros (con callback tradicional)
biblioteca.buscarLibroPorTitulo("soledad", function(resultados) {
  console.log("\nResultados de búsqueda (tradicional):");
  resultados.forEach(libro => console.log(libro.descripcion));
});

// Buscar usuarios (con callback flecha)
biblioteca.buscarUsuarioPorNombre("ana", resultados => {
  console.log("\nUsuarios encontrados (flecha):");
  resultados.forEach(user => console.log(user.nombre));
});

// Interactuar con métodos de instancia
const usuario = biblioteca.usuarios[0];
const libro = biblioteca.libros[0];

// Usar método tradicional
usuario.tomarPrestado(libro);

// Usar método flecha
usuario.devolverLibro(libro);

// Mostrar historial
usuario.mostrarHistorial();

// Parte: Simular préstamos y devoluciones simples
console.log('\n-- Simulación de préstamo --');
const prestamo = biblioteca.registrarPrestamo('123456', '001');
if (prestamo) {
  console.log(prestamo.infoPrestamo());

  // Buscar préstamos por usuario (callback tradicional)
  biblioteca.buscarPrestamosPorUsuario('001', function(resultados) {
    console.log('\nPréstamos encontrados (callback tradicional):');
    resultados.forEach(p => console.log(p.infoPrestamo()));
  });

  // Simular paso de 20 días y luego registrar devolución (usamos setTimeout para simular)
  setTimeout(() => {
    // ajustar la fecha de préstamo hacía 20 días para la simulación
    prestamo.fechaPrestamo = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000);
    prestamo.registrarDevolucion();
    console.log('\nDespués de la devolución (simulada 20 días):');
    console.log(prestamo.infoPrestamo());
    console.log('\nMultas totales pendientes:', biblioteca.calcularMultasPendientes());
  }, 1000);
} else {
  console.log('No se pudo crear el préstamo (libro o usuario no existen o libro no disponible).');
}