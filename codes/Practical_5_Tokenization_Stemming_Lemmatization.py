"""NLP Practical 5: Tokenization Stemming Lemmatization."""

"""Tokenization, stemming and lemmatization using NLTK."""
import nltk

for package in ("punkt", "punkt_tab", "wordnet", "omw-1.4"):
    nltk.download(package, quiet=True)

from nltk.tokenize import (
    word_tokenize,
    sent_tokenize,
    WhitespaceTokenizer,
    TreebankWordTokenizer,
    TweetTokenizer,
    MWETokenizer,
)
from nltk.stem import PorterStemmer, SnowballStemmer, WordNetLemmatizer

text = "Students are studying NLP. They are playing games!"
print("\nOriginal text:", text)

print("\nWhitespace tokenization:")
print(WhitespaceTokenizer().tokenize(text))

print("\nPunctuation-based / word tokenization:")
print(word_tokenize(text))

print("\nTreebank tokenization:")
print(TreebankWordTokenizer().tokenize(text))

tweet = "Hello!!! NLP is amazing :) #AI"
print("\nTweet tokenization:")
print(TweetTokenizer().tokenize(tweet))

mwe = MWETokenizer(
    [("New", "York"), ("machine", "learning")],
    separator="_"
)
mwe_text = "I love New York and machine learning"
print("\nMulti-word expression tokenization:")
print(mwe.tokenize(word_tokenize(mwe_text)))

print("\nSentence tokenization:")
print(sent_tokenize(text))

words = ["playing", "studies", "connected", "running"]

porter = PorterStemmer()
print("\nPorter stemming:")
for word in words:
    print(f"{word} -> {porter.stem(word)}")

snowball = SnowballStemmer("english")
print("\nSnowball stemming:")
for word in words:
    print(f"{word} -> {snowball.stem(word)}")

lemmatizer = WordNetLemmatizer()
print("\nLemmatization (noun default):")
for word in ["cars", "running", "studies", "better"]:
    print(f"{word} -> {lemmatizer.lemmatize(word)}")

print("\nLemmatization with verb POS:")
for word in ["running", "studies", "played"]:
    print(f"{word} -> {lemmatizer.lemmatize(word, pos='v')}")
