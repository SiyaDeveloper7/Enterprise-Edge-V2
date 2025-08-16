/**
 * Enum representing the environment variables used in the application.
 * If you added a new env var please add it here and provide some brief description
 */
export enum ENVIRONMENTVARIABLES {
  /**
   * The name of the database.
   */
  DATABASE_NAME = 'DATABASE_NAME',

  /**
   * The type of the database (e.g., MySQL).
   */
  DATABASE_TYPE = 'DATABASE_TYPE',

  /**
   * The host of the database.
   */
  DATABASE_HOST = 'DATABASE_HOST',

  /**
   * The username for the database.
   */
  DATABASE_USER = 'DATABASE_USER',

  /**
   * The password for the database.
   */
  DATABASE_PASSWORD = 'DATABASE_PASSWORD',

  /**
   * The port number for the database connection.
   */
  DATABASE_PORT = 'DATABASE_PORT',

  /**
   * Server url
   */
  SERVER_URL = 'SERVER_URL',
}
