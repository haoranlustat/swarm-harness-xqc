#!/usr/bin/env bash
# Install the swarm-harness skill where a coding agent looks for it.
#
#   scripts/install.sh <agent>... [--project DIR] [--copy | --link] [--force]
#
# Agents: claude-code, codex, antigravity, grok-build, agents (any other
# agent that reads ~/.agents/skills), or all.
# Personal installs link to this clone, so `git pull` updates them.
# Project installs (--project) copy the skill, so the project can commit it.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
skill="$repo/skills/swarm-harness"

usage() { sed -n '2,9p' "${BASH_SOURCE[0]}" | sed 's/^# \{0,1\}//'; exit "${1:-0}"; }

# "<personal skills dir>|<project skills dir, relative to the project>"
target() {
  case "$1" in
    claude-code) echo "$HOME/.claude/skills|.claude/skills" ;;
    codex)       echo "$HOME/.agents/skills|.agents/skills" ;;
    antigravity) echo "$HOME/.gemini/config/skills|.agents/skills" ;;
    grok-build)  echo "$HOME/.agents/skills|.claude/skills" ;;
    agents)      echo "$HOME/.agents/skills|.agents/skills" ;;
    *) return 1 ;;
  esac
}

agents=() project="" mode="" force=0
while [ $# -gt 0 ]; do
  case "$1" in
    -h|--help) usage 0 ;;
    --project) [ $# -ge 2 ] || usage 2; project="$2"; shift 2 ;;
    --copy) mode=copy; shift ;;
    --link) mode=link; shift ;;
    --force) force=1; shift ;;
    all) agents+=(claude-code codex antigravity grok-build); shift ;;
    -*) echo "unknown option: $1" >&2; usage 2 ;;
    *) agents+=("$1"); shift ;;
  esac
done
[ ${#agents[@]} -gt 0 ] || usage 2
[ -z "$project" ] || [ -d "$project" ] || { echo "no such project folder: $project" >&2; exit 2; }
[ -n "$mode" ] || { if [ -n "$project" ]; then mode=copy; else mode=link; fi; }

done_dirs=" "
for agent in "${agents[@]}"; do
  spec="$(target "$agent")" || { echo "unknown agent: $agent" >&2; usage 2; }
  if [ -n "$project" ]; then root="$project/${spec#*|}"; else root="${spec%%|*}"; fi
  dest="$root/swarm-harness"
  case "$done_dirs" in *" $dest "*) echo "$agent: shares $dest"; continue ;; esac
  done_dirs="$done_dirs$dest "

  if [ -L "$dest" ] && [ "$(readlink "$dest")" = "$skill" ] && [ "$mode" = link ]; then
    echo "$agent: already linked at $dest"; continue
  fi
  if [ -e "$dest" ] || [ -L "$dest" ]; then
    if [ "$force" -eq 1 ] && { [ -L "$dest" ] || [ -f "$dest/SKILL.md" ]; }; then
      rm -rf "$dest"
    else
      echo "$agent: $dest already exists (use --force to replace it)" >&2; exit 1
    fi
  fi
  mkdir -p "$root"
  if [ "$mode" = link ]; then ln -s "$skill" "$dest"; else cp -R "$skill" "$dest"; fi
  echo "$agent: installed at $dest ($mode)"
done
