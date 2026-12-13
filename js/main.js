/**
 * MD. MASUD RANA ANIK - ENTERPRISE IT OFFICER PORTFOLIO
 * Main Interactive Engine & NetShell CLI
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticlesCanvas();
    initTypingEffect();
    initNetShellTerminal();
    initTopologyInspector();
    initStatsCounter();
    initPhotoSwitcher();
    initExecutiveGallery();
});

/* ==========================================================================
   1. Interactive High-Tech Network Canvas Background
   ========================================================================== */
function initParticlesCanvas() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    const mouse = { x: null, y: null, radius: 120 };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.7;
            this.vy = (Math.random() - 0.5) * 0.7;
            this.radius = Math.random() * 2 + 1;
            this.color = Math.random() > 0.4 ? '#06b6d4' : '#3b82f6';
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = this.color;
            ctx.fill();
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;

            // Mouse interaction
            if (mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < mouse.radius) {
                    let force = (mouse.radius - dist) / mouse.radius;
                    this.x -= (dx / dist) * force * 3;
                    this.y -= (dy / dist) * force * 3;
                }
            }

            this.draw();
        }
    }

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 65);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();

            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    let alpha = (1 - dist / 140) * 0.22;
                    ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================================================
   2. Dynamic Role Typing Subtitle
   ========================================================================== */
function initTypingEffect() {
    const textElement = document.querySelector('.typing-text');
    if (!textElement) return;

    const titles = [
        "Sr. Assistant Officer (IT)",
        "IT In-Charge (DIET & BSDI)",
        "CompTIA A+ & IT Support Instructor",
        "Odoo ERP & SmartEdu Systems Lead",
        "Cisco & MikroTik Network Specialist",
        "OLT / PON Optical Fiber Specialist",
        "CCTV Surveillance & Security Admin",
        "NSDA Level 3 Certified IT Specialist"
    ];

    let count = 0;
    let index = 0;
    let currentText = "";
    let isDeleting = false;

    function type() {
        if (count === titles.length) count = 0;
        currentText = titles[count];

        if (isDeleting) {
            textElement.textContent = currentText.slice(0, --index);
        } else {
            textElement.textContent = currentText.slice(0, ++index);
        }

        let speed = isDeleting ? 35 : 75;

        if (!isDeleting && index === currentText.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && index === 0) {
            isDeleting = false;
            count++;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ==========================================================================
   3. Interactive NetShell Terminal (MasudOS CLI)
   ========================================================================== */
function initNetShellTerminal() {
    const termBody = document.getElementById('terminalBody');
    const termInput = document.getElementById('termInput');
    if (!termBody || !termInput) return;

    const audioCtx = window.AudioContext ? new (window.AudioContext || window.webkitAudioContext)() : null;

    function playBeep(freq = 600, duration = 0.04) {
        if (!audioCtx) return;
        try {
            if (audioCtx.state === 'suspended') audioCtx.resume();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) { }
    }

    const commandResponses = {
        'help': `
<div class="term-output">
  <span class="term-highlight">⚡ AVAILABLE COMMANDS (MasudOS NetShell v2.6):</span><br>
  • <span class="term-accent">skills</span>         : View technical competency matrix & proficiency levels<br>
  • <span class="term-accent">cisco</span>          : Inspect Cisco Routing, VLAN, OSPF, and ACL capabilities<br>
  • <span class="term-accent">mikrotik</span>       : View RouterOS, PPPoE, Bandwidth Queues & OLT PON setup<br>
  • <span class="term-accent">certifications</span> : View verified NSDA, MTCNA, OLT, CCNA & BTEB credentials<br>
  • <span class="term-accent">experience</span>     : View Senior IT Officer leadership role & institutional history<br>
  • <span class="term-accent">education</span>      : Canadian University B.Sc CSE & Govt Polytechnic Diploma<br>
  • <span class="term-accent">projects</span>       : View summary of 8 practical lab & surveillance video projects<br>
  • <span class="term-accent">contact</span>        : Display phone, email, WhatsApp, and location<br>
  • <span class="term-accent">hire</span>           : Open Direct Bank HR assessment & contact modal<br>
  • <span class="term-accent">ping 8.8.8.8</span>   : Run live network latency diagnostic simulator<br>
  • <span class="term-accent">uptime</span>         : Check system reliability statistics<br>
  • <span class="term-accent">clear</span>          : Clear terminal screen output
</div>`,
        'skills': `
<div class="term-output">
  <span class="term-highlight">CORE TECHNICAL CAPABILITIES:</span><br>
  [+] <span class="term-accent">Sr. Assistant Officer (IT):</span> DIET & BSDI IT In-Charge, Sole Senior Lead [96%]<br>
  [+] <span class="term-accent">Odoo ERP & SmartEdu:</span> Billing, Budgeting, Requisitions & Module Admin [96%]<br>
  [+] <span class="term-accent">Payroll & Salary Administration:</span> Monthly Salary Sheet Prep, Biometric Sync [98%]<br>
  [+] <span class="term-accent">Technical Instruction:</span> CompTIA A+, Hardware, Networking, IT Support (DIPTI) [95%]<br>
  [+] <span class="term-accent">Cisco Routing & Switching:</span> VLANs, Inter-VLAN, OSPF, STP, ACL, NAT, Packet Tracer [95%]<br>
  [+] <span class="term-accent">MikroTik RouterOS (MTCNA):</span> PPPoE Server, Bandwidth Queues, Firewall Filtering [94%]<br>
  [+] <span class="term-accent">Fiber OLT & PON:</span> EPON/GPON Profile Config, ONU/ONT Provisioning, Optical Power [90%]<br>
  [+] <span class="term-accent">CCTV & Surveillance:</span> DVR/NVR Installation, IP Cameras, Storage Management [92%]<br>
  [+] <span class="term-accent">Enterprise IT Support:</span> Hardware Diagnostics, Windows 10/11 Admin, Remote Support [98%]
</div>`,
        'cisco': `
<div class="term-output">
  <span class="term-highlight">CISCO ROUTING & SWITCHING ARCHITECTURE:</span><br>
  - Dynamic Routing Protocol: OSPF (Open Shortest Path First) multi-area & single-area.<br>
  - Switching: VLAN Segmentation, 802.1Q Trunking, Inter-VLAN Routing (Router-on-a-Stick).<br>
  - Security & Traffic Control: Standard & Extended Access Control Lists (ACL), Static/Dynamic NAT/PAT.<br>
  - Network Simulation: Comprehensive enterprise lab topologies designed in Cisco Packet Tracer.
</div>`,
        'mikrotik': `
<div class="term-output">
  <span class="term-highlight">MIKROTIK ROUTEROS & OLT OPTICAL FIBER:</span><br>
  - User & Bandwidth Management: PPPoE Server setup, Simple Queues, Queue Trees (QoS bandwidth limits).<br>
  - Network Security: Firewall Filter Rules, NAT, Port Forwarding, Address Lists, Mangle rules.<br>
  - OLT Management: EPON/GPON OLT configuration, PON Port profile provisioning, ONU registration & optical DB loss troubleshooting.
</div>`,
        'certifications': `
<div class="term-output">
  <span class="term-highlight">OFFICIAL ACCREDITATIONS & CREDENTIALS:</span><br>
  1. <span class="term-accent">NSDA IT Support (Level 3 - Competent)</span> - National Skills Development Authority (Govt. of Bangladesh)<br>
  2. <span class="term-accent">MTCNA + OLT Optical Specialist</span> - 7eye Technology (RouterOS & PON Certification)<br>
  3. <span class="term-accent">CCNA Routing & Switching</span> - Daffodil International Professional Training Institute (DIPTI)<br>
  4. <span class="term-accent">BTEB IT Support Examination (A+ Grade)</span> - Bangladesh Technical Education Board
</div>`,
        'experience': `
<div class="term-output">
  <span class="term-highlight">CURRENT APPOINTMENTS:</span><br>
  🏢 <span class="term-accent">Sr. Assistant Officer (IT) & IT In-Charge</span> | Daffodil Institute of Engineering & Technology (DIET) & BSDI<br>
  📅 01 Oct 2026 – Present | Full-Time Senior IT In-Charge | Dhaka, Bangladesh<br>
  • Sole Senior IT authority managing end-to-end technology infrastructure across two sister institutions (DIET & BSDI).<br>
  • Operate Odoo ERP & SmartEdu for institutional billing, budgeting, requisitions, and administrative workflows.<br>
  • Prepare and calculate official monthly institutional salary sheets, payroll workflows, and biometric attendance sync.<br>
  • Architect and administer campus Cisco switching, MikroTik core routing, dual-WAN failover, and segregated VLANs.<br>
  • Direct 24/7 CCTV surveillance networks (DVR/NVR), optical fiber distribution (OLT/PON), and engineering computer labs.<br>
  <br>
  🎓 <span class="term-accent">Instructor (CompTIA A+, IT Support, Hardware & Networking)</span> | DIPTI<br>
  📅 19 August 2026 – Present | Part-Time (Morning, Pre-Office Hours) | Dhaka, Bangladesh<br>
  • Conduct hands-on technical training for CompTIA A+, IT support, hardware diagnostics, and enterprise networking.<br>
  • Mentor students in PC assembly, motherboard troubleshooting, power supply testing, and Cat6 cabling labs.<br>
  <br>
  <span class="term-highlight">PREVIOUS APPOINTMENT:</span><br>
  🏢 <span class="term-accent">Assistant IT Officer</span> | Daffodil International Professional Training Institute (DIPTI)<br>
  📅 01 Nov 2025 – 30 Sept 2026 | Full-Time | Dhaka, Bangladesh<br>
  • Managed enterprise LAN/WAN network stability using MikroTik and Cisco routers across multi-floor campus.<br>
  • Deployed 24/7 CCTV surveillance networks, hardware diagnostics, and institutional examination management.
</div>`,
        'education': `
<div class="term-output">
  <span class="term-highlight">ACADEMIC BACKGROUND:</span><br>
  🎓 <span class="term-accent">Bachelor of Science (B.Sc.) in CSE</span> - Canadian University of Bangladesh (Enrolled / Running)<br>
  📜 <span class="term-accent">Diploma in Engineering (CST)</span> - Barguna Govt Polytechnic Institute (CGPA: 3.33/4.00, Passed: 2026)<br>
  🏫 <span class="term-accent">SSC (Science Group)</span> - H.M. Institution (GPA: 4.78/5.00, Passed: 2021)
</div>`,
        'projects': `
<div class="term-output">
  <span class="term-highlight">PRACTICAL LAB & SYSTEM DEMONSTRATIONS (8 Videos):</span><br>
  1. Complete CCTV Surveillance & Security System Guide (DVR/NVR setup)<br>
  2. Computer Motherboard Architecture & Component Diagnostics<br>
  3. MikroTik RouterOS Setup on VMware & WinBox Remote Management<br>
  4. MikroTik Router LAN IP Gateway & Route Assignment<br>
  5. PC Power Supply Unit (PSU) Testing & Voltage Verification<br>
  6. Desktop PC Hardware Assembly & Thermal Troubleshooting<br>
  7. Cat6 Crossover Cable Assembly (T568A / T568B)<br>
  8. Straight-Through Ethernet Cable Crimping & Testing<br>
  👉 <span class="term-accent">Tip:</span> Visit the Projects page or click "Watch Video" in Hero!
</div>`,
        'contact': `
<div class="term-output">
  <span class="term-highlight">DIRECT CONTACT CHANNELS:</span><br>
  📞 Phone    : +880 1837-699673<br>
  ✉️ Email    : masud.rana.anik@outlook.com<br>
  💬 WhatsApp : https://wa.me/8801837699673<br>
  📍 Location : Washpur Garden City, Keraniganj, Dhaka - 1310, Bangladesh
</div>`,
        'hire': `
<div class="term-output">
  <span class="term-highlight">✨ RECRUITER QUICK MATCH:</span><br>
  Md. Masud Rana Anik is actively available for Bank & Enterprise Senior IT Officer roles.<br>
  Opening instant recruiter inquiry modal now...
</div>`,
        'uptime': `
<div class="term-output">
  <span class="term-highlight">SYSTEM HEALTH METRICS:</span><br>
  • Network Uptime      : 99.998% (Zero unmanaged outages)<br>
  • Packet Loss Rate    : 0.00%<br>
  • Hardware Readiness  : 100% Operational<br>
  • Security Status     : Firewalled & Monitored
</div>`,
        'ping 8.8.8.8': `
<div class="term-output">
  PING 8.8.8.8 (8.8.8.8): 56 data bytes<br>
  64 bytes from 8.8.8.8: icmp_seq=0 ttl=118 time=4.12 ms<br>
  64 bytes from 8.8.8.8: icmp_seq=1 ttl=118 time=3.89 ms<br>
  64 bytes from 8.8.8.8: icmp_seq=2 ttl=118 time=4.05 ms<br>
  64 bytes from 8.8.8.8: icmp_seq=3 ttl=118 time=3.94 ms<br>
  --- 8.8.8.8 ping statistics ---<br>
  4 packets transmitted, 4 packets received, <span class="term-highlight">0.0% packet loss</span>, avg round-trip = 4.00 ms
</div>`,
        'whoami': `
<div class="term-output">
  masud.rana.anik (Sr. Assistant Officer IT & In-Charge @ DIET & BSDI | Instructor @ DIPTI | NSDA Level 3 Certified)
</div>`,
        'date': `
<div class="term-output">
  ${new Date().toUTCString()}
</div>`
    };

    function executeCommand(cmdText) {
        const cleanCmd = cmdText.trim().toLowerCase();
        playBeep(750, 0.05);

        if (!cleanCmd) return;

        // Add command line
        const cmdLine = document.createElement('div');
        cmdLine.className = 'term-line';
        cmdLine.innerHTML = `<span class="term-prompt">masud@bank-infra:~$</span> <span class="term-command">${escapeHtml(cmdText)}</span>`;
        termBody.appendChild(cmdLine);

        if (cleanCmd === 'clear') {
            termBody.innerHTML = '';
        } else if (cleanCmd === 'hire') {
            const resp = document.createElement('div');
            resp.innerHTML = commandResponses['hire'];
            termBody.appendChild(resp);
            setTimeout(() => {
                openHireModal();
            }, 800);
        } else if (cleanCmd.startsWith('ping')) {
            const resp = document.createElement('div');
            resp.innerHTML = commandResponses['ping 8.8.8.8'];
            termBody.appendChild(resp);
        } else if (commandResponses[cleanCmd]) {
            const resp = document.createElement('div');
            resp.innerHTML = commandResponses[cleanCmd];
            termBody.appendChild(resp);
        } else {
            const err = document.createElement('div');
            err.className = 'term-output';
            err.innerHTML = `<span style="color: #ef4444;">Command not recognized: "${escapeHtml(cmdText)}". Type <span class="term-accent">help</span> for a list of valid commands.</span>`;
            termBody.appendChild(err);
        }

        termBody.scrollTop = termBody.scrollHeight;
    }

    termInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            executeCommand(termInput.value);
            termInput.value = '';
        }
    });

    // Quick action chips
    window.runTermCommand = function (cmd) {
        if (termInput) {
            termInput.value = cmd;
            executeCommand(cmd);
            termInput.value = '';
        }
    };
}

function escapeHtml(text) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' };
    return text.replace(/[&<>"']/g, function (m) { return map[m]; });
}

/* ==========================================================================
   4. Interactive Network Topology Visualizer
   ========================================================================== */
function initTopologyInspector() {
    const nodes = document.querySelectorAll('.topo-node');
    const titleEl = document.getElementById('topoDetailTitle');
    const descEl = document.getElementById('topoDetailDesc');
    const configEl = document.getElementById('topoDetailConfig');

    if (!nodes.length || !titleEl) return;

    const nodeDetails = {
        'hq-core': {
            title: 'HQ Core Gateway & Router (MikroTik / Cisco)',
            desc: 'Handles border routing, NAT translation, BGP/OSPF peerings, and high-throughput enterprise firewall filtering for all branch bank transactions.',
            config: 'OSPF Area 0 | Dual WAN Failover | IPsec Site-to-Site VPN Tunnel'
        },
        'dist-switch': {
            title: 'Cisco Distribution & Layer 3 Switch',
            desc: 'Implements VLAN segmentation (VLAN 10: Cash Counter, VLAN 20: Bank Officers, VLAN 30: CCTV NVR, VLAN 40: Guest) with 802.1Q trunking and Inter-VLAN ACLs.',
            config: 'Inter-VLAN Routing | 802.1Q Trunking | Port Security & DHCP Snooping'
        },
        'olt-pon': {
            title: 'Optical Line Terminal (OLT) & PON Fiber Distribution',
            desc: 'Distributes high-speed Gigabit fiber connectivity across branches and campus floors with optical power monitoring and ONU/ONT profile provisioning.',
            config: 'EPON/GPON 1:64 Splitter Ratio | Optical Power: -18 to -23 dBm | DBA Profile'
        },
        'surveillance': {
            title: 'Central CCTV Surveillance & NVR Monitoring Center',
            desc: '24/7 high-definition IP camera recording, RAID-secured storage calculation, remote surveillance viewing, and dedicated isolated security VLAN.',
            config: 'H.265+ Compression | Dedicated NVR VLAN 30 | 24/7 Motion Backup Storage'
        },
        'it-support': {
            title: 'IT Support & Endpoint Management (NSDA Certified)',
            desc: 'Hardware diagnostic stations, OS deployment, automated data backup & recovery protocols, and remote troubleshooting via AnyDesk.',
            config: 'Level 3 NSDA Protocol | BitLocker Encryption | Scheduled NAS Backup'
        },
        'branch-vpn': {
            title: 'Branch Office Secure VPN Gateway',
            desc: 'Encrypted tunnel connecting remote regional branches to HQ Core Banking server with bandwidth QoS queue limits.',
            config: 'MikroTik PPPoE / WireGuard | Queue Tree Bandwidth Shaping | Zero Packet Loss'
        }
    };

    nodes.forEach(node => {
        node.addEventListener('click', () => {
            nodes.forEach(n => n.classList.remove('active'));
            node.classList.add('active');

            const nodeId = node.getAttribute('data-node');
            if (nodeDetails[nodeId]) {
                titleEl.textContent = nodeDetails[nodeId].title;
                descEl.textContent = nodeDetails[nodeId].desc;
                if (configEl) configEl.textContent = nodeDetails[nodeId].config;
            }
        });
    });
}

/* ==========================================================================
   5. Dual-Photo Switcher (Official Corporate / Modern Tech)
   ========================================================================== */
function initPhotoSwitcher() {
    const heroImg = document.getElementById('heroProfileImg');
    const toggleBtn = document.getElementById('photoToggleBtn');
    const labelEl = document.getElementById('photoModeLabel');
    if (!heroImg || !toggleBtn) return;

    let isFormal = true;

    toggleBtn.addEventListener('click', () => {
        isFormal = !isFormal;

        heroImg.style.opacity = '0';
        heroImg.style.transform = 'scale(0.95)';

        setTimeout(() => {
            if (isFormal) {
                heroImg.src = 'assets/images/masud-formal.jpg';
                heroImg.alt = 'Md. Masud Rana Anik - Corporate Formal';
                if (labelEl) labelEl.textContent = 'Official Corporate View';
                toggleBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Switch to Tech View';
            } else {
                heroImg.src = 'assets/images/masud-stylish.jpg';
                heroImg.alt = 'Md. Masud Rana Anik - Modern Executive';
                if (labelEl) labelEl.textContent = 'Modern Executive View';
                toggleBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Switch to Formal View';
            }
            heroImg.style.opacity = '1';
            heroImg.style.transform = 'scale(1)';
            showToast(isFormal ? 'Switched to Official Corporate Profile' : 'Switched to Modern Executive Profile');
        }, 250);
    });
}

/* ==========================================================================
   6. Stats Counter on Scroll
   ========================================================================== */
function initStatsCounter() {
    const counters = document.querySelectorAll('.counter-val');
    if (!counters.length) return;

    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    const target = parseFloat(counter.getAttribute('data-target'));
                    const suffix = counter.getAttribute('data-suffix') || '';
                    const duration = 1600;
                    const startTime = performance.now();

                    function update(currentTime) {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        // Ease out quad
                        const easeProgress = 1 - (1 - progress) * (1 - progress);
                        const currentVal = (target * easeProgress).toFixed(target % 1 !== 0 ? 1 : 0);
                        counter.textContent = currentVal + suffix;

                        if (progress < 1) {
                            requestAnimationFrame(update);
                        } else {
                            counter.textContent = target + suffix;
                        }
                    }

                    requestAnimationFrame(update);
                });
            }
        });
    }, { threshold: 0.2 });

    const metricSection = document.querySelector('.metric-bar-section');
    if (metricSection) observer.observe(metricSection);
}

/* ==========================================================================
   7. Global Modal Management
   ========================================================================== */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('globalOverlay');
    if (modal && overlay) {
        modal.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    const overlay = document.getElementById('globalOverlay');
    if (modal) modal.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = 'auto';

    // If video popup, stop video
    if (modalId === 'videoModal') {
        const frame = document.getElementById('videoModalFrame');
        if (frame) frame.src = '';
    }
}

function closeAllModals() {
    document.querySelectorAll('.modal-dialog').forEach(m => m.classList.remove('active'));
    const overlay = document.getElementById('globalOverlay');
    if (overlay) overlay.classList.remove('active');
    document.body.style.overflow = 'auto';

    const frame = document.getElementById('videoModalFrame');
    if (frame) frame.src = '';
}

// Video Player Modal
function playProjectVideo(youtubeUrl, title) {
    const frame = document.getElementById('videoModalFrame');
    const titleEl = document.getElementById('videoModalTitle');
    if (frame) {
        // Ensure embed format with autoplay
        let embedUrl = youtubeUrl;
        if (youtubeUrl.includes('watch?v=')) {
            embedUrl = youtubeUrl.replace('watch?v=', 'embed/');
        }
        if (!embedUrl.includes('autoplay=1')) {
            embedUrl += (embedUrl.includes('?') ? '&' : '?') + 'autoplay=1';
        }
        frame.src = embedUrl;
    }
    if (titleEl && title) titleEl.textContent = title;
    openModal('videoModal');
}

// CV Preview Modal (Mobile-safe: prevents mobile browsers from auto-redirecting to PDF)
function isMobilePdfEnvironment() {
    return window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function openCvModal() {
    const cvFrame = document.getElementById('cvIframe');
    const iframeContainer = document.getElementById('cvIframeContainer');
    const mobilePreview = document.getElementById('cvMobilePreview');
    const useMobileFallback = isMobilePdfEnvironment();

    if (useMobileFallback) {
        if (iframeContainer) iframeContainer.style.display = 'none';
        if (mobilePreview) mobilePreview.style.display = 'flex';
    } else {
        if (mobilePreview) mobilePreview.style.display = 'none';
        if (iframeContainer) iframeContainer.style.display = 'block';
        if (cvFrame && !cvFrame.getAttribute('src')) {
            cvFrame.setAttribute('src', cvFrame.getAttribute('data-src') || 'masud-cv.pdf');
        }
    }
    openModal('cvModal');
}

// Hire Recruiter Modal
function openHireModal() {
    openModal('hireModal');
}

/* ==========================================================================
   8. Executive Leadership Gallery & Lightbox Engine
   ========================================================================== */
let currentGalleryIndex = 0;

function getGalleryCards() {
    return Array.from(document.querySelectorAll('#executiveGalleryGrid .gallery-card'));
}

function getVisibleGalleryCards() {
    return getGalleryCards().filter(card => card.style.display !== 'none');
}

function filterGallery(category, btn) {
    document.querySelectorAll('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const cards = getGalleryCards();
    cards.forEach(card => {
        const cardCat = card.getAttribute('data-category');
        if (category === 'all' || cardCat === category) {
            card.style.display = 'flex';
            card.style.opacity = '0';
            card.style.transform = 'translateY(10px) scale(0.98)';
            requestAnimationFrame(() => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = '';
                }, 25);
            });
        } else {
            card.style.display = 'none';
        }
    });
}

function populateLightboxFromCard(card) {
    if (!card) return;
    const img = card.querySelector('.gallery-media img');
    const pill = card.querySelector('.gallery-role-pill');
    const title = card.querySelector('.gallery-caption h4');
    const desc = card.querySelector('.gallery-caption p');

    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxBadge = document.getElementById('lightboxBadge');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxDesc = document.getElementById('lightboxDesc');

    if (lightboxImg && img) {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || 'Executive Leadership Moment';
    }
    if (lightboxBadge && pill) lightboxBadge.textContent = pill.textContent.trim();
    if (lightboxTitle && title) lightboxTitle.textContent = title.textContent.trim();
    if (lightboxDesc && desc) lightboxDesc.textContent = desc.textContent.trim();
}

function openGalleryLightbox(index) {
    const cards = getGalleryCards();
    const targetCard = cards.find(c => parseInt(c.getAttribute('data-index'), 10) === index) || cards[index];
    if (!targetCard) return;

    currentGalleryIndex = parseInt(targetCard.getAttribute('data-index'), 10);
    populateLightboxFromCard(targetCard);
    openModal('galleryLightbox');
}

function navigateGallery(direction) {
    const visibleCards = getVisibleGalleryCards();
    const pool = visibleCards.length ? visibleCards : getGalleryCards();
    if (!pool.length) return;

    let pos = pool.findIndex(c => parseInt(c.getAttribute('data-index'), 10) === currentGalleryIndex);
    if (pos === -1) pos = 0;

    const nextPos = (pos + direction + pool.length) % pool.length;
    const nextCard = pool[nextPos];
    currentGalleryIndex = parseInt(nextCard.getAttribute('data-index'), 10);
    populateLightboxFromCard(nextCard);
}

function initExecutiveGallery() {
    const lightbox = document.getElementById('galleryLightbox');
    if (!lightbox) return;

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeAllModals();
            return;
        }
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'ArrowRight') navigateGallery(1);
        if (e.key === 'ArrowLeft') navigateGallery(-1);
    });

    // Touch swipe support on mobile
    let touchStartX = 0;
    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    lightbox.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
            navigateGallery(diff < 0 ? 1 : -1);
        }
    }, { passive: true });
}

/* ==========================================================================
   8. Toast Notification Engine & Clipboard Actions
   ========================================================================== */
function showToast(message, icon = 'fas fa-check-circle') {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<i class="${icon}" style="color: #06b6d4;"></i> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = '0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

function copyToClipboard(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(`Copied ${label} to clipboard!`);
        }).catch(() => {
            fallbackCopy(text, label);
        });
    } else {
        fallbackCopy(text, label);
    }
}

function fallbackCopy(text, label) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand('copy');
    document.body.removeChild(tempInput);
    showToast(`Copied ${label} to clipboard!`);
}

// Expose functions to window
window.openModal = openModal;
window.closeModal = closeModal;
window.closeAllModals = closeAllModals;
window.playProjectVideo = playProjectVideo;
window.openCvModal = openCvModal;
window.openHireModal = openHireModal;
window.copyToClipboard = copyToClipboard;
window.showToast = showToast;
window.filterGallery = filterGallery;
window.openGalleryLightbox = openGalleryLightbox;
window.navigateGallery = navigateGallery;
