export class Prestamo {
  constructor(libro, usuario, fechaPrestamo) {
    this.libro = libro;
    this.usuario = usuario;
    this.fechaPrestamo = fechaPrestamo;
    this.fechaDevolucion = null;
    this.multa = 0;
  }

  // Método tradicional: registra la devolución, calcula multa y marca libro disponible
  registrarDevolucion() {
    this.fechaDevolucion = new Date();
    this.calcularMulta();
    this.libro.devolver();
    // quitar libro del usuario si está en su lista
    const idx = this.usuario.librosPrestados.findIndex(l => l.isbn === this.libro.isbn);
    if (idx !== -1) this.usuario.librosPrestados.splice(idx, 1);
    this.usuario.registrarEnHistorial(`Devolvió (desde préstamo): ${this.libro.titulo}`);
  }

  // Arrow function: calcula multa de $2 por día de retraso (solo si hay devolución)
  calcularMulta = () => {
    if (!this.fechaDevolucion) return 0;
    const dias = this._diasTranscurridos();
    const permitido = this.libro.diasPrestamo();
    const retraso = dias - permitido;
    this.multa = retraso > 0 ? retraso * 2 : 0;
    return this.multa;
  };

  // Función tradicional privada (convención _nombre)
  _diasTranscurridos() {
    if (!this.fechaDevolucion) return 0;
    const diff = this.fechaDevolucion - this.fechaPrestamo;
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }

  // Método que usa arrow function interna para mostrar estado
  infoPrestamo() {
    const estado = () => (this.fechaDevolucion ? 'Devuelto' : 'En préstamo');
    return `Préstamo: ${this.libro.descripcion} | Usuario: ${this.usuario.nombre} | Fecha préstamo: ${this.fechaPrestamo.toLocaleDateString()} | Estado: ${estado()} | Multa: $${this.multa}`;
  }
}
