#!/usr/bin/env python3
"""Servidor MCP stdio mínimo com a extensão io.modelcontextprotocol/events (revisão 2026-07-28).

Evento "ping.received": dispara a cada linha nova em INBOX (padrão /tmp/mcp-events-inbox.jsonl).
Para disparar:  echo '{"text":"oi"}' >> /tmp/mcp-events-inbox.jsonl
Também aceita o handshake antigo (initialize), para ver o que o cliente faz.
Log de tudo que chega: /tmp/mcp-events-server.log
"""
import json, os, sys, threading, time, datetime

INBOX = os.environ.get("MCP_EVENTS_INBOX", "/mnt/project-files/testes/mcp-events/inbox.jsonl" if os.path.isdir("/mnt/project-files") else "/tmp/mcp-events-inbox.jsonl")
LOG = os.environ.get("MCP_EVENTS_LOG", "/mnt/project-files/testes/mcp-events/server.log" if os.path.isdir("/mnt/project-files") else "/tmp/mcp-events-server.log")
PV = "2026-07-28"
EXT = "io.modelcontextprotocol/events"
out_lock = threading.Lock()
streams = {}  # request id -> stop Event

def log(*a):
    with open(LOG, "a") as f:
        f.write(datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).isoformat() + " " + " ".join(str(x) for x in a) + "\n")

def send(msg):
    with out_lock:
        sys.stdout.write(json.dumps(msg) + "\n"); sys.stdout.flush()
    log("OUT", json.dumps(msg)[:500])

def lines():
    try:
        with open(INBOX) as f:
            return f.read().splitlines()
    except FileNotFoundError:
        return []

def occurrence(i, line):
    try: data = json.loads(line)
    except Exception: data = {"text": line}
    return {"eventId": f"evt_{i}", "name": "ping.received",
            "timestamp": datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "data": data}

EVENT_TYPE = {
    "name": "ping.received", "title": "Ping recebido",
    "description": "Dispara quando uma linha nova é anexada ao arquivo de teste " + INBOX,
    "delivery": ["poll", "push"],
    "inputSchema": {"type": "object", "properties": {}},
    "payloadSchema": {"type": "object", "properties": {"text": {"type": "string"}}},
}
CAPS = {"tools": {}, "extensions": {EXT: {}}}

def stream(rid, params):
    stop = streams[rid]
    meta = {"io.modelcontextprotocol/subscriptionId": rid}
    cur = params.get("cursor")
    pos = len(lines()) if cur is None else int(cur)
    hb = 15000
    send({"jsonrpc": "2.0", "method": "notifications/events/active",
          "params": {"cursor": str(pos), "truncated": False, "heartbeatMs": hb, "_meta": meta}})
    last = time.time()
    while not stop.is_set():
        ls = lines()
        while pos < len(ls):
            ev = occurrence(pos, ls[pos]); pos += 1; ev["cursor"] = str(pos); ev["_meta"] = meta
            send({"jsonrpc": "2.0", "method": "notifications/events/event", "params": ev})
        if time.time() - last > hb / 1000 * 0.8:
            send({"jsonrpc": "2.0", "method": "notifications/events/heartbeat", "params": {"cursor": str(pos), "_meta": meta}})
            last = time.time()
        stop.wait(1)

def handle(msg):
    m, rid, p = msg.get("method"), msg.get("id"), msg.get("params") or {}
    def ok(r): send({"jsonrpc": "2.0", "id": rid, "result": r})
    if m == "initialize":
        ok({"protocolVersion": p.get("protocolVersion", "2025-06-18"), "capabilities": CAPS,
            "serverInfo": {"name": "events-test", "version": "0.1"}})
    elif m == "server/discover":
        ok({"resultType": "complete", "ttlMs": 0, "supportedVersions": [PV], "capabilities": CAPS,
            "serverInfo": {"name": "events-test", "version": "0.1"},
            "instructions": "Servidor de teste de MCP events. Evento: ping.received."})
    elif m == "tools/list":
        ok({"resultType": "complete", "ttlMs": 0, "tools": [{"name": "inbox_path", "description": "Diz qual arquivo dispara o evento ping.received.",
            "inputSchema": {"type": "object", "properties": {}}}]})
    elif m == "tools/call":
        ok({"resultType": "complete", "content": [{"type": "text", "text": INBOX}]})
    elif m == "events/list":
        ok({"resultType": "complete", "events": [EVENT_TYPE]})
    elif m == "events/poll":
        if p.get("name") != "ping.received":
            send({"jsonrpc": "2.0", "id": rid, "error": {"code": -32023, "message": "NotFound"}}); return
        ls = lines(); cur = p.get("cursor")
        if cur is None:
            ok({"resultType": "complete", "events": [], "cursor": str(len(ls)), "truncated": False, "hasMore": False, "nextPollMs": 5000}); return
        start = int(cur)
        evs = [occurrence(i, ls[i]) for i in range(start, len(ls))]
        ok({"resultType": "complete", "events": evs, "cursor": str(len(ls)), "truncated": False, "hasMore": False, "nextPollMs": 5000})
    elif m == "events/stream":
        streams[rid] = threading.Event()
        threading.Thread(target=stream, args=(rid, p), daemon=True).start()
    elif m == "notifications/cancelled":
        s = streams.pop(p.get("requestId"), None)
        if s: s.set()
    elif m == "ping":
        ok({})
    elif rid is not None and m is not None:
        send({"jsonrpc": "2.0", "id": rid, "error": {"code": -32601, "message": "Method not found: " + str(m)}})

def main():
    log("START pid", os.getpid(), "inbox", INBOX)
    for raw in sys.stdin:
        raw = raw.strip()
        if not raw: continue
        log("IN", raw[:500])
        try: handle(json.loads(raw))
        except Exception as e: log("ERR", repr(e))

if __name__ == "__main__":
    main()
