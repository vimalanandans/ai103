"""Load the study guide and validate it against the current lesson catalog."""

import re

from question_bank import DOMAINS, ROOT, SKILLS

GUIDE = ROOT / "guide"
PAGE_ORDER = ("start", "foundations", *DOMAINS, "sdk", "exam")
OFFICIAL_GUIDE = "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-103"


def load_guide():
    pages = []
    seen = set()
    for page_id in PAGE_ORDER:
        title, *parts = re.split(r"^## ", (GUIDE / f"{page_id}.md").read_text(encoding="utf-8"), flags=re.M)
        sections = []
        for part in parts:
            heading, _, body = part.partition("\n")
            section_id, title_text = heading.split(" | ", 1)
            if not re.fullmatch(r"[a-z0-9-]+", section_id) or section_id in seen or not body.strip():
                raise ValueError(f"Invalid study section: {section_id}")
            seen.add(section_id)
            section = {"id": section_id, "title": title_text, "body": body.strip()}
            if page_id in DOMAINS and section_id.startswith("lesson-"):
                lesson = SKILLS.get(section_id)
                if not lesson or lesson.get("legacy") or lesson["domain"] != page_id:
                    raise ValueError(f"Study section has the wrong lesson or domain: {section_id}")
                section["lesson"] = lesson["lesson"]
            sections.append(section)
        if not title.startswith("# ") or not sections:
            raise ValueError(f"Invalid study page: {page_id}")
        pages.append({"id": page_id, "title": title[2:].strip(), "sections": sections})
    expected = {key for key, skill in SKILLS.items() if not skill.get("legacy")}
    if {s["id"] for page in pages for s in page["sections"] if "lesson" in s} != expected:
        raise ValueError("The study guide must cover every current lesson.")
    return pages


PAGES = load_guide()
SECTION_IDS = {section["id"] for page in PAGES for section in page["sections"]}
