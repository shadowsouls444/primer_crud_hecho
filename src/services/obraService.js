import { Obra } from '../models/Obra.js'

const obtenerObra = async () => {
    const obras = await Obra.findAll()

    if(obras == 0){
        return null
    }

    return obras
}

const obtenerObraPorId = async (id) => {

    const obra = await Obra.findByPk(id)

    if(!obra){
        return null
    }

    return obra
}

const crearObra = async (obra) => {
    await Obra.create(obra)
}

const actualizarObra = async (id, data) => {

    const obra = await Obra.findByPk(id)

    if (!obra){
        return null
    }

    obra.nombre = data.nombre
    obra.tamanio = data.tamanio
    obra.descripcion = data.descripcion

    await obra.save()
    return obra
}

const eliminarObra = async (id) => {
    const obra = await Obra.destroy({
        where: {
            id,
        }
    })

    return obra
}

/*

//Con valores dinamicos
const obtenerObrasConSubasta = async (minSubastas) => {
    const result = await sequelize.query(`
        SELECT 
            o.id,
            o.nombre,
            o.tamanio,
            COUNT(s.id) AS total_subastas
        FROM Obras o
        INNER JOIN Subastas s ON s.obra_id = o.id
        GROUP BY o.id
        HAVING COUNT(s.id) > :minSubastas
    `, {
        replacements: { minSubastas },
        type: QueryTypes.SELECT
    })

    return result
}

//Sin valores dinamicos
const obtenerReporteObras = async () => {
    return await sequelize.query(`
        SELECT 
            o.nombre,
            o.tamanio,
            s.fecha_inicio,
            s.fecha_fin
        FROM Obras o
        INNER JOIN Subastas s 
            ON s.obra_id = o.id
        WHERE s.fecha_fin > NOW()
    `, {
        type: QueryTypes.SELECT
    })
}
*/

const obraService = {
    obtenerObra,
    obtenerObraPorId,
    crearObra,
    actualizarObra,
    eliminarObra
}

export default obraService