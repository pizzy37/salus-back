export const errorHandler = (err, req, res, next) => {
  const status = err.status || 400;
  const message = err.message || 'Erreur interne du serveur';
  return res.status(status).json({ success: false, message });
};
