import { Router } from 'express'
import obraController from '../controllers/obraController.js'

const router = Router()

router.get('/obra', obraController.getObras)
router.post('/obra', obraController.crearObra)
router.put('/obra/:id', obraController.updateObra)
router.delete('/obra/:id', obraController.deleteObra)
router.get('/obra/:id', obraController.getObraById)

export default router