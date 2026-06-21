# 🎓 API REST de Estudiantes

API REST construida con **Node.js** y **Express.js** para gestionar una lista de estudiantes mediante operaciones CRUD (Crear, Leer, Actualizar, Eliminar).

> ⚠️ **Nota:** Los datos se almacenan en un array en memoria. Cada vez que el servidor se reinicia, los datos vuelven al estado inicial. No se usa base de datos.

---

## 🚀 Cómo ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/students-api.git
cd students-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Iniciar el servidor

```bash
# Modo producción
npm start

# Modo desarrollo (con recarga automática)
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

---

## 📋 Tabla de Endpoints

| Método | Endpoint             | Descripción                       | Código de éxito |
|--------|----------------------|-----------------------------------|-----------------|
| GET    | `/api/students`      | Obtener todos los estudiantes     | 200 OK          |
| GET    | `/api/students/:id`  | Obtener un estudiante por ID      | 200 OK          |
| POST   | `/api/students`      | Crear un nuevo estudiante         | 201 Created     |
| PUT    | `/api/students/:id`  | Actualizar un estudiante por ID   | 200 OK          |
| DELETE | `/api/students/:id`  | Eliminar un estudiante por ID     | 200 OK          |

---

## 📐 Estructura del objeto estudiante

```json
{
  "id": 1,
  "firstName": "Juan",
  "lastName": "Pérez",
  "age": 20,
  "email": "juan.perez@email.com",
  "phone": "+503 7000 0000",
  "address": {
    "country": "El Salvador",
    "city": "San Salvador"
  },
  "isActive": true,
  "courses": ["Matemáticas", "Programación", "Base de Datos"]
}
```

---

## 📨 Ejemplos de uso

### GET /api/students
Devuelve todos los estudiantes registrados.

```bash
curl http://localhost:3000/api/students
```

**Respuesta (200):**
```json
{
  "ok": true,
  "total": 3,
  "data": [
    {
      "id": 1,
      "firstName": "Juan",
      "lastName": "Pérez",
      "age": 20,
      "email": "juan.perez@email.com",
      "phone": "+503 7000 0000",
      "address": { "country": "El Salvador", "city": "San Salvador" },
      "isActive": true,
      "courses": ["Matemáticas", "Programación", "Base de Datos"]
    }
  ]
}
```

---

### GET /api/students/:id
Obtiene un estudiante por su ID.

```bash
curl http://localhost:3000/api/students/1
```

**Respuesta exitosa (200):**
```json
{
  "ok": true,
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "age": 20,
    "email": "juan.perez@email.com",
    "phone": "+503 7000 0000",
    "address": { "country": "El Salvador", "city": "San Salvador" },
    "isActive": true,
    "courses": ["Matemáticas", "Programación", "Base de Datos"]
  }
}
```

**Respuesta no encontrado (404):**
```json
{
  "ok": false,
  "message": "Estudiante con id 99 no encontrado."
}
```

---

### POST /api/students
Crea un nuevo estudiante. `firstName`, `lastName` y `email` son requeridos.

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Luis",
    "lastName": "Ramírez",
    "age": 21,
    "email": "luis.ramirez@email.com",
    "phone": "+503 7333 3333",
    "address": { "country": "El Salvador", "city": "Usulután" },
    "isActive": true,
    "courses": ["Matemáticas", "Redes"]
  }'
```

**Respuesta (201):**
```json
{
  "ok": true,
  "message": "Estudiante creado exitosamente.",
  "data": {
    "id": 4,
    "firstName": "Luis",
    "lastName": "Ramírez",
    "age": 21,
    "email": "luis.ramirez@email.com",
    "phone": "+503 7333 3333",
    "address": { "country": "El Salvador", "city": "Usulután" },
    "isActive": true,
    "courses": ["Matemáticas", "Redes"]
  }
}
```

**Respuesta campos faltantes (400):**
```json
{
  "ok": false,
  "message": "Los campos firstName, lastName y email son requeridos."
}
```

---

### PUT /api/students/:id
Actualiza los datos de un estudiante. Solo se actualizan los campos enviados.

```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{ "isActive": false, "courses": ["Matemáticas"] }'
```

**Respuesta (200):**
```json
{
  "ok": true,
  "message": "Estudiante actualizado exitosamente.",
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "age": 20,
    "email": "juan.perez@email.com",
    "phone": "+503 7000 0000",
    "address": { "country": "El Salvador", "city": "San Salvador" },
    "isActive": false,
    "courses": ["Matemáticas"]
  }
}
```

---

### DELETE /api/students/:id
Elimina un estudiante por su ID.

```bash
curl -X DELETE http://localhost:3000/api/students/1
```

**Respuesta (200):**
```json
{
  "ok": true,
  "message": "Estudiante \"Juan Pérez\" eliminado exitosamente.",
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Pérez",
    "age": 20,
    "email": "juan.perez@email.com",
    "phone": "+503 7000 0000",
    "address": { "country": "El Salvador", "city": "San Salvador" },
    "isActive": true,
    "courses": ["Matemáticas", "Programación", "Base de Datos"]
  }
}
```

---

## 🏗️ Estructura del proyecto

```
students-api/
├── index.js        # Servidor Express con todos los endpoints
├── package.json    # Configuración del proyecto y dependencias
├── .gitignore      # Archivos excluidos del repositorio
└── README.md       # Documentación del proyecto
```

## 🛠️ Tecnologías utilizadas

- **Node.js** — Entorno de ejecución JavaScript del lado del servidor
- **Express.js** — Framework web minimalista para Node.js

---

## 📌 Notas adicionales

- Los datos son **hardcoded** (en memoria). Al reiniciar el servidor, los datos vuelven al estado inicial con los 3 estudiantes predefinidos.
- Las respuestas siempre incluyen el campo `ok: true/false` para indicar si la operación fue exitosa.
- Los códigos de estado HTTP son los estándar de la industria: `200`, `201`, `400`, `404`.
