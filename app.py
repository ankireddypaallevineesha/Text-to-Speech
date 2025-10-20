from flask import Flask, request, render_template, send_file
from gtts import gTTS
import pdfplumber
import os
import tempfile

# Create Flask app instance
app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/speak', methods=['POST'])
def speak():
    text = request.form.get('text', '')

    # Handle file uploads
    if 'file' in request.files and request.files['file'].filename != '':
        uploaded_file = request.files['file']

        try:
            # Handle text files
            if uploaded_file.filename.endswith('.txt'):
                text = uploaded_file.read().decode('utf-8')

            # Handle PDF files
            elif uploaded_file.filename.endswith('.pdf'):
                with pdfplumber.open(uploaded_file) as pdf:
                    extracted_text = ""
                    for page in pdf.pages:
                        page_text = page.extract_text()
                        if page_text:
                            extracted_text += page_text + "\n"
                    text = extracted_text

        except Exception as e:
            return f"Error processing file: {e}", 400

    if not text.strip():
        return "Please provide text input or upload a valid file.", 400

    temp_file_path = None

    try:
        tts = gTTS(text=text, lang='en')
        with tempfile.NamedTemporaryFile(delete=False, suffix=".mp3") as temp_file:
            temp_file_path = temp_file.name
            tts.save(temp_file_path)

        return send_file(temp_file_path, as_attachment=True)

    except Exception as e:
        return f"Error converting text to speech: {e}", 500

    finally:
        if temp_file_path and os.path.exists(temp_file_path):
            try:
                os.remove(temp_file_path)  # Safely remove after response sent
            except Exception as e:
                print(f"Error removing temp file: {e}")

if __name__ == '__main__':
    app.run(debug=True)