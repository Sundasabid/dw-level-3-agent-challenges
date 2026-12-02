"""Citation grader. A citation is valid when its document is in the delivered evidence (stage 3, decision C6)."""


def doc_of(chunk_id: str) -> str:
    return str(chunk_id).rsplit("#", 1)[0]


def delivered_docs(ev: dict) -> set:
    """Documents the model was given: the delivered doc ids plus the documents of the delivered chunk ids."""
    ev = ev or {}
    return set(ev.get("delivered_doc_ids") or []) | {doc_of(c) for c in ev.get("delivered_evidence_ids") or []}


def grade_citations(citations: list, delivered: set, gold_sources: list) -> dict:
    cited = list(dict.fromkeys(citations or []))
    delivered, gold = set(delivered or []), set(gold_sources or [])
    valid = [c for c in cited if c in delivered]
    invalid = [c for c in cited if c not in delivered]
    gold_cited = any(c in gold for c in cited)
    return {"cited": cited, "valid": valid, "invalid": invalid, "gold_cited": gold_cited,
            "cited_correctly": gold_cited and not invalid,
            "precision_num": sum(c in gold for c in cited), "precision_den": len(cited)}
