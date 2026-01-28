# Fix: npm Publish Error - Access Token Expired

## Problem
You're getting this error:
```
npm error 404 Not Found - PUT https://registry.npmjs.org/@muhammadmehdi%2follama-mcp-server
npm error Access token expired or revoked. Please try logging in again.
```

## Solution: Login to npm

### Step 1: Login to npm

Run this command in your terminal:

```bash
npm login
```

### Step 2: Enter Your Credentials

When prompted, enter:
1. **Username**: `muhammadmehdi` (or your npm username)
2. **Password**: Your npm account password
3. **Email**: `daggershah@gmail.com` (or your npm email)
4. **One-time password**: Enter the 6-digit code from your authenticator app (if you have 2FA enabled)

**Note**: If you have 2FA enabled, you'll need the code from your authenticator app (Google Authenticator, Authy, etc.)

### Step 3: Verify Login

Check that you're logged in:

```bash
npm whoami
```

You should see your username: `muhammadmehdi`

### Step 4: Publish Again

Once logged in, try publishing again:

```bash
npm publish --access public
```

## Alternative: Use npm Login with Browser

If the command-line login doesn't work, npm will open a browser. Simply:
1. Follow the link shown in the terminal
2. Login in the browser
3. Return to the terminal - you'll be logged in automatically

## If You Don't Have 2FA Enabled

npm now requires 2FA for publishing. If you're getting errors:

1. **Enable 2FA**:
   - Go to https://www.npmjs.com
   - Account Settings → Two-Factor Authentication
   - Enable 2FA (authenticator app recommended)
   
2. **Then login again** with the 2FA code

## Quick Commands

```bash
# 1. Login
npm login

# 2. Verify
npm whoami

# 3. Publish
npm publish --access public
```

## Troubleshooting

### "You must verify your email"
- Check your email and verify your npm account
- Visit https://www.npmjs.com and verify your email

### "Insufficient permissions"
- Make sure you're logged in with the correct account
- Verify you own the `@muhammadmehdi` scope (it's your personal scope, so you should)

### "Two-factor authentication required"
- Enable 2FA on your npm account
- Use the 6-digit code from your authenticator app when logging in

### Still having issues?
- Check npm status: https://status.npmjs.org/
- Try logging out and back in: `npm logout` then `npm login`

