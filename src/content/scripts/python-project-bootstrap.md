---
title: "Automated Python 3.11+ & Virtualenv Bootstrap Script"
description: "Idempotent Bash setup script from pdf-chat-langchain that validates Python 3.11+ and Git, creates .venv, installs app + dev quality tooling, and seeds .env safely."
pubDate: 2025-07-06
language: "bash"
usage: "chmod +x scripts/setup.sh && ./scripts/setup.sh"
dependencies: ["bash", "python3 (>= 3.11)", "git"]
tags: ["bash", "python", "devex", "automation"]
sourceUrl: "https://github.com/sndpgandra/pdf-chat-langchain/blob/main/scripts/setup.sh"
sourceLabel: "GitHub — sndpgandra/pdf-chat-langchain"
---

Adapted from [sndpgandra/pdf-chat-langchain](https://github.com/sndpgandra/pdf-chat-langchain/blob/main/scripts/setup.sh), this bootstrap script standardizes local Python onboarding: verifying version prerequisites with `sort -V`, creating `.venv`, installing runtime and lint/test dependencies, and copying `.env.example` without clobbering existing secrets.

## Script (`scripts/setup.sh`)

```bash
#!/usr/bin/env bash
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

log_info()    { echo -e "${BLUE}[INFO]${NC} $1"; }
log_success() { echo -e "${GREEN}[SUCCESS]${NC} $1"; }
log_warning() { echo -e "${YELLOW}[WARNING]${NC} $1"; }
log_error()   { echo -e "${RED}[ERROR]${NC} $1" >&2; }

command_exists() { command -v "$1" >/dev/null 2>&1; }

check_prerequisites() {
  log_info "Checking prerequisites..."
  if ! command_exists python3; then
    log_error "Python 3 not found. Please install Python 3.11+"
    exit 1
  fi

  local py_ver req_ver="3.11"
  py_ver="$(python3 --version | cut -d' ' -f2 | cut -d'.' -f1,2)"
  if [[ "$(printf '%s\n' "$req_ver" "$py_ver" | sort -V | head -n1)" != "$req_ver" ]]; then
    log_error "Python ${req_ver}+ required, found ${py_ver}"
    exit 1
  fi
  log_success "Python ${py_ver} found"

  command_exists git || { log_error "Git not found"; exit 1; }
  log_success "Git found"
}

setup_venv() {
  if [[ -d ".venv" ]]; then
    log_warning "Virtual environment .venv already exists"
    read -r -p "Recreate .venv? (y/N): " reply
    if [[ "$reply" =~ ^[Yy]$ ]]; then
      rm -rf .venv
      python3 -m venv .venv
      log_success "Recreated .venv"
    fi
  else
    python3 -m venv .venv
    log_success "Created .venv"
  fi
  # shellcheck disable=SC1091
  source .venv/bin/activate
}

install_deps() {
  log_info "Upgrading pip and installing dependencies..."
  pip install --upgrade pip
  [[ -f "requirements.txt" ]] && pip install -r requirements.txt
  pip install black isort flake8 mypy pytest pytest-cov pre-commit
  log_success "Dependencies & dev tools installed"
}

setup_env_file() {
  if [[ ! -f ".env" && -f ".env.example" ]]; then
    cp .env.example .env
    log_success "Created .env from .env.example — remember to fill in your keys"
  fi
}

check_prerequisites
setup_venv
install_deps
setup_env_file
log_success "Setup complete. Activate with: source .venv/bin/activate"
```

## Why This Pattern Works Well

* **Safe version comparison:** Uses `sort -V` instead of brittle string matching so `3.12` and `3.11` compare accurately.
* **Non-destructive defaults:** Prompts before recreating an existing `.venv` and never overwrites an existing `.env` file.
* **Consistent local CI checks:** Installs `black`, `isort`, `flake8`, `mypy`, `pytest`, and `pre-commit` in one step.
