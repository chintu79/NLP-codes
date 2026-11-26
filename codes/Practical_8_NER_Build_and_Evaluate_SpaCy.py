"""NLP Practical 8: NER Build and Evaluate SpaCy."""

"""Build and evaluate a basic NER system using spaCy."""
try:
    import spacy
except ImportError:
    print("Install spaCy first: pip install spacy")
    raise SystemExit

try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print(
        "spaCy English model not found.\n"
        "Run: python -m spacy download en_core_web_sm"
    )
    raise SystemExit

# Small illustrative test set with manually specified entities.
test_data = [
    ("Google is located in California.",
     [("Google", "ORG"), ("California", "GPE")]),
    ("Elon Musk works at Tesla.",
     [("Elon Musk", "PERSON"), ("Tesla", "ORG")]),
    ("Apple was founded in California.",
     [("Apple", "ORG"), ("California", "GPE")]),
]

correct = 0
predicted_total = 0
actual_total = 0

for text, actual_entities in test_data:
    doc = nlp(text)
    predicted = {(ent.text, ent.label_) for ent in doc.ents}
    actual = set(actual_entities)

    correct += len(actual.intersection(predicted))
    predicted_total += len(predicted)
    actual_total += len(actual)

    print("\nText:", text)
    print("Actual entities:", sorted(actual))
    print("Predicted entities:", sorted(predicted))

precision = correct / predicted_total if predicted_total else 0
recall = correct / actual_total if actual_total else 0
f1 = (
    2 * precision * recall / (precision + recall)
    if precision + recall else 0
)

print("\nNER evaluation results")
print(f"Precision: {precision:.2f}")
print(f"Recall:    {recall:.2f}")
print(f"F1 score:  {f1:.2f}")
print("\nNote: This is a tiny demonstration set, not a benchmark.")
