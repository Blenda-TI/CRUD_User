import UsuarioService from '../services/usuario.service.js';

async function createUsuarioController(req, res) {
    try {
        const usuario = await UsuarioService.createUsuarioService(req.body);
        res.status(201).send(usuario);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

async function findAllUsuarioController(req, res) {
    try {
        const usuarios = await UsuarioService.findAllUsuarioService();
        res.status(200).send(usuarios);
    } catch (error) {
        res.status(404).send(error.message);
    }
}

async function findUsuarioByIdController(req, res) {
    try {
        const usuario = await UsuarioService.findUsuarioByIdService(req.params.id);
        res.status(200).send(usuario);
    } catch (error) {
        res.status(404).send(error.message);
    }
}

async function updateUsuarioController(req, res) {
    try {
        const usuario = await UsuarioService.updateUsuarioService(req.body, req.params.id);
        res.status(200).send(usuario);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

async function deleteUsuarioController(req, res) {
    try {
        const result = await UsuarioService.deleteUsuarioService(req.params.id);
        res.status(200).send(result);
    } catch (error) {
        res.status(400).send(error.message);
    }
}

export default {
    createUsuarioController,
    findAllUsuarioController,
    findUsuarioByIdController,
    updateUsuarioController,
    deleteUsuarioController
};
