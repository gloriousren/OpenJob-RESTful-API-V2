import amqp from 'amqplib';

const ProducerService = {
  sendMessage: async (queue, message) => {
    const host = process.env.RABBITMQ_HOST || 'localhost';
    const port = process.env.RABBITMQ_PORT || 5672;
    const user = process.env.RABBITMQ_USER || 'guest';
    const password = process.env.RABBITMQ_PASSWORD || 'guest';
    const amqpUrl = process.env.AMQP_URL || `amqp://${user}:${password}@${host}:${port}`;

    const connection = await amqp.connect(amqpUrl);
    const channel = await connection.createChannel();
    await channel.assertQueue(queue, {
      durable: true,
    });

    channel.sendToQueue(queue, Buffer.from(message), {
      persistent: true,
    });

    setTimeout(() => {
      connection.close();
    }, 500);
  },
};

export default ProducerService;