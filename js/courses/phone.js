TS.course({id:'phone',title:'Smartphones & Tablets',color:'orange',mins:25,
 blurb:'Buttons, swipes, settings and apps, plus how to make the screen easier to read and use.',
 lessons:[
 {t:'Finding your way around',h:`
  <p>A smartphone is a small computer that also makes calls. Almost everyone in the U.S. has one of two kinds: an <strong>iPhone</strong>, made by Apple, or an <strong>Android</strong> phone, made by Samsung, Google, Motorola and others. They look a little different but work the same way.</p>
  <h3>Moves to know</h3>
  <div class="table-scroll"><table class="t"><thead><tr><th>Move</th><th>How</th><th>What it does</th></tr></thead><tbody>
   <tr><td><strong>Tap</strong></td><td>Touch once, lightly</td><td>Opens or chooses something</td></tr>
   <tr><td><strong>Press and hold</strong></td><td>Touch and wait a second</td><td>Shows more choices</td></tr>
   <tr><td><strong>Swipe</strong></td><td>Slide your finger</td><td>Scrolls, or changes screens</td></tr>
   <tr><td><strong>Pinch</strong></td><td>Two fingers together or apart</td><td>Makes a photo or map smaller or bigger</td></tr>
  </tbody></table></div>
  <p><strong>Lost?</strong> Swipe up from the bottom edge, or press the Home button if your phone has one. That takes you back to the home screen, and nothing is harmed.</p>
  <h3>Make it fit you</h3>
  <p>Open the <strong>Settings</strong> app (it looks like a gear). Under <strong>Display</strong> or <strong>Accessibility</strong> you can make the words bigger, the screen brighter, and the sound louder.</p>
  <div class="tip"><b>Touch not working?</b>Use the pad of your finger, not the nail. A quick, light touch works better than a hard press.</div>`},
 {t:'Calls, texts, and contacts',h:`
  <p>Save the people you know in <strong>Contacts</strong>. Then their name shows when they call, and you can let unknown numbers go to voicemail.</p>
  <h3>Calls</h3>
  <ul><li>Tap the green phone symbol to call. The red one hangs up.</li><li><strong>Speaker</strong> lets you hear without holding the phone to your ear.</li><li>If you don't know the number, let it ring. Real callers leave a message.</li></ul>
  <h3>Texts</h3>
  <ul><li>A <strong>text</strong> is a short written message to a phone number.</li><li>In a <strong>group text</strong>, everyone sees every reply.</li><li>Tap the camera or plus sign to send a photo.</li></ul>
  <h3>In an emergency</h3>
  <p>Any phone can dial <strong>911</strong>, even when it's locked. On the lock screen, tap <strong>Emergency</strong>. You can also store medical information there for first responders: look for "Medical ID" on an iPhone or "Emergency information" on Android.</p>
  <div class="tip warn"><b>Caller ID can lie</b>Scammers can make any name or number appear on your screen, even your bank's. Hang up and call back using a number you already have.</div>`},
 {t:'Apps and permissions',h:`
  <p>An <strong>app</strong> is a program for your phone. Get apps only from the official store: the <strong>App Store</strong> on iPhone, or the <strong>Play Store</strong> on Android. Never install one because a caller or a pop-up told you to.</p>
  <h3>Before you install</h3>
  <ul><li>Check who made it. The bank's app should be made by the bank.</li><li>Look at how many people use it and read a few poor reviews, not just the good ones.</li><li>"Free" apps may show ads or charge later. Look for the words "in-app purchases."</li></ul>
  <h3>What are permissions?</h3>
  <p>Apps ask before using your camera, microphone, location or contacts. Ask yourself one question: <strong>does this app need that to do its job?</strong> A map needs your location. A flashlight doesn't need your contacts.</p>
  <p>Changed your mind? Go to <strong>Settings</strong>, find the app, and switch the permission off.</p>
  <div class="tip"><b>Good middle ground</b>For location, choose <strong>While using the app</strong>. It won't follow you around after you close it.</div>`},
 {t:'Battery, storage, and a lost phone',h:`
  <h3>When the battery won't last</h3>
  <ul><li>Turn the screen brightness down. The screen uses the most power.</li><li>Switch on <strong>Low Power Mode</strong> or <strong>Battery Saver</strong>.</li><li>Charge overnight if you like. Modern phones stop when they're full.</li></ul>
  <h3>When it says storage is full</h3>
  <p>Photos and videos are usually the reason. Delete long videos and apps you never open, or move photos to a cloud service or a computer.</p>
  <h3>Get ready before you lose it</h3>
  <ol><li>Set a <strong>screen lock</strong>: a six-digit code, a fingerprint, or your face.</li><li>Turn on <strong>Find My</strong> (iPhone) or <strong>Find Hub</strong> (Android, once called Find My Device).</li><li>Turn on automatic <strong>backup</strong> so your photos and contacts are safe.</li></ol>
  <p>If the phone goes missing, sign in from any computer to make it ring, see it on a map, or lock it.</p>
  <div class="tip"><b>Avoid easy codes</b>Skip 123456, 000000 and your birthday. Those are the first ones a thief tries.</div>`}
 ],
 acts:[
 {type:'phone',title:'Set up this phone',say:'Four small jobs on a practice phone. Nothing here changes your own device.'},
 {type:'sort',title:'Answer it, or let it go?',say:'Your phone lights up. What do you do?',bins:['Answer or reply','Let it go'],items:[['Your daughter, saved in your contacts, is calling.',0,'You know the caller.'],['An unknown number calls twice in a row.',1,'Let it go to voicemail. Real callers leave a message.'],['A text from an unknown number: “You’ve been selected!”',1,'Delete it. Don’t reply.'],['The mechanic you called this morning is texting that your truck is ready.',0,'You were expecting this one.'],['Your bank’s name shows up and a voice asks for your PIN.',1,'Caller ID can be faked. Hang up and call the number on your card.']]},
 {type:'sort',title:'Allow or don’t allow?',say:'Does the app need it to do its job?',bins:['Allow','Don’t allow'],items:[['A map app wants your location',0,'It can’t give directions without it.'],['A flashlight app wants your contacts',1,'A light has no use for your friends’ phone numbers.'],['A video-call app wants your camera',0,'That is how people see you.'],['A Solitaire game wants your microphone',1,'Cards don’t need to hear you.'],['A weather app wants your location while you use it',0,'It needs to know where to forecast.'],['A coupon app wants to read your text messages',1,'Your texts can hold private codes.']]},
 {type:'match',title:'Phone first aid',say:'Tap a problem, then tap the fix.',pairs:[['Battery dies by noon','Lower the brightness'],['Storage is full','Delete long videos'],['Phone is lost','Sign in to Find My or Find Hub'],['Words are too small','Change text size in Settings'],['An app is frozen','Close the app and open it again']]}
 ],
 quiz:[
 {q:'You’re lost in an app and want to get back to the start. What should you do?',o:['Turn the phone off','Swipe up from the bottom or press Home','Delete the app','Call 911'],a:1,w:'That takes you to the home screen. Nothing is lost.'},
 {q:'A flashlight app asks to see your contacts. What is the best answer?',o:['Allow it','Don’t allow it','Buy a new phone','Give it your password too'],a:1,w:'A flashlight doesn’t need your contacts to turn on a light.'},
 {q:'Where should you get apps?',o:['From a link in a text','From a pop-up','From the official App Store or Play Store','From a caller who offers help'],a:2,w:'Official stores check apps and remove many bad ones.'},
 {q:'Your phone is locked and you need an ambulance. Can you still call?',o:['No, you need the code','Yes, tap Emergency and dial 911','Only on Wi-Fi','Only on an iPhone'],a:1,w:'Any phone can call 911 from the lock screen.'},
 {q:'What usually fills up a phone’s storage?',o:['Phone calls','Photos and videos','The clock','Contacts'],a:1,w:'Videos especially. One long video can take more room than thousands of contacts.'},
 {q:'What should you set up before you ever lose your phone?',o:['A screen lock and Find My or Find Hub','A new ringtone','A second charger','A brighter screen'],a:0,w:'The lock protects what’s on it, and the finder helps you get it back.'},
 {q:'Your bank’s name appears on caller ID and the caller wants your PIN. What do you do?',o:['Give it, the name is right there','Hang up and call the number on your card','Text it instead','Ask them to call back later'],a:1,w:'Caller ID can be faked, and a bank never asks for your PIN.'}
 ]});
