require('dotenv').config();

const Hapi = require('@hapi/hapi');
const albums = require('./routes/albums');
const songs = require('./routes/songs');
const { 
  notFoundPlugin, 
  clientErrorPlugin, 
  serverErrorPlugin 
} = require('./plugins/error-handling');

const init = async () => {
  const server = Hapi.server({
    port: process.env.PORT || 5000,
    host: process.env.HOST || 'localhost',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  // Register error handling plugins
  await server.register([
    notFoundPlugin,
    clientErrorPlugin, 
    serverErrorPlugin
  ]);

  server.route(albums);
  server.route(songs);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

init();