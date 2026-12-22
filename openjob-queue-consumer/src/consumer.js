import dotenv from 'dotenv';
import amqp from 'amqplib';
import pg from 'pg';
import nodemailer from 'nodemailer';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT) || 5432,
});

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT) || 2525,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASSWORD,
  },
});

const init = async () => {
  const host = process.env.RABBITMQ_HOST || 'localhost';
  const port = process.env.RABBITMQ_PORT || 5672;
  const user = process.env.RABBITMQ_USER || 'guest';
  const password = process.env.RABBITMQ_PASSWORD || 'guest';
  const amqpUrl = process.env.AMQP_URL || `amqp://${user}:${password}@${host}:${port}`;

  const connection = await amqp.connect(amqpUrl);
  const channel = await connection.createChannel();
  const queue = 'job_applications';

  await channel.assertQueue(queue, { durable: true });
  console.log(`Consumer mendengarkan queue "${queue}"...`);

  channel.consume(queue, async (message) => {
    if (!message) return;

    try {
      const { application_id } = JSON.parse(message.content.toString());

      const query = {
        text: `SELECT
                applications.id AS application_id,
                applications.created_at AS applied_at,
                applicant.name AS applicant_name,
                applicant.email AS applicant_email,
                jobs.title AS job_title,
                owner.name AS owner_name,
                owner.email AS owner_email
              FROM applications
              INNER JOIN users AS applicant ON applications.user_id = applicant.id
              INNER JOIN jobs ON applications.job_id = jobs.id
              INNER JOIN users AS owner ON jobs.owner_id = owner.id
              WHERE applications.id = $1`,
        values: [application_id],
      };

      const result = await pool.query(query);

      if (result.rows.length > 0) {
        const data = result.rows[0];
        const appliedDate = new Date(data.applied_at).toLocaleString('id-ID', {
          dateStyle: 'full',
          timeStyle: 'short',
        });

        await transporter.sendMail({
          from: '"OpenJob Notification" <noreply@openjob.id>',
          to: data.owner_email,
          subject: `Lamaran Baru untuk Posisi ${data.job_title}`,
          text: `Halo ${data.owner_name},\n\nKandidat baru telah melamar pada lowongan "${data.job_title}".\n\nDetail Pelamar:\n- Nama Pelamar: ${data.applicant_name}\n- Email Pelamar: ${data.applicant_email}\n- Tanggal Lamaran: ${appliedDate}\n\nSalam,\nTim OpenJob`,
        });

        console.log(`Email notifikasi lamaran ${application_id} terkirim ke ${data.owner_email}`);
      } else {
        console.log(`Data aplikasi ${application_id} atau job owner tidak ditemukan.`);
      }

      channel.ack(message);
    } catch (error) {
      console.error('Error memproses message RabbitMQ:', error);
      channel.nack(message, false, false);
    }
  });
};

init();