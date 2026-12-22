import companiesRepository from '../repositories/companiesRepository.js';
import cacheService from '../services/CacheService.js';

export const postCompany = async (req, res, next) => {
  try {
    const companyId = await companiesRepository.addCompany(req.body);
    await cacheService.delete(`company:${companyId}`);
    return res.status(201).json({
      status: 'success',
      message: 'Perusahaan berhasil ditambahkan',
      data: { id: companyId },
    });
  } catch (error) {
    return next(error);
  }
};

export const getCompanies = async (req, res, next) => {
  try {
    const companies = await companiesRepository.getCompanies();
    return res.status(200).json({
      status: 'success',
      data: { companies },
    });
  } catch (error) {
    return next(error);
  }
};

export const getCompanyById = async (req, res, next) => {
  const { id } = req.params;
  const cacheKey = `company:${id}`;

  try {
    const cachedCompany = await cacheService.get(cacheKey);
    res.setHeader('X-Data-Source', 'cache');
    return res.status(200).json({
      status: 'success',
      data: JSON.parse(cachedCompany),
    });
  } catch {
    try {
      const company = await companiesRepository.getCompanyById(id);
      await cacheService.set(cacheKey, JSON.stringify(company), 3600);
      res.setHeader('X-Data-Source', 'database');
      return res.status(200).json({
        status: 'success',
        data: company,
      });
    } catch (error) {
      return next(error);
    }
  }
};

export const putCompanyById = async (req, res, next) => {
  try {
    const { id } = req.params;
    await companiesRepository.editCompanyById(id, req.body);
    await cacheService.delete(`company:${id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil diperbarui',
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteCompanyById = async (req, res, next) => {
  try {
    const { id } = req.params;
    await companiesRepository.deleteCompanyById(id);
    await cacheService.delete(`company:${id}`);
    return res.status(200).json({
      status: 'success',
      message: 'Perusahaan berhasil dihapus',
    });
  } catch (error) {
    return next(error);
  }
};