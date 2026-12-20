'use strict'

function validateProject(config) {
  if (!config || typeof config !== 'object' || Array.isArray(config)) {
    throw new TypeError('Expected a JSON object')
  }
  if (typeof config.name !== 'string' || !config.name.trim()) {
    throw new TypeError('Set "name" to a non-empty project name')
  }
  if (!['postgres', 'turso'].includes(config.engine)) {
    throw new TypeError('Set "engine" to "postgres" or "turso"')
  }
  return config
}

function createProject(name, engine = 'postgres') {
  return validateProject({ name, engine })
}

module.exports = { createProject, validateProject }
