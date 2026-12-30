# CCAR-P study outline

Source: the official exam guide, version 1.1, effective December 7, 2026: https://cc.sj-cdn.net/instructor/34hhd92iyp94a0gtbr15cy5jk/public/1798161304/Claude_Certified_Architect_-_Professional_Exam_Guide_Updated_Dec_7.pdf

Domains, weights and skill names are the official ones. The guide doesn't number the skills; group D1.1 is the first skill it lists under domain 1, and so on. The items under each group are our own split of what the guide describes there: they are not official wording.

70 scenario-based multiple-choice questions (60 scored, 10 unscored and not identified), 120 minutes, passing score 720 on a 100-1,000 scale. No prerequisite, but the scope of CCAR-F is assumed knowledge.

## D1 Solution Design and Architecture (18%)

### D1.1 Task Delegation Between Claude and Humans

- D1.1.1 Split a process between Claude, people and both
- D1.1.2 Justify each split by reversibility, stakes and accountability

### D1.2 End-to-End Architecture Evaluation

- D1.2.1 Check input, processing, output and feedback against the requirements
- D1.2.2 Find the component that fails first under a load or trust condition

### D1.3 Architectural Pattern Selection

- D1.3.1 Choose between workflow, agent, augmented LLM and Skills
- D1.3.2 Set the delegation boundary the pattern creates

### D1.4 Orchestrator and Subagent Decomposition

- D1.4.1 Judge task boundaries and control flow
- D1.4.2 Check observability, error recovery and result synthesis

### D1.5 Value-Based Architectural Decisions

- D1.5.1 Maximize a business outcome under a cost or SLA ceiling
- D1.5.2 Weigh competing features against value pillars

### D1.6 Deployment Surface and Agent Runtime Selection

- D1.6.1 Choose the deployment surface under residency and feature constraints
- D1.6.2 Choose the agent runtime by who owns hosting and state
- D1.6.3 Name the trade-offs the choice imposes

## D2 Claude Models, Prompting, and Context Engineering (13%)

### D2.1 Model Tier Selection

- D2.1.1 Match a model tier to latency, cost and quality limits
- D2.1.2 Explain why each rejected tier fails

### D2.2 System Prompt Diagnosis and Revision

- D2.2.1 Find what the system prompt leaves open
- D2.2.2 Constrain scope, format and behavior without overconstraining

### D2.3 Prompting Technique Selection

- D2.3.1 Match the technique to the failure pattern
- D2.3.2 Choose between prompted reasoning, native thinking and structured output

### D2.4 Context Composition and Token Economics

- D2.4.1 Find where the tokens go for a given call volume
- D2.4.2 Cut tokens without losing information the task needs

### D2.5 Cache Breakpoints and Reusable Packaging

- D2.5.1 Order content and place cache breakpoints
- D2.5.2 Package repeated instructions as modules or Skills

### D2.6 Reasoning Effort and Context Lifecycle

- D2.6.1 Set reasoning effort for the workload
- D2.6.2 Choose context editing, the memory tool or compaction

## D3 Integration (21%)

### D3.1 Least-Privilege Tool Configuration

- D3.1.1 Remove or scope down tool connections
- D3.1.2 Replace heavy tool sets with context-efficient access

### D3.2 Authentication and Authorization Posture

- D3.2.1 Find credential exposure
- D3.2.2 Close privilege escalation paths

### D3.3 Relieving the Binding Performance Constraint

- D3.3.1 Identify whether accuracy or latency binds
- D3.3.2 Pick the change that costs the other side least

### D3.4 Instrumentation and Monitoring Gaps

- D3.4.1 Find the signal that was missing
- D3.4.2 Choose the monitoring that would have surfaced the failure

### D3.5 Retrieval Architecture Selection

- D3.5.1 Choose a RAG pipeline, agentic search or full-corpus context
- D3.5.2 Configure contextual retrieval and fallback

### D3.6 Connection Mechanism Selection

- D3.6.1 Choose MCP, a direct API or CLI, or an agent handoff
- D3.6.2 Weigh latency, security and statefulness

### D3.7 Progressive Discovery vs. Monolithic Context Loading

- D3.7.1 Load context on demand or up front
- D3.7.2 Fit the loading strategy to latency tolerance and context demand

### D3.8 Production Reliability Controls

- D3.8.1 Read the failure pattern in errors and throughput
- D3.8.2 Handle rate limits with backoff and fallback routing
- D3.8.3 Make side effects safe to retry

## D4 Evaluation, Testing, and Optimization (17%)

### D4.1 Evaluation Coverage Gaps

- D4.1.1 Find the missing metric dimension or grading target
- D4.1.2 Specify the metric that would have caught the failure

### D4.2 Deriving Evaluations from Business Processes

- D4.2.1 Turn a business outcome into a success criterion
- D4.2.2 Mix test methods to cover the deployed distribution

### D4.3 LLM-as-Judge Design and Bias

- D4.3.1 Recognize position, verbosity and self-preference bias, and judge drift
- D4.3.2 Calibrate the judge against human review

### D4.4 Experimental Design for Configuration Comparison

- D4.4.1 Compare two configurations with one change at a time
- D4.4.2 Set the trials per case that separate effect from variance

### D4.5 Root-Cause Isolation from Logs and Traces

- D4.5.1 Tell prompt, retrieval, hallucination, tool and model failures apart
- D4.5.2 Match the corrective action to the cause

### D4.6 Cost and Latency Optimization

- D4.6.1 Find where cost and latency concentrate, including cache hit rates
- D4.6.2 Optimize without breaking the quality floor

### D4.7 Model Version Migration

- D4.7.1 Judge readiness from the deprecation timeline and regressions
- D4.7.2 Choose to pin, re-tune, re-baseline or defer

## D5 Governance, Safety, and Risk Management (16%)

### D5.1 Guardrail Placement

- D5.1.1 Place the control on the misuse path
- D5.1.2 Keep legitimate use working

### D5.2 Prompt Injection Surface and Controls

- D5.2.1 Map where untrusted content enters the context
- D5.2.2 Keep untrusted content from acting as instructions

### D5.3 Risk Assessment and Ranking

- D5.3.1 Identify the risk categories of a deployment
- D5.3.2 Rank risks by exposure

### D5.4 Human-in-the-Loop Checkpoints

- D5.4.1 Gate irreversible and high-stakes actions
- D5.4.2 Pause execution without stalling acceptable-risk paths

### D5.5 Architectural Controls for Compliance Obligations

- D5.5.1 Match residency and retention controls to the obligation
- D5.5.2 Apply PII redaction, audit logging and tenant isolation
- D5.5.3 Show the evidence that the obligation is met

### D5.6 Bias Source Identification and Mitigation

- D5.6.1 Tell data, prompt-framing and evaluation-design bias apart
- D5.6.2 Choose the mitigation that fits the source

## D6 Stakeholder Communication and Lifecycle Management (7%)

### D6.1 Unsupportable Commitments in Requirements and SLAs

- D6.1.1 Spot a commitment the architecture cannot meet
- D6.1.2 Resolve it by clarifying the requirement or changing the design

### D6.2 Architecture Decision Records

- D6.2.1 Find the stakeholder constraint an ADR misses
- D6.2.2 State the trade-off and residual risk without overstating certainty

### D6.3 Operational Handoff Completeness

- D6.3.1 Find the missing assumption, dependency or runbook step
- D6.3.2 Specify the documentation that closes the gap

## D7 Developer Productivity and Operational Enablement (8%)

### D7.1 Packaging and Distributing Claude Code Workflows

- D7.1.1 Package a workflow as a plugin and distribute it
- D7.1.2 Decide what is enforced centrally and what teams control

### D7.2 Agent SDK and Claude Code Configuration

- D7.2.1 Choose permission modes and hooks for a team workflow
- D7.2.2 Run headless or in CI within guardrails

### D7.3 Accountability for AI-Generated Code

- D7.3.1 Find the gap in review and ownership
- D7.3.2 Choose the control that keeps a person accountable
