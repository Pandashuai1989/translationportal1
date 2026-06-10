# Context-Aware Translation Portal

A powerful web-based translation tool that supports context-aware translations with multiple input methods including text, file uploads, and visual drawings.

## Features

### 🌍 Multi-Language Support
Supports 18 languages:
- Chinese (Simplified) - zh-CN
- English (US) - en-US
- Chinese (Traditional) - zh-TW
- Thai - th-TH
- Vietnamese - vi-VN
- Korean - ko-KR
- Indonesian - id-ID
- Malay - ms-MY
- Hindi - hi-IN
- Spanish (Spain) - es-ES
- Portuguese (Brazil) - pt-BR
- German - de-DE
- Polish - pl-PL
- Italian - it-IT
- Portuguese (Portugal) - pt-PT
- Arabic - ar-AR
- French - fr-FR
- Dutch - nl-NL

### 📝 Multiple Input Methods
1. **Text Input**: Copy and paste source text directly
2. **File Upload**: Upload documents (TXT, PDF, DOCX) and images (PNG, JPG, GIF)
3. **Visual Drawings**: Create sketches and diagrams on an interactive canvas

### 🎯 Context-Aware Translation
- Provide custom prompts and context instructions
- Specify tone, style, and domain-specific terminology
- Upload reference materials for better translation accuracy
- Include visual drawings to provide additional context

### 🎨 Interactive Drawing Canvas
- Freehand drawing with customizable brush size and color
- Touch support for mobile devices
- Save multiple drawings as context
- Clear and redo functionality

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package manager)

### Setup

1. Navigate to the project directory:
```bash
cd translation-portal
```

2. Install dependencies:
```bash
pip install flask werkzeug
```

3. Run the application:
```bash
python app.py
```

4. Open your browser and navigate to:
```
http://localhost:5000
```

## Usage

### Basic Translation
1. Enter or paste your source text in the text area
2. Select your target language from the dropdown
3. Click "Translate" to get the translation

### Context-Aware Translation
1. Enter your source text
2. Add context prompts in the "Context & Prompts" section:
   - Specify the desired tone (formal, casual, technical)
   - Provide domain-specific terminology
   - Add any special instructions
3. Select target language
4. Click "Translate"

### File-Based Translation
1. Switch to the "File Upload" tab
2. Drag and drop files or click to browse
3. Supported formats: TXT, PDF, DOCX, PNG, JPG, GIF
4. Add context prompts if needed
5. Select target language
6. Click "Translate"

### Visual Context Translation
1. Use the drawing canvas to create visual context
2. Select brush color and size
3. Draw diagrams, sketches, or annotations
4. Click "Save Drawing" to include in translation context
5. Add text and context prompts
6. Select target language
7. Click "Translate"

## Project Structure

```
translation-portal/
├── app.py                 # Flask backend application
├── templates/
│   └── index.html        # Main HTML template
├── static/
│   ├── css/
│   │   └── style.css     # Stylesheet
│   ├── js/
│   │   └── app.js        # Frontend JavaScript
│   └── uploads/          # Uploaded files storage
└── README.md             # This file
```

## API Integration

The current implementation includes a mock translation function (`simulate_translation`). To integrate with real translation services:

1. **Google Translate API**:
   - Install: `pip install google-cloud-translate`
   - Update the `simulate_translation` function in `app.py`

2. **DeepL API**:
   - Install: `pip install deepl`
   - Configure API key and update translation logic

3. **Azure Translator**:
   - Install: `pip install azure-ai-translation-text`
   - Configure credentials and endpoint

4. **AWS Translate**:
   - Install: `pip install boto3`
   - Configure AWS credentials and region

## Configuration

Edit `app.py` to customize:
- Maximum file upload size (default: 16MB)
- Allowed file extensions
- Supported languages
- Server host and port

## Security Considerations

- File uploads are validated for allowed extensions
- Filenames are sanitized using `secure_filename`
- Maximum content length is enforced
- In production, add authentication and rate limiting

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers with touch support

## License

MIT License - Feel free to use and modify for your projects.

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.
