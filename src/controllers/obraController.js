import obraService from "../services/obraService.js";

const getObras = async (req, res) => {

    try {

        let obras = await obraService.obtenerObra()
        res.json(obras)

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

        //req.params.valor es para obtener valor por el header

        await obraService.eliminarObra(req.params.id)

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

        await obraService.actualizarObra(id, data)

        res.status(200).json({ message: "Obra actualizada" })

    } catch (err) {
        res.status(500).json({ error: 'Ocurrio un error interno' })
    }
}

const obraController = {
    getObras,
    crearObra,
    updateObra,
    deleteObra
}

export default obraController