import requests
import base64
import os

API_KEY = "sk_fh3k3uri_4Smlkzms2n9ro5dekANCVIql"
URL = "https://api.sarvam.ai/text-to-speech"

script = """
Do you have the royal yoga that guarantees wealth, respect, and wisdom? It's called Gajakesari Yoga! 
When Jupiter sits in the 1st, 4th, 7th, or 10th house from your Moon, it creates this powerful combination. 
It gives you sharp intelligence, leadership, and lasting prosperity! 
Do you have Gajakesari Yoga in your chart? Comment 'GURU' to find out!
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
    
    output_path = os.path.join(os.path.dirname(__file__), "public/audio/gajakesari.wav")
    with open(output_path, "wb") as f:
        f.write(audio_content)
        
    print(f"Success! Saved to: {output_path}")
else:
    print(f"Error {response.status_code}: {response.text}")
