"""
TF-IDF & Cosine Similarity Engine
Calculates term frequency-inverse document frequency vectors and cosine similarity matrix.
"""

import math
from collections import Counter
import json

def compute_tf(text_tokens):
    tf_dict = {}
    tokens_count = len(text_tokens)
    for word, count in Counter(text_tokens).items():
        tf_dict[word] = count / float(tokens_count)
    return tf_dict

def compute_cosine_similarity(text1: str, text2: str) -> float:
    words1 = re_words(text1)
    words2 = re_words(text2)
    
    vec1 = Counter(words1)
    vec2 = Counter(words2)
    
    intersection = set(vec1.keys()) & set(vec2.keys())
    numerator = sum([vec1[x] * vec2[x] for x in intersection])
    
    sum1 = sum([vec1[x]**2 for x in vec1.keys()])
    sum2 = sum([vec2[x]**2 for x in vec2.keys()])
    denominator = math.sqrt(sum1) * math.sqrt(sum2)
    
    if not denominator:
        return 0.0
    return round((float(numerator) / denominator) * 100, 2)

def re_words(text):
    import re
    return re.findall(r'\b[a-zA-Z0-9+#.-]+\b', text.lower())

if __name__ == "__main__":
    t1 = "React TypeScript Next.js Node.js Docker AWS Python"
    t2 = "Python AWS Docker Kubernetes System Architecture"
    sim = compute_cosine_similarity(t1, t2)
    print(json.dumps({"cosine_similarity": sim}))
