import usersRepository from '../repositories/usersRepository.js';
import authenticationRepository from '../repositories/authenticationRepository.js';
import TokenManager from '../utils/tokenManager.js';

export const postAuthentication = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const id = await usersRepository.verifyUserCredential(email, password);

        const accessToken = TokenManager.generateAccessToken({ id });
        const refreshToken = TokenManager.generateRefreshToken({ id });

        await authenticationRepository.addRefreshToken(refreshToken);

        return res.status(200).json({
        status: 'success',
        message: 'Authentication berhasil ditambahkan',
        data: {
            accessToken,
            refreshToken,
        },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const putAuthentication = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        await authenticationRepository.verifyRefreshToken(refreshToken);
        const { id } = TokenManager.verifyRefreshToken(refreshToken);

        const accessToken = TokenManager.generateAccessToken({ id });

        return res.status(200).json({
        status: 'success',
        message: 'Access Token berhasil diperbarui',
        data: {
            accessToken,
        },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const deleteAuthentication = async (req, res, next) => {
    try {
        const { refreshToken } = req.body;
        await authenticationRepository.verifyRefreshToken(refreshToken);
        await authenticationRepository.deleteRefreshToken(refreshToken);

        return res.status(200).json({
        status: 'success',
        message: 'Refresh token berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};