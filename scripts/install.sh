#!/usr/bin/env bash
# Install the swarm-harness skills where a coding agent looks for them.
#
#   scripts/install.sh <agent>... [--project DIR] [--copy | --link] [--force]
#
# Agents: claude-code, codex, antigravity, grok-build, agents (any other
# agent that reads ~/.agents/skills), or all.
# Personal installs link to this clone, so `git pull` updates them.
# Project installs (--project) copy the skills, so the project can commit them.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
skills=("$repo"/skills/*/)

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
  case "$done_dirs" in *" $root "*) echo "$agent: shares $root"; continue ;; esac
  done_dirs="$done_dirs$root "

  # Check every target first, so a refusal changes nothing.
  for src in "${skills[@]}"; do
    src="${src%/}"; dest="$root/$(basename "$src")"
    [ -L "$dest" ] && [ "$(readlink "$dest")" = "$src" ] && [ "$mode" = link ] && continue
    if { [ -e "$dest" ] || [ -L "$dest" ]; } && [ "$force" -ne 1 ]; then
      echo "$agent: $dest already exists (use --force to replace it)" >&2; exit 1
    fi
    if { [ -e "$dest" ] || [ -L "$dest" ]; } && ! { [ -L "$dest" ] || [ -f "$dest/SKILL.md" ]; }; then
      echo "$agent: $dest is not a skill; not replacing it" >&2; exit 1
    fi
  done

  mkdir -p "$root"
  new=0 kept=0
  for src in "${skills[@]}"; do
    src="${src%/}"; dest="$root/$(basename "$src")"
    if [ -L "$dest" ] && [ "$(readlink "$dest")" = "$src" ] && [ "$mode" = link ]; then
      kept=$((kept + 1)); continue
    fi
    rm -rf "$dest"
    if [ "$mode" = link ]; then ln -s "$src" "$dest"; else cp -R "$src" "$dest"; fi
    new=$((new + 1))
  done
  echo "$agent: ${#skills[@]} skills in $root ($mode: $new new, $kept already there)"
done
