import requests
import base64
import os

API_KEY = "sk_fh3k3uri_4Smlkzms2n9ro5dekANCVIql"
URL = "https://api.sarvam.ai/text-to-speech"

script = """
Facing sudden career roadblocks or mental anxiety? It could be Saturn's Sade Sati! When Shani transits the 12th, 1st, and 2nd house from your Moon, it brings intense life lessons and tests. But remember, Sade Sati builds solid long-term success. Are you under Sade Sati? Comment 'SHANI' to find out!
"""

payload = {
    "text": script.strip(),
    "speaker": "shubh",
    "model": "bulbul:v3",
    "target_language_code": "en-IN",
    "pace": 1.05,
    "sample_rate": 24000
}

headers = {
    "api-subscription-key": API_KEY,
    "Content-Type": "application/json"
}

response = requests.post(URL, json=payload, headers=headers)

if response.status_code == 200:
    data = response.json()
    audio_content = base64.b64decode(data['audios'][0])
    
    output_path = os.path.join(os.path.dirname(__file__), "public/audio/sade-sati.wav")
    with open(output_path, "wb") as f:
        f.write(audio_content)
        
    print(f"Success! Saved to: {output_path}")
else:
    print(f"Error {response.status_code}: {response.text}")
