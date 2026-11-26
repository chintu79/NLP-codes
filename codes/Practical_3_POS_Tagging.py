"""NLP Practical 3: POS Tagging."""

"""Part-of-Speech tagging using NLTK."""
import nltk

for package in ("punkt", "punkt_tab", "averaged_perceptron_tagger_eng"):
    nltk.download(package, quiet=True)

from nltk import pos_tag, word_tokenize

text = "The boy is playing cricket in the ground."
tokens = word_tokenize(text)

print("\nOriginal sentence:", text)
print("\nPOS tags:")
for word, tag in pos_tag(tokens):
    print(f"{word}: {tag}")
