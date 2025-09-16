from flask import Flask, request, jsonify
from story_parser import parse_story
from panel_composer import create_panels
from character_generator import generate_character_prompt

app = Flask(__name__)

@app.route('/api/generate', methods=['POST'])
def generate_manga():
    story = request.json.get('story', '')
    parsed = parse_story(story)
    panels = create_panels(parsed['summary'])
    character_prompt = generate_character_prompt(parsed['characters'])
    return jsonify({
        "summary": parsed['summary'],
        "characters": parsed['characters'],
        "panels": panels,
        "character_prompt": character_prompt
    })

if __name__ == '__main__':
    app.run(debug=True)