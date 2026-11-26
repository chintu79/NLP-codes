"""NLP Practical 2: Morphology Add Delete Table."""

"""Morphology using an add/delete table."""
add_table = {
    "happy": ["unhappy", "happiness"],
    "kind": ["unkind", "kindness"],
    "play": ["replay", "playing"],
    "agree": ["disagree", "agreement"],
}

delete_table = {
    "unhappy": "happy",
    "happiness": "happy",
    "unkind": "kind",
    "kindness": "kind",
    "replay": "play",
    "playing": "play",
    "disagree": "agree",
    "agreement": "agree",
}

print("\nADD TABLE")
for root, forms in add_table.items():
    print(f"{root} -> {', '.join(forms)}")

print("\nDELETE TABLE")
for word, root in delete_table.items():
    print(f"{word} -> {root}")