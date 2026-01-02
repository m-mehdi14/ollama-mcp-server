# How to Use Ollama MCP Server in Cursor

## ✅ Your Server is Connected!

You can see "Ollama Local MCP" with "6 tools enabled" - that means it's working!

## How to Use It

### 1. Open Cursor's AI Chat

**Keyboard Shortcuts:**
- **Windows/Linux**: `Ctrl + L` or `Ctrl + K`
- **Mac**: `Cmd + L` or `Cmd + K`

Or click the chat icon in the sidebar.

### 2. The Tools Are Automatically Available

Once the MCP server is connected, Cursor's AI can automatically use the Ollama tools. You don't need to do anything special - just ask naturally!

## Example Usage

### List Your Models

Just ask:
```
What Ollama models do I have installed?
```

or

```
List all my Ollama models
```

The AI will automatically use the `list_models` tool.

### Get Model Information

```
Show me information about the llama2 model
```

or

```
What are the details of my llama3 model?
```

### Chat with a Model

```
Chat with llama2 and ask it: "Explain quantum computing in simple terms"
```

or

```
Use Ollama to chat with llama2. Ask it to write a Python function for calculating prime numbers
```

### Generate Text

```
Use Ollama to generate a short story about a robot learning to code
```

or

```
Generate a Python class for a todo list using Ollama's llama2 model
```

### Pull a New Model

```
Download the mistral model using Ollama
```

or

```
Pull the codellama model from Ollama
```

### Delete a Model

```
Remove the old-model-name from Ollama
```

## Natural Language Works!

You don't need to use specific commands. Just ask naturally:

- "What can I do with my local Ollama models?"
- "Help me chat with llama2 about machine learning"
- "Generate some code using my local Ollama model"
- "Show me what models I have"

## Tips

1. **Be Specific About Models**: If you have multiple models, mention which one you want to use:
   - "Chat with llama2: ..."
   - "Use mistral to generate ..."

2. **The AI Knows the Tools**: Cursor's AI automatically knows about all 6 tools:
   - `list_models`
   - `get_model_info`
   - `chat`
   - `generate`
   - `pull_model`
   - `delete_model`

3. **Context is Preserved**: You can have multi-turn conversations:
   ```
   You: List my models
   AI: [lists models]
   You: Chat with the first one about Python
   AI: [starts chat with that model]
   ```

## Troubleshooting

### If Tools Don't Work

1. **Check the Toggle**: Make sure "Ollama Local MCP" toggle is ON (green)
2. **Restart Cursor**: Sometimes a restart helps
3. **Check Ollama**: Make sure Ollama is running:
   ```powershell
   ollama list
   ```

### Verify It's Working

Try this simple test:
```
What Ollama models do I have?
```

If the AI responds with a list of your models, it's working! 🎉

## Advanced Usage

### Multi-Step Tasks

You can combine multiple operations:
```
First, list my models. Then chat with llama2 about the differences between Python and JavaScript.
```

### Code Generation with Context

```
Use Ollama to generate a React component for a todo list, then explain how it works
```

The AI will use the `generate` or `chat` tool with your local model, then provide additional context.

