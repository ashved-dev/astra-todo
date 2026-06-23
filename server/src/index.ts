import express from 'express';
import 'dotenv/config';

const requiredEnvVars = ['DATABASE_URL', 'JWT_SECRET', 'CLIENT_URL', 'PORT'] as const;
const missingVars = requiredEnvVars.filter((name) => !process.env[name]);

if (missingVars.length > 0) {
  console.error(
    `Missing required environment variables: ${missingVars.join(
      ', ',
    )}. Create a .env file based on .env.example before starting the server.`
  );
  process.exit(1);
}

const app = express();
const port = Number(process.env.PORT ?? 4000);

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/ready', (_req, res) => {
  res.status(200).json({ ready: true });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

export { app };
