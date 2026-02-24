import { createUser } from '../models/userModel.js';

export const saveUSer = async (req, res) => {
    const { name } = req.body;
    await createUser(name);
    res.json({ message: 'Usuario guardado' });
}