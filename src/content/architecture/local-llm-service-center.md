---
title: "Conversational AI Service Center Architecture with Local LLMs"
description: "Reference 4-layer architecture for turning UI-heavy HR benefits service workflows into a conversational AI assistant powered by FastAPI, Streamlit, and local Llama 3.1 8B via Ollama."
pubDate: 2025-07-10
tags: ["architecture", "llm", "fastapi", "ollama", "python"]
---

## Problem Statement

Traditional HR benefits service centers rely on dense, multi-screen admin UIs that require extensive onboarding and invite manual lookup errors during routine employee inquiries (e.g., 401(k) rate updates, dependent additions, or eligibility checks).

This POC architecture explores replacing multi-screen navigation with a **conversational AI agent** backed by a **local LLM**, deterministic eligibility rules, and structured API boundaries—preserving data privacy while cutting lookup friction.

## Four-Layer System Architecture

Keeping the LLM strictly behind a FastAPI orchestration layer ensures business rules and data access remain deterministic and auditable.

```mermaid
flowchart TB
  subgraph Frontend["Frontend Layer"]
    UI[Streamlit Chat UI]
    Sess[Session History]
    UI --> Sess
  end

  subgraph Backend["Backend Layer (FastAPI)"]
    API[Chat Endpoints]
    Ctrl[AI Agent Controller]
    GW[Internal API Gateway]
    API --> Ctrl
    Ctrl --> GW
  end

  subgraph AI["Local AI Layer"]
    Ollama[Ollama Server]
    Llama[Llama 3.1 8B]
    Ollama --> Llama
  end

  subgraph Data["Domain & Rules Layer"]
    Emp[Employee Data Service]
    Ben[Benefits Data Service]
    Rules[Eligibility Rules Engine]
  end

  UI -->|HTTP JSON| API
  Ctrl -->|Intent + Grounded Synthesis| Ollama
  GW --> Emp
  GW --> Ben
  GW --> Rules
```

## Request & Error-Handling Sequence

The LLM handles **intent extraction** and **response phrasing**, while identity lookup and eligibility checks execute deterministically in the backend services:

```mermaid
sequenceDiagram
  participant U as Service Rep
  participant UI as Streamlit UI
  participant API as FastAPI Backend
  participant LLM as Llama 3.1 8B (Ollama)
  participant DS as Domain & Rules Service

  U->>UI: Natural language inquiry
  UI->>API: POST /chat
  API->>LLM: Extract entity ID + structured intent
  LLM-->>API: Structured payload (employee_id, action)
  API->>DS: Verify identity & fetch current state
  alt Employee found & eligible
    DS-->>API: Profile + eligibility pass
    API->>LLM: Generate concise response grounded in facts
    LLM-->>API: Final response
    API-->>UI: Render answer & next step
  else Missing ID or ineligible
    DS-->>API: Validation / eligibility rule failure
    API->>LLM: Format clear explanation of policy rule
    LLM-->>API: Guided fallback message
    API-->>UI: Render error + required criteria
  end
```

## Core Stack Choices

| Layer | Technology | Rationale |
| :--- | :--- | :--- |
| **Chat UI** | Streamlit | Fast Python iteration for conversational POCs and session state |
| **API & Orchestration** | FastAPI | Typed request/response schemas (Pydantic), async I/O, clear boundary for auth & audit logging |
| **Inference** | Llama 3.1 8B via Ollama | Runs completely locally—ideal for prototyping workflows involving sensitive PI / HR data |
| **Rules & Data** | Deterministic Domain Services | Keeps eligibility math and policy enforcement out of probabilistic LLM prompts |

## Key Design Takeaways

* **Never let the LLM enforce policy alone:** Delegate eligibility checks (e.g., tenure or hours thresholds) to deterministic rules services and pass the verified result back into the prompt context.
* **Design failure paths up front:** Invalid IDs, partial matches, and policy rejections should return structured error codes that produce clear, consistent explanations.
* **Local-first prototyping accelerates buy-in:** Running Llama 3.1 8B locally via Ollama lets teams demo realistic workflows end to end before committing to cloud inference infrastructure.
