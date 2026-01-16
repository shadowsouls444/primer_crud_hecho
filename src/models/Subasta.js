import { DataTypes } from 'sequelize'
import { sequelize } from '../db/db.js'

// Para definir la tabla de la db
// 
export const Subasta = sequelize.define('Subastas', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    fecha_inicio: {
        type: DataTypes.DATE,
        allowNull: false
    },
    fecha_fin: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    timestamps: false
})