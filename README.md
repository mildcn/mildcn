# mildcn

Create and validate a project configuration for PostgreSQL or Turso.
This first release works locally. It creates no databases and makes no network requests.

## Getting started

Install with Homebrew using `brew install mildcn/tap/mildcn` or with npm using
`npm install -g mildcn` (Node.js 18 or later).

Run these commands in your project directory.

```sh
mildcn init
mildcn check
```

Use `mildcn init --engine turso` for Turso. The default engine is PostgreSQL.
The project name comes from the current directory. Initialization never overwrites
an existing file.

## Configuration

A minimal `mildcn.json` looks like this.

```json
{
  "name": "my-app",
  "engine": "postgres"
}
```

`mildcn check` exits with code 1 for missing or invalid configuration.
It requires a non-empty name and an engine of `postgres` or `turso`.
Additional fields are ignored. The format is experimental.

See [the project library](packages/project) for the JavaScript API.
