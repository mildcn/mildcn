# @mildcn/project

Create or validate a mildcn configuration with Node.js 18 or later.

```js
const { createProject, validateProject } = require('@mildcn/project')
const project = createProject('my-app', 'turso')
validateProject(project)
```

The engine defaults to `postgres`. Both functions throw a TypeError for an
empty name or an unsupported engine. Validation returns the original object
and accepts additional fields. Neither function reads or writes files.
