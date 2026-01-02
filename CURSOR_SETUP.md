# Setting up Ollama MCP Server in Cursor

This guide will help you configure the Ollama MCP server to work with Cursor IDE.

## Prerequisites

1. ✅ Ollama is installed and running locally
2. ✅ Node.js 18+ is installed
3. ✅ The MCP server is built (`npm run build`)

## Step 1: Locate Cursor's MCP Configuration File

The MCP configuration file in Cursor is typically located at:

**Windows**: 
```
%APPDATA%\Cursor\User\globalStorage\mcp.json
```

Or you can access it through Cursor's settings:
1. Open Cursor
2. Click the gear icon (⚙️) in the top-right corner
3. Go to **Settings** → **Tools & Integrations** → **MCP Tools**
4. Click **Add Custom MCP** or **Edit MCP Configuration**

## Step 2: Configure the MCP Server

Add the following configuration to your `mcp.json` file:

```json
{
  "mcpServers": {
    "ollama": {
      "command": "node",
      "args": ["C:/StartUp/ollama-mcp-server/dist/index.js"],
      "env": {
        "OLLAMA_BASE_URL": "http://localhost:11434"
      }
    }
  }
}
```

**Important**: 
- Replace `C:/StartUp/ollama-mcp-server/dist/index.js` with the **absolute path** to your compiled server file
- Use forward slashes (`/`) or escaped backslashes (`\\`) in the path
- Make sure the path points to the `dist/index.js` file (the compiled version)

### Finding Your Exact Path

To get the exact path to your server:

**Windows PowerShell:**
```powershell
Resolve-Path "C:\StartUp\ollama-mcp-server\dist\index.js"
```

**Windows CMD:**
```cmd
cd C:\StartUp\ollama-mcp-server
echo %CD%\dist\index.js
```

## Step 3: Verify Node.js is in PATH

Make sure `node` is available in your system PATH. Test it:

```powershell
node --version
```

If Node.js is not found, you may need to:
1. Use the full path to Node.js in the configuration
2. Or add Node.js to your system PATH

Example with full Node.js path:
```json
{
  "mcpServers": {
    "ollama": {
      "command": "C:/Program Files/nodejs/node.exe",
      "args": ["C:/StartUp/ollama-mcp-server/dist/index.js"],
      "env": {
        "OLLAMA_BASE_URL": "http://localhost:11434"
      }
    }
  }
}
```

## Step 4: Restart Cursor

After saving the configuration:
1. **Close Cursor completely**
2. **Restart Cursor**
3. The MCP server should automatically connect

## Step 5: Verify the Integration

1. Open the AI chat panel in Cursor (usually `Ctrl+L` or `Cmd+L`)
2. Try asking the AI to use one of the Ollama tools, for example:
   - "List all available Ollama models"
   - "What models do I have installed?"
   - "Chat with llama2 model: Hello, how are you?"

The AI should be able to use the MCP tools to interact with your local Ollama instance.

## Troubleshooting

### Server Not Connecting

1. **Check if the server file exists:**
   ```powershell
   Test-Path "C:\StartUp\ollama-mcp-server\dist\index.js"
   ```

2. **Test the server manually:**
   ```powershell
   node C:\StartUp\ollama-mcp-server\dist\index.js
   ```
   (Press Ctrl+C to stop it)

3. **Check Cursor's logs:**
   - Open Cursor
   - Go to **Help** → **Toggle Developer Tools**
   - Check the Console for MCP-related errors

### Ollama Connection Issues

1. **Verify Ollama is running:**
   ```powershell
   curl http://localhost:11434/api/tags
   ```
   Or open: http://localhost:11434/api/tags in your browser

2. **Check if you have models installed:**
   ```powershell
   ollama list
   ```

3. **If Ollama is on a different port or host:**
   Update the `OLLAMA_BASE_URL` in the configuration:
   ```json
   "env": {
     "OLLAMA_BASE_URL": "http://your-host:your-port"
   }
   ```

### Path Issues

- Use **absolute paths** (full path from drive letter)
- Use forward slashes `/` or double backslashes `\\`
- Make sure there are no spaces in the path that need escaping
- Verify the file actually exists at that location

## Available Tools in Cursor

Once configured, you can use these tools through Cursor's AI:

1. **list_models** - List all available Ollama models
2. **get_model_info** - Get information about a specific model
3. **chat** - Chat with an Ollama model
4. **generate** - Generate text from a prompt
5. **pull_model** - Download a new model
6. **delete_model** - Remove a model

## Example Usage in Cursor

You can ask Cursor's AI things like:

- "What Ollama models do I have installed?"
- "Show me information about the llama2 model"
- "Use Ollama to generate a Python function that calculates fibonacci numbers"
- "Chat with my local llama2 model and ask it to explain quantum computing"

The AI will automatically use the MCP tools to interact with your local Ollama instance!

