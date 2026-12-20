// Load once with <script defer src="ascii-portrait.js"></script>.
// Insert <ascii-portrait></ascii-portrait> anywhere in the page.
(() => {
  if (customElements.get('ascii-portrait')) return;

  // The actual portrait. Spaces are significant.
  const rows = ` :::::::::::::::::::::::::::::::::::::::::::::-::::::::::::::::::::::::::::::::::::::::::---:::::::::::::::::::::::::::::-::-:::::::::::-:::
 -==-=-------=------=-====--=---===---=----=-===-==-=--=--==-------------==----==-=-==---==--==-======--=======--==----==--===---===-====---
 :==----------------------------=-----=-=--------------=--------=---------------=----=----------=--=-=-------==------------==-----=---=-----
 -----==-----------=---=-=--==-===----====----------====---==-------------=+=--===-===---==---======-=------===--------==--===----==--=-===-
 -=--==--=---==-=====-===--===--===---==----===--====--=--==--=====+==++==-:=oxoooo=+======-===-=========---===--===--===--===---===--=====-
 -==--====-====----=======-========-===============----=-===++====-:::::-=---:..:.::+oo=--==========================--========-=====-====-==
 -==-===-----==-==--=====--========---===----===========+o+=-:...       .....  .. :. .:========--========---====--===--===-===---===--===-==
 -======-=--===-=====-===========+=--=+========-====-=o++-         .     ...:::.  ..:..  .-++=============--==+======-===--===--=====-=====-
 -======---=-==--====-=======--====---==--=========-=o=  .:..      . ..:.. .-::...   :=-:.  :o==========----=======-=-===--===---===-====---
 -===-====-=-==---========--=======---====-========+=:..:-:.  .   ...::...:-:.....-:. ..::...-+o+=+=-====---=======----==-====-=-===-======-
 -========-====---=-======--=======---====-======+o=:.. ....            .::...::.  ..       . :=+++=-=-==============-====-===----==-======-
 ========---===--========---=======---=====-====+=:.           .....::......:...                :-++======--=========-====-===--===---=====-
 -=--=====-====-==-=======--=======---========+o-     .      ..   :.   ..:.--:.                   :+o====--=====--==--====-===-=-===--=====-
 -========-====-=================+=--======-=+o-           .    ... .....:::.                      .++-==============-====-===-=-====-=====-
 -========-=============---==================o:  ..        .......:-. :.                            -+--+===========--====-===-=-====-======
 -========-===============-========-=-======o-                ....     :=::---:... .::...:.         ..-o+=-==============-=+==---===--======
 -========================-================++  .   :.           .  ..-++ooxX%X*xxo+=x*o+---:    .:.::  =o+===============-=+==--============
 =========-===============-================o-   ..            .  .--+x*X#@#%%##%%*XX**xxo++o:  ...-..-  =+============-=====================
 -========-===============-========-=-++==++.    .. :--.     ..-=ox**%##########%%X%X*xxxxooo=...     : -+====================-=============
 =========-===============-========-======o=       :+oxo+++oxx*XXXX%#######%%%%#%XXX***xooooo+: ..    ..:+===============-====-=============
 -======-----==--====-====--======----=====+     ..:=+ooxx****%##%######@#########%XX*xxoxxo++-. .   . :++=-========---=======-=-====-======
 -===-====-=-==--=--======-====-=-=---=====o-   . .:-+ooxxx*X%%%#@#@@@@@@@#########%%X*x**xoo+:.       -o==-====-====-===--===-=====-======-
 -========-========-======-========---=====++.    .:=+ox***XX%%##%%##@@@@@@#%#@###%%%X*****x=-:       -o==-=====--=---===--===--===========-
 -=============================++=====++====o.     -++ox****XX%#%%X%%####@####%###%%XXX*x*xo+::      -o+====+===============+=-=======++====
 -======-=--==============-==========-======+-    :ooo**XXXXX%%%##@##%%#%%%%#%%%%%X%XXX**xoxx=      .o========================-=====-======-
 -========-===============-========--=======++   .+xxX*o+ox*X###@@@@@@@@@#%%#######%%X**xxx++x:     ++==============-=======================
 -========-====-===================--========o.  .+*x:::..:..:-+*%%@@@@@@@@@@@@@@@@##XX*XXxoo+:    =o====================--===--============
 -========-==+============-==================x.  -**::++-===-:.. :=*%@@@@@@@@@@#X*xo+=-:::+*o=:   :o+======================+==--============
 -===--===--===--====-=============---=====-=oX: -xo++xx**xxxo+=---=x*X##%##%X*=:.   ...:-::x+:   ++=====---====-====--==--===-=====--======
 -========-====-===================--=====-x%++X =***o=-::oo   -#o:=-=*%##%*o--:-=+o*X*x=-: -x:  -o=================--====-===--====--======
 -========-========-===============-======+@**Xo:=*%Xx==oxx*o+o*Xxo+x-o%@%Xo-=-o@:.-.+x**Xo:=x:  =+======================--=================
 ======================================+=-x%x@@x.+*XXXX%*XX*XXX**x*++o*%##Xo=+xX#o. :%o..:+x**..%*+--=========+======-======+=-=============
 =+====================+===========--=+===x*@@#+:oxXXX%##%X%XXXX%%xxXXX##%#Xo+xxx**xx+++==oXXo:xx=X*==========================--==+=========
 =========-========================--====-x%@@X*:ox*X%%#@#@@@@@@@#****#@@@%Xx*X#XX****X*XXXXXo.=X*##=======-=========-====-===--============
 =========-====-========-=-==============-o*@*xx:xoxX%#@@@@@@@@@Xoxx*%#@@@%X*oo#@@@@@###%%XX*o *@*x@+=-===-======-===-========-============-
 ===================================--===-+*+#x--xo*X##@@@@@@#%#*x@@%#@@@@@###Xx@@@@@@@@##%*xo.%@@x#+======================+==-=============
 ========+===++=======++=========+==-===+==*o@@+:ox*X##@@@@@XX##%xxxooX##%*oox*x#%#@@@@@@#X*x=:#@@XX+========++============++=========+++=+=
 -+====================+===============+====x*#o:oo*X#@@@@**##%X%Xo+*X*ooo**o+*#@@%%@@@@##%*x--X#@X*=========++=============++-=============
 =========-===============-=========-=======-*@x:ox*X%%##o=+-:--::::-+*%#%o-:-=x*X#%xX@@#%*xo:-@*xXo=====================--===-=============
 -=============-=======+===========-==========x-.oX%XX%#%:::=xo+x****X##%X**x=--::-=++%@X*XXx:o#xXx=======-=======-===========-=============
 -+==========================+=+=+==-=+=====+==-.+*X%%%@%=XX=:=ooo++oxx**xxoo+oo+o=-:.+#**#Xo:%Xx==+=================-======+=-===+=========
 -======-=-============+=-===========-=+======+o::oX#%X@@X%#*:=#%@#@%@@%#@%%#oxx: -*X-*@*X#*=:X+-=+=========================+=-======-======
 -========-==+===================+===========+++-.=o*%%#@@%##%o==o*%X@@@@##@%xx=-o%%%@@%X#%o:-==++===========++============================-
 -=====================+==-===========++========+..-o%%%###%%%#%*oo*X%##%%%*o+=+X%X#@@%X%#x::+=======================-====-===-============-
 -======================---==========-+==========- .-+*X%##%%%%%##%X*X******XX%%XX%%##X%Xo..+=--===========-==================-============-
 -======-=-===============--=======---+==========o-  :+*X%%##X*%#%%@@%X%%*X%#XX%%X%#%X**=..+=-===========================--===--=====-=====-
 -========-====-=========--========-============++=.:  :+x%%%%%X%%%###@#%##%XXXXX%#X*o=: :+================-===============+==-=============
 -=====--=-====-----======-=========--=============.o=.  :=oX##XX%%%#@@@@#%%%%%%%%*o=:  .=================-==========--===-===-=====-======-
 -========-==+=========================++========o=.ox*+:  .-o%@#XX#@@@@@@##%XX#%o-. .-+:+====================================-===+=========
 =+==========+=========+=====+==+======+=======+=-::ox*X*o:   :=X%####%X%##%%%Xx-.  -**o:+=======+==========================+=-=======+=====
 -========-===============--=====+=--=+===-===+-..::ox*%X%*+-.   .---===ooo+=:.   :xX%*o:-============-===-=========--====-===---===========
 -=============================-===--========+-: +=.oxXXX%XX*o=-:              .-oXXXXxo.::-=========================-===-====-============-
 =========-===============-==--======-=====-+--==@=:+x*X%%#%X*xooo++==---:-==-:+**%XX*x+. .::============================--===-=====-======-
 -============+===============-+=+====++===+==--xx -ox*XX%%%%X*xoxX%X%%XXX*xxo+x*%%XX*x=-o. ::==========+============-========--==+=========
 -===========+==================+==-======+-=x := .=ox*X%%%#%%%XX**X#@#@#%X**xo*%%%%XXx=+#x...:=====================-=====-=+=-=============
 -========-=================================X+  - :=ox*XX%###%%XX**%X%%%X%X%X***X%%%X*x=.o%= ..-+======================+=-=+==-=============
 =========================-==========+++==.+X-  :..=o***X%%##%%%%%X%%%%%%%%XX**%%%%X**o=. .::=-.+=============================-=============
 =========-======================++==-:.  .xX-  :*--+x*XX%%%%#%%#%%%#%%%##XXX%%##%X%*xx+: .:o+---++====================+====================
 -======-=-====================++--.      .oX= .=@%*o+*X%X%X###%%%##%%#%%%%%##%%%XXX**x=:+-.=o-:-::-+++===================-=++-=-===========
 -======-=-====-=============-:::..     .=:+Xo.+*+==*xoX%%%%#####%###########%%%%X*X**x-+*-ox#X*++: .:-=++======-=============---====-=====-
 ======================+==-:-::...    .-x%:=%*xx-:oxo@**X%%%%%##@###@@@#####%%#%XX*X*x+=##*#==-oX%o--  .---=++=======-========-=============
 =========+===========--+%Xo-    .:-:=+*#X--%@@-:*+-:-*ox%%%%#@########@#####%%%X*XXX*+@#%+- .. =%@*X+.   .:::==+++==-========-=============
 ============++===++oxo+=-+*oo--=--:.+=*XX==@@X-+:  : +o+=X%##%#@#%###@@##%#%%%%XXXX*+=**x .     -#@x@=...    ...-=========++===============
 -+============+o*o=--.  ..=o=:.....:x*%@@X*%%X+:..   .*x=-o%%%########@###%#%XXX%%*x+.oxo....::::*X**X=o+==--:...:..-========-============-
 -========--+o**+:.-=..-+*=...:===---x*%@@+-%#%-       xXx:o+X#%##########%##%%%Xx=o#x:ooo.   ..::%%x-*:::::-=+=+X+o=:.----===-=====-======-
 ======+==x*x=:  .=%%x+*#@x-=-::..---o*%@@ooXx:..:...  :+x-%X=x@#####@##@@###%%*+x*%@*-oxx  ..ox-.-+Xo%+++==::..=x*@@x+#*=-+x=-====---======
 ====+=-oxo:  :=oxx@#*-+*#+:::-=o***x*@%@#-...+x :    ..   :=-:+%@@##@@@#@####XxX%o+#x-+*x...:oX*x.::-ooxXxxxxx+x**@%x-*#++=++::-+==-=======
 ====-oxo=:=++=-=o=X#%+X@@%x*xx*xo=---o-o--+--+*.::    .  ::+:  .=X@#####@@@@X+=-:..X*-o%#. .-+XX*:+*o .::::---=*@#@@#*@@x=+:--:::=========-
 -++: -xo=--::::-*%@@@XX#@*==---:.. . =:o%%Xo:-%o :   .   .-o#x-:..o#@@@###@*:..:.:.*%-=-:  .:o#Xx:+%o.. . .....=+o##Xo*##X%XXXx+-.:=++=====
 -+-  o*.:-+x***x%X@@%=+x%=.....      ::-%%*X--**.:        -:X#+:o*-:X@#@@*-:-====:::.      :-xX%+:o%-.         ::=%Xx:=%X-=:-=o***+:===+===
 == .x#*:=X*xx=-:+=%%%-:-*+ .     .   .-:XX*X--xX.:. .   . :-+%X-:*X-.*@#X==+-.:ox...   .   ::XXX--oX.:.        :.oX*x:=x*.: ...:-o++.======
 =.:x@%+%*=-:::..-:+X%+:-xx :    .    .=.*X*X--o*..:       .==%#x:-%X.:XXo-.+=.+%*.-        :-X%%--x*.:.        -.oX%*.=**::     .-==o:=--=-
.- :X#x#@@-..    :.-%%o:-oX :. .       -:xXX%--x%-:=-===+oo=X*#@@%x*@+-xx-=o@Xx%@%o*++=--:::--#X*--** .         :.*%Xx.=*X..      :##*o:===-
  =XX:+@@@o    . -:-X%x:-+%:..     ...:+ox@@@X*%@X=*==---:::-++###--#ooo:::*#+=X#+-+==+++o+=%x@@@+oX%--.        -:xXX*.=X*..     :xo@@X=====
 .x@%=*X*+X=     :--*%%-:+%- :.:-=+o+++xXo@#@o-x%x =::::--==+%*@@@%*%@- =o-#%=+%%---.::::..:+=#%%+x##=*o==--::..-.*X*x:=**.:     *@%X#X.:+==
 .+*+o@@-:-x:    .-:x%X--x%*=x++o==:::.:+=#%#X=*##=*xx**XXXXX@X@@@@*%o  .@X@%%#@@x%X**xx**oo**@@%-+#*:-:-==+o+oo*xX##*:x%o..    -***-*@*.-+=
 .o*-=*#oo.-o.    :-+@@Xx%#%-=.:::::-++o#*@@@#X@@@X#xxxxooo+=*o#%#x+*+--xxo@X*X@@oX*****XXx%%@@@@*%@@xx+-:::::::o+X@@%xX@xo-:. .+.:%*%@%. ==
 :X+:x%+.=o-:- .--*XX@#X-+X*.=-=oox****X#x@@@%oX%@-=-:::::.:.=-%%#+-*-o#o :%x-+*X:=-:------xx%@@#x#@@*#**xoo++==o-XX%o-x%=o+=+-:::+@X-X%= :=
 -X--%X.. :+-o=++-=+=%XX+X#@*X***x*x+===o=#%#*:o*%.-:... ..  :-#%%-:x:=X+ .xx.-xX.:.......:--o%#*-*#*=o+xX*****%@%@@@*o#@-=..-:::=-o+.%%+..-
 =x-=%o.-  .+@X::.-oo#@@*#@@xx+---::.:..=-XXXx.=x%.:.       .--%X#=-x.+%o  x*:-x%.:        ::*%%o:+%*.:::----==oX*@@@#%@@x%xo-:::. =x:=%o:.:
 ++:X#:..   +Xx.-+x#%@@#+o*%:-.....    .-:*X#x.=*%.:.       .--%%#--*:+%o  **.-x#.:        -:x%#x.+Xx :  ......-==###=o##oXo*o=. . -x=:#o...
 *+:%x ..  .o:-+x*=++oXX--ox::.        .-:XX%x.=xX ::     .  -=@%%==*.+#o .xx:-xX.:.    .  :.*##o:+Xx .        :-=%Xo:+%x:---+     -x+=#+.- 
 %oX@o:-   -: X*::::=-*o::+X+ :        .-:%X%x:=*%.:.  .    .-=#%#=+o:+%o .x*:-*%.:   ..   -:*%%o:+%o..        ::=*X=:-%-:...o    .-%=-#o.-.
.*-*@xo+==-=::#:... .:=*o:-X* :        .-:X#@x.+X%.:.   . . .:=@##-+*:+#x .**.=X%.:  .     -:*##+:+%o.:    .   ::xX*::*X.:  =X  . .-%+=@x:+-`.split('\n');
  const width = rows[0].length;
  const height = rows.length;
  const cellW = 10, cellH = 16;
  const W = width * cellW, H = height * cellH;
  const ramp = ' .:-=+ox*X%#@';
  const noise = '01+/-{}:<>*#=%';
  const intro = 1650, interval = 6800, sweep = 1900;

  function layer() {
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.font = 'bold 16px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    return ctx;
  }

  // Cache the glyphs at high resolution so the idle portrait costs no redraws.
  let mask;
  function portraitMask() {
    if (mask) return mask;
    mask = layer();
    mask.fillStyle = '#fff';
    const alpha = [0, .19, .26, .36, .43, .51, .59, .68, .76, .85, .92, .98, 1];
    rows.forEach((row, y) => {
      for (let x = 0; x < width; x++) {
        if (row[x] === ' ') continue;
        mask.globalAlpha = alpha[ramp.indexOf(row[x])];
        mask.fillText(row[x], (x + .5) * cellW, (y + .54) * cellH);
      }
    });
    // A single soft pass keeps tiny glyphs bright when scaled down on phones.
    const soft = layer();
    soft.filter = 'blur(1.6px)';
    soft.drawImage(mask.canvas, 0, 0);
    mask.globalAlpha = .94;
    mask.drawImage(soft.canvas, 0, 0);
    return mask;
  }

  class AsciiPortrait extends HTMLElement {
    static get observedAttributes() { return ['paused', 'color']; }

    constructor() {
      super();
      const root = this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>
        :host { display:block; width:100%; aspect-ratio:1; }
        :host([hidden]) { display:none; }
        canvas { display:block; width:100%; height:100%; }
      </style>`;
      this.ctx = layer();
      const canvas = this.ctx.canvas;
      canvas.setAttribute('aria-hidden', 'true');
      root.append(canvas);
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.elapsed = 0;
      this.visible = false;
      this.tick = this.tick.bind(this);
      this.sync = this.sync.bind(this);
      this.observer = new IntersectionObserver(([entry]) => {
        this.visible = entry.isIntersecting;
        this.sync();
      });
      canvas.addEventListener('pointermove', e => {
        if (e.pointerType === 'touch' || !this.running) return;
        const rect = canvas.getBoundingClientRect();
        this.pointer = [(e.clientX - rect.left) * W / rect.width,
                        (e.clientY - rect.top) * H / rect.height];
        this.requestPaint();
      });
      canvas.addEventListener('pointerleave', () => {
        this.pointer = null;
        if (this.running) this.requestPaint();
      });
    }

    connectedCallback() {
      if (!this.hasAttribute('role')) this.setAttribute('role', 'img');
      if (!this.hasAttribute('aria-label')) this.setAttribute('aria-label', 'ASCII portrait');
      this.observer.observe(this);
      document.addEventListener('visibilitychange', this.sync);
      this.motion.addEventListener('change', this.sync);
      this.sync();
    }

    disconnectedCallback() {
      this.observer.disconnect();
      document.removeEventListener('visibilitychange', this.sync);
      this.motion.removeEventListener('change', this.sync);
      this.stop();
    }

    attributeChangedCallback() { if (this.isConnected) this.sync(); }
    pause() { this.setAttribute('paused', ''); }
    play() { this.removeAttribute('paused'); }
    replay() {
      this.stop();
      this.elapsed = 0;
      if (this.hasAttribute('paused')) this.play();
      else this.sync();
    }

    stop() {
      if (this.running) this.elapsed = performance.now() - this.start;
      this.running = false;
      cancelAnimationFrame(this.frame);
      clearTimeout(this.timer);
      this.frame = 0;
    }

    sync() {
      this.stop();
      this.pointer = null;
      this.ink = this.getAttribute('color') || '#00efff';
      if (!CSS.supports('color', this.ink)) this.ink = '#00efff';
      if (this.motion.matches || this.hasAttribute('paused')) {
        this.paint(intro);
        return;
      }
      if (!this.visible || document.hidden) return;
      this.start = performance.now() - this.elapsed;
      this.running = true;
      this.lastPaint = -Infinity;
      this.requestPaint();
    }

    requestPaint() {
      clearTimeout(this.timer);
      if (!this.frame) this.frame = requestAnimationFrame(this.tick);
    }

    tick(now) {
      this.frame = 0;
      if (!this.running) return;
      const t = Math.max(0, now - this.start);
      if (now - this.lastPaint < 32) return this.requestPaint();
      this.lastPaint = now;
      this.paint(t);
      const phase = (t - intro) % interval;
      // Sleep between sweeps. Pointer events can wake the renderer early.
      if (t < intro || phase >= interval - sweep)
        this.requestPaint();
      else
        this.timer = setTimeout(() => this.requestPaint(), interval - sweep - phase);
    }

    paint(t) {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, W, H);
      const art = portraitMask().canvas;
      if (t < intro) {
        // A cascade of temporary characters resolves into the real rows.
        ctx.fillStyle = '#fff';
        for (let x = 0; x < width; x++) {
          const delay = 300 * (.5 + .5 * Math.sin(x * 83.12)) + 180 * x / width;
          const head = Math.floor((t - delay) * (height + 9) / (intro - 480));
          const settled = Math.min(height, head - 8);
          const left = x * cellW;
          if (settled > 0) {
            const h = settled * cellH;
            ctx.drawImage(art, left, 0, cellW, h, left, 0, cellW, h);
          }
          for (let y = Math.max(0, settled); y < Math.min(height, head); y++) {
            const i = (x * 31 + y * 7 + Math.floor(t / 55)) % noise.length;
            ctx.globalAlpha = .25 + .75 * (y - settled) / 8;
            ctx.fillText(noise[i], left + cellW / 2, (y + .54) * cellH);
          }
          ctx.globalAlpha = 1;
        }
      } else {
        ctx.drawImage(art, 0, 0);
      }

      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = this.ink;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-atop';
      const phase = (t - intro) % interval;
      if (phase >= interval - sweep) {
        const y = ((phase - interval + sweep) / sweep) * (H + 640) - 320;
        const beam = ctx.createLinearGradient(0, y - 150, 48, y + 150);
        beam.addColorStop(0, 'rgba(255,255,255,0)');
        beam.addColorStop(.5, 'rgba(255,255,255,.72)');
        beam.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = beam;
        ctx.fillRect(0, 0, W, H);
      }
      if (this.pointer) {
        const [x, y] = this.pointer;
        const light = ctx.createRadialGradient(x, y, 0, x, y, 245);
        light.addColorStop(0, 'rgba(255,255,255,.95)');
        light.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = light;
        ctx.fillRect(x - 245, y - 245, 490, 490);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  customElements.define('ascii-portrait', AsciiPortrait);
})();
