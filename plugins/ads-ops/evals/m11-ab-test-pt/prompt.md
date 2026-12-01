---
name: m11-ab-test-pt
tags: [should-trigger, meta, ab-test]
plugins: ["../.."]
max_turns: 3
timeout_seconds: 180
allowed_tools: [Read, Glob, Grep, Skill]
---

monta um teste A/B no Meta entre os dois conjuntos de alcance da campanha nova, pra comparar os criativos
