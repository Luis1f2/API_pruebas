const service = require("../services/user.service");

exports.register = async (req, res) => {
    try {
        const { Name_User, Email, Password_Users } = req.body;

        const result = await service.register(Name_User, Email, Password_Users);

        res.json({
            message: "Usuario registrado correctamente",
            userId: result.insertId
        });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { Email, Password_Users } = req.body;
        const user = await service.login(Email, Password_Users);

        res.json({
            message: "Inicio de sesión exitoso",
            user
        });

    } catch (error) {
        res.status(401).json({ error: error.message });
    }
};

exports.getById = async (req, res) => {
    try {
        const user = await service.getById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

exports.search = async (req, res) => {
    try {
        const { q } = req.query;
        const results = await service.search(q);

        res.json(results);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
