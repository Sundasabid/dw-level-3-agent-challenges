"""Fact grader (decision D1) and context fact recall.

A key fact is a dict: {"id", "entity", "forms": [...], optional "qualifiers": [...], optional "rival_forms": [[...], ...]}.
`rival_forms` lists the accepted forms of other values for the same attribute and entity (the attribute group).

A reply states the fact when one sentence holds a form of the value, names the entity, holds at least one
qualifier (when the fact has any), and is not negated. A reply that states a different value of the same
attribute for the entity fails, unless that very sentence also states the right value (a comparison).
"""
from .text import has_entity, has_form, is_negated, norm, sentences

def check_fact(text: str, fact: dict, rivals: bool = True) -> dict:
    forms = fact.get("forms") or []
    qualifiers = fact.get("qualifiers") or []
    entity = fact.get("entity") or ""
    lines = [(s, norm(s)) for s in sentences(text)]
    if rivals:
        for original, line in lines:
            if (has_entity(line, entity) and not has_form(line, forms)
                    and any(has_form(line, group) for group in fact.get("rival_forms") or [])
                    and not is_negated(line)):
                return {"ok": False, "reason": "rival", "sentence": original}

    failure, deciding = "missing", None
    for original, line in lines:
        if not has_form(line, forms):
            continue
        if not has_entity(line, entity):
            reason = "entity"
        elif qualifiers and not has_form(line, qualifiers):
            reason = "qualifier"
        elif is_negated(line, forms):
            reason = "negated"
        else:
            return {"ok": True, "reason": "ok", "sentence": original}
        if {"missing": 0, "entity": 1, "qualifier": 2, "negated": 3}[reason] > {"missing": 0, "entity": 1, "qualifier": 2, "negated": 3}[failure]:
            failure, deciding = reason, original
    return {"ok": False, "reason": failure, "sentence": deciding}


def stated_facts(text: str, facts: list) -> list:
    """The ids of the key facts a text states under check_fact."""
    return [f["id"] for f in facts if check_fact(text, f)["ok"]]


def context_fact_recall(delivered_text: str, facts: list) -> tuple:
    per_fact = {fact["id"]: check_fact(delivered_text, fact, rivals=False)["ok"] for fact in facts}
    return sum(per_fact.values()), len(facts), per_fact
