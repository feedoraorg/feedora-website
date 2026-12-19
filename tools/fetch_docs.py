"""Copy Feedora's documentation into content/docs/ for Zola.

The documentation is Markdown in the code repository's docs/, readable on GitHub:
each page has YAML front matter (title, weight), starts with "# Title", and links to
the others as "page.md". Zola needs the section index named _index.md and internal
links written as "@/docs/page.md", so this copies the files and rewrites those two
things, nothing else.

Usage: python3 tools/fetch_docs.py ../feedora/docs
"""

import re
import shutil
import sys
from pathlib import Path

LINK = re.compile(r"\]\((?!https?:|#|@/)([\w-]+)\.md(#[\w-]+)?\)")


def main(source: Path, target: Path) -> None:
    if target.exists():
        shutil.rmtree(target)
    target.mkdir(parents=True)
    for path in sorted(source.glob("*.md")):
        text = LINK.sub(lambda m: f"](@/docs/{m[1]}.md{m[2] or ''})", path.read_text())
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
