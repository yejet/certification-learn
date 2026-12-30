# CCAR-F study outline

Source: the official exam guide, version 1.2, effective December 2026: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161298/Claude_Certified_Architect_-_Foundations_Exam_Guide_v1.2.pdf

Domains, weights and task statements are the official ones. Group D1.1 is task statement 1.1 of the guide. The items under each group are our own split of the knowledge and skills the guide lists there: they are not official wording.

60 scenario-based multiple-choice questions, 120 minutes, passing score 720 on a 100-1,000 scale. The exam shows 4 of 6 published scenarios: customer support agent, code generation with Claude Code, multi-agent research, developer productivity, Claude Code in CI, structured data extraction.

## D1 Agentic Architecture & Orchestration (27%)

### D1.1 Design and implement agentic loops for autonomous task execution

- D1.1.1 Drive the loop with stop_reason and tool results
- D1.1.2 Tell model-driven decisions from fixed tool sequences
- D1.1.3 Avoid the wrong ways to end a loop

### D1.2 Orchestrate multi-agent systems with coordinator-subagent patterns

- D1.2.1 Give the coordinator routing, aggregation and error handling
- D1.2.2 Partition the scope without gaps or duplication
- D1.2.3 Refine the synthesis until coverage is enough

### D1.3 Configure subagent invocation, context passing, and spawning

- D1.3.1 Define subagents and allow the tool that spawns them
- D1.3.2 Pass context and attribution explicitly
- D1.3.3 Spawn in parallel and prompt with goals, not steps

### D1.4 Implement multi-step workflows with enforcement and handoff patterns

- D1.4.1 Enforce prerequisites in code when compliance must be guaranteed
- D1.4.2 Split requests with several concerns, and hand off to a person with a full summary

### D1.5 Apply Agent SDK hooks for tool call interception and data normalization

- D1.5.1 Block or redirect tool calls before they run
- D1.5.2 Normalize tool results before the model reads them
- D1.5.3 Choose between a hook and a prompt instruction

### D1.6 Design task decomposition strategies for complex workflows

- D1.6.1 Choose prompt chaining or dynamic decomposition
- D1.6.2 Split large reviews and open-ended work into passes

### D1.7 Manage session state, resumption, and forking

- D1.7.1 Resume a session or start fresh with a summary
- D1.7.2 Fork a session to compare approaches

## D2 Tool Design & MCP Integration (18%)

### D2.1 Design effective tool interfaces with clear descriptions and boundaries

- D2.1.1 Write tool descriptions that drive correct selection
- D2.1.2 Rename, split or merge tools that overlap

### D2.2 Implement structured error responses for MCP tools

- D2.2.1 Report failures with isError and structured metadata
- D2.2.2 Separate error categories, retries and valid empty results

### D2.3 Distribute tools appropriately across agents and configure tool choice

- D2.3.1 Scope each agent's tools to its role
- D2.3.2 Pick auto, any or a forced tool with tool_choice

### D2.4 Integrate MCP servers into Claude Code and agent workflows

- D2.4.1 Choose the server scope and keep secrets out of the repo
- D2.4.2 Use resources, descriptions and existing servers well

### D2.5 Select and apply built-in tools (Read, Write, Edit, Bash, Grep, Glob) effectively

- D2.5.1 Match each task to the right built-in tool
- D2.5.2 Explore a codebase step by step, and recover when Edit fails

## D3 Claude Code Configuration & Workflows (20%)

### D3.1 Configure CLAUDE.md files with appropriate hierarchy, scoping, and modular organization

- D3.1.1 Place instructions at the right level of the hierarchy
- D3.1.2 Split instructions with imports and rules files
- D3.1.3 Choose CLAUDE.md, permission rules or hooks

### D3.2 Create and configure custom slash commands and skills

- D3.2.1 Scope commands and skills to a project or a person
- D3.2.2 Configure skill frontmatter: context, allowed-tools, argument-hint
- D3.2.3 Choose a skill or CLAUDE.md

### D3.3 Apply path-specific rules for conditional convention loading

- D3.3.1 Scope rules files with path globs
- D3.3.2 Choose path rules or a subdirectory CLAUDE.md

### D3.4 Determine when to use plan mode vs direct execution

- D3.4.1 Recognize work that needs plan mode
- D3.4.2 Keep discovery out of the main context with Explore

### D3.5 Apply iterative refinement techniques for progressive improvement

- D3.5.1 Clarify with examples, tests and interviews
- D3.5.2 Batch related fixes and sequence independent ones

### D3.6 Integrate Claude Code into CI/CD pipelines

- D3.6.1 Run non-interactively with structured output
- D3.6.2 Cap turns and spend, and set the system prompt
- D3.6.3 Design automated reviews that developers trust

## D4 Prompt Engineering & Structured Output (20%)

### D4.1 Design prompts with explicit criteria to improve precision and reduce false positives

- D4.1.1 Replace vague caution with explicit criteria
- D4.1.2 Define severity levels and manage noisy categories

### D4.2 Apply few-shot prompting to improve output consistency and quality

- D4.2.1 Choose examples that teach judgment on ambiguous cases
- D4.2.2 Use examples to fix format and extraction errors

### D4.3 Enforce structured output using tool use and JSON schemas

- D4.3.1 Guarantee schema-valid output
- D4.3.2 Choose tool_choice for extraction
- D4.3.3 Design schemas that don't force made-up values

### D4.4 Implement validation, retry, and feedback loops for extraction quality

- D4.4.1 Retry with specific errors, and know when a retry can't help
- D4.4.2 Catch semantic errors and learn from dismissed findings

### D4.5 Design efficient batch processing strategies

- D4.5.1 Decide between the Message Batches API and synchronous calls
- D4.5.2 Plan submission windows and handle failed requests

### D4.6 Design multi-instance and multi-pass review architectures

- D4.6.1 Review with an independent instance
- D4.6.2 Combine per-file, cross-file and verification passes

## D5 Context Management & Reliability (15%)

### D5.1 Manage conversation context to preserve critical information across long interactions

- D5.1.1 Keep exact facts outside the summary
- D5.1.2 Trim tool output and order long inputs
- D5.1.3 Budget history, sliding windows and tool definitions

### D5.2 Design effective escalation and ambiguity resolution patterns

- D5.2.1 Escalate on the right triggers
- D5.2.2 Resolve ambiguous matches and unreliable signals

### D5.3 Implement error propagation strategies across multi-agent systems

- D5.3.1 Return error context the coordinator can act on
- D5.3.2 Recover locally and report coverage gaps

### D5.4 Manage context effectively in large codebase exploration

- D5.4.1 Counter context degradation with scratchpads, subagents and /compact
- D5.4.2 Persist state so work survives a crash

### D5.5 Design human review workflows and confidence calibration

- D5.5.1 Measure accuracy by segment with stratified samples
- D5.5.2 Calibrate confidence and route items to reviewers

### D5.6 Preserve information provenance and handle uncertainty in multi-source synthesis

- D5.6.1 Keep claim-source mappings through every step
- D5.6.2 Report conflicts, dates and content types faithfully
