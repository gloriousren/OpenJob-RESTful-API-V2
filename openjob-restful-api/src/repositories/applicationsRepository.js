import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import NotFoundError from '../exceptions/notFoundError.js';
import InvariantError from '../exceptions/invariantError.js';

class ApplicationsRepository {
  async addApplication({ user_id, job_id, status = 'pending' }) {
    const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1', [job_id]);
    if (!jobCheck.rows.length) {
      throw new NotFoundError('Lowongan pekerjaan tidak ditemukan');
    }

    const userCheck = await pool.query('SELECT id FROM users WHERE id = $1', [user_id]);
    if (!userCheck.rows.length) {
      throw new NotFoundError('User tidak ditemukan');
    }

    const dupCheck = await pool.query(
      'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2',
      [user_id, job_id],
    );
    if (dupCheck.rows.length > 0) {
      throw new InvariantError('Anda sudah melamar pada lowongan ini');
    }

    const id = `app-${nanoid(16)}`;
    const query = {
      text: 'INSERT INTO applications(id, user_id, job_id, status) VALUES($1, $2, $3, $4) RETURNING id, user_id, job_id, status',
      values: [id, user_id, job_id, status],
    };

    const result = await pool.query(query);
    return result.rows[0];
  }

  async getApplications() {
    const query = `
      SELECT applications.*, jobs.title, jobs.description, jobs.job_type,
             jobs.experience_level, jobs.location_type, jobs.location_city,
             users.name AS applicant_name, users.email AS applicant_email
      FROM applications
      LEFT JOIN jobs ON applications.job_id = jobs.id
      LEFT JOIN users ON applications.user_id = users.id
      ORDER BY applications.created_at DESC
    `;
    const result = await pool.query(query);
    return result.rows;
  }

  async getApplicationById(id) {
    const query = {
      text: `SELECT applications.*, jobs.title AS job_title, users.name AS user_name
             FROM applications
             LEFT JOIN jobs ON applications.job_id = jobs.id
             LEFT JOIN users ON applications.user_id = users.id
             WHERE applications.id = $1`,
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lamaran tidak ditemukan');
    }

    return result.rows[0];
  }

  async getApplicationsByUserId(userId) {
    const query = {
      text: `SELECT applications.*, jobs.title, jobs.description, jobs.job_type,
                    jobs.experience_level, jobs.location_type, jobs.location_city,
                    jobs.salary_min, jobs.salary_max, jobs.is_salary_visible,
                    companies.name AS company_name
             FROM applications
             LEFT JOIN jobs ON applications.job_id = jobs.id
             LEFT JOIN companies ON jobs.company_id = companies.id
             WHERE applications.user_id = $1
             ORDER BY applications.created_at DESC`,
      values: [userId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async getApplicationsByJobId(jobId) {
    const query = {
      text: `SELECT applications.*, users.name AS user_name
             FROM applications
             LEFT JOIN users ON applications.user_id = users.id
             WHERE applications.job_id = $1
             ORDER BY applications.created_at DESC`,
      values: [jobId],
    };

    const result = await pool.query(query);
    return result.rows;
  }

  async editApplicationStatusById(id, status) {
    const query = {
      text: 'UPDATE applications SET status = $1 WHERE id = $2 RETURNING id, user_id, job_id',
      values: [status, id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui status lamaran. Id tidak ditemukan');
    }

    return result.rows[0];
  }

  async deleteApplicationById(id) {
    const query = {
      text: 'DELETE FROM applications WHERE id = $1 RETURNING id, user_id, job_id',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Lamaran gagal dihapus. Id tidak ditemukan');
    }

    return result.rows[0];
  }
}

export default new ApplicationsRepository();