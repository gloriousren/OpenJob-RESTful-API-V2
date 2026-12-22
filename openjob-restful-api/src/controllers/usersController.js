import usersRepository from '../repositories/usersRepository.js';
import cacheService from '../services/CacheService.js';

export const postUser = async (req, res, next) => {
  try {
    const userId = await usersRepository.addUser(req.body);
    return res.status(201).json({
      status: 'success',
      message: 'User berhasil ditambahkan',
      data: { id: userId },
    });
  } catch (error) {
    return next(error);
  }
};

export const getUserById = async (req, res, next) => {
  const { id } = req.params;
  const cacheKey = `user:${id}`;

  try {
    const cachedUser = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: JSON.parse(cachedUser),
    });
  } catch {
    try {
      const user = await usersRepository.getUserById(id);
      await cacheService.set(cacheKey, JSON.stringify(user), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: user,
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const putUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    await usersRepository.editUserById(id, req.body);
    await cacheService.delete(`user:${id}`);

    return res.status(200).json({
      status: 'success',
      message: 'User berhasil diperbarui',
    });
  } catch (error) {
    return next(error);
  }
};