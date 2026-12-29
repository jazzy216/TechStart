TS.course({id:'safety',title:'Staying Safe Online',color:'orange',mins:30,
 blurb:'Strong passwords, two-step sign-in, and how to spot scam emails, calls and pop-ups before they cost you.',
 lessons:[
 {t:'Strong passwords',h:`
  <p>A password is the key to your account. Criminals use computers that can try billions of guesses, so short or common passwords fall quickly.</p>
  <h3>What makes a strong password</h3>
  <ul><li><strong>Length matters most.</strong> Aim for at least 14 characters.</li><li>A <strong>passphrase</strong> of four or more random words is long and easy to remember: <em>porch-tractor-violin-gravy</em>.</li><li><strong>Use a different password for every account.</strong> If one site is hacked, the rest stay safe.</li><li>Avoid names, birthdays, pets, and anything someone could find on your social media.</li></ul>
  <div class="pw" aria-label="Password length checker">
    <label for="pwtest"><strong>Try it:</strong> type a made-up example (not your real password)</label>
    <input id="pwtest" type="text" autocomplete="off" spellcheck="false" placeholder="e.g. porch-tractor-violin-gravy">
    <div class="meter"><i id="pwbar"></i></div>
    <small id="pwmsg">Nothing typed yet. This check stays on your device.</small>
  </div>
  <h3>Remembering them all</h3>
  <p>A <strong>password manager</strong> is an app that remembers your passwords for you, locked behind one strong master password. Most browsers have one built in. A notebook kept in a safe place at home is also far better than reusing one password everywhere.</p>`},
 {t:'Two-step sign-in',h:`
  <p><strong>Two-step verification</strong> (also called two-factor authentication, or 2FA) adds a second lock to your account. After your password, the site asks for a code sent to your phone or shown in an app.</p>
  <p>Even if a criminal steals your password, they can't get in without your phone. Microsoft has reported that it blocks over 99% of automated account attacks.</p>
  <h3>Where to turn it on first</h3>
  <ol><li>Your email account, because it's used to reset every other password</li><li>Your bank and credit card accounts</li><li>Social media, such as Facebook</li></ol>
  <p>Look in the account's <strong>Settings → Security</strong> for "2-Step Verification" or "Two-factor authentication."</p>
  <div class="tip warn"><b>Never share the code</b>Your bank, Microsoft, Amazon and the government will never call and ask you to read a code back to them. Anyone who asks is a scammer, even if the caller ID looks real.</div>`},
 {t:'Spotting scam emails',h:`
  <p><strong>Phishing</strong> is when criminals send messages pretending to be a company you trust, hoping you'll click a link, open an attachment, or give away information. Look at this example, then reveal the warning signs.</p>
  <div class="mockmail" id="phish">
    <div class="row"><b>From</b><span>Amazon Support &lt;<span class="flag">support@amaz0n-billing.co</span>&gt;</span></div>
    <div class="row"><b>Subject</b><span><span class="flag">URGENT: Your account will be suspended in 24 hours</span></span></div>
    <div class="body"><span class="flag">Dear Customer,</span><br><br>We were unable to process your last payment. <span class="flag">Verify your card details immediately</span> to avoid losing access to your account and orders.<br><br><span class="flag" style="text-decoration:underline">Click here to verify now</span><br><br><span class="flag">Attached: Invoice_Details.zip</span></div>
  </div>
  <div class="flaglist tip warn" id="phishlist"><b>Five warning signs</b>
   <ol style="margin:4px 0 0;padding-left:1.2em"><li>The sender's address is fake: <code>amaz0n</code> uses a zero, and the ending isn't amazon.com.</li><li>Urgency and threats ("24 hours") are meant to rush you.</li><li>A generic greeting instead of your name.</li><li>It asks for card details. Real companies don't ask for those by email.</li><li>An unexpected .zip attachment, which can contain a virus.</li></ol></div>
  <button class="btn ghost" id="flagbtn" aria-pressed="false">Show the warning signs</button>
  <h3>What to do instead</h3>
  <p>Don't click. Open your browser, type the company's real address yourself (or use their app), and sign in there. If something is really wrong with your account, you'll see it.</p>`},
 {t:'Phone scams, pop-ups, and what to do',h:`
  <h3>Common scams to know</h3>
  <ul><li><strong>Fake tech support:</strong> a pop-up or phone call claims your computer has a virus and gives a number to call. Microsoft and Apple never do this.</li><li><strong>Gift card requests:</strong> no real business or government agency takes payment in gift cards. Anyone asking is a scammer.</li><li><strong>The grandparent scam:</strong> a caller pretends to be a grandchild in trouble and begs you not to tell anyone. Hang up and call your grandchild or another family member directly.</li><li><strong>Remote access:</strong> never let a stranger who contacted you install software to "fix" your computer.</li></ul>
  <h3>If a scary pop-up appears</h3>
  <p>Don't call the number and don't click inside it. Close the browser. If it won't close, press <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>Delete</kbd> on Windows and choose Task Manager, or simply restart the computer.</p>
  <h3>If you think you've been scammed</h3>
  <ol><li>Call your bank using the number on the back of your card.</li><li>Change the password on the affected account, and on any account that used the same one.</li><li>Report it at <strong>reportfraud.ftc.gov</strong>.</li><li>Tell someone you trust. Scams happen to smart, careful people every day. There's no shame in it.</li></ol>`}
 ],
 quiz:[
 {q:'Which of these is the strongest password?',o:['Fluffy1958','password123','porch-tractor-violin-gravy','Jones!'],a:2,w:'Length matters most. A long passphrase of random words is very hard to guess and easy to remember.'},
 {q:'A caller says he’s from your bank and asks you to read him the code that was just texted to you. What should you do?',o:['Read him the code','Hang up and call the number on the back of your card','Ask him to text it again','Give him your password instead'],a:1,w:'Real banks never ask for those codes. Hang up and call the bank yourself.'},
 {q:'An email from "PayPal" comes from service@paypa1-secure.net and says your account is locked. What’s the safest move?',o:['Click the link to unlock it','Reply with your password','Ignore the link, open your browser, and go to paypal.com yourself','Forward it to all your friends'],a:2,w:'The address is fake (a 1 instead of an l). Go to the real site yourself to check your account.'},
 {q:'A pop-up says your computer is infected and to call a toll-free number right away. What should you do?',o:['Call the number','Close the browser or restart the computer','Pay with a gift card','Let them connect to your computer'],a:1,w:'These pop-ups are fake. Close the browser, or restart if it won’t close.'},
 {q:'Which account should you protect with two-step verification first?',o:['Your email','A recipe website','A weather app','A game'],a:0,w:'Your email can reset the passwords for all your other accounts, so it’s the most important one to protect.'}
 ]});

TS.extend('safety',{
 lessons:[
 {t:'Scam texts, QR codes, and online sellers',h:`
  <p>Scammers have moved to where people are: text messages, parking lots and online marketplaces. The trick is the same as always. They rush you, then they ask for money or information.</p>
  <h3>Texts from nowhere</h3>
  <p>Common ones say you owe a toll, a package can't be delivered, or your account is locked, with a link to "fix" it. The Federal Trade Commission says a surprise text about unpaid tolls is probably a scam.</p>
  <ul><li>Don't tap the link and don't reply, not even "STOP."</li><li>Forward it to <strong>7726</strong> (it spells SPAM), or use your phone's "report junk" button. Then delete it.</li><li>Worried it's real? Look up the company yourself and call.</li></ul>
  <h3>QR codes</h3>
  <p>A <strong>QR code</strong> is a square pattern your phone's camera turns into a web address. Anyone can print one, and scammers stick them over real ones on parking meters. Check for a sticker on top, and read the address before you open it.</p>
  <h3>Buying and selling with strangers</h3>
  <ul><li>Meet in a public, busy place. Many police stations offer a spot for it.</li><li>Never accept a check for more than your price and send back the extra. The check will bounce.</li><li>Don't share a code someone "sent to make sure you're real."</li></ul>
  <div class="tip warn"><b>Free help from real people</b>The AARP Fraud Helpline is free for everyone, member or not: <strong>877-908-3360</strong>, weekdays 8 a.m. to 8 p.m. Eastern.</div>`}
 ],
 acts:[
 {type:'pick',title:'Which password holds up?',say:'Pick the strongest one each time.',rounds:[
  {q:'Which is hardest to guess?',o:['Tennessee1','T3nn!','biscuit-ladder-comet-fiddle'],a:2,w:'Four random words are long, and long wins.'},
  {q:'Your dog is Biscuit and you post about him often. Which should you avoid?',o:['Biscuit2019','lantern-gravel-mitten-oboe','quilt.harbor.pepper.slide'],a:0,w:'Pet names and years are easy to find on social media.'},
  {q:'You made one great password. How many accounts should use it?',o:['All of them','Just one','Only the important ones'],a:1,w:'If one site is broken into, thieves try that password everywhere else.'}]},
 {type:'order',title:'Lock down your email',say:'Tap the steps to turn on two-step sign-in.',steps:['Sign in to your email account','Open Settings, then Security','Choose 2-Step Verification','Enter your phone number','Type in the code that was texted to you'],done:'Now a stolen password isn’t enough to get in.'},
 {type:'inbox',title:'Scam or safe?',say:'Read each message carefully, then make the call.',bins:['Scam','Safe'],items:[
  [{from:'Parcel Desk <track@parcel-redelivery.example>',subj:'Final notice: package held',body:'We could not deliver your package. Pay a $1.99 fee in the next 2 hours or it will be returned.'},0,'Small fee, tight deadline, vague details. They want your card number.'],
  [{from:'Riverbend Library <notices@riverbendlibrary.example>',subj:'Your hold is ready',body:'Hello Ray, the book you reserved is at the front desk. We will keep it until Friday. No reply is needed.'},1,'It matches something you did, asks for nothing, and has no link to tap.'],
  [{from:'Your Grandson <helpme.now@mail.example>',subj:'please dont tell mom',body:'I got in trouble and lost my phone. I need $900 in gift cards tonight. Please keep this between us.'},0,'Secrecy, hurry and gift cards. Call him on the number you already have.'],
  [{from:'Dr. Okafor’s Office <reminders@clinic.example>',subj:'Appointment Tuesday 10:15',body:'This is a reminder of your visit. If you need to change it, call the office at the number on your appointment card.'},1,'It points you to a number you already have. That is a good sign.'],
  [{from:'Computer Support <alert@pc-help-desk.example>',subj:'Your subscription renewed for $399.99',body:'Thank you for your purchase. If you did not make this order, call us right away for a refund.'},0,'There was no purchase. The phone number leads to the scammer.'],
  [{from:'Linda Davis <linda.davis@example.org>',subj:'Potluck list',body:'Here is who is bringing what on Sunday. You are down for cornbread. See you there!'},1,'You know Linda, you know about the potluck, and nothing is being asked for.']]},
 {type:'call',title:'The phone is ringing',say:'Handle this call. Choose what you say.'},
 {type:'sort',title:'Trust it or trash it?',say:'Texts, QR codes and offers. Which are red flags?',bins:['Red flag','Looks fine'],items:[['A text says you owe $6.99 for a toll. You haven’t driven in weeks.',0,'Don’t tap. Forward it to 7726 and delete it.'],['A buyer’s check is $300 more than your price. He wants the extra back.',0,'The check will bounce and your $300 will be gone.'],['The pharmacy texts that the refill you asked for this morning is ready.',1,'You were expecting it and it asks for nothing.'],['A QR code sticker is stuck over another code on a parking meter.',0,'Someone may have covered the real one.'],['A buyer wants to meet in front of the police station at noon.',1,'That is the safest way to do it.'],['A stranger texts “Hi, is this Karen?” and keeps chatting.',0,'A friendly wrong number is how many long scams begin.']]}
 ],
 quiz:[
 {q:'A text says you owe a toll and gives a link. What is the best move?',o:['Tap the link and pay it','Reply STOP','Forward it to 7726 and delete it','Send it to your family so they can pay'],a:2,w:'Forwarding to 7726 reports it to your phone company. Don’t tap or reply.'},
 {q:'Someone buying your couch sends a check for $200 too much and asks for the extra back. What is going on?',o:['An honest mistake','A scam. The check will bounce','A generous tip','A bank error in your favor'],a:1,w:'Your bank takes the money back when the check fails, and whatever you sent is gone.'},
 {q:'What should you do before opening a link from a QR code?',o:['Read the web address it shows','Turn the phone upside down','Close your eyes','Nothing, they are always safe'],a:0,w:'Your camera shows the address first. Make sure it is who you expect.'}
 ]});
