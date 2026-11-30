// logo.js - draws the DAEMON LIFE title on the canvas instead of a plain h1
'use strict';

// draws the logo. glowing title with a line under it, whole thing tilted a little.
// FROM THE DAEMON LIFE SITE: the name in all caps, VT323, brand cyan = the wordmark from daemonlife.com
export function drawLogo(canvas) {
  const ctx = canvas.getContext('2d');
  const cyan = '#5EF2F0';

  // wipe it first
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // save the normal canvas so the tilt can be undone at the end
  ctx.save();

  // ============================================================
  // CANVAS CUSTOMIZATION (custom visuals)
  // translate moves the starting point (0,0) to the middle of the canvas.
  // rotate tilts everything drawn after it. it wants radians, this is -4 degrees.
  // rotate turns around (0,0), thats why (0,0) gets moved to the middle first
  // ============================================================
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-4 * Math.PI / 180);

  // text settings. same font as the rest of the page
  ctx.font = '64px VT323, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // glow. shadowBlur does the same thing text-shadow does in the css.
  // drawn at 0,0 because 0,0 is the middle now
  ctx.shadowColor = cyan;
  ctx.shadowBlur = 14;
  ctx.fillStyle = cyan;
  ctx.fillText('DAEMON LIFE', 0, 0);

  // line under the title, no glow on this one
  ctx.shadowBlur = 0;
  ctx.fillRect(-150, 38, 300, 2);

  // put the canvas back to normal so the next draw doesnt tilt it twice
  ctx.restore();
}

document.fonts.ready.then(() => drawLogo(document.getElementById('logo')));
