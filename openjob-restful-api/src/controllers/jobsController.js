import jobsRepository from '../repositories/jobsRepository.js';

export const postJob = async (req, res, next) => {
  try {
    const jobId = await jobsRepository.addJob({
      ...req.body,
      owner_id: req.user.id,
    });
    return res.status(201).json({
      status: 'success',
      message: 'Lowongan pekerjaan berhasil ditambahkan',
      data: { id: jobId },
    });
  } catch (error) {
    return next(error);
  }
};

export const getJobs = async (req, res, next) => {
  try {
    const { title } = req.query;
    const companyName = req.query['company-name'];
    const jobs = await jobsRepository.getJobs({ title, companyName });
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (error) {
    return next(error);
  }
};

export const getJobsByCompanyId = async (req, res, next) => {
  try {
    const jobs = await jobsRepository.getJobsByCompanyId(req.params.companyId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (error) {
    return next(error);
  }
};

export const getJobsByCategoryId = async (req, res, next) => {
  try {
    const jobs = await jobsRepository.getJobsByCategoryId(req.params.categoryId);
    return res.status(200).json({
      status: 'success',
      data: { jobs },
    });
  } catch (error) {
    return next(error);
  }
};

export const getJobById = async (req, res, next) => {
  try {
    const job = await jobsRepository.getJobById(req.params.id);
    return res.status(200).json({
      status: 'success',
      data: job,
    });
  } catch (error) {
    return next(error);
  }
};

export const putJobById = async (req, res, next) => {
  try {
    await jobsRepository.editJobById(req.params.id, req.body);
    return res.status(200).json({
      status: 'success',
      message: 'Lowongan pekerjaan berhasil diperbarui',
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteJobById = async (req, res, next) => {
  try {
    await jobsRepository.deleteJobById(req.params.id);
    return res.status(200).json({
      status: 'success',
      message: 'Lowongan pekerjaan berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};