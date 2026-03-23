# API Tareas

Ejercicio practico para aprender a construir una API RESTful con Node.js, Express, Sequelize y PostgreSQL.

## Descripcion

Una API que permite realizar operaciones CRUD sobre un recurso de tareas. Cada tarea tiene un titulo, una descripcion y un estado de completada.

## Estructura del proyecto

    e1-m8-api-tareas/
    ├── config/
    │   └── database.js
    ├── models/
    │   └── tarea.js
    ├── .env
    ├── .env.example
    ├── .gitignore
    ├── app.js
    ├── package.json
    └── README.md

## Instalacion

1. Instalar dependencias

    npm install

2. Configurar variables de entorno

    cp .env.example .env

    Edita .env con tus credenciales de PostgreSQL

3. Crear la base de datos en PostgreSQL

    CREATE DATABASE tareas_db;

4. Ejecutar el servidor

    node app.js

## Endpoints

| Metodo | Ruta | Descripcion | Codigo de respuesta |
|--------|------|-------------|----------------------|
| GET | /tareas | Obtiene todas las tareas | 200 |
| GET | /tareas/:id | Obtiene una tarea por su id | 200 / 404 |
| POST | /tareas | Crea una nueva tarea | 201 |
| PUT | /tareas/:id | Actualiza una tarea existente | 200 / 404 |
| DELETE | /tareas/:id | Elimina una tarea | 204 / 404 |

### Ejemplo de cuerpo para POST y PUT

    {
      "titulo": "Mi primera tarea",
      "descripcion": "esto es una prueba",
      "completada": false
    }

## Conceptos aplicados

- API RESTful: estilo de arquitectura basado en recursos y verbos HTTP estandar
- express.json(): middleware que permite al servidor leer el cuerpo de las solicitudes en formato JSON
- req.params: objeto que contiene los parametros de la ruta, como el id
- req.body: objeto que contiene los datos enviados en el cuerpo de una solicitud POST o PUT
- Codigos de estado HTTP: 200 OK, 201 Created, 204 No Content, 404 Not Found, 500 Internal Server Error
- sequelize.sync(): traduce los modelos de JavaScript a tablas SQL y las crea automaticamente en la base de datos
- try/catch: manejo de errores para evitar que el servidor crashee ante fallos inesperados