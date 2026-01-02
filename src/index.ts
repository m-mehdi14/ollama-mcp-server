#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";
import { Ollama } from "ollama";

interface OllamaConfig {
  baseURL?: string;
}

class OllamaMCPServer {
  private server: Server;
  private ollama: Ollama;
  private config: OllamaConfig;

  constructor(config: OllamaConfig = {}) {
    this.config = config;
    this.server = new Server(
      {
        name: "ollama-mcp-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    // Initialize Ollama client
    this.ollama = new Ollama({
      host: config.baseURL || "http://localhost:11434",
    });

    this.setupHandlers();
  }

  private setupHandlers() {
    // List available tools
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: "list_models",
            description: "List all available Ollama models",
            inputSchema: {
              type: "object",
              properties: {},
            },
          },
          {
            name: "get_model_info",
            description: "Get information about a specific model",
            inputSchema: {
              type: "object",
              properties: {
                model: {
                  type: "string",
                  description: "The name of the model",
                },
              },
              required: ["model"],
            },
          },
          {
            name: "chat",
            description: "Chat with an Ollama model",
            inputSchema: {
              type: "object",
              properties: {
                model: {
                  type: "string",
                  description: "The name of the model to use",
                },
                message: {
                  type: "string",
                  description: "The message to send to the model",
                },
                system: {
                  type: "string",
                  description: "Optional system prompt",
                },
                context: {
                  type: "array",
                  description: "Optional conversation context (array of messages)",
                  items: {
                    type: "object",
                    properties: {
                      role: {
                        type: "string",
                        enum: ["user", "assistant", "system"],
                      },
                      content: {
                        type: "string",
                      },
                    },
                  },
                },
                stream: {
                  type: "boolean",
                  description: "Whether to stream the response",
                  default: false,
                },
              },
              required: ["model", "message"],
            },
          },
          {
            name: "generate",
            description: "Generate text using an Ollama model",
            inputSchema: {
              type: "object",
              properties: {
                model: {
                  type: "string",
                  description: "The name of the model to use",
                },
                prompt: {
                  type: "string",
                  description: "The prompt to generate from",
                },
                system: {
                  type: "string",
                  description: "Optional system prompt",
                },
                stream: {
                  type: "boolean",
                  description: "Whether to stream the response",
                  default: false,
                },
              },
              required: ["model", "prompt"],
            },
          },
          {
            name: "pull_model",
            description: "Pull/download a model from Ollama",
            inputSchema: {
              type: "object",
              properties: {
                model: {
                  type: "string",
                  description: "The name of the model to pull",
                },
              },
              required: ["model"],
            },
          },
          {
            name: "delete_model",
            description: "Delete a model from Ollama",
            inputSchema: {
              type: "object",
              properties: {
                model: {
                  type: "string",
                  description: "The name of the model to delete",
                },
              },
              required: ["model"],
            },
          },
        ] as Tool[],
      };
    });

    // Handle tool calls
    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      if (!args) {
        throw new Error("Arguments are required");
      }

      try {
        switch (name) {
          case "list_models":
            return await this.handleListModels();

          case "get_model_info":
            if (!args.model || typeof args.model !== "string") {
              throw new Error("Model name is required");
            }
            return await this.handleGetModelInfo(args.model);

          case "chat":
            if (!args.model || typeof args.model !== "string") {
              throw new Error("Model name is required");
            }
            if (!args.message || typeof args.message !== "string") {
              throw new Error("Message is required");
            }
            return await this.handleChat(
              args.model,
              args.message,
              typeof args.system === "string" ? args.system : undefined,
              Array.isArray(args.context) ? args.context : undefined,
              typeof args.stream === "boolean" ? args.stream : undefined
            );

          case "generate":
            if (!args.model || typeof args.model !== "string") {
              throw new Error("Model name is required");
            }
            if (!args.prompt || typeof args.prompt !== "string") {
              throw new Error("Prompt is required");
            }
            return await this.handleGenerate(
              args.model,
              args.prompt,
              typeof args.system === "string" ? args.system : undefined,
              typeof args.stream === "boolean" ? args.stream : undefined
            );

          case "pull_model":
            if (!args.model || typeof args.model !== "string") {
              throw new Error("Model name is required");
            }
            return await this.handlePullModel(args.model);

          case "delete_model":
            if (!args.model || typeof args.model !== "string") {
              throw new Error("Model name is required");
            }
            return await this.handleDeleteModel(args.model);

          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : String(error);
        return {
          content: [
            {
              type: "text",
              text: `Error: ${errorMessage}`,
            },
          ],
          isError: true,
        };
      }
    });
  }

  private async handleListModels() {
    const models = await this.ollama.list();
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              models: models.models.map((m) => ({
                name: m.name,
                size: m.size,
                modified_at: m.modified_at,
                digest: m.digest,
              })),
            },
            null,
            2
          ),
        },
      ],
    };
  }

  private async handleGetModelInfo(model: string) {
    const info = await this.ollama.show({ model });
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(info, null, 2),
        },
      ],
    };
  }

  private async handleChat(
    model: string,
    message: string,
    system?: string,
    context?: Array<{ role: string; content: string }>,
    stream?: boolean
  ) {
    const messages: Array<{ role: string; content: string }> = [];

    if (system) {
      messages.push({ role: "system", content: system });
    }

    if (context && context.length > 0) {
      messages.push(...context);
    }

    messages.push({ role: "user", content: message });

    if (stream) {
      // For streaming, we'll collect the response
      let fullResponse = "";
      const stream = await this.ollama.chat({
        model,
        messages: messages as any,
        stream: true,
      });

      for await (const chunk of stream) {
        if (chunk.message?.content) {
          fullResponse += chunk.message.content;
        }
      }

      return {
        content: [
          {
            type: "text",
            text: fullResponse,
          },
        ],
      };
    } else {
      const response = await this.ollama.chat({
        model,
        messages: messages as any,
      });

      return {
        content: [
          {
            type: "text",
            text: response.message.content,
          },
        ],
      };
    }
  }

  private async handleGenerate(
    model: string,
    prompt: string,
    system?: string,
    stream?: boolean
  ) {
    const options: any = {
      model,
      prompt,
      stream: stream || false,
    };

    if (system) {
      options.system = system;
    }

    // Generate always returns an async iterator, even when stream is false
    let fullResponse = "";
    const streamResponse = await this.ollama.generate(options);

    for await (const chunk of streamResponse) {
      if (chunk.response) {
        fullResponse += chunk.response;
      }
    }

    return {
      content: [
        {
          type: "text",
          text: fullResponse,
        },
      ],
    };
  }

  private async handlePullModel(model: string) {
    const stream = await this.ollama.pull({ model, stream: true });
    let status = "";
    let lastStatus = "";

    for await (const chunk of stream) {
      if (chunk.status) {
        status += `${chunk.status}\n`;
        lastStatus = chunk.status;
      }
    }

    return {
      content: [
        {
          type: "text",
          text: `Model pull completed: ${lastStatus}\n\nFull log:\n${status}`,
        },
      ],
    };
  }

  private async handleDeleteModel(model: string) {
    await this.ollama.delete({ model });
    return {
      content: [
        {
          type: "text",
          text: `Model "${model}" deleted successfully`,
        },
      ],
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Ollama MCP server running on stdio");
  }
}

// Get configuration from environment variables
const config: OllamaConfig = {
  baseURL: process.env.OLLAMA_BASE_URL || "http://localhost:11434",
};

// Start the server
const server = new OllamaMCPServer(config);
server.run().catch(console.error);

