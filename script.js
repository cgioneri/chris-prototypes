const prototypes = [
  {
    id: 'expert-routes',
    title: 'Expert Event Routes',
    description: 'Optimal, expert-level routes for event configuration within Widget Studio.',
    versions: [
      {
        id: 'v1',
        name: 'Route A (Logic Mode)',
        link: 'javascript:alert("Placeholder for Route A demo");', 
        image: '' 
      },
      {
        id: 'v2',
        name: 'Route B (Contextual)',
        link: 'javascript:alert("Placeholder for Route B demo");',
        image: ''
      }
    ]
  },
  {
    id: 'paradigm-social',
    title: 'Paradigm Social App',
    description: 'A new social media app focused on inspiration, positive experiences, and mental well-being.',
    versions: [
      {
        id: 'v1',
        name: 'Design MVP',
        link: 'javascript:alert("Placeholder for Paradigm Social MVP");',
        image: ''
      }
    ]
  },
  {
    id: 'popup-redesign',
    title: 'Pop-Up Window Redesign',
    description: 'Redesigning a pop-up window to include more context, best practices, and insights.',
    versions: [
      {
        id: 'v1',
        name: 'Option 1',
        link: 'javascript:alert("Placeholder for Option 1");',
        image: ''
      },
      {
        id: 'v2',
        name: 'Option 2',
        link: 'javascript:alert("Placeholder for Option 2");',
        image: ''
      }
    ]
  },
  {
    id: 'japan-pomodoro',
    title: 'Japan Pomodoro Timer',
    description: 'A modern, web-based Pomodoro timer with a Japanese minimalist aesthetic theme.',
    versions: [
      {
        id: 'v1',
        name: 'Production Build',
        link: 'javascript:alert("Placeholder for Pomodoro Timer");',
        image: ''
      }
    ]
  }
];

function renderPortfolio() {
  const grid = document.getElementById('portfolio-grid');
  
  prototypes.forEach((item, index) => {
    // Create Tile element
    const tile = document.createElement('div');
    tile.className = 'tile';
    
    // Set initial active version
    let activeVersion = item.versions[0];
    
    // HTML Structure for Tile
    tile.innerHTML = `
      <div class="tile-image" id="image-${item.id}">
        ${activeVersion.image ? \`<img src="\${activeVersion.image}" alt="\${activeVersion.name}">\` : \`<div class="placeholder"><span style="font-size: 24px;">🖼️</span><span style="margin-top: 8px;">No Preview Available</span></div>\`}
      </div>
      <div class="tile-content">
        <h3 class="tile-title">${item.title}</h3>
        <p class="tile-desc">${item.description}</p>
        
        ${item.versions.length > 1 ? '<div class="tile-versions-label">Versions</div>' : ''}
        <div class="versions-container" id="versions-${item.id}">
          <!-- Pills injected here -->
        </div>
        
        <a href="${activeVersion.link}" class="action-link" id="link-${item.id}" target="_blank">View ${activeVersion.name}</a>
      </div>
    `;
    
    grid.appendChild(tile);
    
    // Handle versions rendering and clicking
    const versionsContainer = tile.querySelector(\`#versions-\${item.id}\`);
    const linkElement = tile.querySelector(\`#link-\${item.id}\`);
    const imageContainer = tile.querySelector(\`#image-\${item.id}\`);
    
    if (item.versions.length > 1 && versionsContainer) {
      item.versions.forEach(version => {
        const btn = document.createElement('button');
        btn.className = \`version-btn \${version.id === activeVersion.id ? 'active' : ''}\`;
        btn.textContent = version.name;
        
        btn.addEventListener('click', () => {
          // Update active state
          versionsContainer.querySelectorAll('.version-btn').forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          
          // Update details
          linkElement.href = version.link;
          linkElement.textContent = \`View \${version.name}\`;
          
          // Update image
          if (version.image) {
            imageContainer.innerHTML = \`<img src="\${version.image}" alt="\${version.name}">\`;
          } else {
            imageContainer.innerHTML = \`<div class="placeholder"><span style="font-size: 24px;">🖼️</span><span style="margin-top: 8px;">No Preview Available</span></div>\`;
          }
        });
        
        versionsContainer.appendChild(btn);
      });
    }
  });
}

// Initialize on DOM Load
document.addEventListener('DOMContentLoaded', renderPortfolio);
