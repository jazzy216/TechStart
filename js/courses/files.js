TS.course({id:'files',title:'Mouse, Keyboard & Files',color:'green',mins:25,
 blurb:'Clicking, typing shortcuts, and keeping documents organized in folders so you can find them again.',
 lessons:[
 {t:'Using the mouse and touchpad',h:`
  <p>The mouse moves the <strong>pointer</strong> (the small arrow) on the screen. On a laptop, the <strong>touchpad</strong> below the keyboard does the same job with your finger.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Action</th><th>How</th><th>Used for</th></tr></thead><tbody>
   <tr><td><strong>Click</strong></td><td>Press the left button once</td><td>Select something, press a button, follow a link</td></tr>
   <tr><td><strong>Double-click</strong></td><td>Press the left button twice, quickly</td><td>Open a file or folder</td></tr>
   <tr><td><strong>Right-click</strong></td><td>Press the right button once</td><td>Show a menu of extra options</td></tr>
   <tr><td><strong>Drag</strong></td><td>Hold the left button down while moving</td><td>Move a file, select a block of text</td></tr>
   <tr><td><strong>Scroll</strong></td><td>Roll the wheel, or slide two fingers on a touchpad</td><td>Move up and down a page</td></tr>
  </tbody></table></div>
  <div class="tip"><b>Practice tip</b>Solitaire was first included with Windows partly to teach people to click and drag. Any card game is still good practice.</div>`},
 {t:'Keyboard shortcuts worth knowing',h:`
  <p>Shortcuts let you do common tasks without hunting through menus. Hold the first key, tap the second, then let go. On a Mac, use <kbd>Cmd</kbd> wherever you see <kbd>Ctrl</kbd>.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Shortcut</th><th>What it does</th></tr></thead><tbody>
   <tr><td><kbd>Ctrl</kbd> + <kbd>C</kbd></td><td>Copy the selected text or file</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>V</kbd></td><td>Paste what you copied</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>X</kbd></td><td>Cut (copy and remove from the original spot)</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>Z</kbd></td><td><strong>Undo</strong> your last action. Your best friend.</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>S</kbd></td><td>Save the document you're working on</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>F</kbd></td><td>Find a word on the page</td></tr>
   <tr><td><kbd>Ctrl</kbd> + <kbd>P</kbd></td><td>Print</td></tr>
  </tbody></table></div>
  <h3>Other keys to know</h3>
  <ul><li><kbd>Shift</kbd> makes a capital letter while you hold it.</li><li><kbd>Caps Lock</kbd> makes every letter capital until you press it again. If your password suddenly "doesn't work," check this first.</li><li><kbd>Backspace</kbd> erases to the left of the cursor; <kbd>Delete</kbd> erases to the right.</li><li><kbd>Enter</kbd> starts a new line or confirms a choice.</li></ul>`},
 {t:'Files and folders',h:`
  <p>A <strong>file</strong> is one saved item: a letter, a photo, a song. A <strong>folder</strong> is a container that holds files, just like a paper folder in a filing cabinet. Folders can hold other folders.</p>
  <div class="flow">
    <div class="node"><b>Documents</b><small>folder</small></div><span class="arrow">→</span>
    <div class="node"><b>Taxes</b><small>folder</small></div><span class="arrow">→</span>
    <div class="node"><b>2026</b><small>folder</small></div><span class="arrow">→</span>
    <div class="node"><b>W-2.pdf</b><small>file</small></div>
  </div>
  <p>That path tells you exactly where a file lives. On Windows you browse folders with <strong>File Explorer</strong> (the yellow folder icon). On a Mac it's <strong>Finder</strong> (the blue face icon).</p>
  <h3>File extensions</h3>
  <p>The letters after the dot in a file name tell you what kind of file it is: <code>.docx</code> is a Word document, <code>.pdf</code> is a document that looks the same everywhere, <code>.jpg</code> is a photo, <code>.xlsx</code> is an Excel spreadsheet.</p>
  <div class="tip"><b>Name things clearly</b>"Electric bill March 2026" is easy to find later. "Scan0047" is not.</div>`},
 {t:'Saving, finding, and the Recycle Bin',h:`
  <h3>Save vs. Save As</h3>
  <p><strong>Save</strong> updates the file you already have. <strong>Save As</strong> makes a new copy, and asks you for a name and a folder. Use Save As the first time you save something, so you choose where it goes.</p>
  <h3>Finding a lost file</h3>
  <ul><li>Click the search box on the taskbar (Windows) or press <kbd>Cmd</kbd> + <kbd>Space</kbd> (Mac) and type part of the file name.</li><li>Check the <strong>Downloads</strong> folder. Most things you get from the internet or email land there.</li><li>In most programs, <strong>File → Open Recent</strong> shows what you worked on lately.</li></ul>
  <h3>Deleting</h3>
  <p>When you delete a file it goes to the <strong>Recycle Bin</strong> (Windows) or <strong>Trash</strong> (Mac) first. You can open the bin and restore it if you change your mind. Emptying the bin removes the files for good.</p>
  <div class="tip warn"><b>Back up what matters</b>Keep a second copy of important files, like family photos and tax records, on a USB drive or a cloud service such as OneDrive, iCloud, or Google Drive.</div>`}
 ],
 quiz:[
 {q:'How do you usually open a file or folder on a desktop computer?',o:['Right-click it once','Double-click it','Drag it to the Recycle Bin','Press Caps Lock'],a:1,w:'Double-clicking opens files and folders. Right-clicking shows a menu of options.'},
 {q:'Which shortcut undoes your last action?',o:['Ctrl + Z','Ctrl + P','Ctrl + S','Ctrl + F'],a:0,w:'Ctrl + Z (Cmd + Z on a Mac) undoes the last thing you did.'},
 {q:'A file is named "Grandkids.jpg". What kind of file is it most likely?',o:['A spreadsheet','A song','A photo','A program'],a:2,w:'.jpg is the most common file type for photos.'},
 {q:'You downloaded a form from a website and can’t find it. Where should you look first?',o:['The Recycle Bin','The Downloads folder','The Control Panel','The printer'],a:1,w:'Files from the internet and email attachments usually save to Downloads.'},
 {q:'You deleted a file by accident. What can you do?',o:['Nothing, it’s gone forever','Open the Recycle Bin or Trash and restore it','Restart the computer','Press Caps Lock'],a:1,w:'Deleted files wait in the Recycle Bin or Trash until it is emptied.'}
 ]});

TS.extend('files',{
 lessons:[
 {t:'Getting comfortable with typing',h:`
  <p>You don't need to type fast. You need to type without dread. A little practice each day does more than one long session.</p>
  <h3>Where your fingers rest</h3>
  <p>Put your left fingers on <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> and your right fingers on <kbd>J</kbd> <kbd>K</kbd> <kbd>L</kbd> <kbd>;</kbd>. The <kbd>F</kbd> and <kbd>J</kbd> keys have small bumps, so you can find them without looking. Both thumbs rest on the space bar.</p>
  <h3>Keys that trip people up</h3>
  <ul><li><strong>The @ sign:</strong> hold <kbd>Shift</kbd> and press <kbd>2</kbd>. You need it in every email address.</li><li><strong>The underscore _ :</strong> hold <kbd>Shift</kbd> and press the dash key, next to the zero.</li><li><strong>Question mark:</strong> hold <kbd>Shift</kbd> and press the slash key, near the right Shift.</li><li><strong>Zero and the letter O</strong> look alike but are different keys. The number 1 and the lowercase letter L are too.</li></ul>
  <div class="tip"><b>On a phone or tablet</b>Tap the <strong>123</strong> key to reach numbers and symbols, and <strong>ABC</strong> to go back to letters. The microphone key lets you speak instead of type.</div>`}
 ],
 acts:[
 {type:'mouse',title:'Click practice',say:'Six targets, no timer. Do what each one asks.'},
 {type:'match',title:'Shortcut match-up',say:'Tap a shortcut, then tap what it does.',pairs:[['Ctrl + C','Copy'],['Ctrl + V','Paste'],['Ctrl + Z','Undo the last thing'],['Ctrl + S','Save'],['Ctrl + F','Find a word on the page'],['Ctrl + P','Print']]},
 {type:'filecab',title:'Put the files away',say:'Tap a file, then tap the folder it belongs in.'},
 {type:'order',title:'Save it where you can find it',say:'You just typed a letter. Tap the steps in order to save it for the first time.',steps:['Choose File, then Save As','Open the Documents folder','Type a clear name, like Letter to landlord March','Click Save'],done:'Now the letter has a name and a home.'},
 {type:'typing',title:'Typing practice',say:'Type each line just as you see it. Take all the time you want.'}
 ],
 quiz:[
 {q:'How do you type the @ sign on most keyboards?',o:['Hold Shift and press 2','Press Caps Lock twice','Hold Ctrl and press A','Press the space bar'],a:0,w:'Shift + 2 makes the @ sign. You will need it for email.'},
 {q:'Your password is right but the computer says it is wrong. What should you check?',o:['The printer','Whether Caps Lock is on','The Recycle Bin','The headphones'],a:1,w:'Caps Lock turns every letter into a capital, and passwords care about capitals.'},
 {q:'Which file name will be easiest to find next year?',o:['Document1','Scan0047','Car insurance card 2026','New new final'],a:2,w:'A clear name says what the file is and when it is from.'}
 ]});
