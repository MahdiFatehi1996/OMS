#!/usr/bin/env python3
"""Check the repository's skill-tree contract with no dependencies.

Every skill is `skills/<name>/SKILL.md`; the frontmatter `name` matches the
folder, and `agents/openai.yaml` mirrors the invocation choice: a user-invoked
skill says `allow_implicit_invocation: false`, a model-invoked one omits it.
Run from the repository root. Exit 1 with one line per violation.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKILLS = ROOT / "skills"
FRONTMATTER = re.compile(r"\A---\n(.*?)\n---\n", re.S)
NAME = re.compile(r"^name:\s*(\S.*?)\s*$", re.M)
DISABLED = re.compile(r"^disable-model-invocation:\s*true\s*$", re.M)
OPENAI = re.compile(r"^\s*allow_implicit_invocation:\s*(true|false)\s*$", re.M)


def fail(message: str, errors: list[str]) -> None:
    errors.append(message)


def check_skill(path: Path, errors: list[str]) -> None:
    text = path.read_text(encoding="utf-8")
    match = FRONTMATTER.match(text)
    if not match:
        fail(f"{path.relative_to(ROOT)}: missing frontmatter", errors)
        return
    frontmatter = match.group(1)
    name = NAME.search(frontmatter)
    if not name:
        fail(f"{path.relative_to(ROOT)}: frontmatter has no name", errors)
    elif name.group(1).strip('"\'') != path.parent.name:
        fail(
            f"{path.relative_to(ROOT)}: name {name.group(1)!r} does not match "
            f"folder {path.parent.name!r}",
            errors,
        )

    openai = path.parent / "agents" / "openai.yaml"
    if not openai.is_file():
        fail(f"{openai.relative_to(ROOT)}: missing", errors)
        return
    mirror = OPENAI.search(openai.read_text(encoding="utf-8"))
    expected = "false" if DISABLED.search(frontmatter) else "true"
    if mirror is None and expected == "false":
        fail(f"{openai.relative_to(ROOT)}: allow_implicit_invocation is missing", errors)
    elif mirror is not None and mirror.group(1) != expected:
        fail(
            f"{openai.relative_to(ROOT)}: allow_implicit_invocation is "
            f"{mirror.group(1)}, expected {expected}",
            errors,
        )


def main() -> int:
    errors: list[str] = []
    if not SKILLS.is_dir():
        print("skills/: missing", file=sys.stderr)
        return 1

    for entry in sorted(SKILLS.iterdir()):
        if not entry.is_dir():
            fail(f"{entry.relative_to(ROOT)}: not a skill folder", errors)
            continue
        skill = entry / "SKILL.md"
        if not skill.is_file():
            fail(f"{skill.relative_to(ROOT)}: missing", errors)
            continue
        check_skill(skill, errors)

    for nested in sorted(SKILLS.glob("**/SKILL.md")):
        if nested.parent.parent != SKILLS:
            fail(f"{nested.relative_to(ROOT)}: skills must stay one level deep", errors)

    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    count = sum(1 for entry in SKILLS.iterdir() if entry.is_dir())
    print(f"skills check: {count} skills valid")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
