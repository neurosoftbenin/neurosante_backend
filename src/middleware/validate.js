function validate(schema) {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const details = error.details.map(d => {
        const field = d.context?.label || d.path[0];
        const type = d.type;
        if (type === "string.email") {
          return `L'adresse e-mail est invalide.`;
        }
        if (type === "string.pattern.base" && field === "telephone") {
          return `Le numéro de téléphone doit contenir entre 8 et 15 chiffres.`;
        }
        if (type === "string.min") {
          return `Le champ "${field}" est trop court.`;
        }
        if (type === "string.max") {
          return `Le champ "${field}" est trop long.`;
        }
        if (type === "any.required") {
          return `Le champ "${field}" est requis.`;
        }
        return `Le champ "${field}" est invalide.`;
      });
      return res.status(400).json({
        msg: "Certains champs sont incorrects",
        erreurs: details
      });
    }
    next();
  };
}

module.exports = validate;
