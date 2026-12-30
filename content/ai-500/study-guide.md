# AI-500 Study guide: skills measured
Source: https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-500 (read 2026-12-30; the page states no "as of" date)
Certification: Microsoft Certified: Multi-Agent AI Solutions Expert. Prerequisite: Azure AI Apps and Agents Developer Associate (AI-103).

### Audience profile

As a candidate for this Microsoft Certification, you’re an expert-level practitioner who has subject matter expertise in designing, building, and optimizing scalable, production‑ready, multi-agent AI systems and workflows. You manage the development from design to production.

You work closely with developers, machine learning engineers, platform engineers, data scientists, and business stakeholders to translate complex requirements into production-ready, multi-agent solutions.

For this exam, you should have experience developing AI and machine learning, deploying agentic systems in production environments, and orchestrating agent logic using Microsoft Foundry. You should also be proficient in Python.

Additionally, you need experience developing solutions that include Azure compute, network, storage, and data services. You should be familiar with open-source frameworks and standards, including Microsoft Agent Framework, Model Context Protocol (MCP), retrieval-augmented generation (RAG), and LangGraph.


## D1. Architect multi-agent solutions (15–20%)
### D1.1 Design logical architecture for multi-agent solutions
- D1.1.1 Decompose goals and objectives into workflows, agents, and tools
- D1.1.2 Design workflows, including agents, subagents, control loops, and human-in-the-loop
- D1.1.3 Specify agent personas, scopes, boundaries, autonomy levels, and behavioral guidelines
- D1.1.4 Specify tool scopes, permission boundaries, and authentication methods
- D1.1.5 Specify appropriate protocols for communication, including between multiple agents and between agents and other components
- D1.1.6 Design controls and functionality to support human-AI experience (HAX) and to adhere to responsible AI principles
- D1.1.7 Design short-term and long-term memory architectures, including context sharing
- D1.1.8 Match task demands to model family capacities
### D1.2 Specify technology components to include in a multi-agent solution
- D1.2.1 Specify integration components to coordinate agent-to-agent communication, agent-to-tool interactions, and agent-to-knowledge-source routing across a multi-agent production system
- D1.2.2 Specify components for Zero Trust multi-agent solutions, including per-agent identity scoping, lateral movement prevention, and compliance control mapping for regulated deployments
- D1.2.3 Specify multi-tier state persistence components that address session state, shared team state, and long-term semantic memory with lifecycle and tenant-isolation policies
- D1.2.4 Specify compute components for multi-agent solutions that meet scalability, reliability, operational efficiency, security, and cost requirements
- D1.2.5 Specify observability components, including cross-service trace correlation, structured logging of agent reasoning paths, and agent replay capture for reproducible debugging
- D1.2.6 Specify monitoring components, including cross-agent coordination tracking, behavioral drift and quality regression detection, and automated remediation for agent failure patterns
- D1.2.7 Specify developer tools and environment to support the Software Development Lifecycle (SDLC), including dev containers, Visual Studio Code extensions, command-line interface (CLI), dependency management, and AI instructions

## D2. Develop multi-agent solutions in Azure (30–35%)
### D2.1 Design and implement advanced prompt engineering strategies in multi-agent solutions
- D2.1.1 Design and implement advanced prompt engineering techniques, including examples, dynamic context injection, defensive guidelines, and prompt lifecycle management
- D2.1.2 Design and implement context-aware multi-agent behaviors
- D2.1.3 Design and implement a strategy for fine-tuning agents and models, including data and frequency
### D2.2 Design and implement agent memory, context management, and knowledge integration
- D2.2.1 Design and implement context management in single agents and between agents, including context accumulation, retrieval, injection, and compaction
- D2.2.2 Design and implement single-agent and multi-agent memory strategies, including security, compliance, lifecycle, storage, and session management
- D2.2.3 Design and implement a multi-agent RAG architecture, including chunking, embedding quality, and retrieval precision
- D2.2.4 Design and implement knowledge integration for multi-agent consumption, including search, RAG, MCP-available sources, and semantic search
### D2.3 Build and integrate tool ecosystems
- D2.3.1 Integrate external resources, including function calling, specified tool use, and dynamic tool use
- D2.3.2 Design and build MCP servers and clients, including Azure Functions, Azure Logic Apps, and Azure API Management
- D2.3.3 Design tool error-handling and fallback mechanisms
- D2.3.4 Implement tool result validation and quality checks
### D2.4 Implement multi-agent orchestration
- D2.4.1 Implement multi-agent orchestration patterns, including hub-and-spoke, sequential, parallel, peer-to-peer, and orchestrator-subagent
- D2.4.2 Implement human-in-the-loop processes, including approval workflows, overrides, and edge case handling
- D2.4.3 Design and implement a caching strategy, including prompt caching, semantic caching, and response caching
- D2.4.4 Implement scaling and control of multi-agent spawning, batching, and concurrent execution
- D2.4.5 Integrate existing agents into a multi-agent solution securely by using Agent2Agent (A2A) and/or MCP
- D2.4.6 Implement multi-agent orchestration frameworks, including Agent Framework, LangChain, and LangGraph
- D2.4.7 Implement advanced multi-agent capabilities by using Hugging Face Transformers
- D2.4.8 Design middleware for reusable capabilities across the solution, including logging, authorization, and exception handling

## D3. Evaluate, optimize, and monitor multi-agent solutions (20–25%)
### D3.1 Design and implement evaluation and validation strategies for multi-agent solutions
- D3.1.1 Design and implement a human review process to evaluate solutions in Foundry
- D3.1.2 Design and implement evaluations for memory, knowledge, tools, and prompts
### D3.2 Optimize prompt and model performance for multi-agent solutions
- D3.2.1 Optimize task duration, including parallelism and rate limits
- D3.2.2 Diagnose context window issues, including sliding-window amnesia, summary drift, vector-only recall, and entity continuity issues
- D3.2.3 Design and implement continuous improvement, including large language model–as-a-judge (LLM-as-a-judge) frameworks, synthetic data generation, semantic optimization loops, and user feedback loops
### D3.3 Design and implement observability and monitoring for multi-agent solutions
- D3.3.1 Design a strategy for monitoring reliability, including agent health, workflow failures, trace correlation, drift detection, quality regression, and remediation
- D3.3.2 Design a strategy for monitoring solution and platform availability, performance, reliability, and service-level agreement adherence
- D3.3.3 Design and implement a strategy for optimizing token usage, including token limits, loop controls, and tool calls
- D3.3.4 Design a strategy for monitoring and managing cost, including usage, quotas, allocations, and chargebacks
- D3.3.5 Implement tracing in Foundry, including tokens, prompts, correlation IDs, alerting, and execution tracking

## D4. Secure, govern, and deploy multi-agent solutions (20–25%)
### D4.1 Design and implement security for multi-agent solutions
- D4.1.1 Specify and implement resource access, including identity-based access, network boundaries, access control policies, and role-based access control (RBAC)
- D4.1.2 Design and implement authentication flows in a multi-agent solution, including user impersonation, on-behalf-of, API keys, and OAuth 2.0
- D4.1.3 Design the secrets management and retrieval approach for multi-agent solutions by using Azure Key Vault, including secrets, certificates, key rotation, role-based access to secrets, and encryption
- D4.1.4 Implement shift-left security principles, including the AI Red Teaming Agent in Foundry
### D4.2 Design and implement guardrails for multi-agent solutions
- D4.2.1 Design and implement a multi-intervention guardrail strategy covering user inputs, tool calls, tool responses, and outputs
- D4.2.2 Design and implement custom guardrails for domain-specific constraints
- D4.2.3 Design guardrail testing and validation, including using synthetic data
### D4.3 Deploy multi-agent solutions to Azure
- D4.3.1 Choose a release methodology, including Development-Test-Acceptance-Production (DTAP), blue/green, and canary
- D4.3.2 Design and implement multi-environment release strategies, including rollback strategies, release management, and rollout
- D4.3.3 Design and implement a strategy for testing, including unit tests, regression tests, integration tests, and automated evaluations
- D4.3.4 Specify continuous integration and continuous deployment (CI/CD) requirements for integration and release, including infrastructure-as-code deployments and testing
