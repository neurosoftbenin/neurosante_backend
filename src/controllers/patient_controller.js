const { pool } = require("../config/db");
const { v4: uuidv4 } = require("uuid");
const { validationResult } = require('express-validator');

exports.signup = async(req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
        return res.status(400).json({ msg: errors.array() });
    const { nom, prenom, email, mot_de_passe, age, telephone } = req.body;
    const id = uuidv4();
    try {
        await pool.query(
            'INSERT INTO patient (id, nom, prenom, email, mot_de_passe, est_verifie) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, nom, prenom, email, mot_de_passe, age, false]
        );
        res.status(201).json({ msg: "Patient inscrit avec succès avec envoie du code" });
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};

