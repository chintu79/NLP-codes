"""NLP Practical 6: Bag of Words TFIDF Word2Vec."""

import re

"""BoW, normalized counts, TF-IDF and Word2Vec on the car dataset."""
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from gensim.models import Word2Vec

csv_file = "data.csv"
try:
    df = pd.read_csv(csv_file)
except FileNotFoundError:
    print(
        "\nERROR: data.csv was not found.\n"
        "Download the Kaggle Car Dataset and save its CSV as data.csv "
        "beside this Python file."
    )
    raise SystemExit

print("\nDataset preview:")
print(df.head())

# 'Make' is a short text field in the supplied car dataset.
# 'Model' is another possible field; change this if needed.
text_column = "Make"

if text_column not in df.columns:
    print(f"\nColumn '{text_column}' not found.")
    print("Available columns:", list(df.columns))
    raise SystemExit

documents = df[text_column].dropna().astype(str).tolist()
if not documents:
    print("No text data found in the selected column.")
    raise SystemExit

# Bag of Words - count occurrence
count_vectorizer = CountVectorizer()
bow = count_vectorizer.fit_transform(documents)
feature_names = count_vectorizer.get_feature_names_out()

print("\nBag of Words (count occurrence):")
print(pd.DataFrame(bow.toarray(), columns=feature_names).head())

# Normalized count occurrence (each row sums to 1 when non-empty)
counts = bow.toarray().astype(float)
row_sums = counts.sum(axis=1, keepdims=True)
normalized = np.divide(
    counts,
    row_sums,
    out=np.zeros_like(counts),
    where=row_sums != 0
)

print("\nNormalized count occurrence:")
print(pd.DataFrame(normalized, columns=feature_names).head())

# TF-IDF
tfidf_vectorizer = TfidfVectorizer()
tfidf = tfidf_vectorizer.fit_transform(documents)

print("\nTF-IDF:")
print(
    pd.DataFrame(
        tfidf.toarray(),
        columns=tfidf_vectorizer.get_feature_names_out()
    ).head()
)

# Word2Vec
sentences = [re.findall(r"\b\w+\b", doc.lower()) for doc in documents]
sentences = [sentence for sentence in sentences if sentence]

if not sentences:
    print("No tokens available for Word2Vec.")
    raise SystemExit

model = Word2Vec(
    sentences=sentences,
    vector_size=50,
    window=5,
    min_count=1,
    workers=1,
    seed=42
)

vocabulary = list(model.wv.index_to_key)
print("\nWord2Vec vocabulary (first 10):", vocabulary[:10])

word = vocabulary[0]
print(f"\nEmbedding for '{word}':")
print(model.wv[word])
