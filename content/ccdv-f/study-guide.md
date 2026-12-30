# CCDV-F study outline

Source: the official exam guide, version 1.1, effective December 7, 2026: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161303/Claude_Certified_Developer_-_Foundations_Exam_Guide_Updated_Dec_7.pdf

Domains, weights and skill names are the official ones. The guide doesn't number the skills; group D1.1 is the first skill it lists under domain 1, and so on. The items under each group are our own split of what the guide describes there: they are not official wording.

70 scenario-based multiple-choice questions (60 scored, 10 unscored and not identified), 120 minutes, passing score 720 on a 100-1,000 scale. No prerequisite.

## D1 Agents and Workflows (17%)

### D1.1 Architecture and Runtime Selection

- D1.1.1 Choose a workflow or an agent from requirements, error tolerance and audit needs
- D1.1.2 Split work between an orchestrator and subagents
- D1.1.3 Choose a self-hosted harness or a managed, sandboxed runtime

### D1.2 Agent SDK Construction and Hooks

- D1.2.1 Build and correct an agent definition
- D1.2.2 Write a custom agent loop or harness
- D1.2.3 Configure hooks so that required actions always run
- D1.2.4 Find the defect in a hook or agent configuration

### D1.3 Agent Pattern Diagnosis

- D1.3.1 Fix loops that stop too early or never stop
- D1.3.2 Isolate work in subagents
- D1.3.3 Add memory that outlives the session
- D1.3.4 Keep the context window under control

## D2 Applications and Integration (20%)

### D2.1 Messages API Mechanics

- D2.1.1 Structure messages, roles and content blocks
- D2.1.2 Run the tool use round trip
- D2.1.3 Send images and documents
- D2.1.4 Use thinking and structured output in a request
- D2.1.5 React to each stop reason
- D2.1.6 Choose realtime or batch processing

### D2.2 Application Boundary and Surface Behavior

- D2.2.1 Predict how Claude reads instructions on each surface
- D2.2.2 Control what content crosses the application boundary
- D2.2.3 Design schemas and session state for the requirements

### D2.3 Configuration and SDLC Integration

- D2.3.1 Read the effective configuration from CLAUDE.md, settings.json and plugins
- D2.3.2 Pin models and version prompts
- D2.3.3 Run Claude in CI and predict the effect of a change per environment

### D2.4 Integration Resilience

- D2.4.1 Handle streaming events and the end of the stream
- D2.4.2 Tell error classes apart and retry only what can succeed
- D2.4.3 Design fallbacks and timeouts
- D2.4.4 Ingest several file formats through the Files API

## D3 Claude Code (8%)

### D3.1 Claude Code Operation

- D3.1.1 Work across the CLI, desktop, IDE, web and mobile
- D3.1.2 Manage sessions and built-in commands
- D3.1.3 Apply the precedence of CLAUDE.md and settings.json
- D3.1.4 Choose a permission mode
- D3.1.5 Run headless and streaming modes

### D3.2 Claude Code Customization and Extension

- D3.2.1 Match a workflow to a Skill, plugin, rule, hook, subagent or command
- D3.2.2 Author the extension
- D3.2.3 Package and distribute it

## D4 Eval, Testing, and Debugging (10%)

### D4.1 Evaluation Design

- D4.1.1 Turn a quality goal into defensible metrics
- D4.1.2 Build golden sets, regression tests and behavioral checks
- D4.1.3 Calibrate an LLM judge against human labels

### D4.2 Failure-Mode Diagnosis

- D4.2.1 Name the failure mode from a trace
- D4.2.2 Separate integration defects from model output
- D4.2.3 Choose the recovery that addresses the cause

## D5 Model Selection and Optimization (12%)

### D5.1 Generation Mechanics and Model Options

- D5.1.1 Reason about tokens and context windows
- D5.1.2 Explain sampling and non-determinism
- D5.1.3 Set adaptive thinking and effort

### D5.2 Model Tier Selection and Release Planning

- D5.2.1 Choose a tier under binding constraints
- D5.2.2 Plan for behavior change across model releases

### D5.3 Cost Diagnosis and Optimization

- D5.3.1 Find the dominant cost driver in usage data
- D5.3.2 Place cache breakpoints: single, layered and rolling
- D5.3.3 Use batches and token budgets
- D5.3.4 Quantify the expected saving

## D6 Prompt and Context Engineering (15%)

### D6.1 Context Management for Long-Running Sessions

- D6.1.1 Recognize context bloat and drift
- D6.1.2 Choose compaction, tool-output pruning or subagent isolation
- D6.1.3 Decide when to start a fresh session

### D6.2 Prompt Revision

- D6.2.1 Revise a prompt from a failed regression evaluation
- D6.2.2 Place instructions in the system or the user turn
- D6.2.3 Choose zero-, single- or multi-shot examples
- D6.2.4 Constrain output and sanitize input

### D6.3 Structured Output and Defensive Parsing

- D6.3.1 Enforce a schema with structured outputs
- D6.3.2 Validate responses and parse free text defensively

### D6.4 Grounding and Source Citation

- D6.4.1 Ground answers in documents, with citations
- D6.4.2 Return 'not found' when the documents have no answer
- D6.4.3 Choose the full document set or retrieval

## D7 Security and Safety (8%)

### D7.1 Prompt Injection and Jailbreak Defense

- D7.1.1 Map how untrusted content reaches the agent
- D7.1.2 Layer defenses without breaking the agent

### D7.2 Deterministic Guardrails and Least Privilege

- D7.2.1 Enforce limits with hooks and permission rules
- D7.2.2 Give each tool the least privilege it needs

### D7.3 API Key and Credential Handling

- D7.3.1 Keep keys on the server
- D7.3.2 Scope keys by workspace and environment
- D7.3.3 Rotate keys and monitor access

## D8 Tools and MCP (10%)

### D8.1 Tool Design and Response Shaping

- D8.1.1 Write the schema and the description that drive correct calls
- D8.1.2 Shape results and errors for the model
- D8.1.3 Choose the execution side and the approval pattern
- D8.1.4 Assemble a tool set that performs

### D8.2 MCP Server Development and Integration

- D8.2.1 Build a server with tools, resources and prompts
- D8.2.2 Choose the transport and deploy the server
- D8.2.3 Authenticate and connect it to Claude

### D8.3 Capability Mechanism Selection

- D8.3.1 Choose built-in tools, custom tools, Skills or MCP servers
