// se importa express para crear el servidor
const express = require('express');

// se importa la conexion a la base de datos
const sequelize = require('./config/database');

// se importa el modelo Tarea
const Tarea = require('./models/tarea');

const app = express();

// se permite que el servidor entienda JSON en las solicitudes
app.use(express.json());

// ruta para obtener todas las tareas
app.get('/tareas', async (req, res) => {
  try {
    const tareas = await Tarea.findAll();
    res.json(tareas);
  } catch (error) {
    res.status(500).json({ mensaje: 'error al obtener las tareas' });
  }
});

// ruta para crear una nueva tarea
app.post('/tareas', async (req, res) => {
  try {
    const nuevaTarea = await Tarea.create(req.body);
    res.status(201).json(nuevaTarea);
  } catch (error) {
    res.status(500).json({ mensaje: 'error al crear la tarea' });
  }
});

// ruta para obtener una tarea por su id
app.get('/tareas/:id', async (req, res) => {
  try {
    const tarea = await Tarea.findByPk(req.params.id);

    if (!tarea) {
      return res.status(404).json({ mensaje: 'tarea no encontrada' });
    }

    res.json(tarea);
  } catch (error) {
    res.status(500).json({ mensaje: 'error al obtener la tarea' });
  }
});

// ruta para actualizar una tarea por su id
app.put('/tareas/:id', async (req, res) => {
  try {
    const filasAfectadas = await Tarea.update(req.body, {
      where: { id: req.params.id }
    });

    if (filasAfectadas[0] === 0) {
      return res.status(404).json({ mensaje: 'tarea no encontrada' });
    }

    res.json({ mensaje: 'tarea actualizada correctamente' });
  } catch (error) {
    res.status(500).json({ mensaje: 'error al actualizar la tarea' });
  }
});

// ruta para eliminar una tarea por su id
app.delete('/tareas/:id', async (req, res) => {
  try {
    const filasAfectadas = await Tarea.destroy({
      where: { id: req.params.id }
    });

    if (filasAfectadas === 0) {
      return res.status(404).json({ mensaje: 'tarea no encontrada' });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ mensaje: 'error al eliminar la tarea' });
  }
});

// se conecta a la base de datos y se sincronizan los modelos
sequelize.sync()
  .then(() => {
    console.log('base de datos conectada y tabla creada');
    app.listen(3000, () => {
      console.log('servidor corriendo en el puerto 3000');
    });
  })
  .catch((error) => {
    console.log('error al conectar con la base de datos', error);
  });