import { DataTypes } from 'sequelize'
import { sequelize } from '../db/db.js'
import { Subasta } from './Subasta.js'

// Para definir la tabla de la db
// 
export const Obra = sequelize.define('Obras', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tamanio: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    timestamps: false
})

Obra.hasOne(Subasta, {
    // 'foreignKey' es el nombre de la columna en la tabla Subasta
    // que hará referencia a la tabla Obra. Es decir, Subasta tendrá
    // un campo llamado 'obra_id' que guardará el id de la Obra correspondiente.
    foreignKey: 'obra_id',

    // 'sourceKey' es la columna de la tabla Obra que se usará
    // como referencia para la relación. Normalmente es la columna 'id'.
    // Entonces Subasta.obra_id apuntará a Obra.id
    sourceKey: 'id'
})

// Aquí definimos la relación inversa desde Subasta hacia Obra

Subasta.belongsTo(Obra, {
    // 'foreignKey' indica la columna en Subasta que guarda la referencia
    // a la tabla Obra. Es la misma que definimos en Obra.hasOne
    // Aquí Subasta.obra_id guardará el id de la Obra asociada.
    foreignKey: 'obra_id',

    // 'targetKey' indica
    // qué columna de la tabla Obra será referenciada.
    // Normalmente es el 'id' de Obra.
    targetKey: 'id'
})