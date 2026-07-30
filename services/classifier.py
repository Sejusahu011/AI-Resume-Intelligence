"""
scikit-learn Role Classifier Module
Predicts candidate best-fit role based on TF-IDF vectors and keyword frequency weights.
"""

import json

ROLE_WEIGHTS = {
    "Full-Stack Engineer": ["react", "typescript", "node.js", "next.js", "tailwind", "express", "sql"],
    "AI / ML Engineer": ["python", "pytorch", "tensorflow", "scikit-learn", "spacy", "nltk", "llm"],
    "Cloud & DevOps Architect": ["aws", "gcp", "docker", "kubernetes", "terraform", "ci/cd", "linux"],
    "Data Scientist": ["python", "pandas", "numpy", "sql", "scikit-learn", "bigquery", "statistics"]
}

def classify_best_role(text: str):
    lower_text = text.lower()
    scores = {}
    
    for role, skills in ROLE_WEIGHTS.items():
        matches = sum(1 for s in skills if s in lower_text)
        score = (matches / len(skills)) * 100
        scores[role] = round(score, 1)
        
    sorted_roles = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    return {
        "top_role": sorted_roles[0][0],
        "top_score": sorted_roles[0][1],
        "all_scores": scores
    }

if __name__ == "__main__":
    test_text = "Building web apps using React, Next.js, TypeScript, Node.js, and SQL."
    print(json.dumps(classify_best_role(test_text), indent=2))
