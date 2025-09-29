import { RegisterToolsFunction, GetInputFunction, Client } from "../common/types.js";
import { z } from "zod";

export class CollaboratorClient implements Client {
  name = "Collaborator";
  prefix = "collaborator";
  private readonly baseUrl: string;
  private readonly username: string;
  private readonly loginTicket: string;

  constructor(baseUrl: string, username: string, loginTicket: string) {
    this.baseUrl = baseUrl;
    this.username = username;
    this.loginTicket = loginTicket;
  }

  /**
   * Calls the Collaborator API with the given commands, prepending authentication automatically.
   * @param commands Array of Collaborator API commands (excluding authentication)
   * @returns Raw Collaborator API response
   */
  async call(commands: any[]): Promise<any> {
    const url = `${this.baseUrl}/services/json/v1`;
    // Always prepend authentication command automatically
    const body = [
      {
        command: "SessionService.authenticate",
        args: { login: this.username, ticket: this.loginTicket }
      },
      ...commands
    ];
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    });
    if (!response.ok) {
      throw new Error(`Collaborator API call failed: ${response.status} - ${await response.text()}`);
    }
    return await response.json();
  }

  /**
   * Registers the Collaborator API tool with the MCP server. Accepts commands (excluding authentication).
   */
  registerTools(register: RegisterToolsFunction, getInput: GetInputFunction): void {
    // Generic Collaborator API tool
    register({
      title: "Collaborator API",
      summary: "Call the Collaborator API with a list of commands. Authentication is handled automatically.",
      zodSchema: z.object({
        commands: z.array(z.object({
          command: z.string(),
          args: z.record(z.any()).optional()
        })).describe("List of Collaborator API commands (excluding authentication)")
      })
    }, async (args, extra) => {
      try {
        const { commands } = args;
        const result = await this.call(commands);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true
        };
      }
    });

    // findReviewById tool
    register({
      title: "Find Collaborator Review By ID",
      summary: "Finds a review in Collaborator by its review ID.",
      zodSchema: z.object({
        reviewId: z.string().describe("The Collaborator review ID to find.")
      })
    }, async (args, extra) => {
      try {
        const { reviewId } = args;
        const commands = [
          {
            command: "ReviewService.findReviewById",
            args: { reviewId }
          }
        ];
        const result = await this.call(commands);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true
        };
      }
    });

    // createReview tool
    register({
      title: "Create Collaborator Review",
      summary: "Creates a new review in Collaborator.",
      zodSchema: z.object({
        creator: z.string().describe("Collaborator username of the review creator."),
        title: z.string().describe("Title of the review."),
        templateName: z.string().describe("Review template name."),
        accessPolicy: z.string().describe("Access policy for the review.")
      })
    }, async (args, extra) => {
      try {
        const { creator, title, templateName, accessPolicy } = args;
        const commands = [
          {
            command: "ReviewService.createReview",
            args: {
              creator,
              title,
              templateName,
              accessPolicy
            }
          }
        ];
        const result = await this.call(commands);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true
        };
      }
    });

    // rejectReview tool
    register({
      title: "Reject Collaborator Review",
      summary: "Rejects a review in Collaborator by its review ID and reason.",
      zodSchema: z.object({
        reviewId: z.union([z.string(), z.number()]).describe("The Collaborator review ID to reject."),
        reason: z.string().describe("Reason for rejecting the review.")
      })
    }, async (args, extra) => {
      try {
        const { reviewId, reason } = args;
        const commands = [
          {
            command: "ReviewService.reject",
            args: {
              reviewId,
              reason
            }
          }
        ];
        const result = await this.call(commands);
        return {
          content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
        };
      } catch (err) {
        return {
          content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
          isError: true
        };
      }
    });
  }
}
