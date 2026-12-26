#!/usr/bin/env bash
# Create an isolated worktree as required by AGENTS.md (Git Workflow →
# "Worktree isolation" / Hard Rule #19). Two steps are easy to miss,
# and skipping either can cause failures that are hard to trace.
#
#   1. Use hard links (`cp -al`) for node_modules. Never use a symlink.
#      If it resolves outside the root, Turbopack reports a fatal error
#      blaming the "filesystem root" instead of the worktree (2026-07-31, #9043).
#   2. Copy `.husky/_`. Git ignores this directory, so a new worktree lacks it.
#      With `core.hooksPath=.husky/_` pointing to a missing directory, Git
#      silently skips all pre-commit hooks. That's how 59 commits with the
#      wrong identity passed the gate between August 29 and September 2
#      (see .mailmap and scripts/check/check-git-identity.sh).
#
# Multiple sessions can create worktrees concurrently in the same repository.
# Without a lock, they can race on .git/config ("could not lock config file",
# exit 255) after `git branch` runs, leaving a branch without a worktree.
# Three of six attempts failed in October 2026. To prevent this, the script
#   - serializes runs using <git-common-dir>/omniroute-new-worktree.lock
#     (flock, falling back to mkdir if flock is unavailable) and prints a
#     notice while waiting up to NEW_WORKTREE_LOCK_WAIT seconds (default 600)
#   - warns and removes only the branch created by this run if `git worktree add`
#     fails after branch creation. Just rerun the command to retry.
#
# Usage    scripts/dev/new-worktree.sh <branch> [base-branch]
# Example  scripts/dev/new-worktree.sh fix/12345-algo release/v3.8.51
# Env      NEW_WORKTREE_LOCK_WAIT  Seconds to wait for the lock (default 600)
#          NEW_WORKTREE_NO_FLOCK   Force the mkdir fallback (used in tests)

set -euo pipefail

BRANCH="${1:-}"
BASE="${2:-}"

if [ -z "$BRANCH" ]; then
  echo "uso: scripts/dev/new-worktree.sh <branch> [base-branch]" >&2
  echo "  ex: scripts/dev/new-worktree.sh fix/12345-algo release/v3.8.51" >&2
  exit 1
fi

# O checkout PRINCIPAL, mesmo quando este script roda de dentro de outra worktree:
# `--show-toplevel` devolveria a worktree atual, e a nova nasceria aninhada nela.
COMMON_DIR=$(git rev-parse --path-format=absolute --git-common-dir)
MAIN=$(dirname "$COMMON_DIR")
cd "$MAIN"

# ---- exclusão mútua entre invocações paralelas ------------------------------
LOCK="$COMMON_DIR/omniroute-new-worktree.lock"
LOCK_WAIT="${NEW_WORKTREE_LOCK_WAIT:-600}"
MKDIR_LOCK=""

release_lock() {
  if [ -n "$MKDIR_LOCK" ]; then
    rmdir "$MKDIR_LOCK" 2>/dev/null || true
  fi
}
trap release_lock EXIT

acquire_lock() {
  if [ -z "${NEW_WORKTREE_NO_FLOCK:-}" ] && command -v flock >/dev/null 2>&1; then
    exec 9>"$LOCK"
    if ! flock -n 9; then
      echo "another new-worktree.sh is running — waiting (lock $LOCK, up to ${LOCK_WAIT}s)" >&2
      flock -w "$LOCK_WAIT" 9 || {
        echo "lock not released in ${LOCK_WAIT}s: $LOCK" >&2
        exit 1
      }
    fi
    return 0
  fi
  # Fallback sem flock: mkdir é atômico em qualquer sistema de arquivos POSIX.
  local dir="$LOCK.d" waited=0
  until mkdir "$dir" 2>/dev/null; do
    if [ "$waited" -eq 0 ]; then
      echo "another new-worktree.sh is running — waiting (lock $dir, up to ${LOCK_WAIT}s)" >&2
    fi
    if [ "$waited" -ge "$LOCK_WAIT" ]; then
      echo "lock not released in ${LOCK_WAIT}s: $dir" >&2
      exit 1
    fi
    sleep 1
    waited=$((waited + 1))
  done
  MKDIR_LOCK="$dir"
}
acquire_lock

# Sem base explícita, usa a release ativa (maior release/* por semver) — nunca
# `main` e nunca "a branch em que eu estou", conforme a Hard Rule #19.
if [ -z "$BASE" ]; then
  BASE=$(git ls-remote --heads origin 'refs/heads/release/*' \
    | sed 's#.*refs/heads/##' | sort -V | tail -1)
  [ -z "$BASE" ] && { echo "não consegui resolver a release ativa; passe a base explicitamente" >&2; exit 1; }
  echo "base não informada — usando a release ativa: $BASE"
fi

DIR=".claude/worktrees/${BRANCH##*/}"
[ -e "$DIR" ] && { echo "já existe: $DIR" >&2; exit 1; }

git fetch origin "$BASE" --quiet

# ---- criação com rollback da branch ----------------------------------------
# `git worktree add -b` cria a branch ANTES da worktree; se a worktree falhar, a
# branch sobra e o próximo `-b` morre com "already exists". Só removemos a branch
# que esta execução criou, e só enquanto nenhuma worktree a tiver em uso.
BRANCH_PREEXISTED=0
git show-ref --verify --quiet "refs/heads/$BRANCH" && BRANCH_PREEXISTED=1

rollback_branch() {
  [ "$BRANCH_PREEXISTED" -eq 0 ] || return 0
  git show-ref --verify --quiet "refs/heads/$BRANCH" || return 0
  git worktree prune
  if git worktree list --porcelain | grep -qx "branch refs/heads/$BRANCH"; then
    return 0
  fi
  if git branch -D "$BRANCH" >/dev/null 2>&1; then
    echo "rollback: branch $BRANCH removida (a worktree não chegou a existir) — basta repetir o comando" >&2
  else
    echo "rollback: não consegui remover a branch $BRANCH; remova com 'git branch -D $BRANCH' antes de repetir" >&2
  fi
}

set +e
git worktree add "$DIR" -b "$BRANCH" "origin/$BASE"
ADD_RC=$?
set -e
if [ "$ADD_RC" -ne 0 ]; then
  echo "git worktree add falhou (rc=$ADD_RC)" >&2
  rollback_branch
  exit "$ADD_RC"
fi

# `.husky/_` PRIMEIRO: é minúsculo e é o que decide se os gates locais rodam.
# Copiar node_modules antes seria arriscar abortar (set -e) numa árvore de ~10 GB
# e deixar a worktree sem hook nenhum — exatamente o defeito que este script existe
# para impedir.
if [ -d "$MAIN/.husky/_" ]; then
  cp -a "$MAIN/.husky/_" "$DIR/.husky/_"
else
  echo "AVISO: .husky/_ não existe no checkout principal — rode 'npm install' lá primeiro" >&2
fi

# node_modules: hard links, ~5s e disco quase zero (inodes compartilhados).
# Um `cp -al SRC DEST` com DEST já existente aninharia SRC DENTRO dele
# (node_modules/node_modules), então DEST não pode existir aqui.
if [ -d "$MAIN/node_modules/node_modules" ]; then
  echo "AVISO: $MAIN/node_modules/node_modules existe — resíduo de um cp -al aninhado." >&2
  echo "       Ele infla a cópia e esgota o limite de hard links; convém removê-lo." >&2
fi
if [ -d "$MAIN/node_modules" ]; then
  # Falha parcial (limite de hard links, disco) não pode derrubar a worktree inteira:
  # os hooks já estão no lugar e o npm install continua sendo uma saída válida.
  if cp -al "$MAIN/node_modules" "$DIR/node_modules" 2>"$DIR/.cp-node-modules.log"; then
    echo "node_modules: $(ls "$DIR/node_modules" | wc -l) entradas (hard links)"
    rm -f "$DIR/.cp-node-modules.log"
  else
    echo "AVISO: a cópia de node_modules falhou parcialmente (veja $DIR/.cp-node-modules.log)." >&2
    echo "       Primeiras linhas:" >&2
    head -3 "$DIR/.cp-node-modules.log" >&2
  fi
else
  echo "AVISO: node_modules não existe no checkout principal — rode 'npm install' lá primeiro" >&2
fi

# Verificação: o hook precisa estar REALMENTE ativo, não apenas presente.
# Sem core.hooksPath o git usa <git-common-dir>/hooks; numa worktree `.git` é só um ponteiro.
HOOKS_PATH=$(git -C "$DIR" config --get core.hooksPath \
  || echo "$(git -C "$DIR" rev-parse --path-format=absolute --git-common-dir)/hooks")
# Como o git ao rodar o hook: caminho absoluto vale como está; relativo parte da worktree.
case "$HOOKS_PATH" in
  /*) HOOKS_DIR="$HOOKS_PATH" ;;
  *) HOOKS_DIR="$DIR/$HOOKS_PATH" ;;
esac
if [ -x "$HOOKS_DIR/pre-commit" ]; then
  echo "hooks: ativos ($HOOKS_PATH/pre-commit)"
else
  echo "AVISO: pre-commit NÃO está ativo em $HOOKS_DIR — os gates locais não vão rodar" >&2
  exit 1
fi

echo
echo "pronto: $DIR  (branch $BRANCH, base $BASE)"
echo "  cd $DIR"
