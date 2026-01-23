import obraService from "../services/obraService.js";

const getObras = async (req, res) => {

    try {

        const obras = await obraService.obtenerObra()

        if(!obras){
            return res.status(404).json({ message: 'No se encontraron obras' })
        }

        res.json(obras)

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un error interno' })
    }
}

const getObraById = async (req, res) => {

    try {

        const obra = await obraService.obtenerObraPorId(req.params.id)

        if(!obra){
            return res.status(404).json({ message: 'No se encontro la obra' })
        }

        res.json(obra)

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un error interno' })
    }
}

const crearObra = async (req, res) => {
    try {

        const { nombre, tamanio, descripcion } = req.body

        const obra = { nombre, tamanio, descripcion }

        await obraService.crearObra(obra)
        res.status(201).json({ message: 'Obra creada' })

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un eror interno' })
    }
}

const deleteObra = async (req, res) => {

    try {

        const obra = await obraService.eliminarObra(req.params.id)

        if(!obra){
            return res.status(404).json({ message: 'Obra no encontrada' })
        }

        res.status(201).json({ message: 'Obra eliminada' })

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un error interno' })
    }
}

const updateObra = async (req, res) => {

    try {

        const { id } = req.params;
        const { nombre, tamanio, descripcion } = req.body
        const data = { nombre, tamanio, descripcion }

        const obra = await obraService.actualizarObra(id, data)

        if(!obra){
            return res.status(404).json({ message: 'Obra no encontrada' })
        }

        res.status(204).json({ message: "Obra actualizada" })

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un error interno' })
    }
}

const obraController = {
    getObras,
    getObraById,
    crearObra,
    updateObra,
    deleteObra
}

export default obraController