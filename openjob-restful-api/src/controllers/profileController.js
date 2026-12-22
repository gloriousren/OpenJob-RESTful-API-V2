import usersRepository from '../repositories/usersRepository.js';
import applicationsRepository from '../repositories/applicationsRepository.js';
import bookmarksRepository from '../repositories/bookmarksRepository.js';

export const getProfile = async (req, res, next) => {
    try {
        const user = await usersRepository.getUserById(req.user.id);
        return res.status(200).json({
        status: 'success',
        data: user,
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getProfileApplications = async (req, res, next) => {
    try {
        const applications = await applicationsRepository.getApplicationsByUserId(req.user.id);
        return res.status(200).json({
        status: 'success',
        data: { applications },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getProfileBookmarks = async (req, res, next) => {
    try {
        const bookmarks = await bookmarksRepository.getBookmarksByUserId(req.user.id);
        return res.status(200).json({
        status: 'success',
        data: { bookmarks },
        });
    } catch (error) {
        return next(error);
    }
};