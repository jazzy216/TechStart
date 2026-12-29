TS.course({id:'everyday',title:'Getting Things Done Online',color:'blue',mins:30,
 blurb:'Fill out forms, shop safely, join a video call, apply for a job, and use health and government sites.',
 lessons:[
 {t:'Accounts and online forms',h:`
  <p>Many websites ask you to make an <strong>account</strong> so they know who you are next time. You'll usually give your name, your email, and a new password.</p>
  <h3>How forms work</h3>
  <ul><li>Click inside a box and type. Press <kbd>Tab</kbd> to jump to the next one.</li><li>A star <strong>*</strong> means that box is required.</li><li>A <strong>drop-down</strong> shows a list when you click its arrow.</li><li><strong>Checkboxes</strong> let you pick several. <strong>Round buttons</strong> let you pick one.</li><li>If the form won't go through, look for red words. They tell you what to fix.</li></ul>
  <h3>Check your email</h3>
  <p>After you sign up, most sites send a message with a link to <strong>confirm</strong> your address. It's normal when you just signed up a minute ago. If you didn't sign up, delete it.</p>
  <h3>Boxes worth reading</h3>
  <p>Look for a box that's already checked, such as "Send me offers." Click it to turn it off. You can say no and still finish.</p>
  <div class="tip"><b>Take your time</b>Some sites sign you out after a while to protect you. Gather your papers before you start a long form.</div>`},
 {t:'Shopping and paying safely',h:`
  <p>Shopping online follows the same steps nearly everywhere: find the item, add it to your <strong>cart</strong>, then go to <strong>checkout</strong> to enter your address and pay.</p>
  <h3>Before you buy from a new store</h3>
  <ul><li>Search the store's name plus the word "complaints."</li><li>Look for a street address and a phone number that works.</li><li>Be careful with prices that are far below everyone else's.</li><li>Read the return policy. If there isn't one, leave.</li></ul>
  <h3>How to pay</h3>
  <p>A <strong>credit card</strong> gives you strong protection because you can dispute a bad charge. A debit card takes money straight from your bank account. Never pay a stranger with gift cards, wire transfers or cryptocurrency. That money is almost impossible to get back.</p>
  <h3>After you order</h3>
  <p>Save the confirmation email. It has your order number and a way to track the package.</p>
  <div class="tip warn"><b>Watch for "free trials"</b>Many turn into a monthly charge. Write the end date on your calendar and cancel before then.</div>`},
 {t:'Video calls',h:`
  <p>A <strong>video call</strong> lets you see and hear someone over the internet. FaceTime, Zoom, Google Meet and WhatsApp all work much the same way. Doctors use them too, for <strong>telehealth</strong> visits.</p>
  <h3>Joining a call</h3>
  <ol><li>Tap the link in the invitation a few minutes early.</li><li>Say <strong>Allow</strong> when asked to use your camera and microphone.</li><li>Tap <strong>Join</strong>.</li></ol>
  <h3>The four buttons</h3>
  <ul><li><strong>Microphone:</strong> a line through it means you're <strong>muted</strong> and nobody can hear you.</li><li><strong>Camera:</strong> a line through it means nobody can see you.</li><li><strong>Speaker:</strong> how loud they sound to you.</li><li><strong>Leave</strong> (red): ends the call for you.</li></ul>
  <h3>Look and sound your best</h3>
  <ul><li>Face a window or lamp. Light behind you makes you a shadow.</li><li>Prop the phone at eye level against some books.</li><li>If it's choppy, move closer to the router.</li></ul>
  <div class="tip"><b>"You're on mute"</b>Everyone hears it sooner or later. If people wave at you and point to their ears, check the microphone button.</div>`},
 {t:'Jobs, health, and government sites',h:`
  <h3>Applying for a job</h3>
  <p>Save your resume as a <strong>PDF</strong> so it looks the same on every computer. Name it clearly, like <code>Ray Whitaker Resume.pdf</code>. To attach it, click <strong>Upload</strong> or <strong>Choose file</strong>, find it in Documents, and click Open.</p>
  <p>A real employer never asks you to pay for a job, buy equipment with a check they mail you, or interview only by text message.</p>
  <h3>Your health online</h3>
  <p>Most clinics have a <strong>patient portal</strong>, a private website where you can see test results, ask for refills, and message the office. Get the address from the clinic itself.</p>
  <h3>Government websites</h3>
  <p>Look for <strong>.gov</strong> at the end of the domain name. Only government offices can use it.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Need</th><th>Go to</th></tr></thead><tbody>
   <tr><td>Social Security</td><td><code>ssa.gov</code></td></tr>
   <tr><td>Medicare</td><td><code>medicare.gov</code></td></tr>
   <tr><td>Taxes</td><td><code>irs.gov</code></td></tr>
   <tr><td>Tennessee services</td><td><code>tn.gov</code></td></tr>
   <tr><td>Town of Ashland City</td><td><code>ashlandcitytn.gov</code></td></tr>
   <tr><td>Cheatham County offices</td><td><code>cheathamcountytn.gov</code></td></tr>
   <tr><td>Tennessee jobs</td><td><code>jobs4tn.gov</code></td></tr>
  </tbody></table></div>
  <div class="tip"><b>Free forms are free</b>If a site wants money for a government form, check that you're on the .gov site. Copycats charge for things that cost nothing.</div>`}
 ],
 acts:[
 {type:'form',title:'Sign up for a library card',say:'A practice form. Use made-up details. Nothing is saved or sent.'},
 {type:'sort',title:'Would you shop here?',say:'Good sign or bad sign?',bins:['Good sign','Bad sign'],items:[['The store lists a street address and phone number',0,'You can check both.'],['A $900 mower is on sale for $49',1,'If it seems too good, it usually is.'],['It only takes gift cards',1,'No honest store works that way.'],['The return policy is easy to find',0,'Honest stores expect some returns.'],['A clock says you have 3 minutes to buy',1,'Pressure keeps you from thinking.'],['You can pay by credit card',0,'You can dispute the charge if something goes wrong.']]},
 {type:'video',title:'Join the family call',say:'Your cousins are waiting. Fix each problem as it comes up.'},
 {type:'match',title:'Which site do you need?',say:'Tap what you need, then tap the right website.',pairs:[['Replace a Social Security card','ssa.gov'],['Compare Medicare plans','medicare.gov'],['Check on a tax refund','irs.gov'],['Look for work in Tennessee','jobs4tn.gov'],['See your own test results','Your clinic’s patient portal']]}
 ],
 quiz:[
 {q:'What does a star (*) next to a box on a form mean?',o:['It is optional','It is required','It is secret','It is broken'],a:1,w:'You have to fill in the starred boxes before the form will go through.'},
 {q:'Which way of paying gives you the best chance of getting money back?',o:['Gift card','Wire transfer','Credit card','Cryptocurrency'],a:2,w:'Credit card companies let you dispute a charge.'},
 {q:'On a video call, people wave and point to their ears. What should you check?',o:['The camera','Whether your microphone is muted','The battery','The volume on the TV'],a:1,w:'A line through the microphone means they can’t hear you.'},
 {q:'Which ending is only for government websites?',o:['.com','.org','.gov','.net'],a:2,w:'Anyone can buy a .com or .org. Only government offices get .gov.'},
 {q:'An employer you found online mails you a check to buy your own equipment. What should you do?',o:['Deposit it and shop','Stop. That is a scam','Ask for a bigger check','Send them your bank login'],a:1,w:'The check will bounce after you’ve spent real money.'},
 {q:'Why save your resume as a PDF?',o:['It looks the same on every computer','It is louder','It makes you more likely to be paid','It can’t be read'],a:0,w:'A PDF keeps your layout just as you made it.'},
 {q:'You signed up on a site one minute ago and got an email asking you to confirm your address. What is it?',o:['Probably normal','Always a scam','A bill','A virus'],a:0,w:'Sites send these right after you sign up. If you didn’t sign up, delete it.'}
 ]});
