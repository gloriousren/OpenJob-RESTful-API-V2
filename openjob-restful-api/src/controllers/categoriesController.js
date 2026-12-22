import categoriesRepository from '../repositories/categoriesRepository.js';

export const postCategory = async (req, res, next) => {
    try {
        const categoryId = await categoriesRepository.addCategory(req.body);
        return res.status(201).json({
        status: 'success',
        message: 'Kategori berhasil ditambahkan',
        data: { id: categoryId },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getCategories = async (req, res, next) => {
    try {
        const categories = await categoriesRepository.getCategories();
        return res.status(200).json({
        status: 'success',
        data: { categories },
        });
    } catch (error) {
        return next(error);
    }
    };

    export const getCategoryById = async (req, res, next) => {
    try {
        const category = await categoriesRepository.getCategoryById(req.params.id);
        return res.status(200).json({
        status: 'success',
        data: category,
        });
    } catch (error) {
        return next(error);
    }
    };

    export const putCategoryById = async (req, res, next) => {
    try {
        await categoriesRepository.editCategoryById(req.params.id, req.body);
        return res.status(200).json({
        status: 'success',
        message: 'Kategori berhasil diperbarui',
        });
    } catch (error) {
        return next(error);
    }
    };

    export const deleteCategoryById = async (req, res, next) => {
    try {
        await categoriesRepository.deleteCategoryById(req.params.id);
        return res.status(200).json({
        status: 'success',
        message: 'Kategori berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};