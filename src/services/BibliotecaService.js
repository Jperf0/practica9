import { Libro } from '../entidades/Libro.js';
import { Usuario } from '../entidades/Usuario.js';
import { Prestamo } from '../entidades/Prestamo.js';
import { formatearFechaTradicional } from '../helpers/Funciones.js';

export class BibliotecaService {
  constructor() {
    this.libros = [];
    this.usuarios = [];
    this.inicioSistema = new Date();
    this.prestamos = [];
  }

  // Función tradicional
  agregarLibro(titulo, autor, isbn) {
    const libro = new Libro(titulo, autor, isbn);
    this.libros.push(libro);
    return libro;
  }

  // Función flecha asignada a propiedad
  registrarUsuario = (nombre, id) => {
    const usuario = new Usuario(nombre, id);
    this.usuarios.push(usuario);
    return usuario;
  };

  // Método que usa función tradicional externa
  infoSistema() {
    return `Sistema iniciado el: ${formatearFechaTradicional(this.inicioSistema)}`;
  }

  // Método con callback tradicional
  buscarLibroPorTitulo(titulo, callback) {
    const resultado = this.libros.filter(function(libro) {
      return libro.titulo.toLowerCase().includes(titulo.toLowerCase());
    });
    callback(resultado);
  }

  // Método con callback flecha
  buscarUsuarioPorNombre(nombre, callback) {
    const resultado = this.usuarios.filter(user => 
      user.nombre.toLowerCase().includes(nombre.toLowerCase())
    );
    callback(resultado);
  }

  // Arrow function: registrar un nuevo préstamo si libro y usuario existen
  registrarPrestamo = (libroId, usuarioId) => {
    const libro = this.libros.find(l => l.isbn === libroId);
    const usuario = this.usuarios.find(u => u.id === usuarioId);
    if (!libro || !usuario) return null;
    if (!libro.estaDisponible()) return null;
    // Usar método del usuario para tomar prestado (maneja historial y prestar())
    usuario.tomarPrestado(libro);
    const prestamo = new Prestamo(libro, usuario, new Date());
    this.prestamos.push(prestamo);
    return prestamo;
  };

  // Tradicional con callback: buscar préstamos por usuario
  buscarPrestamosPorUsuario(usuarioId, callback) {
    const resultados = this.prestamos.filter(p => p.usuario.id === usuarioId);
    callback(resultados);
  }

  // Arrow function con reduce: sumar multas pendientes
  calcularMultasPendientes = () => {
    return this.prestamos.reduce((s, p) => s + (p.multa || 0), 0);
  };
}