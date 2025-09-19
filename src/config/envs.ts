import 'dotenv/config';

import * as joi from 'joi';

interface EnvVars {
  PORT: number;
  DATABASE_URL: string;
}

//Validacion dcon joi

const envSchema = joi
  .object({
    PORT: joi.number().required(),
    DATABASE_URL: joi.string().required(),
  })
  .unknown(true);

const validate = envSchema.validate(process.env);

if (validate.error) {
  throw new Error(
    `Error al validar las variables de entorno: ${validate.error.message}`,
  );
} else {
  console.log('Variables de entorno validadas');
}

const envVars = validate.value as EnvVars;

export const envs = {
  port: envVars.PORT,
};
