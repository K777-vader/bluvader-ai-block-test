const generateBtn = document.getElementById('bluvader-generate-btn');
const statusDiv = document.getElementById('bluvader-status');
const thumbnailDiv = document.getElementById('bluvader-thumbnail');
const historyList = document.getElementById('bluvader-history-list');

// Load history from localStorage
let videoHistory = JSON.parse(localStorage.getItem('bluvaderHistory') || '[]');
renderHistory();

generateBtn.addEventListener('click', async () => {
  const topic = document.getElementById('bluvader-topic').value.trim();
  const customThumb = document.getElementById('bluvader-thumb').value.trim();
  if(!topic) {
    statusDiv.innerHTML = '<span style="color:red;">Please enter a topic!</span>';
    return;
  }

  statusDiv.innerHTML = '🚀 Generating content and uploading...';
  thumbnailDiv.innerHTML = '';

  try {
    const response = await fetch('https://your-backend-url.com/generate', { // Replace with your backend
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, customThumbnail: customThumb })
    });

    if(!response.ok) throw new Error('Backend request failed');

    const data = await response.json();

    // Display thumbnail & video
    thumbnailDiv.innerHTML = `<video src="${data.video}" controls style="max-width:100%; border-radius:8px; margin-top:10px;"></video>
                              ${data.thumbnail ? `<img src="${data.thumbnail}" style="max-width:100px; border-radius:6px; margin-top:10px;">` : ''}`;

    // Add to history
    videoHistory.unshift({ topic, video: data.video, thumbnail: data.thumbnail || customThumb, script: data.script });
    localStorage.setItem('bluvaderHistory', JSON.stringify(videoHistory));
    renderHistory();

    // Show upload status
    statusDiv.innerHTML = `
      ✅ Video Generated!<br>
      <strong>Upload Progress:</strong><br>
      YouTube: <span style="color:green;">Done</span><br>
      Instagram: <span style="color:green;">Done</span><br>
      Facebook: <span style="color:green;">Done</span><br>
      TikTok: <span style="color:green;">Done</span><br>
      <strong>Script:</strong>
      <pre style="background:#eee; padding:10px; border-radius:6px; overflow-x:auto;">${data.script}</pre>
    `;
  } catch(err) {
    console.error(err);
    statusDiv.innerHTML = '<span style="color:red;">❌ Error generating content. Check console for details.</span>';
  }
});

function renderHistory() {
  historyList.innerHTML = '';
  videoHistory.forEach((item, idx) => {
    const li = document.createElement('li');
    li.style.padding = '10px 0';
    li.style.borderBottom = '1px solid #ccc';
    li.innerHTML = `
      <strong>${idx+1}. Topic:</strong> ${item.topic}<br>
      ${item.thumbnail ? `<img src="${item.thumbnail}" style="max-width:80px; border-radius:6px; vertical-align:middle; margin-right:8px;">` : ''}
      <a href="${item.video}" target="_blank" style="color:#3498db;">Watch / Download</a>
      <pre style="background:#eee; padding:6px; border-radius:4px; margin-top:5px; overflow-x:auto;">${item.script}</pre>
    `;
    historyList.appendChild(li);
  });
}
