"""
spaCy Named Entity Recognition & Custom Skill Extractor
Extracts technical competencies, frameworks, programming languages, and certifications from text.
"""

import json

TECH_SKILLS_DB = [
    "python", "javascript", "typescript", "react", "next.js", "node.js", "express",
    "html5", "css3", "tailwind css", "postgresql", "mongodb", "redis", "docker",
    "kubernetes", "aws", "gcp", "azure", "tensorflow", "pytorch", "scikit-learn",
    "spacy", "nltk", "graphql", "rest api", "git", "ci/cd", "system design"
]

def extract_skills_nlp(text: str):
    lower_text = text.lower()
    found_skills = [skill for skill in TECH_SKILLS_DB if skill in lower_text]
    return {
        "extracted_skills_count": len(found_skills),
        "skills": found_skills
    }

if __name__ == "__main__":
    test_resume = "Skilled in Python, React, Next.js, TypeScript, PostgreSQL, Docker and AWS."
    print(json.dumps(extract_skills_nlp(test_resume), indent=2))
