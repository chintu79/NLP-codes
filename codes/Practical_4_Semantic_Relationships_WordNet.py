"""NLP Practical 4: Semantic Relationships WordNet."""

"""Semantic relations using NLTK WordNet."""
import nltk

nltk.download("wordnet", quiet=True)
nltk.download("omw-1.4", quiet=True)

from nltk.corpus import wordnet

word = "car"
synsets = wordnet.synsets(word)

synonyms = set()
antonyms = set()
hypernyms = set()
hyponyms = set()

for synset in synsets:
    for lemma in synset.lemmas():
        synonyms.add(lemma.name())
        for antonym in lemma.antonyms():
            antonyms.add(antonym.name())

    for item in synset.hypernyms():
        hypernyms.add(item.name())

    for item in synset.hyponyms():
        hyponyms.add(item.name())

print(f"\nWord: {word}")
print("Synonyms:", sorted(synonyms))
print("Antonyms:", sorted(antonyms) if antonyms else "No antonyms found")
print("Hypernyms:", sorted(hypernyms)[:15])
print("Hyponyms:", sorted(hyponyms)[:15])
