/* --- REVEAL LOGIC --- */
let revertTimer;
const barcodeEl = document.getElementById('holoBarcode');

/* --- FIXED REVEAL & REDIRECT LOGIC --- */
function revealIdentity(type) {
    // 1. Reset any existing timer
    clearTimeout(revertTimer);

    // 2. Set "Loading" State
    barcodeEl.classList.add('active');

    // Check if the user clicked the Resume button
    if (type === 'resume') {
        barcodeEl.innerHTML = '<div class="loading-text">/// AUTHORIZING ACCESS...</div>';

        // 3. Wait 1.5 Seconds, then Open Link
        setTimeout(() => {
            const resumeUrl = "https://drive.google.com/drive/folders/1UjKrS5H1SDqm7zFjwv9PqORJMsxOrRae?usp=sharing";

            // Trigger the redirect in a new tab
            window.open(resumeUrl, '_blank');

            // Update display to show success
            barcodeEl.innerHTML = '<div class="loading-text" style="color:#0ff">ACCESS GRANTED ///</div>';

            // Revert to barcode after 3 seconds
            revertTimer = setTimeout(() => {
                barcodeEl.innerHTML = '';
                barcodeEl.classList.remove('active');
            }, 3000);
        }, 1500);

    } else if (type === 'ids') {
        // Handle IDs decryption
        barcodeEl.innerHTML = '<div class="loading-text">/// DECRYPTING IDs...</div>';

        setTimeout(() => {
            barcodeEl.innerHTML = `
                <div class="revealed-content">
                    <a href="#" class="social-icon" title="GitHub">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    </a>
                    <a href="#" class="social-icon" title="LinkedIn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </a>
                    <a href="#" class="social-icon" title="Instagram">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    </a>
                </div>
            `;

            revertTimer = setTimeout(() => {
                barcodeEl.innerHTML = '';
                barcodeEl.classList.remove('active');
            }, 5000);
        }, 1500);
    }
}


/* --- IMPROVED CUBE CURSOR LOGIC --- */
const cursor = document.getElementById('custom-cursor');

window.addEventListener('mousemove', (e) => {
    // Show the cube as soon as movement is detected
    if (cursor.style.display !== 'block') {
        cursor.style.display = 'block';
    }

    const x = e.clientX - 10;
    const y = e.clientY - 10;
    
    // Use translate3d for hardware acceleration (smoother movement)
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
});

// Hide the cube if the mouse leaves the browser window
document.addEventListener('mouseleave', () => {
    cursor.style.display = 'none';
});

// Re-show when it enters
document.addEventListener('mouseenter', () => {
    cursor.style.display = 'block';
});


const scanLine = document.querySelector('.scan-line');

function jitterLaser() {
    if (scanLine) {
        // Randomly shift height slightly to simulate interference
        const jitter = (Math.random() * 2) - 1; 
        scanLine.style.transform = `translateY(${jitter}px)`;
    }
    requestAnimationFrame(jitterLaser);
}
jitterLaser();

/* --- 1. HOLOGRAPHIC TILT EFFECT --- */
const card = document.getElementById('holoCard');
const holo = card.querySelector('.holo-card');

card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation based on cursor position
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg tilt
    const rotateY = ((x - centerX) / centerX) * 15;

    // Apply transform
    holo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
});

card.addEventListener('mouseleave', () => {
    // Reset position
    holo.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
});



/* --- 2. CUBE LOGIC (Unchanged) --- */
const scene = new THREE.Scene();


const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
// From (5, 5, 5) to (5, 6.5, 5) 
// The 6.5 lifts the "eyes" of the user, making the cube appear lower.
camera.position.set(5.2, 6.5 , 5.2);

// CRITICAL: You must tell the camera to keep looking at the center
camera.lookAt(0, 0, 0);

// --- UPDATED RENDERER SETUP ---
const renderer = new THREE.WebGLRenderer({ 
    antialias: true, 
    alpha: true,                 // Required for transparent background
    premultipliedAlpha: false    // Prevents the cube from "vanishing" over the GIF
});

renderer.setSize(window.innerWidth, window.innerHeight);

// Set clear alpha to 0 so the GIF shows through the "air" of the 3D scene
renderer.setClearColor(0x000000, 0); 

// Standard pixel ratio for sharpness
renderer.setPixelRatio(window.devicePixelRatio);

// Attach to your container
document.getElementById('canvas-container').appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
scene.add(ambientLight);
const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
keyLight.position.set(5, 5, 5);
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0xffffff, 1.0);
fillLight.position.set(-4, 0, -4);
scene.add(fillLight);
const bottomLight = new THREE.DirectionalLight(0xffffff, 0.8);
bottomLight.position.set(0, -10, 0);
scene.add(bottomLight);


fillLight.intensity = 2.0; // Increase from 1.0 to 2.0


/* --- OPTIMIZED MOTION SENSITIVITY --- */
const controls = new THREE.OrbitControls(camera, renderer.domElement);

// 1. Enable Damping for that "Gliding" feel
controls.enableDamping = true;

// 2. Adjust Damping Factor (Lower = More Gliding/Slippery)
// Changed from 0.05 to 0.08 for a snappier yet smooth stop
controls.dampingFactor = 0.08;

// 3. Increase Rotation Speed
// This makes the cube react more to smaller mouse movements
controls.rotateSpeed = 1.7;

// 4. Interaction Constraints
controls.enablePan = false;
controls.minDistance = 5;
controls.maxDistance = 15;

// Maintain the focus on the right side of the screen
controls.target.set(2, 0, 0);


// Textures
// --- CYBERPUNK GLASS TEXTURE GENERATOR ---
function createTextTexture(text) {
    const canvas = document.createElement('canvas');
    const size = 1024;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // 1. CLEAR BACKGROUND (Allows for transparency)
    ctx.clearRect(0, 0, size, size);

    // 2. SEMI-TRANSPARENT FACE FILL (#0ff with low alpha)
    ctx.fillStyle = 'rgba(0, 255, 255, 0.15)';
    ctx.fillRect(0, 0, size, size);

    // 3. GLOWING BORDER (#0ff)
    ctx.strokeStyle = '#0ff';
    ctx.lineWidth = size * 0.05;
    ctx.strokeRect(0, 0, size, size);

    // 4. WHITE TEXT (As requested)
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let fontSize = size * 0.25;
    ctx.font = `900 ${fontSize}px 'Rajdhani', sans-serif`;

    const maxTextWidth = size * 0.85;
    let textWidth = ctx.measureText(text).width;
    while (textWidth > maxTextWidth && fontSize > 50) {
        fontSize -= 10;
        ctx.font = `900 ${fontSize}px 'Rajdhani', sans-serif`;
        textWidth = ctx.measureText(text).width;
    }

    ctx.translate(size / 2, size / 2);
    ctx.fillText(text, 0, 0);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // 5. TRANSPARENT "HIGH-GLOSS" MATERIAL LOGIC
    return new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        opacity: 1,
        roughness: 1,
        metalness: 0.4,
        emissive: new THREE.Color('#0ff'),
        emissiveIntensity: 0.2,
        envMapIntensity: 2.8,
        premultipliedAlpha: false, // Matches renderer to prevent disappearing
        side: THREE.DoubleSide
    });
}

// All sides now use the same Cyan #0ff base
const materials = [
    createTextTexture('ABOUT'),
    createTextTexture('HOME'),
    createTextTexture('EXP'),
    createTextTexture('CONTACT'),
    createTextTexture('PROJECTS'),
    createTextTexture('SKILLS')
];

// Inner Material updated to look like the "Core" of the machine
const blackMat = new THREE.MeshStandardMaterial({
    color: 0x00ffff,
    transparent: true,
    opacity: 0.6, // Very faint inner structure
    roughness: 0,
    metalness: 1
});
const cubies = [];
const geometry = new THREE.BoxGeometry(0.98, 0.98, 0.98);
const cubeGroup = new THREE.Group();
cubeGroup.position.set(2, 0, 0);
scene.add(cubeGroup);

for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
            const cubeMats = materials.map((mat, index) => {
                if (index === 0 && x === 1) return mat;
                if (index === 1 && x === -1) return mat;
                if (index === 2 && y === 1) return mat;
                if (index === 3 && y === -1) return mat;
                if (index === 4 && z === 1) return mat;
                if (index === 5 && z === -1) return mat;
                return blackMat;
            });
            const cube = new THREE.Mesh(geometry, cubeMats);
            cube.position.set(x, y, z);
            cube.userData = { initialPos: { x, y, z } };
            cubeGroup.add(cube);
            cubies.push(cube);
        }
    }
}


// Interaction
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
window.addEventListener('dblclick', onMouseClick);

function onMouseClick(event) {
    if (isPageOpen) return;
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(cubies);

    if (intersects.length > 0) {
        const normal = intersects[0].face.normal;
        let pageId = null;
        if (normal.x > 0.9) pageId = 'page-about';
        else if (normal.x < -0.9) pageId = 'page-home';
        else if (normal.y > 0.9) pageId = 'page-exp';
        else if (normal.y < -0.9) pageId = 'page-contact';
        else if (normal.z > 0.9) pageId = 'page-projects';
        else if (normal.z < -0.9) pageId = 'page-skills';
        if (pageId) openPage(pageId);
    }
}

let isPageOpen = false;
let currentPageId = null;

function openPage(pageId) {
    isPageOpen = true;
    currentPageId = pageId;
    controls.enabled = false;
    playMechanicalSound();
    cubies.forEach(cube => {
        // Inside openPage function in script.js
        let targetX = cube.position.x;
        if (cube.position.x < -0.1) targetX = -5.5; // Pushes pieces further left
        else if (cube.position.x > 0.1) targetX = 6.5; // Pushes pieces further right
        else targetX = (Math.random() > 0.5) ? 6.5 : -5.5;
        gsap.to(cube.position, { x: targetX, duration: 0.8, ease: "back.in(1)" });
        gsap.to(cube.rotation, { y: Math.random() * 0.5, z: Math.random() * 0.5, duration: 1 });
    });
    setTimeout(() => { document.getElementById(pageId).classList.add('active'); }, 400);
}

function closePage() {
    if (!isPageOpen) return;
    document.getElementById(currentPageId).classList.remove('active');
    playMechanicalSound();
    cubies.forEach(cube => {
        gsap.to(cube.position, {
            x: cube.userData.initialPos.x,
            y: cube.userData.initialPos.y,
            z: cube.userData.initialPos.z,
            duration: 1.2,
            ease: "elastic.out(1, 0.5)"
        });
        gsap.to(cube.rotation, { x: 0, y: 0, z: 0, duration: 1 });
    });
    setTimeout(() => { isPageOpen = false; controls.enabled = true; }, 1000);
}

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playMechanicalSound() {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(60, t);
    osc.frequency.exponentialRampToValueAtTime(10, t + 0.3);
    gain.gain.setValueAtTime(0.5, t);
    gain.gain.exponentialRampToValueAtTime(0.01, t + 0.3);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(t + 0.3);
    const bufferSize = audioCtx.sampleRate * 0.1;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const noiseGain = audioCtx.createGain();
    noiseGain.gain.setValueAtTime(0.2, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.05);
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1000;
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(audioCtx.destination);
    noise.start();
}

/* --- CONTACT CARD TILT EFFECT (WITH TYPING PAUSE) --- */
const contactCard = document.getElementById('contactCard');
const contactHolo = contactCard.querySelector('.holo-card');
const inputs = contactCard.querySelectorAll('.holo-input');

let isTyping = false;

// Detect when user starts/stops typing
inputs.forEach(input => {
    input.addEventListener('focus', () => {
        isTyping = true;
        // Smoothly reset card position when focusing
        contactHolo.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
    });
    input.addEventListener('blur', () => {
        isTyping = false;
    });
});

contactCard.addEventListener('mousemove', (e) => {
    // If user is typing, STOP the tilt logic
    if (isTyping) return;

    const rect = contactCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -15;
    const rotateY = ((x - centerX) / centerX) * 15;

    contactHolo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
});

contactCard.addEventListener('mouseleave', () => {
    contactHolo.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
});

/* --- FORM SUBMISSION ANIMATION --- */
const contactForm = document.getElementById('contact-form');
const contactBarcode = document.getElementById('contactBarcode');

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault(); 
    
    // --- THE FIX: Define originalContent here ---
    const originalContent = contactBarcode.innerHTML;
    
    // Trigger Loading UI
    contactBarcode.classList.add('active');
    contactBarcode.innerHTML = '<div class="loading-text">/// UPLOADING TRANSMISSION...</div>';

    const data = new FormData(event.target);
    
    fetch(event.target.action, {
        method: contactForm.method,
        body: data,
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            // SUCCESS UI
            contactBarcode.innerHTML = '<div class="loading-text" style="color:#22FF1F">DATA_SENT /// LINK_SECURED</div>';
            contactForm.reset(); 

            setTimeout(() => {
                contactBarcode.innerHTML = originalContent; // Now it knows what this is!
                contactBarcode.classList.remove('active');
            }, 4000);
        } else {
            // ERROR UI
            contactBarcode.innerHTML = '<div class="loading-text" style="color:#FF3131">ERROR: SIGNAL_LOST</div>';

            setTimeout(() => {
                contactBarcode.innerHTML = originalContent;
                contactBarcode.classList.remove('active');
            }, 3000);
        }
    }).catch(error => {
        // CATCH UI
        contactBarcode.innerHTML = '<div class="loading-text" style="color:#FF3131">CRITICAL_FAILURE: NO_CONNECTION</div>';
        
        setTimeout(() => {
            contactBarcode.innerHTML = originalContent;
            contactBarcode.classList.remove('active');
        }, 3000);
    });
});
function animate() {
    requestAnimationFrame(animate);

    // --- ADD CONTINUOUS ROTATION ---
    // Only rotate if a page isn't currently open to keep the UI stable
    if (!isPageOpen) {
        cubeGroup.rotation.y += 0.007; // Slow horizontal rotation
        cubeGroup.rotation.x += 0.003; // Very slight vertical tilt
    }

    controls.update(); // Required for smooth damping/sensitivity
    renderer.render(scene, camera);
}
animate();

/* --- PLACE AT THE BOTTOM OF script.js --- */
let skillsChart = null; 

function initRadarChart() {
    const ctx = document.getElementById('skillsRadar').getContext('2d');
    if (skillsChart) skillsChart.destroy();

    /* --- UPDATED PROFICIENCY DATA --- */
skillsChart = new Chart(ctx, {
    type: 'radar',
    data: {
        // Labels updated to match your skills
        labels: ['MERN', 'NEXT.JS', 'DSA', 'PYTHON', 'SQL/DBMS', 'GIT/DOCKER', 'HTML/CSS'],
        datasets: [{
            label: 'Proficiency Level',
            // Updated values: [75, 75, 90, 50, 95, 90, 95]
            data: [75, 75, 90, 50, 95, 90, 95], 
            backgroundColor: 'rgba(0, 255, 255, 0.2)',
            borderColor: '#0ff',
            pointBackgroundColor: '#fff',
            pointBorderColor: '#0ff',
            pointHoverBackgroundColor: '#0ff',
            pointHoverBorderColor: '#fff',
            borderWidth: 3
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: { color: 'rgba(0, 255, 255, 0.2)' },               
                 grid: { color: 'rgba(0, 255, 255, 0.2)' },
                 pointLabels: {
                    color: '#fff',
                    font: { 
                        family: 'Rajdhani', 
                        size: 16, // Slightly larger for readability 
                        weight: 'bold' 
                    },
                    // --- THE HIGHLIGHT FEATURE ---
                    backdropColor: 'transparent',
                    padding: 20,
                    // This function runs whenever the chart re-renders
                    callback: function(value) {
                        return value; 
                    }
                },
                ticks: { display: false, stepSize: 20 },
                suggestedMin: 0,
                suggestedMax: 100
            }
        },
        plugins: {
            legend: { display: false }
        },
        animation: {
            duration: 1500,
            easing: 'easeOutQuart'
        }
    }
});
}

// Intercept the original openPage function to trigger the Radar
// Ensure 'openPage' was already defined above in your script
const originalOpenPage = openPage; 
openPage = function(pageId) {
    originalOpenPage(pageId);
    if (pageId === 'page-skills') {
        setTimeout(initRadarChart, 400);
    }
};

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});