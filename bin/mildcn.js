#!/usr/bin/env node
'use strict'

const { readFileSync, writeFileSync } = require('node:fs')
const { basename } = require('node:path')
const { createProject, validateProject } = require('../packages/project/index.js')
const { version } = require('../package.json')
const file = 'mildcn.json'
const help = `mildcn ${version}

Usage
  mildcn init [--engine postgres|turso]  Create mildcn.json (default postgres)
  mildcn check                           Validate mildcn.json
  mildcn --version                       Print the version
  mildcn --help                          Show this help`

function main([command, ...args]) {
  if (command === 'init') {
    if (args.length && (args.length !== 2 || args[0] !== '--engine')) {
      throw new Error('Usage: mildcn init [--engine postgres|turso]')
    }
    const config = createProject(basename(process.cwd()), args[1])
    writeFileSync(file, JSON.stringify(config, null, 2) + '\n', { flag: 'wx' })
    console.log(`Created ${file} (${config.engine})`)
  } else if (args.length) {
    throw new Error('Unexpected arguments. Run mildcn --help')
  } else if (command === 'check') {
    const config = validateProject(JSON.parse(readFileSync(file, 'utf8')))
    console.log(`${file} is valid (${config.engine})`)
  } else if (command === '--version' || command === '-v') {
    console.log(version)
  } else if (!command || command === '--help' || command === '-h') {
    console.log(help)
  } else {
    throw new Error('Unknown command. Run mildcn --help')
  }
}

try {
  main(process.argv.slice(2))
} catch (error) {
  const message = error.code === 'EEXIST' ? 'Already exists. No changes made.'
    : error.code === 'ENOENT' ? 'Missing. Run mildcn init first.'
    : error instanceof SyntaxError ? 'Invalid JSON.' : error.message
  console.error(`mildcn: ${file}: ${message}`)
  process.exitCode = 1
}
