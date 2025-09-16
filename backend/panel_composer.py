def create_panels(summary):
    sentences = summary.split('. ')
    return [{"panel": i+1, "text": s.strip()} for i, s in enumerate(sentences) if s]