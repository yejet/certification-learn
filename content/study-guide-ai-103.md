# AI-103 Study guide — Skills measured (as of April 16, 2026)
Source: https://learn.microsoft.com/credentials/certifications/resources/study-guides/ai-103
Exam: 120 min, passing 700. Certification: Microsoft Certified: Azure AI Apps and Agents Developer Associate.

## D1. Plan and manage an Azure AI solution (25–30%)
### D1.1 Choose the appropriate Foundry services for generative AI and agents
- D1.1.1 Choose an appropriate model for each task, including LLMs, small language models, multimodal models, and Foundry Tools
- D1.1.2 Choose the appropriate Foundry services for generative tasks, grounding, vector search, agent workflows, or multimodal processing
- D1.1.3 Choose an appropriate method for retrieval and indexing
- D1.1.4 Choose appropriate memory, tool, and knowledge integration services for agent solutions
### D1.2 Set up AI solutions in Foundry
- D1.2.1 Design Azure infrastructure for AI apps and agent-based solutions
- D1.2.2 Choose appropriate deployment options
- D1.2.3 Configure model and agent deployments
- D1.2.4 Integrate Foundry projects with CI/CD pipelines
### D1.3 Manage, monitor, and secure AI systems
- D1.3.1 Manage quotas, scaling, rate limits, and cost footprints for model and agent workloads
- D1.3.2 Monitor model performance, drift, safety events, and grounding quality
- D1.3.3 Monitor data ingestion quality, search index health, and relevance performance
- D1.3.4 Configure security, including managed identity, private networking, keyless credentials, and role policies
### D1.4 Implement responsible AI across generative AI and agentic systems
- D1.4.1 Configure safety filters, guardrails, risk detection, and content moderation
- D1.4.2 Apply responsible AI instrumentation, including evaluators, safety evaluations, and explanation tooling
- D1.4.3 Implement auditing through trace logging, provenance metadata, and approval workflows
- D1.4.4 Govern agent behavior with oversight modes, constraints, and tool-access controls

## D2. Implement generative AI and agentic solutions (30–35%)
### D2.1 Build generative applications by using Foundry
- D2.1.1 Deploy and consume LLMs, small models, code models, and multimodal models
- D2.1.2 Implement retrieval-augmented generation (RAG) in an application
- D2.1.3 Design workflows, tool-augmented flows, and multistep reasoning pipelines
- D2.1.4 Evaluate models and apps, including detecting fabrications, relevance, quality, and safety
- D2.1.5 Integrate generative workflows into applications by using Foundry SDKs and connectors
- D2.1.6 Configure an application to connect to a Foundry project
### D2.2 Build agents by using Foundry
- D2.2.1 Define agent roles, goals, conversation-tracking approach, and tool schemas
- D2.2.2 Build agents that integrate retrieval, function-calling, and conversation memory
- D2.2.3 Integrate agent tools, including APIs, knowledge stores, search, content understanding, and custom functions
- D2.2.4 Implement orchestrated multi-agent solutions
- D2.2.5 Build autonomous or semiautonomous workflows with safeguards and approval flow controls
- D2.2.6 Integrate monitoring into deployed agents, evaluate agent behavior, and perform error analysis
### D2.3 Optimize and operationalize generative AI systems
- D2.3.1 Tune generation behavior, such as prompt engineering and adjusting model parameters
- D2.3.2 Implement model reflection, chain-of-thought evaluations, and self-critique loops
- D2.3.3 Set up observability by implementing tracing, token analytics, safety signals, and latency breakdowns
- D2.3.4 Orchestrate multiple models, flows, or hybrid LLM and rules engines

## D3. Implement computer vision solutions (10–15%)
### D3.1 Design and implement image- and video-generation solutions
- D3.1.1 Generate images from text prompts and reference media
- D3.1.2 Generate videos from text prompts and reference media
- D3.1.3 Configure image-editing workflows, including inpainting, mask-based edits, and prompt-driven modifications
- D3.1.4 Implement workflows to edit generated videos
- D3.1.5 Select and apply appropriate generation and editing controls provided by the platform
### D3.2 Design and implement multimodal understanding workflows
- D3.2.1 Analyze visual context by using multimodal models
- D3.2.2 Produce concise or detailed captions for single or multiple images
- D3.2.3 Question-answering grounded in visual evidence
- D3.2.4 Generate alt-text and extended image descriptions aligned to accessibility guidelines
- D3.2.5 Visual understanding with Azure Content Understanding in Foundry Tools to extract visual characteristics
- D3.2.6 Video analysis workflows to process and interpret video segments
- D3.2.7 Configure single-task and pro-mode Content Understanding pipelines
- D3.2.8 Identify objects, components, or regions within images or video
### D3.3 Implement responsible AI for multimodal content
- D3.3.1 Filters to classify unsafe or disallowed visual content
- D3.3.2 Detect and mitigate indirect prompt injection using embedded text in images
- D3.3.3 Enforce visual policy rules (watermarks, prohibited symbols, brand usage, inappropriate content)

## D4. Implement text analysis solutions (10–15%)
### D4.1 Apply language model text analysis
- D4.1.1 Extract entities, topics, summaries, and structured JSON outputs using generative prompting and Foundry Tools
- D4.1.2 Detect sentiment, tone, safety issues, and sensitive content
- D4.1.3 Translate text with Azure Translator in Foundry Tools or LLM-powered translation flows
- D4.1.4 Customize language model outputs for domain tasks (compliance summarization, domain extraction)
### D4.2 Implement speech solutions
- D4.2.1 Speech to text and text to speech for agentic interactions
- D4.2.2 Speech as an agent modality, including custom speech models
- D4.2.3 Multimodal reasoning from audio inputs
- D4.2.4 Translate speech using language models and Foundry Tools

## D5. Implement information extraction solutions (10–15%)
### D5.1 Build retrieval and grounding pipelines
- D5.1.1 Ingest and index content (documents, images, audio, video)
- D5.1.2 Configure semantic, hybrid, and vector search for grounding
- D5.1.3 Enrichment with custom or built-in skills for text, images, and layout
- D5.1.4 Configure RAG ingestion flow, including documents and OCR
- D5.1.5 Connect retrieval pipelines directly to workflows and agent tools
### D5.2 Extract content from documents
- D5.2.1 Multimodal pipelines combining OCR, layout analysis, and field extraction
- D5.2.2 Produce clean, grounded representations for agents and RAG using Content Understanding
- D5.2.3 Analyzers generating structured or markdown outputs for downstream reasoning using Content Understanding
