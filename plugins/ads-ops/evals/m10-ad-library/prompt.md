---
name: m10-ad-library
tags: [should-trigger, meta, ad-library]
plugins: ["../.."]
max_turns: 3
timeout_seconds: 180
allowed_tools: [Read, Glob, Grep, Skill]
---

Look up which ads this competitor's Facebook page is running right now in the Meta Ad Library and pull the ad copy.
