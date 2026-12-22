import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import NotFoundError from '../exceptions/notFoundError.js';

class companiesRepository {
    async addCompany({ name, location, description = null }) {
        const id = `company-${nanoid(16)}`;
        const query = {
            text: 'INSERT INTO companies(id, name, location, description) VALUES($1, $2, $3, $4) RETURNING id',
            values: [id, name, location, description],
        };
        
        const result = await pool.query(query);
        return result.rows[0].id;
    }
    
    async getCompanies() {
        const result = await pool.query('SELECT id, name, location, description, created_at, created_at AS updated_at FROM companies ORDER BY created_at DESC');
        return result.rows;
    }
    
    async getCompanyById(id) {
        const query = {
            text: 'SELECT id, name, location, description, created_at FROM companies WHERE id = $1',
            values: [id],
        };
        
        const result = await pool.query(query);
        if (!result.rows.length) {
            throw new NotFoundError('Perusahaan tidak ditemukan');
        }
        
        return result.rows[0];
    }
    
    async editCompanyById(id, { name, location, description = null }) {
        const query = {
            text: 'UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING id',
            values: [name, location, description, id],
        };
        
        const result = await pool.query(query);
        if (!result.rows.length) {
            throw new NotFoundError('Gagal memperbarui perusahaan. Id tidak ditemukan');
        }
        return result.rows[0];
    }
    
    async deleteCompanyById(id) {
        const query = {
            text: 'DELETE FROM companies WHERE id = $1 RETURNING id',
            values: [id],
        };
        
        const result = await pool.query(query);
        if (!result.rows.length) {
            throw new NotFoundError('Perusahaan gagal dihapus. Id tidak ditemukan');
        }
        return result.rows[0];
    }
}

export default new companiesRepository();