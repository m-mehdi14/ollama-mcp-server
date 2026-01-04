# Complete Guide: Using Ollama MCP Server via npm Package

This guide is specifically for users who want to install and use the Ollama MCP Server through the npm package. No source code compilation needed!

## 📦 Quick Start (3 Steps)

1. **Install**: `npm install -g @muhammadmehdi/ollama-mcp-server`
2. **Configure**: Add to your IDE's MCP settings
3. **Use**: Start using it in your IDE!

---

## Step 1: Install the Package

### Global Installation (Recommended)

Install the package globally so it's available system-wide:

```bash
npm install -g @muhammadmehdi/ollama-mcp-server
```

**Windows PowerShell:**
```powershell
npm install -g @muhammadmehdi/ollama-mcp-server
```

**macOS/Linux:**
```bash
npm install -g @muhammadmehdi/ollama-mcp-server
```

### Local Installation (Alternative)

If you prefer a project-specific installation:

```bash
npm install @muhammadmehdi/ollama-mcp-server
```

**Note**: Global installation is recommended for most users as it makes configuration easier.

### Verify Installation

Check that the package was installed:

```bash
npm list -g @muhammadmehdi/ollama-mcp-server
```

You should see the package listed with version 1.0.2 or higher.

---

## Step 2: Find the Installation Path

You need to know where the package was installed to configure your IDE.

### For Global Installation

**Windows PowerShell:**
```powershell
# Get the exact path
npm root -g | ForEach-Object { Join-Path $_ "@muhammadmehdi\ollama-mcp-server\dist\index.js" }
```

**macOS/Linux:**
```bash
# Get the exact path
echo "$(npm root -g)/@muhammadmehdi/ollama-mcp-server/dist/index.js"
```

**Common Global Paths:**

- **Windows**: `C:\Users\<YourUsername>\AppData\Roaming\npm\node_modules\@muhammadmehdi\ollama-mcp-server\dist\index.js`
- **macOS**: `/usr/local/lib/node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js`
- **macOS (Homebrew)**: `/opt/homebrew/lib/node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js`
- **Linux**: `/usr/lib/node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js`

### For Local Installation

The path will be in your project directory:

- **Windows**: `.\node_modules\@muhammadmehdi\ollama-mcp-server\dist\index.js`
- **macOS/Linux**: `./node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js`

**Or get the absolute path:**
```bash
# Windows PowerShell
cd your-project
Resolve-Path ".\node_modules\@muhammadmehdi\ollama-mcp-server\dist\index.js"

# macOS/Linux
cd your-project
realpath ./node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js
```

**💡 Tip**: Copy the full path - you'll need it in the next step!

---

## Step 3: Verify Ollama is Running

Before configuring your IDE, make sure Ollama is running on your system.

### Check if Ollama is Running

**Windows PowerShell:**
```powershell
Invoke-WebRequest -Uri http://localhost:11434/api/tags
```

**macOS/Linux:**
```bash
curl http://localhost:11434/api/tags
```

If you get a response (even an error about no models), Ollama is running. If you get a connection error, start Ollama.

### Start Ollama (if not running)

```bash
ollama serve
```

Keep this terminal open, or run Ollama as a service/background process.

### Check Your Models

```bash
ollama list
```

Make sure you have at least one model installed. If not, install one:

```bash
ollama pull llama2
# or
ollama pull mistral
```

---

## Step 4: Configure Your IDE

Now add the MCP server to your IDE's configuration. Choose your IDE below:

### Option A: Cursor IDE

1. **Open Cursor Settings**:
   - Click the gear icon (⚙️) in the top-right corner
   - Go to **Settings** → **Tools & Integrations** → **MCP Tools**
   - Click **Add Custom MCP** or **Edit MCP Configuration**

2. **Add Configuration**:
   
   The configuration file is usually at:
   - **Windows**: `%APPDATA%\Cursor\User\globalStorage\mcp.json`
   - **macOS**: `~/Library/Application Support/Cursor/User/globalStorage/mcp.json`
   - **Linux**: `~/.config/Cursor/User/globalStorage/mcp.json`

3. **Add This Configuration** (replace `<YOUR_PATH>` with the path from Step 2):

   ```json
   {
     "mcpServers": {
       "ollama": {
         "command": "node",
         "args": ["<YOUR_PATH>"],
         "env": {
           "OLLAMA_BASE_URL": "http://localhost:11434"
         }
       }
     }
   }
   ```

   **Example for Windows:**
   ```json
   {
     "mcpServers": {
       "ollama": {
         "command": "node",
         "args": ["C:/Users/YourUsername/AppData/Roaming/npm/node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js"],
         "env": {
           "OLLAMA_BASE_URL": "http://localhost:11434"
         }
       }
     }
   }
   ```

   **Example for macOS:**
   ```json
   {
     "mcpServers": {
       "ollama": {
         "command": "node",
         "args": ["/usr/local/lib/node_modules/@muhammadmehdi/ollama-mcp-server/dist/index.js"],
         "env": {
           "OLLAMA_BASE_URL": "http://localhost:11434"
         }
       }
     }
   }
   ```

4. **Save the file**

### Option B: Claude Desktop

1. **Locate Configuration File**:
   
   - **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
   - **Linux**: `~/.config/Claude/claude_desktop_config.json`

2. **Add Configuration** (replace `<YOUR_PATH>` with the path from Step 2):

   ```json
   {
     "mcpServers": {
       "ollama": {
         "command": "node",
         "args": ["<YOUR_PATH>"],
         "env": {
           "OLLAMA_BASE_URL": "http://localhost:11434"
         }
       }
     }
   }
   ```

3. **Save the file**

### Option C: Other MCP-Compatible IDEs

For any other IDE that supports MCP, use the same configuration format:

```json
{
  "mcpServers": {
    "ollama": {
      "command": "node",
      "args": ["<YOUR_PATH_FROM_STEP_2>"],
      "env": {
        "OLLAMA_BASE_URL": "http://localhost:11434"
      }
    }
  }
}
```

Replace `<YOUR_PATH_FROM_STEP_2>` with the actual path you found in Step 2.

**Important Notes:**
- Use **forward slashes** (`/`) or **double backslashes** (`\\`) in paths
- Use **absolute paths** (full path from root), not relative paths
- Make sure Node.js is in your system PATH (test with `node --version`)

---

## Step 5: Restart Your IDE

**⚠️ Critical Step**: After configuring, you MUST completely close and restart your IDE/client for the changes to take effect.

1. **Close your IDE completely** (not just the window - quit the application)
2. **Wait a few seconds**
3. **Reopen your IDE**

The MCP server will be automatically loaded when your IDE starts.

---

## Step 6: Test the Setup

Now verify everything is working:

1. **Open your IDE's AI chat panel**
   - In Cursor: Press `Ctrl+L` (Windows/Linux) or `Cmd+L` (macOS)
   - In Claude Desktop: The chat interface should be visible

2. **Test with a simple query**:
   ```
   What Ollama models do I have installed?
   ```

3. **Expected Result**: 
   - The AI should use the `list_models` tool
   - You should see a list of your installed Ollama models
   - The response should show model names, sizes, and modification dates

4. **If it works**: 🎉 You're all set! Try asking:
   - "Chat with llama2 and ask it to explain quantum computing"
   - "Generate a Python function to calculate fibonacci numbers using mistral"
   - "Show me information about my llama2 model"

---

## How the Server Runs

**Important**: You don't need to manually start the server!

- ✅ **Automatic**: Your IDE automatically starts the server when needed
- ✅ **Background**: The server runs in the background, managed by your IDE
- ✅ **No Commands**: You don't need to run `npm start` or any terminal commands
- ✅ **Auto-Restart**: If the server stops, your IDE will restart it automatically

**You only need to:**
1. Install the package (Step 1) ✅
2. Configure it once (Step 4) ✅
3. Use it! ✅

---

## Troubleshooting

### Server Not Connecting

**Problem**: IDE shows the server as disconnected or tools unavailable

**Solutions:**
1. **Check the path**: Make sure the path in your configuration is correct and uses forward slashes
2. **Verify Node.js**: Run `node --version` to ensure Node.js is installed and in PATH
3. **Check file exists**: Verify the file exists at the specified path
4. **Restart IDE**: Completely close and restart your IDE
5. **Check IDE logs**: Look for error messages in your IDE's developer console

### Ollama Connection Errors

**Problem**: "Connection refused" or "Cannot connect to Ollama"

**Solutions:**
1. **Verify Ollama is running**: 
   ```bash
   curl http://localhost:11434/api/tags
   ```
2. **Start Ollama**: 
   ```bash
   ollama serve
   ```
3. **Check port**: Make sure Ollama is running on port 11434 (default)
4. **Check environment variable**: Verify `OLLAMA_BASE_URL` in your configuration

### No Models Available

**Problem**: `list_models` returns empty or error

**Solutions:**
1. **Install a model**:
   ```bash
   ollama pull llama2
   ```
2. **Verify models**:
   ```bash
   ollama list
   ```
3. **Check Ollama service**: Make sure Ollama is running

### Path Issues (Windows)

**Problem**: "Cannot find module" or path-related errors

**Solutions:**
1. **Use absolute paths**: Always use full paths from drive letter
2. **Use forward slashes**: `C:/Users/...` instead of `C:\Users\...`
3. **Or escape backslashes**: `C:\\Users\\...`
4. **Verify file exists**: Use `Test-Path` in PowerShell to check

### IDE Not Recognizing the Server

**Problem**: IDE doesn't show the MCP server or tools

**Solutions:**
1. **Check configuration file location**: Make sure you edited the correct file
2. **Verify JSON syntax**: Use a JSON validator to check for syntax errors
3. **Check IDE version**: Make sure your IDE supports MCP
4. **Restart completely**: Close all IDE windows and processes, then restart
5. **Check IDE logs**: Look for MCP-related errors in the developer console

---

## Common Questions

### Q: Do I need to run the server manually?
**A**: No! Your IDE automatically starts and manages the server. Just configure it once.

### Q: How do I update the package?
**A**: Simply run:
```bash
npm install -g @muhammadmehdi/ollama-mcp-server@latest
```
Then restart your IDE.

### Q: Can I use it with multiple IDEs?
**A**: Yes! Install it globally once, then configure it in each IDE you want to use.

### Q: What if I have multiple Ollama instances?
**A**: Change the `OLLAMA_BASE_URL` in your configuration:
```json
"env": {
  "OLLAMA_BASE_URL": "http://your-ollama-host:11434"
}
```

### Q: Does it work offline?
**A**: Yes! Since it uses local Ollama models, it works completely offline (after initial model download).

### Q: Can I uninstall it?
**A**: Yes:
```bash
npm uninstall -g @muhammadmehdi/ollama-mcp-server
```
Then remove the configuration from your IDE settings.

---

## Quick Reference

| Task | Command |
|------|---------|
| Install | `npm install -g @muhammadmehdi/ollama-mcp-server` |
| Find Path (Windows) | `npm root -g \| ForEach-Object { Join-Path $_ "@muhammadmehdi\ollama-mcp-server\dist\index.js" }` |
| Find Path (macOS/Linux) | `echo "$(npm root -g)/@muhammadmehdi/ollama-mcp-server/dist/index.js"` |
| Update | `npm install -g @muhammadmehdi/ollama-mcp-server@latest` |
| Uninstall | `npm uninstall -g @muhammadmehdi/ollama-mcp-server` |
| Check Ollama | `curl http://localhost:11434/api/tags` |
| List Models | `ollama list` |

---

## Next Steps

Once everything is working:

1. **Explore the tools**: Try all 6 available tools (list_models, get_model_info, chat, generate, pull_model, delete_model)
2. **Read the full README**: Check the main README.md for detailed API documentation
3. **Join the community**: Star the GitHub repo, report issues, or contribute!
4. **Share your experience**: Let others know how you're using it!

---

## Getting Help

- **Documentation**: See the main [README.md](README.md) for complete documentation
- **Issues**: Report bugs or ask questions on [GitHub Issues](https://github.com/m-mehdi14/ollama-mcp-server/issues)
- **npm Package**: https://www.npmjs.com/package/@muhammadmehdi/ollama-mcp-server

---

**That's it!** You're now ready to use your local Ollama models directly in your IDE. Enjoy! 🚀

