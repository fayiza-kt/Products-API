const pino = require('pino');
const pinoLogger = require('pino-http');
const logger = pinoLogger({
    logger: pino()
});

module.exports = logger;