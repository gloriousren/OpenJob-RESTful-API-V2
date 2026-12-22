import ClientError from '../exceptions/clientError.js';

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    if (err instanceof ClientError) {
        return res.status(err.statusCode).json({
        status: 'failed',
        message: err.message,
    });
}

  // Handle PostgreSQL foreign key / unique constraint errors gracefully
    if (err.code === '23505') {
        return res.status(400).json({
            status: 'failed',
            message: 'Data sudah terdaftar (duplicate entry)',
        });
    }

    if (err.code === '23503') {
        return res.status(400).json({
            status: 'failed',
            message: 'Referensi ID tidak ditemukan',
        });
    }
    
    console.error(err);
    return res.status(500).json({
        status: 'error',
        message: 'Terjadi kegagalan pada server kami',
    });
};

export default errorHandler;