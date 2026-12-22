import { nanoid } from 'nanoid';
import bcrypt from 'bcrypt';
import pool from '../config/database.js';
import InvariantError from '../exceptions/invariantError.js';
import NotFoundError from '../exceptions/notFoundError.js';
import AuthenticationError from '../exceptions/authenticationError.js';

class UsersRepository {
  async addUser({ name, email, password, role = 'user' }) {
    const emailCheck = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (emailCheck.rows.length > 0) {
      throw new InvariantError('Email sudah digunakan');
    }

    const id = `user-${nanoid(16)}`;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = {
      text: 'INSERT INTO users(id, name, email, password, role) VALUES($1, $2, $3, $4, $5) RETURNING id',
      values: [id, name, email, hashedPassword, role],
    };

    const result = await pool.query(query);
    return result.rows[0].id;
  }

  async getUserById(id) {
    const query = {
      text: 'SELECT id, name, email, role, created_at FROM users WHERE id = $1',
      values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('User tidak ditemukan');
    }

    return result.rows[0];
  }

  async editUserById(id, { name, email, role }) {
    const query = {
      text: 'UPDATE users SET name = COALESCE($1, name), email = COALESCE($2, email), role = COALESCE($3, role) WHERE id = $4 RETURNING id',
      values: [name || null, email || null, role || null, id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new NotFoundError('Gagal memperbarui user. Id tidak ditemukan');
    }
  }

  async verifyUserCredential(email, password) {
    const query = {
      text: 'SELECT id, password FROM users WHERE email = $1',
      values: [email],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }

    const { id, password: hashedPassword } = result.rows[0];
    const match = await bcrypt.compare(password, hashedPassword);

    if (!match) {
      throw new AuthenticationError('Kredensial yang Anda berikan salah');
    }

    return id;
  }
}

export default new UsersRepository();