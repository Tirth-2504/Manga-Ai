from transformers import pipeline

summarizer = pipeline("summarization")
ner = pipeline("ner", grouped_entities=True)

def parse_story(text):
    summary = summarizer(text, max_length=100, min_length=30, do_sample=False)[0]['summary_text']
    entities = ner(text)
    characters = [e['word'] for e in entities if e['entity_group'] == 'PER']
    return {
        "summary": summary,
        "characters": characters
    }