import bookmarksRepository from '../repositories/bookmarksRepository.js';
import cacheService from '../services/CacheService.js';

export const postBookmark = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const bookmarkId = await bookmarksRepository.addBookmark({
      userId,
      jobId: req.params.jobId,
    });

    await cacheService.delete(`bookmarks:${userId}`);

    return res.status(201).json({
      status: 'success',
      message: 'Bookmark berhasil ditambahkan',
      data: { id: bookmarkId },
    });
  } catch (error) {
    return next(error);
  }
};

export const getBookmarks = async (req, res, next) => {
  const userId = req.user.id;
  const cacheKey = `bookmarks:${userId}`;

  try {
    const cachedBookmarks = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: { bookmarks: JSON.parse(cachedBookmarks) },
    });
  } catch {
    try {
      const bookmarks = await bookmarksRepository.getBookmarksByUserId(userId);
      await cacheService.set(cacheKey, JSON.stringify(bookmarks), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { bookmarks },
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const getBookmarkById = async (req, res, next) => {
  try {
    const bookmark = await bookmarksRepository.getBookmarkById(req.params.jobId, req.params.id);
    return res.status(200).json({
      status: 'success',
      data: bookmark,
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteBookmark = async (req, res, next) => {
  try {
    const userId = req.user.id;
    await bookmarksRepository.deleteBookmarkByUserAndJob(userId, req.params.jobId);
    await cacheService.delete(`bookmarks:${userId}`);

    return res.status(200).json({
      status: 'success',
      message: 'Bookmark berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};