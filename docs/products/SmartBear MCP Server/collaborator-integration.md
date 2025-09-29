The Collaborator client enables seamless interaction with SmartBear Collaborator for code review management, automation, and reporting. Tools for Collaborator require the following environment variables to be set:

- `COLLABORATOR_BASE_URL`
- `COLLABORATOR_USERNAME`
- `COLLABORATOR_LOGIN_TICKET`

These credentials are used to authenticate all API requests automatically.

---

## Available Tools

### Generic Collaborator API

-   Allows you to call any Collaborator API endpoint by specifying a list of commands and arguments.
-   Authentication is handled automatically; do not include authentication in your commands.
-   Useful for advanced, custom, or exploratory API calls, or when a dedicated tool is not available.

**Example usage:**
```json
{
  "commands": [
    {
      "command": "ReviewService.copy",
      "args": {
        "reviewId": "123",
        "copyParticipants": true,
        "copyMaterials": true,
        "copyParticipantCustomFields": true,
        "copyCustomFields": true
      }
    }
  ]
}
```

---

### Find Collaborator Review By ID

-   Finds a review in Collaborator by its review ID.
-   Parameters:
    - `reviewId` (required): The review ID to find.

---

### Create Collaborator Review

-   Creates a new review in Collaborator.
-   Parameters:
    - `creator` (required): Collaborator username of the review creator.
    - `title` (required): Title of the review.
    - `templateName` (required): Review template name.
    - `accessPolicy` (required): Access policy for the review.

---

### Reject Collaborator Review

-   Rejects a review in Collaborator by its review ID and reason.
-   Parameters:
    - `reviewId` (required): The review ID to reject.
    - `reason` (required): Reason for rejecting the review.

---

## Configuration Notes

-   All Collaborator tools automatically handle authentication using the configured environment variables.
-   You do not need to include authentication commands in your requests.
-   The generic API tool is recommended for advanced use cases or when a dedicated tool is not available.
-   All responses are returned as JSON, including error details if the API call fails.

---

## Example Workflow

1. **Create a Review:**
   Use the "Create Collaborator Review" tool to start a new review.
2. **Find a Review:**
   Use "Find Collaborator Review By ID" to retrieve review details.
3. **Reject a Review:**
   Use "Reject Collaborator Review" to reject a review with a reason.
4. **Advanced Operations:**
   Use the generic API tool for operations like copying a review or other custom API calls.

---

## Available Resources

-   **Review:**
    Refers to a code review in Collaborator, identified by its review ID.

---

For troubleshooting, best practices, and more information, refer to the main MCP Server documentation.
