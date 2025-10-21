const pool = require("../db");
const { v4: uuidv4 } = require("uuid");
const { validationResult } = require("express-validator");
const { generateCode, sendCode} = require("../utils/send_code");

exports.signup = async(req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())      
        return res.status(400).json({ msg: errors.array() });
    const { nom, prenom, email, mot_de_passe, age } = req.body;
    const id = uuidv4();
    const code = generateCode();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const codeId = uuidv4();
    try {
        await pool.query(
            'INSERT INTO patient (id, nom, prenom, email, mot_de_passe, est_verifie) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [id, nom, prenom, email, mot_de_passe, age, false]
        );
        await pool.query(
            'INSERT INTO verification_code (id, email, code, expires_at) VALUES (?, ?, ?, ?)',
            [codeId, email ,code, expiresAt]
        );
        sendCode(email, code);
        res.status(201).json({ msg: "Patient inscrit avec succès avec envoie du code", id});
    } catch (err) {
        res.status(500).json({ msg: err.message });
    }
};
