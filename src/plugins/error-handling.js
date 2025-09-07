const notFoundPlugin = {
  name: 'not-found',
  register: (server) => {
    server.ext('onPreResponse', (request, h) => {
      const { response } = request;

      if (response.isBoom && response.output.statusCode === 404) {
        const newResponse = h.response({
          status: 'fail',
          message: 'Resource tidak ditemukan',
        });
        newResponse.code(404);
        return newResponse;
      }

      return h.continue;
    });
  },
};

const clientErrorPlugin = {
  name: 'client-error',
  register: (server) => {
    server.ext('onPreResponse', (request, h) => {
      const { response } = request;

      if (response.isBoom && response.output.statusCode >= 400 && response.output.statusCode < 500) {
        const newResponse = h.response({
          status: 'fail',
          message: response.message,
        });
        newResponse.code(response.output.statusCode);
        return newResponse;
      }

      return h.continue;
    });
  },
};

const serverErrorPlugin = {
  name: 'server-error',
  register: (server) => {
    server.ext('onPreResponse', (request, h) => {
      const { response } = request;

      if (response.isBoom && response.output.statusCode >= 500) {
        const newResponse = h.response({
          status: 'error',
          message: 'Maaf, terjadi kegagalan pada server kami.',
        });
        newResponse.code(500);
        return newResponse;
      }

      return h.continue;
    });
  },
};

module.exports = { notFoundPlugin, clientErrorPlugin, serverErrorPlugin };