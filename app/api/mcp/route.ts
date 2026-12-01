import { NextRequest, NextResponse } from "next/server";
import {
  MCP_SERVER_INFO,
  MCP_TOOLS,
  MCP_RESOURCES,
  executeMcpTool,
  readMcpResource,
} from "@/lib/mcp-tools";

/**
 * HTTP JSON-RPC 2.0 MCP Server Endpoint for dr.shoezclean.
 * Can be inspected via GET or invoked by MCP-compatible AI hosts via POST.
 */
export async function GET() {
  return NextResponse.json({
    protocol: "model-context-protocol/2024-11-05",
    server: MCP_SERVER_INFO,
    tools: MCP_TOOLS,
    resources: MCP_RESOURCES,
  });
}

export async function POST(req: NextRequest) {
  let id: string | number | null = null;

  try {
    const body = await req.json();
    id = body?.id ?? null;
    const method: string = body?.method;
    const params: Record<string, unknown> = body?.params || {};

    if (body?.jsonrpc !== "2.0" || !method) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id,
          error: { code: -32600, message: "Invalid JSON-RPC 2.0 request" },
        },
        { status: 400 }
      );
    }

    switch (method) {
      case "initialize":
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2024-11-05",
            serverInfo: MCP_SERVER_INFO,
            capabilities: {
              tools: {},
              resources: {},
            },
          },
        });

      case "notifications/initialized":
        return NextResponse.json({ jsonrpc: "2.0", id, result: {} });

      case "tools/list":
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { tools: MCP_TOOLS },
        });

      case "tools/call": {
        const name = String(params.name || "");
        const args = (params.arguments as Record<string, unknown>) || {};
        const toolResult = executeMcpTool(name, args);

        if ("error" in toolResult) {
          return NextResponse.json(
            {
              jsonrpc: "2.0",
              id,
              error: { code: -32602, message: String(toolResult.error) },
            },
            { status: 400 }
          );
        }

        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(toolResult, null, 2) }],
          },
        });
      }

      case "resources/list":
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: { resources: MCP_RESOURCES },
        });

      case "resources/read": {
        const uri = String(params.uri || "");
        const resData = readMcpResource(uri);
        if (!resData) {
          return NextResponse.json(
            {
              jsonrpc: "2.0",
              id,
              error: { code: -32002, message: `Resource not found: ${uri}` },
            },
            { status: 404 }
          );
        }
        return NextResponse.json({
          jsonrpc: "2.0",
          id,
          result: {
            contents: [
              {
                uri,
                mimeType: resData.mimeType,
                text: resData.content,
              },
            ],
          },
        });
      }

      default:
        return NextResponse.json(
          {
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Method not found: ${method}` },
          },
          { status: 404 }
        );
    }
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id,
        error: { code: -32700, message: "Parse error" },
      },
      { status: 400 }
    );
  }
}
