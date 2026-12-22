import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import NotFoundError from '../exceptions/notFoundError.js';

class categoriesRepository {
    async addCategory({ name }) {
        const id = `category-${nanoid(16)}`;
        const query = {
            text: 'INSERT INTO categories(id, name) VALUES($1, $2) RETURNING id',
            values: [id, name],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
}

    async getCategories() {
        const result = await pool.query('SELECT id, name, created_at, created_at AS updated_at FROM categories ORDER BY created_at DESC');
        return result.rows;
    }

    async getCategoryById(id) {
        const query = {
        text: 'SELECT id, name, created_at FROM categories WHERE id = $1',
        values: [id],
        };

        const result = await pool.query(query);
        if (!result.rows.length) {
        throw new NotFoundError('Kategori tidak ditemukan');
        }

    return result.rows[0];
}

    async editCategoryById(id, { name }) {
        const query = {
        text: 'UPDATE categories SET name = $1 WHERE id = $2 RETURNING id',
        values: [name, id],
        };

        const result = await pool.query(query);
        if (!result.rows.length) {
        throw new NotFoundError('Gagal memperbarui kategori. Id tidak ditemukan');
        }
    }

    async deleteCategoryById(id) {
        const query = {
        text: 'DELETE FROM categories WHERE id = $1 RETURNING id',
        values: [id],
        };

        const result = await pool.query(query);
        if (!result.rows.length) {
        throw new NotFoundError('Kategori gagal dihapus. Id tidak ditemukan');
        }
    }
}

export default new categoriesRepository();