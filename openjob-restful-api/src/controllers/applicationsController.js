import applicationsRepository from '../repositories/applicationsRepository.js';
import cacheService from '../services/CacheService.js';
import ProducerService from '../services/ProducerService.js';

export const postApplication = async (req, res, next) => {
  try {
    const userId = req.body.user_id || req.user.id;
    const { job_id, status } = req.body;
    const application = await applicationsRepository.addApplication({
      user_id: userId,
      job_id,
      status,
    });

    await cacheService.delete(`applications:user:${userId}`);
    await cacheService.delete(`applications:job:${job_id}`);

    // Publish RabbitMQ message non-blocking with only application_id
    ProducerService.sendMessage(
      'job_applications',
      JSON.stringify({ application_id: application.id }),
    ).catch((err) => {
      console.error('Failed to publish RabbitMQ message:', err.message);
    });

    return res.status(201).json({
      status: 'success',
      message: 'Lamaran berhasil dikirim',
      data: application,
    });
  } catch (error) {
    return next(error);
  }
};

export const getApplications = async (req, res, next) => {
  try {
    const applications = await applicationsRepository.getApplications();
    return res.status(200).json({
      status: 'success',
      data: { applications },
    });
  } catch (error) {
    return next(error);
  }
};

export const getApplicationById = async (req, res, next) => {
  const { id } = req.params;
  const cacheKey = `application:${id}`;

  try {
    const cachedApp = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: JSON.parse(cachedApp),
    });
  } catch {
    try {
      const application = await applicationsRepository.getApplicationById(id);
      await cacheService.set(cacheKey, JSON.stringify(application), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: application,
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const getApplicationsByUserId = async (req, res, next) => {
  const { userId } = req.params;
  const cacheKey = `applications:user:${userId}`;

  try {
    const cachedApps = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: { applications: JSON.parse(cachedApps) },
    });
  } catch {
    try {
      const applications = await applicationsRepository.getApplicationsByUserId(userId);
      await cacheService.set(cacheKey, JSON.stringify(applications), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const getApplicationsByJobId = async (req, res, next) => {
  const { jobId } = req.params;
  const cacheKey = `applications:job:${jobId}`;

  try {
    const cachedApps = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: { applications: JSON.parse(cachedApps) },
    });
  } catch {
    try {
      const applications = await applicationsRepository.getApplicationsByJobId(jobId);
      await cacheService.set(cacheKey, JSON.stringify(applications), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: { applications },
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const putApplicationStatusById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updated = await applicationsRepository.editApplicationStatusById(id, req.body.status);

    await cacheService.delete(`application:${id}`);
    await cacheService.delete(`applications:user:${updated.user_id}`);
    await cacheService.delete(`applications:job:${updated.job_id}`);

    return res.status(200).json({
      status: 'success',
      message: 'Status lamaran berhasil diperbarui',
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteApplicationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await applicationsRepository.deleteApplicationById(id);

    await cacheService.delete(`application:${id}`);
    await cacheService.delete(`applications:user:${deleted.user_id}`);
    await cacheService.delete(`applications:job:${deleted.job_id}`);

    return res.status(200).json({
      status: 'success',
      message: 'Lamaran berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};