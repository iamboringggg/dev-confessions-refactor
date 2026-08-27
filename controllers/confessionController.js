const confessionService = require('../services/confessionService')

function createConfession(req, res) {
  const result = confessionService.createConfession(req.body)

  if (result.type === 'send') {
    return res.status(result.status).send(result.body)
  }

  return res.status(result.status).json(result.body)
}

function getAllConfessions(req, res) {
  const result = confessionService.getAllConfessions()

  return res.json(result)
}

function getConfessionById(req, res) {
  const confessionId = parseInt(req.params.id, 10)
  const result = confessionService.getConfessionById(confessionId)

  if (result.type === 'send') {
    return res.status(result.status).send(result.body)
  }

  return res.status(result.status).json(result.body)
}

function getConfessionsByCategory(req, res) {
  const category = req.params.cat
  const result = confessionService.getConfessionsByCategory(category)

  if (result.type === 'send') {
    return res.status(result.status).send(result.body)
  }

  return res.status(result.status).json(result.body)
}

function deleteConfession(req, res) {
  if (req.headers['x-delete-token'] !== process.env.DELETE_TOKEN) {
    return res.status(403).json({ msg: 'no permission' })
  }

  if (!req.params.id) {
    return res.status(400).send('no id')
  }

  const confessionId = parseInt(req.params.id, 10)
  const result = confessionService.deleteConfession(confessionId)

  return res.status(result.status).json(result.body)
}

module.exports = {
  createConfession,
  getAllConfessions,
  getConfessionById,
  getConfessionsByCategory,
  deleteConfession
}