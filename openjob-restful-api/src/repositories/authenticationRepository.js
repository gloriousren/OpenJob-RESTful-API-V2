import pool from '../config/database.js';
import InvariantError from '../exceptions/invariantError.js';

class authenticationRepository {
    async addRefreshToken(token) {
        const query = {
            text: 'INSERT INTO authentications(token) VALUES($1)',
            values: [token],
        };
        await pool.query(query);
    }
    
    async verifyRefreshToken(token) {
        const query = {
            text: 'SELECT token FROM authentications WHERE token = $1',
            values: [token],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
        throw new InvariantError('Refresh token tidak valid');
    }
}

    async deleteRefreshToken(token) {
        const query = {
            text: 'DELETE FROM authentications WHERE token = $1',
            values: [token],
    };
    await pool.query(query);
}
}

export default new authenticationRepository();