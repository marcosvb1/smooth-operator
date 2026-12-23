# mcp-events-test (temporary)

A minimal stdio MCP server that implements the `io.modelcontextprotocol/events` extension (protocol revision 2026-07-28), with poll and push delivery. It exists only to test whether a Claude Code session can subscribe to an MCP event and be woken by it. It will be removed after the test.

- Event: `ping.received`, fired for each new line appended to the inbox file.
- Inbox: `$MCP_EVENTS_INBOX`, default `/mnt/project-files/testes/mcp-events/inbox.jsonl` when that folder exists, else `/tmp/mcp-events-inbox.jsonl`.
- Log of every message: `$MCP_EVENTS_LOG`, next to the inbox.

Fire an event: `echo '{"text":"hi"}' >> <inbox>`.

Claude Code needs `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1` (and Code Mode off) to offer events.
