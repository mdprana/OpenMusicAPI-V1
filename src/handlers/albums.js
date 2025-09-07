const AlbumsService = require('../services/postgres/AlbumsService');
const albumsService = new AlbumsService();

const postAlbumHandler = async (request, h) => {
  try {
    const { name, year } = request.payload;
    const albumId = await albumsService.addAlbum({ name, year });

    const response = h.response({
      status: 'success',
      data: {
        albumId,
      },
    });
    response.code(201);
    return response;
  } catch (error) {
    const response = h.response({
      status: 'error',
      message: error.message,
    });
    response.code(500);
    return response;
  }
};

const getAlbumByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    const album = await albumsService.getAlbumById(id);

    return {
      status: 'success',
      data: {
        album,
      },
    };
  } catch (error) {
    const response = h.response({
      status: 'fail',
      message: error.message,
    });
    response.code(404);
    return response;
  }
};

const putAlbumByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    const { name, year } = request.payload;

    await albumsService.editAlbumById(id, { name, year });

    return {
      status: 'success',
      message: 'Album berhasil diperbarui',
    };
  } catch (error) {
    if (error.message.includes('tidak ditemukan')) {
      const response = h.response({
        status: 'fail',
        message: error.message,
      });
      response.code(404);
      return response;
    }

    const response = h.response({
      status: 'error',
      message: error.message,
    });
    response.code(500);
    return response;
  }
};

const deleteAlbumByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    await albumsService.deleteAlbumById(id);

    return {
      status: 'success',
      message: 'Album berhasil dihapus',
    };
  } catch (error) {
    if (error.message.includes('tidak ditemukan')) {
      const response = h.response({
        status: 'fail',
        message: error.message,
      });
      response.code(404);
      return response;
    }

    const response = h.response({
      status: 'error',
      message: error.message,
    });
    response.code(500);
    return response;
  }
};

module.exports = {
  postAlbumHandler,
  getAlbumByIdHandler,
  putAlbumByIdHandler,
  deleteAlbumByIdHandler,
};