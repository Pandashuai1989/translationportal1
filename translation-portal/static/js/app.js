// Tab switching functionality
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all tabs
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked tab
        btn.classList.add('active');
        const tabId = btn.dataset.tab + '-tab';
        document.getElementById(tabId).classList.add('active');
    });
});

// File upload handling
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const fileList = document.getElementById('file-list');
let uploadedFiles = [];

dropZone.addEventListener('click', () => fileInput.click());

dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

function handleFiles(files) {
    Array.from(files).forEach(file => {
        if (!uploadedFiles.find(f => f.name === file.name)) {
            uploadedFiles.push(file);
            addFileToList(file);
        }
    });
}

function addFileToList(file) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <span>📄 ${file.name} (${formatFileSize(file.size)})</span>
        <span class="remove-file" onclick="removeFile('${file.name}')">✕</span>
    `;
    fileList.appendChild(fileItem);
}

function removeFile(filename) {
    uploadedFiles = uploadedFiles.filter(f => f.name !== filename);
    const fileItems = fileList.querySelectorAll('.file-item');
    fileItems.forEach(item => {
        if (item.textContent.includes(filename)) {
            item.remove();
        }
    });
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Drawing canvas functionality
const canvas = document.getElementById('drawing-canvas');
const ctx = canvas.getContext('2d');
let isDrawing = false;
let savedDrawings = [];

ctx.lineWidth = 3;
ctx.lineCap = 'round';
ctx.strokeStyle = '#000000';

// Mouse events
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseout', stopDrawing);

// Touch events for mobile
canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousedown', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
});

canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    const mouseEvent = new MouseEvent('mousemove', {
        clientX: touch.clientX,
        clientY: touch.clientY
    });
    canvas.dispatchEvent(mouseEvent);
});

canvas.addEventListener('touchend', () => {
    const mouseEvent = new MouseEvent('mouseup', {});
    canvas.dispatchEvent(mouseEvent);
});

function startDrawing(e) {
    isDrawing = true;
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
}

function draw(e) {
    if (!isDrawing) return;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
}

function stopDrawing() {
    isDrawing = false;
    ctx.closePath();
}

// Canvas tools
document.getElementById('clear-canvas').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

document.getElementById('color-picker').addEventListener('change', (e) => {
    ctx.strokeStyle = e.target.value;
});

document.getElementById('brush-size').addEventListener('change', (e) => {
    ctx.lineWidth = e.target.value;
});

document.getElementById('save-drawing').addEventListener('click', () => {
    const imageData = canvas.toDataURL('image/png');
    savedDrawings.push(imageData);
    alert('Drawing saved! It will be included in the translation context.');
});

// Translation functionality
document.getElementById('translate-btn').addEventListener('click', async () => {
    const sourceText = document.getElementById('source-text').value;
    const targetLanguage = document.getElementById('target-language').value;
    const contextPrompts = document.getElementById('context-prompts').value;
    
    // Validate input
    if (!sourceText && uploadedFiles.length === 0 && savedDrawings.length === 0) {
        alert('Please provide text, upload files, or create a drawing to translate.');
        return;
    }
    
    // Show loading overlay
    document.getElementById('loading-overlay').style.display = 'flex';
    
    // Prepare form data
    const formData = new FormData();
    formData.append('source_text', sourceText);
    formData.append('target_language', targetLanguage);
    formData.append('context_prompts', contextPrompts);
    
    // Add files
    uploadedFiles.forEach(file => {
        formData.append('files', file);
    });
    
    // Add drawings
    savedDrawings.forEach((drawing, index) => {
        formData.append('image_data', drawing);
        formData.append('drawing_name', `sketch_${index}.png`);
    });
    
    try {
        const response = await fetch('/translate', {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            displayResults(result.translation, result.target_language);
        } else {
            alert('Translation failed: ' + result.error);
        }
    } catch (error) {
        alert('Error: ' + error.message);
    } finally {
        // Hide loading overlay
        document.getElementById('loading-overlay').style.display = 'none';
    }
});

function displayResults(translation, targetLanguage) {
    const resultsSection = document.getElementById('results-section');
    const resultLanguage = document.getElementById('result-language');
    const confidenceScore = document.getElementById('confidence-score');
    const originalTextDisplay = document.getElementById('original-text-display');
    const translatedTextDisplay = document.getElementById('translated-text-display');
    const resultNotes = document.getElementById('result-notes');
    const filesAnalyzed = document.getElementById('files-analyzed');
    
    // Populate results
    resultLanguage.textContent = `Translation to ${targetLanguage}`;
    confidenceScore.textContent = `${Math.round(translation.confidence_score * 100)}% Confidence`;
    originalTextDisplay.textContent = translation.original_text || 'No text provided';
    translatedTextDisplay.textContent = translation.translated_text;
    resultNotes.textContent = translation.notes;
    
    // Display analyzed files
    filesAnalyzed.innerHTML = '';
    if (translation.files_analyzed && translation.files_analyzed.length > 0) {
        translation.files_analyzed.forEach(filename => {
            const tag = document.createElement('span');
            tag.className = 'file-tag';
            tag.textContent = `📄 ${filename}`;
            filesAnalyzed.appendChild(tag);
        });
    }
    
    // Show results section
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Auto-save drawing state (optional enhancement)
setInterval(() => {
    if (savedDrawings.length > 0) {
        localStorage.setItem('savedDrawings', JSON.stringify(savedDrawings));
    }
}, 5000);

// Load saved drawings on page load (optional enhancement)
window.addEventListener('load', () => {
    const saved = localStorage.getItem('savedDrawings');
    if (saved) {
        savedDrawings = JSON.parse(saved);
        console.log('Loaded saved drawings:', savedDrawings.length);
    }
});
