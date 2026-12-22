import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import NotFoundError from '../exceptions/notFoundError.js';

class DocumentsRepository {
  async addDocument({ userId, filename, originalName, size }) {
    const id = `doc-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO documents(id, user_id, filename, original_name, size) VALUES($1, $2, $3, $4, $5) RETURNING id',
      values: [id, userId, filename, originalName, size],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  }

  async getDocuments() {
    const result = await pool.query(
      'SELECT id, user_id, filename, original_name, size, created_at FROM documents ORDER BY created_at DESC',
    );
    return result.rows;
  }

  async getDocumentById(id) {
    const query = {
      text: 'SELECT id, user_id, filename, original_name, size, created_at FROM documents WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Dokumen tidak ditemukan');
    }

    return result.rows[0];
  }

  async deleteDocumentById(id) {
    const query = {
      text: 'DELETE FROM documents WHERE id = $1 RETURNING id, filename',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Dokumen gagal dihapus. Id tidak ditemukan');
    }

    return result.rows[0];
  }
}

export default new DocumentsRepository();