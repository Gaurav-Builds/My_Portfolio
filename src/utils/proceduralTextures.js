import * as THREE from 'three';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawArchitectureDiagram(ctx, project) {
  const flow = project.architectureFlow || ['Client', 'API', 'Service', 'Store'];
  ctx.save();

  // Subtle schematic grid in right half
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 500; x < 1000; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 60);
    ctx.lineTo(x, 516);
    ctx.stroke();
  }
  for (let y = 60; y < 520; y += 40) {
    ctx.beginPath();
    ctx.moveTo(500, y);
    ctx.lineTo(1000, y);
    ctx.stroke();
  }

  // Architecture Panel Header
  ctx.fillStyle = '#A1A1AA';
  ctx.font = '700 14px JetBrains Mono, monospace';
  ctx.fillText('SYSTEM ARCHITECTURE FLOW', 540, 108);

  // Render vertical/staggered pipeline nodes with arrows
  const startY = 145;
  const stepY = Math.min(82, Math.floor(310 / Math.max(flow.length, 1)));
  flow.forEach((node, i) => {
    const x = 555 + (i % 2) * 58;
    const y = startY + i * stepY;
    const boxW = 330;
    const boxH = 52;

    // Connector line to next node
    if (i < flow.length - 1) {
      const nextX = 555 + ((i + 1) % 2) * 58;
      const nextY = startY + (i + 1) * stepY;
      ctx.strokeStyle = project.accent;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + boxW / 2, y + boxH);
      ctx.lineTo(nextX + boxW / 2, nextY);
      ctx.stroke();
    }

    // Node card
    ctx.fillStyle = i === 0 || i === flow.length - 1 ? 'rgba(229, 9, 20, 0.22)' : 'rgba(22, 22, 30, 0.92)';
    roundRect(ctx, x, y, boxW, boxH, 10);
    ctx.fill();
    ctx.strokeStyle = i === flow.length - 1 ? project.accent : 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Step index dot
    ctx.fillStyle = project.accent;
    ctx.beginPath();
    ctx.arc(x + 26, y + boxH / 2, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 13px JetBrains Mono, monospace';
    ctx.fillText(String(i + 1), x + 22, y + boxH / 2 + 5);

    ctx.fillStyle = '#F4F4F5';
    ctx.font = '700 20px Inter, sans-serif';
    ctx.fillText(node, x + 52, y + boxH / 2 + 7);
  });

  ctx.restore();
}

export function createProjectTexture(project, slotLabel = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 576;
  const ctx = canvas.getContext('2d');

  // Deep obsidian background gradient
  const bg = ctx.createLinearGradient(0, 0, 1024, 576);
  bg.addColorStop(0, '#09090d');
  bg.addColorStop(0.55, '#13131b');
  bg.addColorStop(1, '#1a0a0e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  // Subtle radial glow from accent
  const glow = ctx.createRadialGradient(760, 250, 20, 760, 250, 420);
  glow.addColorStop(0, `${project.accent}44`);
  glow.addColorStop(0.55, `${project.secondary}1c`);
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 576);

  // Authentic system architecture flow diagram on right
  drawArchitectureDiagram(ctx, project);

  // Left dark cinema scrim for sharp legibility
  const scrim = ctx.createLinearGradient(0, 0, 560, 0);
  scrim.addColorStop(0, 'rgba(9, 9, 13, 0.98)');
  scrim.addColorStop(0.75, 'rgba(9, 9, 13, 0.88)');
  scrim.addColorStop(1, 'transparent');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, 580, 576);

  // Netflix red top accent ribbon
  ctx.fillStyle = '#E50914';
  ctx.fillRect(48, 48, 88, 6);

  // Episode pill
  ctx.fillStyle = 'rgba(229, 9, 20, 0.18)';
  roundRect(ctx, 48, 72, 92, 34, 6);
  ctx.fill();
  ctx.strokeStyle = '#E50914';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#FF4D57';
  ctx.font = '700 17px Inter, sans-serif';
  ctx.fillText(slotLabel || project.episode, 66, 95);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '600 16px Inter, sans-serif';
  ctx.fillText(`•  ${project.category.toUpperCase()}`, 154, 95);

  // Project Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px Inter, sans-serif';
  ctx.fillText(project.title, 48, 178);

  // Subtitle wrapped cleanly
  ctx.fillStyle = '#D4D4D8';
  ctx.font = '400 22px Inter, sans-serif';
  const words = project.subtitle.split(' ');
  let line = '';
  let y = 230;
  for (const w of words) {
    const test = line + w + ' ';
    if (ctx.measureText(test).width > 430 && line) {
      ctx.fillText(line.trim(), 48, y);
      line = w + ' ';
      y += 32;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line.trim(), 48, y);

  // Honest Year + Stack + Status row (no fake match %)
  ctx.fillStyle = '#46D369';
  ctx.font = '700 18px JetBrains Mono, monospace';
  ctx.fillText(project.statusBadge || 'PRODUCTION', 48, 355);

  ctx.fillStyle = '#E4E4E7';
  ctx.font = '600 18px Inter, sans-serif';
  ctx.fillText(`${project.year}   |   ${project.stackBadge || ''}`, 205, 355);

  // Tags pills
  let tagX = 48;
  project.tags.slice(0, 3).forEach((tag) => {
    ctx.font = '500 15px JetBrains Mono, monospace';
    const textW = ctx.measureText(tag).width + 26;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    roundRect(ctx, tagX, 404, textW, 36, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#F4F4F5';
    ctx.fillText(tag, tagX + 13, 428);
    tagX += textW + 10;
  });

  // Bottom click cue
  ctx.fillStyle = 'rgba(255,255,255,0.6)';
  ctx.font = '600 15px Inter, sans-serif';
  ctx.fillText('CLICK SCREEN FOR ARCHITECTURE & REPO  ▶', 48, 518);

  // Crisp outer cinema bezel
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 1020, 572);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function createBillboardTexture(profile, portraitImage = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 1280, 720);
  bg.addColorStop(0, '#070709');
  bg.addColorStop(0.5, '#14090c');
  bg.addColorStop(1, '#09090d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1280, 720);

  const spot = ctx.createRadialGradient(930, 340, 20, 930, 340, 540);
  spot.addColorStop(0, 'rgba(229, 9, 20, 0.45)');
  spot.addColorStop(0.45, 'rgba(229, 9, 20, 0.12)');
  spot.addColorStop(1, 'transparent');
  ctx.fillStyle = spot;
  ctx.fillRect(0, 0, 1280, 720);

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 16; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 80, 0);
    ctx.lineTo(i * 80, 720);
    ctx.stroke();
  }
  for (let j = 0; j <= 9; j++) {
    ctx.beginPath();
    ctx.moveTo(0, j * 80);
    ctx.lineTo(1280, j * 80);
    ctx.stroke();
  }

  if (portraitImage) {
    ctx.save();
    const targetH = 680;
    const targetW = Math.round((portraitImage.width / portraitImage.height) * targetH);
    const drawX = 1240 - targetW;
    const drawY = 36;
    ctx.drawImage(portraitImage, drawX, drawY, targetW, targetH);

    const fade = ctx.createLinearGradient(520, 0, 920, 0);
    fade.addColorStop(0, 'rgba(8, 8, 11, 0.96)');
    fade.addColorStop(0.55, 'rgba(8, 8, 11, 0.72)');
    fade.addColorStop(1, 'transparent');
    ctx.fillStyle = fade;
    ctx.fillRect(480, 0, 500, 720);
    ctx.restore();
  }

  ctx.fillStyle = '#E50914';
  ctx.font = '800 22px Inter, sans-serif';
  ctx.fillText('G A U R A V   K U M A R   P R E S E N T S', 84, 130);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 70px Inter, sans-serif';
  ctx.fillText(profile.name.toUpperCase(), 84, 224);

  ctx.fillStyle = '#E4E4E7';
  ctx.font = '600 21px Inter, sans-serif';
  const roleWords = profile.currentCompany.split(' ');
  let roleLine = '';
  let roleY = 274;
  for (const rw of roleWords) {
    const cand = roleLine + rw + ' ';
    if (ctx.measureText(cand).width > 460 && roleLine) {
      ctx.fillText(roleLine.trim(), 84, roleY);
      roleLine = rw + ' ';
      roleY += 28;
    } else {
      roleLine = cand;
    }
  }
  if (roleLine) ctx.fillText(roleLine.trim(), 84, roleY);

  ctx.fillStyle = '#46D369';
  ctx.font = '700 20px Inter, sans-serif';
  ctx.fillText(`${profile.credentialTag}   •   ${profile.location}`, 84, roleY + 52);

  ctx.fillStyle = '#A1A1AA';
  ctx.font = '500 20px Inter, sans-serif';
  ctx.fillText('SCROLL TO INSPECT PROJECTS & ARCHITECTURE', 84, 595);

  ctx.strokeStyle = 'rgba(229, 9, 20, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 1272, 712);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function createSkillTexture(skill, isSelected) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = isSelected ? '#1a0a0d' : '#101015';
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = isSelected ? '#E50914' : '#3f3f46';
  ctx.fillRect(0, 0, 512, 12);

  ctx.fillStyle = isSelected ? '#E50914' : 'rgba(255,255,255,0.14)';
  ctx.font = '800 220px Inter, sans-serif';
  ctx.fillText(String(skill.rank).padStart(2, '0'), 28, 250);

  ctx.fillStyle = '#E50914';
  ctx.font = '700 24px JetBrains Mono, monospace';
  ctx.fillText(skill.category.toUpperCase(), 36, 360);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 42px Inter, sans-serif';
  ctx.fillText(skill.name, 36, 425);

  ctx.fillStyle = '#46D369';
  ctx.font = '700 28px JetBrains Mono, monospace';
  ctx.fillText(`TIER: ${skill.tier.toUpperCase()}`, 36, 510);

  ctx.strokeStyle = isSelected ? '#E50914' : 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 506, 634);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createResumeTexture(profile) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 768, 1024);
  bg.addColorStop(0, '#0f0f14');
  bg.addColorStop(1, '#1a090d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, 1024);

  ctx.fillStyle = '#E50914';
  ctx.fillRect(0, 0, 768, 16);

  ctx.fillStyle = '#E50914';
  ctx.font = '800 26px JetBrains Mono, monospace';
  ctx.fillText('OFFICIAL DOSSIER • CV 2026', 54, 88);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 58px Inter, sans-serif';
  ctx.fillText(profile.name.toUpperCase(), 54, 168);

  ctx.fillStyle = '#D4D4D8';
  ctx.font = '500 18px Inter, sans-serif';
  const resWords = profile.role.split(' ');
  let resLine = '';
  let resY = 208;
  for (const rw of resWords) {
    const cand = resLine + rw + ' ';
    if (ctx.measureText(cand).width > 640 && resLine) {
      ctx.fillText(resLine.trim(), 54, resY);
      resLine = rw + ' ';
      resY += 24;
    } else {
      resLine = cand;
    }
  }
  if (resLine) ctx.fillText(resLine.trim(), 54, resY);

  ctx.strokeStyle = 'rgba(255,255,255,0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(54, 255);
  ctx.lineTo(714, 255);
  ctx.stroke();

  const blocks = [
    ['CURRENT ROLE', 'Junior Developer — Neptune Technolab Pvt Ltd'],
    ['INTERNSHIP', 'Data Science Intern — Brizitech Infotech'],
    ['EDUCATION', 'B.Tech CE — Parul University (2022–2026)'],
    ['DEVOPS & CLOUD', 'Docker • CI/CD • Nginx • AWS EC2 & S3'],
    ['DATA & AI', 'PyTorch CNNs • Stable Diffusion • Python EDA'],
    ['PROJECTS', '8 AI, Cloud, Full-Stack & IoT Case Studies'],
  ];

  let y = 320;
  blocks.forEach(([label, val]) => {
    ctx.fillStyle = '#E50914';
    ctx.font = '700 18px JetBrains Mono, monospace';
    ctx.fillText(label, 54, y);
    ctx.fillStyle = '#F4F4F5';
    ctx.font = '600 23px Inter, sans-serif';
    ctx.fillText(val, 54, y + 34);
    y += 96;
  });

  ctx.fillStyle = 'rgba(229, 9, 20, 0.22)';
  roundRect(ctx, 54, 912, 660, 62, 12);
  ctx.fill();
  ctx.strokeStyle = '#E50914';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 22px Inter, sans-serif';
  ctx.fillText('CLICK TO DOWNLOAD PDF RESUME  ↓', 148, 951);

  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 764, 1020);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
