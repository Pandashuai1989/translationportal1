from flask import Flask, render_template, request, jsonify, send_from_directory
import os
import base64
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

ALLOWED_EXTENSIONS = {'txt', 'pdf', 'docx', 'png', 'jpg', 'jpeg', 'gif'}

SUPPORTED_LANGUAGES = {
    'zh-CN': 'Chinese (Simplified)',
    'en-US': 'English (US)',
    'zh-TW': 'Chinese (Traditional)',
    'th-TH': 'Thai',
    'vi-VN': 'Vietnamese',
    'ko-KR': 'Korean',
    'id-ID': 'Indonesian',
    'ms-MY': 'Malay',
    'hi-IN': 'Hindi',
    'es-ES': 'Spanish (Spain)',
    'pt-BR': 'Portuguese (Brazil)',
    'de-DE': 'German',
    'pl-PL': 'Polish',
    'it-IT': 'Italian',
    'pt-PT': 'Portuguese (Portugal)',
    'ar-AR': 'Arabic',
    'fr-FR': 'French',
    'nl-NL': 'Dutch'
}

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def index():
    return render_template('index.html', languages=SUPPORTED_LANGUAGES)

@app.route('/translate', methods=['POST'])
def translate():
    try:
        # Get form data
        source_text = request.form.get('source_text', '')
        target_language = request.form.get('target_language', 'en-US')
        context_prompts = request.form.get('context_prompts', '')
        
        # Handle file upload
        uploaded_files = []
        if 'files' in request.files:
            files = request.files.getlist('files')
            for file in files:
                if file and file.filename and allowed_file(file.filename):
                    filename = secure_filename(file.filename)
                    filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                    file.save(filepath)
                    uploaded_files.append({
                        'filename': filename,
                        'filepath': filepath,
                        'type': 'file'
                    })
        
        # Handle image data from canvas (drawings)
        image_data = request.form.get('image_data', '')
        if image_data:
            # Save the image data
            if image_data.startswith('data:image'):
                image_data = image_data.split(',')[1]
                filename = 'drawing_' + secure_filename(request.form.get('drawing_name', 'sketch.png'))
                filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                with open(filepath, 'wb') as f:
                    f.write(base64.b64decode(image_data))
                uploaded_files.append({
                    'filename': filename,
                    'filepath': filepath,
                    'type': 'drawing'
                })
        
        # Simulate translation (in production, integrate with actual translation API)
        # This is where you would call Google Translate, DeepL, or other translation services
        # For now, we'll return a mock response
        
        translation_result = simulate_translation(
            source_text=source_text,
            target_language=target_language,
            context=context_prompts,
            files=uploaded_files
        )
        
        return jsonify({
            'success': True,
            'translation': translation_result,
            'target_language': target_language,
            'files_processed': len(uploaded_files)
        })
        
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

def simulate_translation(source_text, target_language, context, files):
    """
    Simulate translation. In production, replace this with actual API calls.
    Supports context-aware translation based on prompts and uploaded content.
    """
    if not source_text and not files:
        return "Please provide text to translate or upload files."
    
    # Mock translation logic
    language_name = SUPPORTED_LANGUAGES.get(target_language, target_language)
    
    result = {
        'original_text': source_text[:500] if source_text else '',
        'translated_text': f"[Translated to {language_name}] {source_text[:500] if source_text else ''}",
        'context_used': context[:200] if context else '',
        'files_analyzed': [f['filename'] for f in files],
        'confidence_score': 0.95,
        'notes': f"Translation completed with context-aware processing for {language_name}"
    }
    
    if context:
        result['notes'] += f"\nContext prompts considered: {len(context)} characters"
    
    if files:
        result['notes'] += f"\n{len(files)} file(s) analyzed for visual/textual context"
    
    return result

@app.route('/uploads/<filename>')
def uploaded_file(filename):
    return send_from_directory(app.config['UPLOAD_FOLDER'], filename)

if __name__ == '__main__':
    os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
    app.run(debug=False, host='0.0.0.0', port=5000)
