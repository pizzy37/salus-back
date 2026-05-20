import app from './app.js';
import { appConfig } from './config/appConfig.js';

const PORT = appConfig.port;

app.listen(PORT, () => {
  console.log(`SALUS backend démarré sur http://localhost:${PORT}`);
});
