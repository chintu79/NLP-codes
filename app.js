const PRACTICALS = [
  {
    "id": 1,
    "filename": "Practical_1_Morphology.py",
    "topic": "Morphology",
    "code": "\"\"\"NLP Practical 1: Morphology.\"\"\"\n\n\"\"\"Morphology: identify morphemes in sample words.\"\"\"\nwords = {\n    \"unhappiness\": [\"un\", \"happy\", \"ness\"],\n    \"replaying\": [\"re\", \"play\", \"ing\"],\n    \"careless\": [\"care\", \"less\"],\n    \"disagreement\": [\"dis\", \"agree\", \"ment\"],\n}\n\nprint(\"\\nMORPHOLOGICAL ANALYSIS\")\nfor word, morphemes in words.items():\n    print(f\"{word}: {' + '.join(morphemes)}\")\n"
  },
  {
    "id": 2,
    "filename": "Practical_2_Morphology_Add_Delete_Table.py",
    "topic": "Morphology Add/Delete Table",
    "code": "\"\"\"NLP Practical 2: Morphology Add Delete Table.\"\"\"\n\n\"\"\"Morphology using an add/delete table.\"\"\"\nadd_table = {\n    \"happy\": [\"unhappy\", \"happiness\"],\n    \"kind\": [\"unkind\", \"kindness\"],\n    \"play\": [\"replay\", \"playing\"],\n    \"agree\": [\"disagree\", \"agreement\"],\n}\n\ndelete_table = {\n    \"unhappy\": \"happy\",\n    \"happiness\": \"happy\",\n    \"unkind\": \"kind\",\n    \"kindness\": \"kind\",\n    \"replay\": \"play\",\n    \"playing\": \"play\",\n    \"disagree\": \"agree\",\n    \"agreement\": \"agree\",\n}\n\nprint(\"\\nADD TABLE\")\nfor root, forms in add_table.items():\n    print(f\"{root} -> {', '.join(forms)}\")\n\nprint(\"\\nDELETE TABLE\")\nfor word, root in delete_table.items():\n    print(f\"{word} -> {root}\")"
  },
  {
    "id": 3,
    "filename": "Practical_3_POS_Tagging.py",
    "topic": "POS Tagging (NLTK)",
    "code": "\"\"\"NLP Practical 3: POS Tagging.\"\"\"\n\n\"\"\"Part-of-Speech tagging using NLTK.\"\"\"\nimport nltk\n\nfor package in (\"punkt\", \"punkt_tab\", \"averaged_perceptron_tagger_eng\"):\n    nltk.download(package, quiet=True)\n\nfrom nltk import pos_tag, word_tokenize\n\ntext = \"The boy is playing cricket in the ground.\"\ntokens = word_tokenize(text)\n\nprint(\"\\nOriginal sentence:\", text)\nprint(\"\\nPOS tags:\")\nfor word, tag in pos_tag(tokens):\n    print(f\"{word}: {tag}\")\n"
  },
  {
    "id": 4,
    "filename": "Practical_4_Semantic_Relationships_WordNet.py",
    "topic": "WordNet Semantics",
    "code": "\"\"\"NLP Practical 4: Semantic Relationships WordNet.\"\"\"\n\n\"\"\"Semantic relations using NLTK WordNet.\"\"\"\nimport nltk\n\nnltk.download(\"wordnet\", quiet=True)\nnltk.download(\"omw-1.4\", quiet=True)\n\nfrom nltk.corpus import wordnet\n\nword = \"car\"\nsynsets = wordnet.synsets(word)\n\nsynonyms = set()\nantonyms = set()\nhypernyms = set()\nhyponyms = set()\n\nfor synset in synsets:\n    for lemma in synset.lemmas():\n        synonyms.add(lemma.name())\n        for antonym in lemma.antonyms():\n            antonyms.add(antonym.name())\n\n    for item in synset.hypernyms():\n        hypernyms.add(item.name())\n\n    for item in synset.hyponyms():\n        hyponyms.add(item.name())\n\nprint(f\"\\nWord: {word}\")\nprint(\"Synonyms:\", sorted(synonyms))\nprint(\"Antonyms:\", sorted(antonyms) if antonyms else \"No antonyms found\")\nprint(\"Hypernyms:\", sorted(hypernyms)[:15])\nprint(\"Hyponyms:\", sorted(hyponyms)[:15])\n"
  },
  {
    "id": 5,
    "filename": "Practical_5_Tokenization_Stemming_Lemmatization.py",
    "topic": "Tokenization, Stemming & Lemmatization",
    "code": "\"\"\"NLP Practical 5: Tokenization Stemming Lemmatization.\"\"\"\n\n\"\"\"Tokenization, stemming and lemmatization using NLTK.\"\"\"\nimport nltk\n\nfor package in (\"punkt\", \"punkt_tab\", \"wordnet\", \"omw-1.4\"):\n    nltk.download(package, quiet=True)\n\nfrom nltk.tokenize import (\n    word_tokenize,\n    sent_tokenize,\n    WhitespaceTokenizer,\n    TreebankWordTokenizer,\n    TweetTokenizer,\n    MWETokenizer,\n)\nfrom nltk.stem import PorterStemmer, SnowballStemmer, WordNetLemmatizer\n\ntext = \"Students are studying NLP. They are playing games!\"\nprint(\"\\nOriginal text:\", text)\n\nprint(\"\\nWhitespace tokenization:\")\nprint(WhitespaceTokenizer().tokenize(text))\n\nprint(\"\\nPunctuation-based / word tokenization:\")\nprint(word_tokenize(text))\n\nprint(\"\\nTreebank tokenization:\")\nprint(TreebankWordTokenizer().tokenize(text))\n\ntweet = \"Hello!!! NLP is amazing :) #AI\"\nprint(\"\\nTweet tokenization:\")\nprint(TweetTokenizer().tokenize(tweet))\n\nmwe = MWETokenizer(\n    [(\"New\", \"York\"), (\"machine\", \"learning\")],\n    separator=\"_\"\n)\nmwe_text = \"I love New York and machine learning\"\nprint(\"\\nMulti-word expression tokenization:\")\nprint(mwe.tokenize(word_tokenize(mwe_text)))\n\nprint(\"\\nSentence tokenization:\")\nprint(sent_tokenize(text))\n\nwords = [\"playing\", \"studies\", \"connected\", \"running\"]\n\nporter = PorterStemmer()\nprint(\"\\nPorter stemming:\")\nfor word in words:\n    print(f\"{word} -> {porter.stem(word)}\")\n\nsnowball = SnowballStemmer(\"english\")\nprint(\"\\nSnowball stemming:\")\nfor word in words:\n    print(f\"{word} -> {snowball.stem(word)}\")\n\nlemmatizer = WordNetLemmatizer()\nprint(\"\\nLemmatization (noun default):\")\nfor word in [\"cars\", \"running\", \"studies\", \"better\"]:\n    print(f\"{word} -> {lemmatizer.lemmatize(word)}\")\n\nprint(\"\\nLemmatization with verb POS:\")\nfor word in [\"running\", \"studies\", \"played\"]:\n    print(f\"{word} -> {lemmatizer.lemmatize(word, pos='v')}\")\n"
  },
  {
    "id": 6,
    "filename": "Practical_6_Bag_of_Words_TFIDF_Word2Vec.py",
    "topic": "BoW, TF-IDF & Word2Vec",
    "code": "\"\"\"NLP Practical 6: Bag of Words TFIDF Word2Vec.\"\"\"\n\nimport re\n\n\"\"\"BoW, normalized counts, TF-IDF and Word2Vec on the car dataset.\"\"\"\nimport numpy as np\nimport pandas as pd\nfrom sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer\nfrom gensim.models import Word2Vec\n\ncsv_file = \"data.csv\"\ntry:\n    df = pd.read_csv(csv_file)\nexcept FileNotFoundError:\n    print(\n        \"\\nERROR: data.csv was not found.\\n\"\n        \"Download the Kaggle Car Dataset and save its CSV as data.csv \"\n        \"beside this Python file.\"\n    )\n    raise SystemExit\n\nprint(\"\\nDataset preview:\")\nprint(df.head())\n\n# 'Make' is a short text field in the supplied car dataset.\n# 'Model' is another possible field; change this if needed.\ntext_column = \"Make\"\n\nif text_column not in df.columns:\n    print(f\"\\nColumn '{text_column}' not found.\")\n    print(\"Available columns:\", list(df.columns))\n    raise SystemExit\n\ndocuments = df[text_column].dropna().astype(str).tolist()\nif not documents:\n    print(\"No text data found in the selected column.\")\n    raise SystemExit\n\n# Bag of Words - count occurrence\ncount_vectorizer = CountVectorizer()\nbow = count_vectorizer.fit_transform(documents)\nfeature_names = count_vectorizer.get_feature_names_out()\n\nprint(\"\\nBag of Words (count occurrence):\")\nprint(pd.DataFrame(bow.toarray(), columns=feature_names).head())\n\n# Normalized count occurrence (each row sums to 1 when non-empty)\ncounts = bow.toarray().astype(float)\nrow_sums = counts.sum(axis=1, keepdims=True)\nnormalized = np.divide(\n    counts,\n    row_sums,\n    out=np.zeros_like(counts),\n    where=row_sums != 0\n)\n\nprint(\"\\nNormalized count occurrence:\")\nprint(pd.DataFrame(normalized, columns=feature_names).head())\n\n# TF-IDF\ntfidf_vectorizer = TfidfVectorizer()\ntfidf = tfidf_vectorizer.fit_transform(documents)\n\nprint(\"\\nTF-IDF:\")\nprint(\n    pd.DataFrame(\n        tfidf.toarray(),\n        columns=tfidf_vectorizer.get_feature_names_out()\n    ).head()\n)\n\n# Word2Vec\nsentences = [re.findall(r\"\\b\\w+\\b\", doc.lower()) for doc in documents]\nsentences = [sentence for sentence in sentences if sentence]\n\nif not sentences:\n    print(\"No tokens available for Word2Vec.\")\n    raise SystemExit\n\nmodel = Word2Vec(\n    sentences=sentences,\n    vector_size=50,\n    window=5,\n    min_count=1,\n    workers=1,\n    seed=42\n)\n\nvocabulary = list(model.wv.index_to_key)\nprint(\"\\nWord2Vec vocabulary (first 10):\", vocabulary[:10])\n\nword = vocabulary[0]\nprint(f\"\\nEmbedding for '{word}':\")\nprint(model.wv[word])\n"
  },
  {
    "id": 7,
    "filename": "Practical_7_N_Gram_Model.py",
    "topic": "N-Gram Model (NLTK)",
    "code": "\"\"\"NLP Practical 7: N Gram Model.\"\"\"\n\n\"\"\"Unigram, Bigram and Trigram model using NLTK.\"\"\"\nimport nltk\nfrom nltk.util import ngrams\nfrom collections import Counter\n\nnltk.download(\"punkt\", quiet=True)\nnltk.download(\"punkt_tab\", quiet=True)\n\nfrom nltk.tokenize import word_tokenize\n\ntext = \"I love natural language processing and machine learning\"\nwords = word_tokenize(text.lower())\n\nunigram = list(ngrams(words, 1))\nbigram = list(ngrams(words, 2))\ntrigram = list(ngrams(words, 3))\n\nprint(\"\\nOriginal text:\", text)\nprint(\"\\nUnigrams:\", unigram)\nprint(\"Unigram frequency:\", Counter(unigram))\nprint(\"\\nBigrams:\", bigram)\nprint(\"Bigram frequency:\", Counter(bigram))\nprint(\"\\nTrigrams:\", trigram)\nprint(\"Trigram frequency:\", Counter(trigram))\n"
  },
  {
    "id": 8,
    "filename": "Practical_8_NER_Build_and_Evaluate_SpaCy.py",
    "topic": "NER & Evaluation (spaCy)",
    "code": "\"\"\"NLP Practical 8: NER Build and Evaluate SpaCy.\"\"\"\n\n\"\"\"Build and evaluate a basic NER system using spaCy.\"\"\"\ntry:\n    import spacy\nexcept ImportError:\n    print(\"Install spaCy first: pip install spacy\")\n    raise SystemExit\n\ntry:\n    nlp = spacy.load(\"en_core_web_sm\")\nexcept OSError:\n    print(\n        \"spaCy English model not found.\\n\"\n        \"Run: python -m spacy download en_core_web_sm\"\n    )\n    raise SystemExit\n\n# Small illustrative test set with manually specified entities.\ntest_data = [\n    (\"Google is located in California.\",\n     [(\"Google\", \"ORG\"), (\"California\", \"GPE\")]),\n    (\"Elon Musk works at Tesla.\",\n     [(\"Elon Musk\", \"PERSON\"), (\"Tesla\", \"ORG\")]),\n    (\"Apple was founded in California.\",\n     [(\"Apple\", \"ORG\"), (\"California\", \"GPE\")]),\n]\n\ncorrect = 0\npredicted_total = 0\nactual_total = 0\n\nfor text, actual_entities in test_data:\n    doc = nlp(text)\n    predicted = {(ent.text, ent.label_) for ent in doc.ents}\n    actual = set(actual_entities)\n\n    correct += len(actual.intersection(predicted))\n    predicted_total += len(predicted)\n    actual_total += len(actual)\n\n    print(\"\\nText:\", text)\n    print(\"Actual entities:\", sorted(actual))\n    print(\"Predicted entities:\", sorted(predicted))\n\nprecision = correct / predicted_total if predicted_total else 0\nrecall = correct / actual_total if actual_total else 0\nf1 = (\n    2 * precision * recall / (precision + recall)\n    if precision + recall else 0\n)\n\nprint(\"\\nNER evaluation results\")\nprint(f\"Precision: {precision:.2f}\")\nprint(f\"Recall:    {recall:.2f}\")\nprint(f\"F1 score:  {f1:.2f}\")\nprint(\"\\nNote: This is a tiny demonstration set, not a benchmark.\")\n"
  },
  {
    "id": 9,
    "filename": "Practical_9_NER_Using_NLTK.py",
    "topic": "NER (NLTK)",
    "code": "\"\"\"NLP Practical 9: NER Using NLTK.\"\"\"\n\n\"\"\"Named Entity Recognition on given text using NLTK.\"\"\"\nimport nltk\n\npackages = (\n    \"punkt\",\n    \"punkt_tab\",\n    \"averaged_perceptron_tagger_eng\",\n    \"maxent_ne_chunker_tab\",\n    \"words\",\n)\nfor package in packages:\n    nltk.download(package, quiet=True)\n\nfrom nltk import pos_tag, ne_chunk\nfrom nltk.tokenize import word_tokenize\n\ntext = (\n    \"Aditya works at Google in India. \"\n    \"Rahul lives in Pune. Microsoft is a famous company.\"\n)\n\ntokens = word_tokenize(text)\ntags = pos_tag(tokens)\ntree = ne_chunk(tags)\n\nprint(\"\\nOriginal text:\")\nprint(text)\n\nprint(\"\\nTokenized words:\")\nprint(tokens)\n\nprint(\"\\nPOS tags:\")\nprint(tags)\n\nprint(\"\\nNamed entity tree:\")\nprint(tree)\n\nprint(\"\\nExtracted named entities:\")\nfound = False\nfor entity in tree:\n    if hasattr(entity, \"label\"):\n        name = \" \".join(word for word, tag in entity.leaves())\n        print(f\"{name}: {entity.label()}\")\n        found = True\n\nif not found:\n    print(\"No named entities were detected.\")\n"
  }
];

const CONTROL_KW = new Set([
  "import", "from", "as", "for", "in", "if", "elif", "else",
  "try", "except", "finally", "raise", "return", "break", "continue", "pass", "while", "with"
]);
const CORE_KW = new Set([
  "def", "class", "and", "or", "not", "is", "lambda", "True", "False", "None"
]);
const BUILTIN_FN = new Set([
  "print", "len", "sorted", "set", "list", "dict", "tuple", "str", "int", "float",
  "hasattr", "range", "enumerate", "zip", "open", "format"
]);

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function highlightPython(code) {
  const tokenRe = /("""[\s\S]*?"""|'''[\s\S]*?'''|[frbFRB]?"""[\s\S]*?"""|[frbFRB]?"(?:\\.|[^"\\])*"|[frbFRB]?'(?:\\.|[^'\\])*'|#[^\n]*|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  let out = "";
  let lastIdx = 0;

  for (const match of code.matchAll(tokenRe)) {
    const idx = match.index;
    if (idx > lastIdx) {
      out += escapeHtml(code.slice(lastIdx, idx));
    }
    const tok = match[0];

    if (tok.startsWith("#")) {
      out += `<span class="tok-com">${escapeHtml(tok)}</span>`;
    } else if (
      tok.startsWith('"') || tok.startsWith("'") ||
      /^[frbFRB]["']/.test(tok)
    ) {
      out += `<span class="tok-str">${escapeHtml(tok)}</span>`;
    } else if (/^\d/.test(tok)) {
      out += `<span class="tok-num">${escapeHtml(tok)}</span>`;
    } else if (CONTROL_KW.has(tok)) {
      out += `<span class="tok-ctrl">${tok}</span>`;
    } else if (CORE_KW.has(tok)) {
      out += `<span class="tok-kw">${tok}</span>`;
    } else if (BUILTIN_FN.has(tok)) {
      out += `<span class="tok-fn">${tok}</span>`;
    } else if (/^[A-Z][A-Za-z0-9_]*$/.test(tok)) {
      out += `<span class="tok-type">${tok}</span>`;
    } else {
      const nextChar = code[idx + tok.length];
      if (nextChar === "(") {
        out += `<span class="tok-fn">${tok}</span>`;
      } else {
        out += escapeHtml(tok);
      }
    }
    lastIdx = idx + tok.length;
  }

  if (lastIdx < code.length) {
    out += escapeHtml(code.slice(lastIdx));
  }
  return out;
}

// State
let openTabs = [1];
let activeId = 1;
let quickOpenIdx = 0;
let filteredQuickItems = [...PRACTICALS];
let toastTimer = null;

const OUTPUTS = {
  1: `MORPHOLOGICAL ANALYSIS
unhappiness: un + happy + ness
replaying: re + play + ing
careless: care + less
disagreement: dis + agree + ment`,
  2: `ADD TABLE
happy -> unhappy, happiness
kind -> unkind, kindness
play -> replay, playing
agree -> disagree, agreement

DELETE TABLE
unhappy -> happy
happiness -> happy
unkind -> kind
kindness -> kind
replay -> play
playing -> play
disagree -> agree
agreement -> agree`,
  3: `Original sentence: The boy is playing cricket in the ground.

POS tags:
The: DT
boy: NN
is: VBZ
playing: VBG
cricket: NN
in: IN
the: DT
ground: NN
.: .`,
  4: `Word: car
Synonyms: ['auto', 'automobile', 'cable_car', 'car', 'elevator_car', 'gondola', 'machine', 'motorcar', 'railcar', 'railroad_car', 'railway_car']
Antonyms: No antonyms found
Hypernyms: ['compartment.n.02', 'motor_vehicle.n.01', 'wheeled_vehicle.n.01']
Hyponyms: ['ambulance.n.01', 'baggage_car.n.01', 'beach_wagon.n.01', 'bus.n.04', 'cab.n.03', 'cabin_car.n.01', 'club_car.n.01', 'compact.n.03', 'convertible.n.01', 'coupe.n.01', 'cruiser.n.01', 'electric.n.01', 'freight_car.n.01', 'gas_guzzler.n.01', 'handcar.n.01']`,
  5: `Original text: Students are studying NLP. They are playing games!

Whitespace tokenization:
['Students', 'are', 'studying', 'NLP.', 'They', 'are', 'playing', 'games!']

Punctuation-based / word tokenization:
['Students', 'are', 'studying', 'NLP', '.', 'They', 'are', 'playing', 'games', '!']

Treebank tokenization:
['Students', 'are', 'studying', 'NLP.', 'They', 'are', 'playing', 'games', '!']

Tweet tokenization:
['Hello', '!', '!', '!', 'NLP', 'is', 'amazing', ':)', '#AI']

Multi-word expression tokenization:
['I', 'love', 'New_York', 'and', 'machine_learning']

Sentence tokenization:
['Students are studying NLP.', 'They are playing games!']

Porter stemming:
playing -> play
studies -> studi
connected -> connect
running -> run

Snowball stemming:
playing -> play
studies -> studi
connected -> connect
running -> run

Lemmatization (noun default):
cars -> car
running -> running
studies -> study
better -> better

Lemmatization with verb POS:
running -> run
studies -> study
played -> play`,
  6: `[Requires local data.csv — Kaggle Car Dataset beside Practical_6_Bag_of_Words_TFIDF_Word2Vec.py]
Expected stages:
1. Dataset preview (df.head())
2. Bag of Words (CountVectorizer on 'Make' column)
3. Normalized count occurrence (row-normalized BoW matrix)
4. TF-IDF matrix (TfidfVectorizer)
5. Word2Vec embeddings (vector_size=50, window=5, min_count=1)`,
  7: `Original text: I love natural language processing and machine learning

Unigrams: [('i',), ('love',), ('natural',), ('language',), ('processing',), ('and',), ('machine',), ('learning',)]
Unigram frequency: Counter({('i',): 1, ('love',): 1, ('natural',): 1, ('language',): 1, ('processing',): 1, ('and',): 1, ('machine',): 1, ('learning',): 1})

Bigrams: [('i', 'love'), ('love', 'natural'), ('natural', 'language'), ('language', 'processing'), ('processing', 'and'), ('and', 'machine'), ('machine', 'learning')]
Bigram frequency: Counter({('i', 'love'): 1, ('love', 'natural'): 1, ('natural', 'language'): 1, ('language', 'processing'): 1, ('processing', 'and'): 1, ('and', 'machine'): 1, ('machine', 'learning'): 1})

Trigrams: [('i', 'love', 'natural'), ('love', 'natural', 'language'), ('natural', 'language', 'processing'), ('language', 'processing', 'and'), ('processing', 'and', 'machine'), ('and', 'machine', 'learning')]
Trigram frequency: Counter({('i', 'love', 'natural'): 1, ('love', 'natural', 'language'): 1, ('natural', 'language', 'processing'): 1, ('language', 'processing', 'and'): 1, ('processing', 'and', 'machine'): 1, ('and', 'machine', 'learning'): 1})`,
  8: `Text: Google is located in California.
Actual entities: [('California', 'GPE'), ('Google', 'ORG')]
Predicted entities: [('California', 'GPE'), ('Google', 'ORG')]

Text: Elon Musk works at Tesla.
Actual entities: [('Elon Musk', 'PERSON'), ('Tesla', 'ORG')]
Predicted entities: [('Elon Musk', 'PERSON'), ('Tesla', 'ORG')]

Text: Apple was founded in California.
Actual entities: [('Apple', 'ORG'), ('California', 'GPE')]
Predicted entities: [('Apple', 'ORG'), ('California', 'GPE')]

NER evaluation results
Precision: 1.00
Recall:    1.00
F1 score:  1.00

Note: This is a tiny demonstration set, not a benchmark.`,
  9: `Original text:
Aditya works at Google in India. Rahul lives in Pune. Microsoft is a famous company.

Tokenized words:
['Aditya', 'works', 'at', 'Google', 'in', 'India', '.', 'Rahul', 'lives', 'in', 'Pune', '.', 'Microsoft', 'is', 'a', 'famous', 'company', '.']

POS tags:
[('Aditya', 'NNP'), ('works', 'VBZ'), ('at', 'IN'), ('Google', 'NNP'), ('in', 'IN'), ('India', 'NNP'), ('.', '.'), ('Rahul', 'NNP'), ('lives', 'VBZ'), ('in', 'IN'), ('Pune', 'NNP'), ('.', '.'), ('Microsoft', 'NNP'), ('is', 'VBZ'), ('a', 'DT'), ('famous', 'JJ'), ('company', 'NN'), ('.', '.')]

Named entity tree:
(S
  (PERSON Aditya/NNP)
  works/VBZ
  at/IN
  (ORGANIZATION Google/NNP)
  in/IN
  (GPE India/NNP)
  ./.
  (PERSON Rahul/NNP)
  lives/VBZ
  in/IN
  (GPE Pune/NNP)
  ./.
  (PERSON Microsoft/NNP)
  is/VBZ
  a/DT
  famous/JJ
  company/NN
  ./.)

Extracted named entities:
Aditya: PERSON
Google: ORGANIZATION
India: GPE
Rahul: PERSON
Pune: GPE
Microsoft: PERSON`
};

// Elements
const fileListEl = document.getElementById("fileList");
const fileCountBadge = document.getElementById("fileCountBadge");
const sidebarEl = document.getElementById("sidebar");
const sidebarBackdrop = document.getElementById("sidebarBackdrop");
const sidebarFilterEl = document.getElementById("sidebarFilter");
const tabsBarEl = document.getElementById("tabsBar");
const crumbFileEl = document.getElementById("crumbFile");
const crumbTopicEl = document.getElementById("crumbTopic");
const codeViewportEl = document.getElementById("codeViewport");
const lineNumbersEl = document.getElementById("lineNumbers");
const codeContentEl = document.getElementById("codeContent");
const copyBtn = document.getElementById("copyBtn");
const copyBtnText = document.getElementById("copyBtnText");
const downloadBtn = document.getElementById("downloadBtn");
const runBtn = document.getElementById("runBtn");
const wrapToggleBtn = document.getElementById("wrapToggleBtn");
const statusbarEl = document.getElementById("statusbar");
const statusFileLabelEl = document.getElementById("statusFileLabel");
const statusToastEl = document.getElementById("statusToast");
const statusLinesEl = document.getElementById("statusLines");
const statusCharsEl = document.getElementById("statusChars");
const quickOpenDialog = document.getElementById("quickOpenDialog");
const quickOpenInput = document.getElementById("quickOpenInput");
const quickOpenResults = document.getElementById("quickOpenResults");
const terminalPanelEl = document.getElementById("terminalPanel");
const terminalBodyEl = document.getElementById("terminalBody");
const terminalOutputEl = document.getElementById("terminalOutput");
const terminalFormEl = document.getElementById("terminalForm");
const terminalInputEl = document.getElementById("terminalInput");
const terminalToggleBtn = document.getElementById("terminalToggleBtn");
const terminalResizerEl = document.getElementById("terminalResizer");
const termRunBtn = document.getElementById("termRunBtn");
const termCopyBtn = document.getElementById("termCopyBtn");
const termClearBtn = document.getElementById("termClearBtn");
const termMaxBtn = document.getElementById("termMaxBtn");
const termCloseBtn = document.getElementById("termCloseBtn");
const fullscreenBtn = document.getElementById("fullscreenBtn");
const fullscreenBtnText = document.getElementById("fullscreenBtnText");

let cmdHistory = [];
let cmdHistoryIdx = -1;
let termMaximized = false;

function getPractical(id) {
  return PRACTICALS.find((p) => p.id === id) || PRACTICALS[0];
}

function showToast(msg) {
  statusToastEl.textContent = msg;
  statusbarEl.classList.add("copied");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    statusToastEl.textContent = "";
    statusbarEl.classList.remove("copied");
  }, 1800);
}

async function copyCode(id, triggerBtn) {
  const item = getPractical(id);
  try {
    await navigator.clipboard.writeText(item.code);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = item.code;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }

  showToast(`Copied ${item.filename}`);

  if (triggerBtn === copyBtn || !triggerBtn) {
    copyBtn.classList.add("copied");
    copyBtnText.textContent = "Copied!";
    setTimeout(() => {
      copyBtn.classList.remove("copied");
      copyBtnText.textContent = "Copy Code";
    }, 1500);
  } else {
    const orig = triggerBtn.textContent;
    triggerBtn.textContent = "Copied";
    triggerBtn.classList.add("copied");
    setTimeout(() => {
      triggerBtn.textContent = orig;
      triggerBtn.classList.remove("copied");
    }, 1300);
  }
}

function downloadActive() {
  const item = getPractical(activeId);
  const blob = new Blob([item.code], { type: "text/x-python;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = item.filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast(`Downloaded ${item.filename}`);
}

function renderSidebar() {
  const query = sidebarFilterEl.value.trim().toLowerCase();
  const list = query
    ? PRACTICALS.filter(
        (p) =>
          p.filename.toLowerCase().includes(query) ||
          p.topic.toLowerCase().includes(query) ||
          String(p.id) === query
      )
    : PRACTICALS;

  fileCountBadge.textContent = String(list.length);
  fileListEl.innerHTML = "";

  for (const item of list) {
    const li = document.createElement("li");
    li.className = `file-item${item.id === activeId ? " active" : ""}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", String(item.id === activeId));
    li.tabIndex = 0;

    li.innerHTML = `
      <span class="file-num">${item.id}</span>
      <span class="py-badge">PY</span>
      <span class="file-name" title="${item.filename}">${item.filename}</span>
      <button type="button" class="quick-copy-btn" aria-label="Copy ${item.filename}" title="Copy ${item.filename}">Copy</button>
    `;

    li.addEventListener("click", (e) => {
      if (e.target.closest(".quick-copy-btn")) {
        e.stopPropagation();
        copyCode(item.id, e.target.closest(".quick-copy-btn"));
        return;
      }
      selectPractical(item.id);
      if (window.innerWidth <= 780) {
        setSidebarOpen(false);
      }
    });

    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        selectPractical(item.id);
      }
    });

    fileListEl.appendChild(li);
  }
}

function renderTabs() {
  tabsBarEl.innerHTML = "";
  for (const id of openTabs) {
    const item = getPractical(id);
    const tab = document.createElement("div");
    tab.className = `tab${id === activeId ? " active" : ""}`;
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", String(id === activeId));
    tab.title = item.filename;

    tab.innerHTML = `
      <span class="py-badge">PY</span>
      <span class="tab-label">${item.filename}</span>
      <button type="button" class="tab-close" aria-label="Close ${item.filename}">×</button>
    `;

    tab.addEventListener("click", (e) => {
      if (e.target.closest(".tab-close")) {
        e.stopPropagation();
        closeTab(id);
        return;
      }
      selectPractical(id);
    });

    tabsBarEl.appendChild(tab);
  }
}

function renderEditor() {
  const item = getPractical(activeId);
  const lines = item.code.split("\n");

  crumbFileEl.textContent = item.filename;
  crumbTopicEl.textContent = item.topic;
  statusFileLabelEl.textContent = `Practical ${item.id} of ${PRACTICALS.length}`;
  statusLinesEl.textContent = `${lines.length} lines`;
  statusCharsEl.textContent = `${item.code.length} chars`;
  document.title = `${item.filename} — NLP VS Code`;

  let numsHtml = "";
  for (let i = 1; i <= lines.length; i++) {
    numsHtml += `<span>${i}</span>`;
  }
  lineNumbersEl.innerHTML = numsHtml;
  codeContentEl.innerHTML = highlightPython(item.code);
  codeViewportEl.scrollTop = 0;
  codeViewportEl.scrollLeft = 0;
}

function selectPractical(id, updateHash = true) {
  if (!openTabs.includes(id)) {
    openTabs.push(id);
  }
  activeId = id;
  if (updateHash) {
    const item = getPractical(id);
    history.replaceState(null, "", `#${item.filename}`);
  }
  renderSidebar();
  renderTabs();
  renderEditor();
}

function closeTab(id) {
  if (openTabs.length === 1) return;
  const idx = openTabs.indexOf(id);
  openTabs = openTabs.filter((t) => t !== id);
  if (activeId === id) {
    activeId = openTabs[Math.max(0, idx - 1)];
  }
  selectPractical(activeId);
}

function setSidebarOpen(open) {
  sidebarEl.classList.toggle("collapsed", !open);
  if (window.innerWidth <= 780) {
    sidebarBackdrop.hidden = !open;
  } else {
    sidebarBackdrop.hidden = true;
  }
}

function toggleSidebar() {
  const isCollapsed = sidebarEl.classList.contains("collapsed");
  setSidebarOpen(isCollapsed);
}

// Quick Open Palette
function renderQuickOpen() {
  const q = quickOpenInput.value.trim().toLowerCase();
  filteredQuickItems = q
    ? PRACTICALS.filter(
        (p) =>
          p.filename.toLowerCase().includes(q) ||
          p.topic.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          String(p.id) === q
      )
    : [...PRACTICALS];

  if (quickOpenIdx >= filteredQuickItems.length) {
    quickOpenIdx = 0;
  }

  quickOpenResults.innerHTML = "";
  filteredQuickItems.forEach((item, index) => {
    const li = document.createElement("li");
    li.className = `quick-open-item${index === quickOpenIdx ? " selected" : ""}`;
    li.setAttribute("role", "option");
    li.innerHTML = `
      <span class="file-num">${item.id}</span>
      <span class="py-badge">PY</span>
      <div class="quick-open-item-main">
        <div class="quick-open-item-name">${item.filename}</div>
        <div class="quick-open-item-meta">${item.topic} · ${item.code.split("\n").length} lines</div>
      </div>
    `;
    li.addEventListener("click", () => {
      selectPractical(item.id);
      quickOpenDialog.close();
    });
    quickOpenResults.appendChild(li);
  });
}

function openQuickOpen() {
  quickOpenInput.value = "";
  quickOpenIdx = 0;
  renderQuickOpen();
  quickOpenDialog.showModal();
  quickOpenInput.focus();
}

// Terminal & Fullscreen
function isTerminalOpen() {
  return !terminalPanelEl.hidden;
}

function setTerminalOpen(open, focusInput = true) {
  terminalPanelEl.hidden = !open;
  terminalToggleBtn.setAttribute("aria-pressed", String(open));
  if (!open && termMaximized) {
    setTerminalMaximized(false);
  }
  if (open) {
    if (!terminalOutputEl.hasChildNodes()) {
      appendTerminalEntry("", "Windows PowerShell (Instant Local Shell) — type 'help' or press F5 to run active file.", "term-out-meta");
    }
    if (focusInput) {
      terminalInputEl.focus();
    }
    terminalBodyEl.scrollTop = terminalBodyEl.scrollHeight;
  }
}

function toggleTerminal() {
  setTerminalOpen(!isTerminalOpen());
}

function setTerminalMaximized(max) {
  termMaximized = max;
  terminalPanelEl.classList.toggle("maximized", max);
  codeViewportEl.classList.toggle("hidden-for-max", max);
  termMaxBtn.setAttribute("aria-pressed", String(max));
}

function appendTerminalEntry(cmd, output, cls = "term-out-ok") {
  const entry = document.createElement("div");
  entry.className = "term-entry";
  if (cmd) {
    const cmdLine = document.createElement("div");
    cmdLine.className = "term-cmd-echo";
    cmdLine.innerHTML = `<span class="term-prompt">PS C:\\NLP\\codes&gt;</span> ${escapeHtml(cmd)}`;
    entry.appendChild(cmdLine);
  }
  if (output) {
    const outEl = document.createElement("div");
    outEl.className = cls;
    outEl.textContent = output;
    entry.appendChild(outEl);
  }
  terminalOutputEl.appendChild(entry);
  terminalBodyEl.scrollTop = terminalBodyEl.scrollHeight;
}

function runPracticalInTerminal(id = activeId) {
  const item = getPractical(id);
  setTerminalOpen(true, false);
  const t0 = performance.now();
  const out = OUTPUTS[item.id] || "";
  const dt = Math.max(0.01, performance.now() - t0).toFixed(2);
  appendTerminalEntry(`python ${item.filename}`, `${out}\n\n[Done in ${dt} ms]`);
}

function resolvePracticalByArg(arg) {
  const clean = arg.trim().toLowerCase();
  if (!clean) return getPractical(activeId);
  const num = Number(clean);
  if (num >= 1 && num <= PRACTICALS.length) return getPractical(num);
  return PRACTICALS.find(
    (p) => p.filename.toLowerCase() === clean || p.filename.toLowerCase().includes(clean)
  );
}

function handleTerminalCommand(raw) {
  const cmd = raw.trim();
  if (!cmd) return;
  cmdHistory.unshift(cmd);
  cmdHistoryIdx = -1;

  const lower = cmd.toLowerCase();
  const parts = cmd.split(/\s+/);
  const bin = parts[0].toLowerCase();
  const arg = parts.slice(1).join(" ");

  if (lower === "cls" || lower === "clear") {
    terminalOutputEl.innerHTML = "";
    return;
  }

  if (lower === "exit" || lower === "quit") {
    setTerminalOpen(false, false);
    return;
  }

  if (lower === "dir" || lower === "ls") {
    const listing = PRACTICALS.map(
      (p) => `${String(p.code.length).padStart(6, " ")} B   ${p.filename}   (${p.topic})`
    ).join("\n");
    appendTerminalEntry(cmd, `    Directory: C:\\NLP\\codes\n\n${listing}`);
    return;
  }

  if (lower === "help" || lower === "?") {
    appendTerminalEntry(
      cmd,
      [
        "Available commands (all instant < 1 ms):",
        "  python <file|1-9>   Run a practical (or 'run' for active file)",
        "  open <1-9|name>     Open practical in editor",
        "  copy [1-9|name]     Copy practical code to clipboard",
        "  dir / ls            List all files in C:\\NLP\\codes",
        "  cls / clear         Clear terminal output",
        "  fs / fullscreen     Toggle browser full screen (F11)",
        "  exit                Close terminal panel (Ctrl+`)",
      ].join("\n"),
      "term-out-meta"
    );
    return;
  }

  if (bin === "run" || bin === "python" || bin === "py" || bin === "python3") {
    const target = resolvePracticalByArg(arg);
    if (!target) {
      appendTerminalEntry(cmd, `python: can't open file '${arg}': [Errno 2] No such file`, "term-out-err");
      return;
    }
    if (target.id !== activeId) selectPractical(target.id);
    const t0 = performance.now();
    const out = OUTPUTS[target.id] || "";
    const dt = Math.max(0.01, performance.now() - t0).toFixed(2);
    appendTerminalEntry(cmd, `${out}\n\n[Done in ${dt} ms]`);
    return;
  }

  if (bin === "open" || /^[1-9]$/.test(lower)) {
    const target = resolvePracticalByArg(bin === "open" ? arg : lower);
    if (!target) {
      appendTerminalEntry(cmd, `open: practical '${arg}' not found`, "term-out-err");
      return;
    }
    selectPractical(target.id);
    appendTerminalEntry(cmd, `Opened ${target.filename}`, "term-out-meta");
    return;
  }

  if (bin === "copy") {
    const target = resolvePracticalByArg(arg);
    if (!target) {
      appendTerminalEntry(cmd, `copy: practical '${arg}' not found`, "term-out-err");
      return;
    }
    copyCode(target.id);
    appendTerminalEntry(cmd, `Copied ${target.filename} to clipboard.`, "term-out-meta");
    return;
  }

  if (lower === "fs" || lower === "fullscreen") {
    toggleFullscreen();
    appendTerminalEntry(cmd, "Toggled full screen.", "term-out-meta");
    return;
  }

  appendTerminalEntry(
    cmd,
    `'${parts[0]}' is not recognized. Type 'help' for available commands.`,
    "term-out-err"
  );
}

async function toggleFullscreen() {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    showToast("Fullscreen blocked by browser");
  }
}

function syncFullscreenUI() {
  const isFs = Boolean(document.fullscreenElement);
  fullscreenBtn.setAttribute("aria-pressed", String(isFs));
  fullscreenBtnText.textContent = isFs ? "Exit Full Screen" : "Full Screen";
}

// Event Listeners
copyBtn.addEventListener("click", () => copyCode(activeId, copyBtn));
downloadBtn.addEventListener("click", downloadActive);
runBtn.addEventListener("click", () => runPracticalInTerminal(activeId));
wrapToggleBtn.addEventListener("click", () => {
  const isWrapped = codeViewportEl.classList.toggle("wrap-enabled");
  wrapToggleBtn.setAttribute("aria-pressed", String(isWrapped));
});

terminalToggleBtn.addEventListener("click", toggleTerminal);
termRunBtn.addEventListener("click", () => runPracticalInTerminal(activeId));
termClearBtn.addEventListener("click", () => {
  terminalOutputEl.innerHTML = "";
  terminalInputEl.focus();
});
termCopyBtn.addEventListener("click", async () => {
  const text = terminalOutputEl.innerText.trim();
  if (!text) return;
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied terminal output");
  } catch {
    showToast("Copy failed");
  }
});
termMaxBtn.addEventListener("click", () => setTerminalMaximized(!termMaximized));
termCloseBtn.addEventListener("click", () => setTerminalOpen(false, false));
fullscreenBtn.addEventListener("click", toggleFullscreen);
document.addEventListener("fullscreenchange", syncFullscreenUI);

terminalFormEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const val = terminalInputEl.value;
  terminalInputEl.value = "";
  handleTerminalCommand(val);
});

terminalInputEl.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp") {
    e.preventDefault();
    if (cmdHistoryIdx + 1 < cmdHistory.length) {
      cmdHistoryIdx++;
      terminalInputEl.value = cmdHistory[cmdHistoryIdx];
    }
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (cmdHistoryIdx > 0) {
      cmdHistoryIdx--;
      terminalInputEl.value = cmdHistory[cmdHistoryIdx];
    } else {
      cmdHistoryIdx = -1;
      terminalInputEl.value = "";
    }
  }
});

terminalBodyEl.addEventListener("click", () => {
  if (!window.getSelection()?.toString()) {
    terminalInputEl.focus();
  }
});

// Drag-resize terminal panel
terminalResizerEl.addEventListener("mousedown", (e) => {
  e.preventDefault();
  const startY = e.clientY;
  const startH = terminalPanelEl.getBoundingClientRect().height;
  const onMove = (ev) => {
    const nextH = Math.max(120, Math.min(window.innerHeight * 0.75, startH + (startY - ev.clientY)));
    terminalPanelEl.style.height = `${nextH}px`;
  };
  const onUp = () => {
    window.removeEventListener("mousemove", onMove);
    window.removeEventListener("mouseup", onUp);
  };
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
});

sidebarFilterEl.addEventListener("input", renderSidebar);
document.getElementById("sidebarToggleBtn").addEventListener("click", toggleSidebar);
document.getElementById("activityExplorerBtn").addEventListener("click", toggleSidebar);
document.getElementById("activitySearchBtn").addEventListener("click", openQuickOpen);
document.getElementById("quickOpenBtn").addEventListener("click", openQuickOpen);
sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false));

quickOpenInput.addEventListener("input", () => {
  quickOpenIdx = 0;
  renderQuickOpen();
});

quickOpenInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (filteredQuickItems.length) {
      quickOpenIdx = (quickOpenIdx + 1) % filteredQuickItems.length;
      renderQuickOpen();
    }
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (filteredQuickItems.length) {
      quickOpenIdx = (quickOpenIdx - 1 + filteredQuickItems.length) % filteredQuickItems.length;
      renderQuickOpen();
    }
  } else if (e.key === "Enter") {
    e.preventDefault();
    const chosen = filteredQuickItems[quickOpenIdx];
    if (chosen) {
      selectPractical(chosen.id);
      quickOpenDialog.close();
    }
  }
});

quickOpenDialog.addEventListener("click", (e) => {
  if (e.target === quickOpenDialog) {
    quickOpenDialog.close();
  }
});

// Global Keyboard Shortcuts for millisecond access
document.addEventListener("keydown", (e) => {
  const inInput =
    document.activeElement &&
    (document.activeElement.tagName === "INPUT" ||
      document.activeElement.tagName === "TEXTAREA");

  if ((e.ctrlKey || e.metaKey) && e.key === "`") {
    e.preventDefault();
    toggleTerminal();
    return;
  }

  if (e.key === "F5") {
    e.preventDefault();
    runPracticalInTerminal(activeId);
    return;
  }

  if (e.key === "F11") {
    e.preventDefault();
    toggleFullscreen();
    return;
  }

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "p") {
    e.preventDefault();
    openQuickOpen();
    return;
  }

  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
    e.preventDefault();
    toggleSidebar();
    return;
  }

  if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "c") {
    e.preventDefault();
    copyCode(activeId, copyBtn);
    return;
  }

  if (e.altKey && e.key.toLowerCase() === "z") {
    e.preventDefault();
    wrapToggleBtn.click();
    return;
  }

  if (quickOpenDialog.open || inInput) return;

  if (e.key === "/") {
    e.preventDefault();
    openQuickOpen();
    return;
  }

  if (e.key.toLowerCase() === "c" && !e.ctrlKey && !e.metaKey) {
    const selection = window.getSelection()?.toString();
    if (!selection) {
      e.preventDefault();
      copyCode(activeId, copyBtn);
    }
    return;
  }

  if (/^[1-9]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const id = Number(e.key);
    if (id <= PRACTICALS.length) {
      e.preventDefault();
      selectPractical(id);
    }
    return;
  }

  if (e.key === "ArrowDown" && e.altKey) {
    e.preventDefault();
    const next = activeId < PRACTICALS.length ? activeId + 1 : 1;
    selectPractical(next);
  } else if (e.key === "ArrowUp" && e.altKey) {
    e.preventDefault();
    const prev = activeId > 1 ? activeId - 1 : PRACTICALS.length;
    selectPractical(prev);
  }
});

// Initialize from URL hash if present
function init() {
  if (window.innerWidth <= 780) {
    sidebarEl.classList.add("collapsed");
  }
  const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
  const matched = PRACTICALS.find(
    (p) => p.filename === hash || String(p.id) === hash
  );
  selectPractical(matched ? matched.id : 1, Boolean(matched));
}

init();
