const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON en el body de las peticiones
app.use(express.json());

// ─────────────────────────────────────────────
//  Datos quemados (hardcoded) — array de estudiantes
// ─────────────────────────────────────────────
let students = [
  {
    id: 1,
    firstName: 'Juan',
    lastName: 'Pérez',
    age: 20,
    email: 'juan.perez@email.com',
    phone: '+503 7000 0000',
    address: {
      country: 'El Salvador',
      city: 'San Salvador',
    },
    isActive: true,
    courses: ['Matemáticas', 'Programación', 'Base de Datos'],
  },
  {
    id: 2,
    firstName: 'Ana',
    lastName: 'García',
    age: 22,
    email: 'ana.garcia@email.com',
    phone: '+503 7111 1111',
    address: {
      country: 'El Salvador',
      city: 'Santa Ana',
    },
    isActive: true,
    courses: ['Programación', 'Redes', 'Inglés Técnico'],
  },
  {
    id: 3,
    firstName: 'Carlos',
    lastName: 'López',
    age: 19,
    email: 'carlos.lopez@email.com',
    phone: '+503 7222 2222',
    address: {
      country: 'El Salvador',
      city: 'Soyapango',
    },
    isActive: false,
    courses: ['Base de Datos', 'Inglés Técnico'],
  },
];

// Contador para generar IDs únicos
let nextId = 4;

// ─────────────────────────────────────────────
//  ENDPOINTS
// ─────────────────────────────────────────────

/**
 * GET /api/students
 * Devuelve la lista completa de estudiantes.
 */
app.get('/api/students', (req, res) => {
  res.status(200).json({
    ok: true,
    total: students.length,
    data: students,
  });
});

/**
 * GET /api/students/:id
 * Devuelve un estudiante por su ID.
 */
app.get('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      ok: false,
      message: `Estudiante con id ${id} no encontrado.`,
    });
  }

  res.status(200).json({ ok: true, data: student });
});

/**
 * POST /api/students
 * Crea un nuevo estudiante.
 * Body esperado: { firstName, lastName, age, email, phone, address, isActive, courses }
 */
app.post('/api/students', (req, res) => {
  const { firstName, lastName, age, email, phone, address, isActive, courses } = req.body;

  // Validación básica
  if (!firstName || !lastName || !email) {
    return res.status(400).json({
      ok: false,
      message: 'Los campos firstName, lastName y email son requeridos.',
    });
  }

  const newStudent = {
    id: nextId++,
    firstName,
    lastName,
    age: age ?? null,
    email,
    phone: phone ?? '',
    address: address ?? { country: '', city: '' },
    isActive: isActive ?? true,
    courses: courses ?? [],
  };

  students.push(newStudent);

  res.status(201).json({
    ok: true,
    message: 'Estudiante creado exitosamente.',
    data: newStudent,
  });
});

/**
 * PUT /api/students/:id
 * Actualiza los datos de un estudiante existente.
 * Body esperado: uno o más campos del estudiante
 */
app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      ok: false,
      message: `Estudiante con id ${id} no encontrado.`,
    });
  }

  // Actualización parcial: solo se reemplazan los campos enviados
  students[index] = {
    ...students[index],
    ...req.body,
    id, // el id nunca se sobreescribe
  };

  res.status(200).json({
    ok: true,
    message: 'Estudiante actualizado exitosamente.',
    data: students[index],
  });
});

/**
 * DELETE /api/students/:id
 * Elimina un estudiante por su ID.
 */
app.delete('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      ok: false,
      message: `Estudiante con id ${id} no encontrado.`,
    });
  }

  const deleted = students.splice(index, 1)[0];

  res.status(200).json({
    ok: true,
    message: `Estudiante "${deleted.firstName} ${deleted.lastName}" eliminado exitosamente.`,
    data: deleted,
  });
});

// ─────────────────────────────────────────────
//  Ruta raíz — información de la API
// ─────────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    message: '🎓 API REST de Estudiantes — Kodigo',
    version: '1.0.0',
    endpoints: {
      'GET    /api/students': 'Obtener todos los estudiantes',
      'GET    /api/students/:id': 'Obtener un estudiante por ID',
      'POST   /api/students': 'Crear un nuevo estudiante',
      'PUT    /api/students/:id': 'Actualizar un estudiante',
      'DELETE /api/students/:id': 'Eliminar un estudiante',
    },
  });
});

// ─────────────────────────────────────────────
//  Iniciar servidor
// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});
