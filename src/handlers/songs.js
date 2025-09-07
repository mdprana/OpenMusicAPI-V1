const SongsService = require('../services/postgres/SongsService');
const songsService = new SongsService();

const postSongHandler = async (request, h) => {
  try {
    const { title, year, genre, performer, duration, albumId } = request.payload;
    const songId = await songsService.addSong({ 
      title, 
      year, 
      genre, 
      performer, 
      duration, 
      albumId 
    });

    const response = h.response({
      status: 'success',
      data: {
        songId,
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

const getSongsHandler = async (request, h) => {
  try {
    const { title, performer } = request.query;
    const songs = await songsService.getSongs(title, performer);

    return {
      status: 'success',
      data: {
        songs,
      },
    };
  } catch (error) {
    const response = h.response({
      status: 'error',
      message: error.message,
    });
    response.code(500);
    return response;
  }
};

const getSongByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    const song = await songsService.getSongById(id);

    // Transform albumId to match expected response format
    const transformedSong = {
      id: song.id,
      title: song.title,
      year: song.year,
      performer: song.performer,
      genre: song.genre,
      duration: song.duration,
      albumId: song.album_id,
    };

    return {
      status: 'success',
      data: {
        song: transformedSong,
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

const putSongByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    const { title, year, genre, performer, duration, albumId } = request.payload;

    await songsService.editSongById(id, { 
      title, 
      year, 
      genre, 
      performer, 
      duration, 
      albumId 
    });

    return {
      status: 'success',
      message: 'Lagu berhasil diperbarui',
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

const deleteSongByIdHandler = async (request, h) => {
  try {
    const { id } = request.params;
    await songsService.deleteSongById(id);

    return {
      status: 'success',
      message: 'Lagu berhasil dihapus',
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
  postSongHandler,
  getSongsHandler,
  getSongByIdHandler,
  putSongByIdHandler,
  deleteSongByIdHandler,
};