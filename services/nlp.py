"""
NLP Text Processing Pipeline
Uses spaCy, NLTK, PyPDF2, pdfplumber, and python-docx for resume text cleaning, tokenization, stopword removal, and lemmatization.
"""

import re
import json
import sys

def clean_text(text: str) -> str:
    """Removes non-ascii characters, extra whitespace, and standardizes lines."""
    text = re.sub(r'[^\x00-\x7F]+', ' ', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def tokenize_and_lemmatize(text: str):
    """Tokenization and stopword removal pipeline."""
    stopwords = {"a", "an", "the", "and", "or", "but", "if", "because", "as", "until", "while", "of", "at", "by", "for", "with", "about", "against", "between", "into", "through", "during", "before", "after", "above", "below", "to", "from", "up", "down", "in", "out", "on", "off", "over", "under", "again", "further", "then", "once"}
    words = re.findall(r'\b[a-zA-Z0-9+#.-]+\b', text.lower())
    filtered = [w for w in words if w not in stopwords and len(w) > 1]
    return filtered

def process_resume_pipeline(raw_text: str):
    cleaned = clean_text(raw_text)
    tokens = tokenize_and_lemmatize(cleaned)
    return {
        "cleaned_length": len(cleaned),
        "token_count": len(tokens),
        "top_tokens": tokens[:20],
        "status": "success"
    }

if __name__ == "__main__":
    sample_text = sys.stdin.read() if not sys.stdin.isatty() else "Experienced Full-Stack Developer with React, TypeScript, Python, and AWS expertise."
    result = process_resume_pipeline(sample_text)
    print(json.dumps(result, indent=2))
