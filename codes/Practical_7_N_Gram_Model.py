"""NLP Practical 7: N Gram Model."""

"""Unigram, Bigram and Trigram model using NLTK."""
import nltk
from nltk.util import ngrams
from collections import Counter

nltk.download("punkt", quiet=True)
nltk.download("punkt_tab", quiet=True)

from nltk.tokenize import word_tokenize

text = "I love natural language processing and machine learning"
words = word_tokenize(text.lower())

unigram = list(ngrams(words, 1))
bigram = list(ngrams(words, 2))
trigram = list(ngrams(words, 3))

print("\nOriginal text:", text)
print("\nUnigrams:", unigram)
print("Unigram frequency:", Counter(unigram))
print("\nBigrams:", bigram)
print("Bigram frequency:", Counter(bigram))
print("\nTrigrams:", trigram)
print("Trigram frequency:", Counter(trigram))
