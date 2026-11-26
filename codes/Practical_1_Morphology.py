"""NLP Practical 1: Morphology."""

"""Morphology: identify morphemes in sample words."""
words = {
    "unhappiness": ["un", "happy", "ness"],
    "replaying": ["re", "play", "ing"],
    "careless": ["care", "less"],
    "disagreement": ["dis", "agree", "ment"],
}

print("\nMORPHOLOGICAL ANALYSIS")
for word, morphemes in words.items():
    print(f"{word}: {' + '.join(morphemes)}")
