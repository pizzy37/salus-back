export const apiResponse = {
  success(res, data = {}, message = 'Opération réussie', status = 200) {
    return res.status(status).json({ success: true, data, message });
  },

  error(res, message = 'Erreur interne du serveur', status = 400) {
    return res.status(status).json({ success: false, message });
  },
};
