import express from 'express'
import { sequelize } from './db/db.js'
import obraRoute from './routes/obraRoutes.js'

/*
import './models/Obra.js'
import './models/Subasta.js'
*/

const app = express()
app.use(express.json()) // Para que pueda interpretar los JSON

app.use(obraRoute)

async function main() {

    try {

        // Solo crea las tablas que no existen en la base de datos.
        // No borra ni modifica las tablas que ya existen.
        // Es la opción más segura para producción si no quieres perder datos.
        // Con el argumento alter: true puede modificar la tabla existente para que coincida con el modelo, sin borrar los datos
        // await sequelize.sync({ alter: true });
        console.log("Conexion a la db exitosa")
        app.listen(3001)

    } catch (err) {
        console.log("Error", err)
    }
}

main()