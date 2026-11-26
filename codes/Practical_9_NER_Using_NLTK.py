"""NLP Practical 9: NER Using NLTK."""

"""Named Entity Recognition on given text using NLTK."""
import nltk

packages = (
    "punkt",
    "punkt_tab",
    "averaged_perceptron_tagger_eng",
    "maxent_ne_chunker_tab",
    "words",
)
for package in packages:
    nltk.download(package, quiet=True)

from nltk import pos_tag, ne_chunk
from nltk.tokenize import word_tokenize

text = (
    "Aditya works at Google in India. "
    "Rahul lives in Pune. Microsoft is a famous company."
)

tokens = word_tokenize(text)
tags = pos_tag(tokens)
tree = ne_chunk(tags)

print("\nOriginal text:")
print(text)

print("\nTokenized words:")
print(tokens)

print("\nPOS tags:")
print(tags)

print("\nNamed entity tree:")
print(tree)

print("\nExtracted named entities:")
found = False
for entity in tree:
    if hasattr(entity, "label"):
        name = " ".join(word for word, tag in entity.leaves())
        print(f"{name}: {entity.label()}")
        found = True

if not found:
    print("No named entities were detected.")
