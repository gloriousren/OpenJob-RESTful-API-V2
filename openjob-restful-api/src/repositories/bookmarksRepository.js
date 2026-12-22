import { nanoid } from 'nanoid';
import pool from '../config/database.js';
import NotFoundError from '../exceptions/notFoundError.js';
import InvariantError from '../exceptions/invariantError.js';

class bookmarksRepository {
    async addBookmark({ userId, jobId }) {
        const jobCheck = await pool.query('SELECT id FROM jobs WHERE id = $1', [jobId]);
        if (!jobCheck.rows.length) {
        throw new NotFoundError('Lowongan pekerjaan tidak ditemukan');
        }

        const dupCheck = await pool.query(
        'SELECT id FROM bookmarks WHERE user_id = $1 AND job_id = $2',
        [userId, jobId],
        );
        if (dupCheck.rows.length > 0) {
        throw new InvariantError('Lowongan sudah di-bookmark');
        }

        const id = `bookmark-${nanoid(16)}`;
        const query = {
        text: 'INSERT INTO bookmarks(id, user_id, job_id) VALUES($1, $2, $3) RETURNING id',
        values: [id, userId, jobId],
        };

        const result = await pool.query(query);
        return result.rows[0].id;
    }

    async getBookmarksByUserId(userId) {
        const query = {
        text: `SELECT bookmarks.id, bookmarks.user_id, bookmarks.job_id, bookmarks.created_at,
                    jobs.company_id, jobs.category_id, jobs.title, jobs.description,
                    jobs.job_type, jobs.experience_level, jobs.location_type, jobs.location_city,
                    jobs.salary_min, jobs.salary_max, jobs.is_salary_visible, jobs.status,
                    jobs.created_at AS job_created_at,
                    companies.name AS company_name
            FROM bookmarks
            LEFT JOIN jobs ON bookmarks.job_id = jobs.id
            LEFT JOIN companies ON jobs.company_id = companies.id
            WHERE bookmarks.user_id = $1
            ORDER BY bookmarks.created_at DESC`,
        values: [userId],
        };

        const result = await pool.query(query);
        return result.rows;
    }

    async getBookmarkById(jobId, bookmarkId) {
        const query = {
        text: 'SELECT * FROM bookmarks WHERE id = $1 AND job_id = $2',
        values: [bookmarkId, jobId],
        };

        const result = await pool.query(query);
        if (!result.rows.length) {
        throw new NotFoundError('Bookmark tidak ditemukan');
        }

        return result.rows[0];
    }

    async deleteBookmarkByUserAndJob(userId, jobId) {
        const query = {
        text: 'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
        values: [userId, jobId],
        };

        const result = await pool.query(query);
        if (!result.rows.length) {
        throw new NotFoundError('Bookmark gagal dihapus. Data tidak ditemukan');
        }
    }
}

export default new bookmarksRepository();