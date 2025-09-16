def generate_character_prompt(characters):
    if not characters:
        return "Create a manga-style character with mysterious traits."
    prompts = [f"Design a manga character named {name} with unique traits." for name in characters]
    return prompts