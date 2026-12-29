TS.course({id:'computer',title:'How a Computer Works',color:'blue',mins:25,
 blurb:'The parts inside the box, what software is, and how to turn things on and off the right way.',
 lessons:[
 {t:'What is a computer?',h:`
  <p>A computer is a machine that takes in information, works on it, stores it, and shows you the result. Every computer, from a phone to a laptop to the one at the library, does these same four jobs.</p>
  <div class="flow">
    <div class="node"><b>Input</b><small>keyboard, mouse, touch, microphone</small></div><span class="arrow">→</span>
    <div class="node"><b>Processing</b><small>the CPU does the work</small></div><span class="arrow">→</span>
    <div class="node"><b>Storage</b><small>saves your files</small></div><span class="arrow">→</span>
    <div class="node"><b>Output</b><small>screen, speakers, printer</small></div>
  </div>
  <p>When you type a letter, the keyboard is the <strong>input</strong>. The computer <strong>processes</strong> each key you press, <strong>stores</strong> the letter when you save it, and the screen shows it to you as <strong>output</strong>.</p>
  <h3>Common kinds of computers</h3>
  <ul><li><strong>Desktop:</strong> sits on a desk with a separate screen, keyboard and mouse.</li><li><strong>Laptop:</strong> everything folds into one portable case and runs on a battery.</li><li><strong>Tablet and smartphone:</strong> small computers you control by touching the screen.</li></ul>
  <div class="tip"><b>Good to know</b>You can't break a computer by clicking the wrong thing. Almost every mistake can be undone. Exploring is how everyone learns.</div>`},
 {t:'Hardware: the parts you can touch',h:`
  <p><strong>Hardware</strong> means the physical parts of a computer. Here are the ones that matter most, with an everyday comparison for each.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Part</th><th>What it does</th><th>Think of it like…</th></tr></thead><tbody>
   <tr><td><strong>CPU</strong> (processor)</td><td>Follows instructions and does the calculations.</td><td>The cook in a kitchen</td></tr>
   <tr><td><strong>RAM</strong> (memory)</td><td>Holds what you're working on right now. Cleared when the computer turns off.</td><td>The countertop the cook works on</td></tr>
   <tr><td><strong>Storage</strong> (hard drive or SSD)</td><td>Keeps your files and programs, even when the power is off.</td><td>The pantry and fridge</td></tr>
   <tr><td><strong>Motherboard</strong></td><td>The main board that connects all the parts.</td><td>The kitchen itself</td></tr>
   <tr><td><strong>Power supply / battery</strong></td><td>Delivers electricity to everything.</td><td>The gas line to the stove</td></tr>
  </tbody></table></div>
  <div class="compare"><div><h3>More RAM</h3><p>A bigger countertop. You can have more programs and browser tabs open without slowing down.</p></div><div><h3>More storage</h3><p>A bigger pantry. You can keep more photos, videos and documents.</p></div></div>
  <p>Storage is measured in <strong>gigabytes (GB)</strong> and <strong>terabytes (TB)</strong>. One terabyte is about 1,000 gigabytes, which is enough for roughly 250,000 phone photos.</p>`},
 {t:'Software and the operating system',h:`
  <p><strong>Software</strong> is the set of instructions that tells hardware what to do. You can't touch software, but you use it every time you click something.</p>
  <h3>The operating system</h3>
  <p>The <strong>operating system</strong> (OS) is the main program that runs the whole computer. It starts when you turn the computer on, manages your files, and lets you open other programs. The most common ones are:</p>
  <ul><li><strong>Windows</strong>, made by Microsoft, on most desktops and laptops</li><li><strong>macOS</strong>, made by Apple, on Mac computers</li><li><strong>ChromeOS</strong>, made by Google, on Chromebooks</li><li><strong>Android</strong> and <strong>iOS</strong> on phones and tablets</li></ul>
  <h3>Apps and programs</h3>
  <p>Programs (also called <strong>applications</strong> or <strong>apps</strong>) do specific jobs: a web browser for the internet, a word processor for letters, a spreadsheet for budgets. You open them from the Start menu on Windows, the Dock on a Mac, or the home screen on a phone.</p>
  <div class="tip"><b>Updates</b>When your computer asks to install updates, say yes. Updates fix problems and close security holes that criminals look for.</div>`},
 {t:'Turning it on, off, and restarting',h:`
  <p>How you shut down a computer matters. Holding the power button or pulling the plug can lose your unsaved work and, over time, damage files.</p>
  <h3>To shut down properly</h3>
  <ul><li><strong>Windows:</strong> click the <strong>Start</strong> button, then the power icon, then <strong>Shut down</strong>.</li><li><strong>Mac:</strong> click the Apple menu in the top-left corner, then <strong>Shut Down</strong>.</li><li><strong>Chromebook:</strong> click the clock in the bottom-right corner, then the power icon.</li></ul>
  <h3>When something isn't working</h3>
  <p><strong>Restart first.</strong> It's the single most useful fix in computing. Restarting clears out the RAM and gives every program a fresh start. IT professionals try it before anything else.</p>
  <div class="tip warn"><b>Only if it's frozen</b>If the screen won't respond at all for several minutes, press and hold the power button for about 10 seconds until it turns off. Wait a moment, then press it again to turn it back on.</div>`}
 ],
 quiz:[
 {q:'Which part of the computer keeps your photos saved even after you turn it off?',o:['RAM','Storage (hard drive or SSD)','The CPU','The monitor'],a:1,w:'Storage keeps files when the power is off. RAM is cleared every time the computer shuts down.'},
 {q:'A keyboard and a mouse are examples of…',o:['Output devices','Storage','Input devices','Software'],a:2,w:'You use them to put information into the computer, so they are input devices.'},
 {q:'What is an operating system?',o:['The main program that runs the computer, like Windows or macOS','A type of cable','The fan that cools the computer','A website for buying computers'],a:0,w:'The operating system starts when the computer turns on and manages everything else.'},
 {q:'Your computer is acting strange and slow. What should you try first?',o:['Unplug it from the wall','Buy a new computer','Restart it','Call your bank'],a:2,w:'Restarting clears memory and fixes a surprising number of problems.'},
 {q:'In the kitchen comparison, RAM is like…',o:['The pantry','The countertop you work on','The cook','The front door'],a:1,w:'RAM holds what you are working on right now, like a countertop. More RAM means more room to work.'}
 ]});

TS.extend('computer',{
 lessons:[
 {t:'Cables, plugs, and ports',h:`
  <p>A <strong>port</strong> is a socket on the side or back of a computer where a cable plugs in. Each kind has its own shape, so a plug only fits where it belongs. If it won't go in gently, turn it over or try another port. Never force it.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Port</th><th>What it looks like</th><th>What plugs in</th></tr></thead><tbody>
   <tr><td><strong>USB-A</strong></td><td>Flat rectangle</td><td>Mouse, keyboard, printer, flash drive</td></tr>
   <tr><td><strong>USB-C</strong></td><td>Small oval, fits either way up</td><td>Newer phones and laptops, chargers</td></tr>
   <tr><td><strong>HDMI</strong></td><td>Wide, with two slanted corners</td><td>Monitor or TV</td></tr>
   <tr><td><strong>Ethernet</strong></td><td>Square, like a fat phone jack, clicks in</td><td>Internet cable from the router</td></tr>
   <tr><td><strong>Headphone jack</strong></td><td>Small round hole</td><td>Headphones or speakers</td></tr>
  </tbody></table></div>
  <h3>Taking care of your computer</h3>
  <ul><li>Keep drinks away from laptops. Liquid is the quickest way to ruin one.</li><li>Leave space around the vents. A computer that can't breathe gets hot and slows down.</li><li>Use a surge protector, especially in storm season.</li><li>Wipe the screen with a soft, slightly damp cloth. Don't spray cleaner on it directly.</li></ul>
  <div class="tip"><b>When something stops working</b>Check the cable first. A loose plug is behind a lot of "broken" printers, screens and keyboards.</div>`}
 ],
 acts:[
 {type:'sort',title:'Input, output, or storage?',say:'Decide what each part does.',bins:['Input','Output','Storage'],items:[
  ['Keyboard',0,'You use it to put words into the computer.'],['Printer',1,'It gives you results on paper.'],['USB flash drive',2,'It holds files, even when unplugged.'],['Microphone',0,'It sends your voice into the computer.'],['Speakers',1,'They play sound out to you.'],['Hard drive',2,'It keeps your files when the power is off.'],['Mouse',0,'It sends your movements and clicks in.'],['Monitor',1,'The screen shows you the result.']]},
 {type:'match',title:'Match the part to its job',say:'Tap a part, then tap what it does.',pairs:[['CPU','Follows instructions, like the cook'],['RAM','Holds what you are working on now'],['Storage','Keeps files when the power is off'],['Motherboard','Connects all the parts'],['Power supply','Feeds electricity to everything']]},
 {type:'sort',title:'Hardware or software?',say:'If you can touch it, it is hardware.',bins:['Hardware','Software'],items:[['Laptop screen',0,'You can touch a screen.'],['Windows',1,'Windows is an operating system, which is software.'],['Web browser',1,'A browser is a program.'],['Printer',0,'A printer is a physical machine.'],['Solitaire',1,'A game is a program.'],['Webcam',0,'A camera is a physical part.'],['Router',0,'It is a box you can hold.'],['Android',1,'Android is the operating system on many phones.']]},
 {type:'order',title:'The screen is frozen. Now what?',say:'Tap the steps in the order you would try them.',steps:['Wait a minute to see if it catches up','Hold the power button for about 10 seconds until it turns off','Wait a moment, then press the power button again','Open your document and check your work'],done:'Patience first, power button second. That order saves the most work.'},
 {type:'match',title:'What plugs in where?',say:'Tap a port, then tap what goes in it.',pairs:[['HDMI','A monitor or TV'],['Ethernet','The internet cable from the router'],['USB-A','A mouse or flash drive'],['USB-C','A newer phone charger'],['Headphone jack','A pair of headphones']]}
 ],
 quiz:[
 {q:'Your printer suddenly does nothing. What should you check first?',o:['That the cable and power are plugged in','That you need a new printer','That your password is strong','That the Recycle Bin is empty'],a:0,w:'Loose cables cause a lot of problems, and checking takes seconds.'},
 {q:'Which port connects a computer to a TV?',o:['Ethernet','HDMI','Headphone jack','USB flash drive'],a:1,w:'HDMI carries both picture and sound to a TV or monitor.'},
 {q:'Your computer asks to install an update. What is the best answer?',o:['Say yes when you can spare a few minutes','Never update','Unplug the computer','Call the number in the pop-up'],a:0,w:'Updates from your computer’s own settings fix problems and close security holes.'}
 ]});
