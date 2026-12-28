"""Copy Feedora's documentation into content/docs/ for Zola, and its version.

The documentation is Markdown in the code repository's docs/, readable on GitHub:
each page has YAML front matter (title, weight), starts with "# Title", and links to
the others as "page.md". Zola needs the section index named _index.md and internal
links written as "@/docs/page.md", so this copies the files and rewrites those two
things. It adds what the site shows: `extra.updated` in each page's front matter, the
day of the last commit that changed it (it needs the file's history: a full clone, not
a shallow one), version.txt, the version in the repository's backend/pyproject.toml, and
released.txt, the day that version has in CHANGELOG.md.

Usage: python3 tools/fetch_docs.py ../feedora/docs
"""

import re
import shutil
import subprocess
import sys
import tomllib
from pathlib import Path

LINK = re.compile(r"\]\((?!https?:|#|@/)([\w-]+)\.md(#[\w-]+)?\)")


def last_change(path: Path) -> str:
    """The day of the last commit that changed the file, as YYYY-MM-DD."""
    log = ["git", "log", "-1", "--format=%as", "--", path.name]
    day = subprocess.run(log, cwd=path.parent, check=True, capture_output=True, text=True).stdout.strip()
    if not day:
        sys.exit(f"{path} has no commit: its last change is unknown.")
    return day


def release_day(changelog: Path, version: str) -> str:
    """The day of the release, from its "## X.Y.Z - YYYY-MM-DD" heading."""
    heading = re.search(rf"^## {re.escape(version)} - (\d{{4}}-\d\d-\d\d)$", changelog.read_text(), re.MULTILINE)
    if not heading:
        sys.exit(f"{changelog} has no dated heading for version {version}.")
    return heading[1]


def main(source: Path, target: Path) -> None:
    project = tomllib.loads((source.parent / "backend/pyproject.toml").read_text())
    version = project["project"]["version"]
    released = release_day(source.parent / "CHANGELOG.md", version)
    (target.parent.parent / "version.txt").write_text(version + "\n")
    (target.parent.parent / "released.txt").write_text(released + "\n")
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True)
    for path in sorted(source.glob("*.md")):
        text = LINK.sub(lambda m: f"](@/docs/{m[1]}.md{m[2] or ''})", path.read_text())
        text = text.replace("---\n", f"---\nextra:\n  updated: \"{last_change(path)}\"\n", 1)
        if path.name == "README.md":
            text = text.replace("---\n", "---\ntemplate: docs/section.html\npage_template: docs/page.html\nsort_by: weight\n", 1)
            name = "_index.md"
        else:
            name = path.name
        (target / name).write_text(text)
    for path in source.iterdir():
        if path.suffix != ".md":
            shutil.copytree(path, target / path.name) if path.is_dir() else shutil.copy2(path, target)


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(Path(sys.argv[1]), Path(__file__).resolve().parent.parent / "content" / "docs")
