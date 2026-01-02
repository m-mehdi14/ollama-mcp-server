# Publishing to npm

This guide explains how to publish `ollama-mcp-server` to npm.

## Prerequisites

1. **npm Account**: Create an account at [npmjs.com](https://www.npmjs.com/signup)
2. **Login**: Login to npm via command line:
   ```bash
   npm login
   ```
3. **Verify**: Check you're logged in:
   ```bash
   npm whoami
   ```

## Pre-Publication Checklist

Before publishing, ensure:

- [ ] All tests pass (if you have tests)
- [ ] Code is built (`npm run build`)
- [ ] `package.json` has correct version number
- [ ] `package.json` has correct repository URL (update `yourusername` placeholder)
- [ ] `package.json` has author information (if desired)
- [ ] README.md is complete and accurate
- [ ] LICENSE file exists
- [ ] `.npmignore` is configured correctly
- [ ] No sensitive data in the package

## Update Repository URLs

Before publishing, update the repository URLs in `package.json`:

```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR_USERNAME/ollama-mcp-server.git"
  },
  "homepage": "https://github.com/YOUR_USERNAME/ollama-mcp-server#readme",
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/ollama-mcp-server/issues"
  }
}
```

Replace `YOUR_USERNAME` with your actual GitHub username.

## Publishing Steps

### 1. Build the Package

```bash
npm run build
```

This will compile TypeScript to JavaScript in the `dist/` directory.

### 2. Verify Package Contents

Check what will be published:

```bash
npm pack --dry-run
```

This shows what files will be included in the package. You should see:
- `dist/` directory
- `README.md`
- `LICENSE`
- `package.json`

### 3. Test the Package Locally

Test the package before publishing:

```bash
npm pack
```

This creates a `.tgz` file. You can install it locally to test:

```bash
npm install -g ./ollama-mcp-server-1.0.0.tgz
```

### 4. Publish to npm

#### First Time Publishing

```bash
npm publish --access public
```

The `--access public` flag is required for scoped packages or if you want to ensure it's public.

#### Subsequent Publications

For version updates:

1. **Update version** in `package.json`:
   ```bash
   npm version patch  # for bug fixes (1.0.0 -> 1.0.1)
   npm version minor  # for new features (1.0.0 -> 1.1.0)
   npm version major  # for breaking changes (1.0.0 -> 2.0.0)
   ```

   Or manually edit `package.json` and run:
   ```bash
   npm version <new-version>
   ```

2. **Publish**:
   ```bash
   npm publish
   ```

### 5. Verify Publication

After publishing, verify the package is available:

```bash
npm view ollama-mcp-server
```

Or visit: https://www.npmjs.com/package/ollama-mcp-server

## Post-Publication

1. **Create GitHub Release**: Tag the version in your repository
2. **Update Documentation**: Ensure README reflects npm installation
3. **Announce**: Share with the community!

## Version Management

Follow [Semantic Versioning](https://semver.org/):

- **MAJOR** (x.0.0): Breaking changes
- **MINOR** (0.x.0): New features (backward compatible)
- **PATCH** (0.0.x): Bug fixes (backward compatible)

## Troubleshooting

### "Package name already exists"

- The package name `ollama-mcp-server` might be taken
- Choose a different name or use a scoped package: `@yourusername/ollama-mcp-server`

### "You must verify your email"

- Check your npm account email and verify it
- Visit npmjs.com and verify your email address

### "Insufficient permissions"

- Make sure you're logged in: `npm whoami`
- If the package exists, you need to be added as a maintainer

### Build Errors

- Ensure TypeScript is installed: `npm install`
- Check `tsconfig.json` is correct
- Run `npm run build` manually to see errors

## Unpublishing (if needed)

⚠️ **Warning**: Unpublishing should be done carefully and only in exceptional circumstances.

```bash
# Unpublish a specific version (within 72 hours)
npm unpublish ollama-mcp-server@1.0.0

# Unpublish entire package (requires special permissions)
npm unpublish ollama-mcp-server --force
```

**Note**: npm has restrictions on unpublishing. See [npm unpublish policy](https://docs.npmjs.com/policies/unpublish).

## Best Practices

1. **Always test locally** before publishing
2. **Use semantic versioning** consistently
3. **Write clear commit messages** and changelog
4. **Keep dependencies updated** but test thoroughly
5. **Document breaking changes** in README
6. **Tag releases** in Git after publishing

## Resources

- [npm Documentation](https://docs.npmjs.com/)
- [Semantic Versioning](https://semver.org/)
- [npm Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)

