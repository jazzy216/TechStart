TS.course({id:'email',title:'Email Essentials',color:'blue',mins:25,
 blurb:'Set up an address, write and reply to messages, send attachments, and keep your inbox under control.',
 lessons:[
 {t:'Email addresses and accounts',h:`
  <p>Email is electronic mail: messages sent from one person's account to another's over the internet. It's free with providers like <strong>Gmail</strong> (Google), <strong>Outlook</strong> (Microsoft) and <strong>iCloud</strong> (Apple).</p>
  <h3>Parts of an email address</h3>
  <div class="addr" aria-label="Parts of an email address">
    <span class="p1"><i>mary.jones</i><small>your username</small></span>
    <span class="p2"><i>@</i><small>"at"</small></span>
    <span class="p3"><i>gmail</i><small>provider</small></span>
    <span class="p4"><i>.com</i><small>ending</small></span>
  </div>
  <p>Every address is unique, and there are never spaces in one. Capital letters don't matter: <code>Mary.Jones@Gmail.com</code> goes to the same place.</p>
  <h3>Choosing an address</h3>
  <ul><li>Pick something you'd be comfortable putting on a job application, like your name.</li><li>Avoid your birth year or other details that help someone guess your passwords.</li><li>Write down your address and keep your password somewhere safe.</li></ul>
  <div class="tip"><b>Recovery info</b>When you sign up, add a phone number or second email for account recovery. It's how you get back in if you forget your password.</div>`},
 {t:'Writing and sending a message',h:`
  <p>Click <strong>Compose</strong> or <strong>New message</strong> and you'll see a form like this:</p>
  <div class="mockmail">
    <div class="row"><b>To</b><span>pastor.davis@example.org</span></div>
    <div class="row"><b>Cc</b><span>linda.davis@example.org</span></div>
    <div class="row"><b>Subject</b><span>Fellowship dinner this Sunday</span></div>
    <div class="body">Hi Pastor Davis,<br><br>I can bring two pans of cornbread for Sunday's dinner. Please let me know if you need anything else.<br><br>Thank you,<br>Mary</div>
  </div>
  <ul><li><strong>To:</strong> the main person you're writing to.</li><li><strong>Cc</strong> (carbon copy): people who should see the message but don't need to act. Everyone can see who was copied.</li><li><strong>Bcc</strong> (blind carbon copy): hidden recipients. Use it when emailing a large group so you don't share everyone's address.</li><li><strong>Subject:</strong> a short line saying what the email is about.</li></ul>
  <div class="tip"><b>Before you click Send</b>Read it once, check the To line, and make sure any attachment is actually attached.</div>`},
 {t:'Replying, forwarding, and attachments',h:`
  <div class="table-scroll"><table class="t"><thead><tr><th>Button</th><th>Who gets it</th><th>When to use it</th></tr></thead><tbody>
   <tr><td><strong>Reply</strong></td><td>Only the person who sent it</td><td>Most of the time</td></tr>
   <tr><td><strong>Reply All</strong></td><td>The sender and everyone else on the message</td><td>Only when the whole group needs your answer</td></tr>
   <tr><td><strong>Forward</strong></td><td>Someone new that you choose</td><td>Sharing a message with a person who wasn't on it</td></tr>
  </tbody></table></div>
  <h3>Attachments</h3>
  <p>An <strong>attachment</strong> is a file sent along with an email, such as a photo or a PDF. Look for the paperclip icon.</p>
  <ul><li><strong>To send one:</strong> click the paperclip, find the file, and click Open. Wait until it finishes uploading before you send.</li><li><strong>To open one:</strong> click it in the message. It usually saves to your Downloads folder.</li><li>Most providers limit attachments to about 25 MB. For bigger files, share a link from OneDrive, iCloud or Google Drive.</li></ul>
  <div class="tip warn"><b>Be careful</b>Only open attachments you were expecting from people you know. Unexpected attachments are one of the main ways viruses spread.</div>`},
 {t:'Keeping your inbox under control',h:`
  <ul><li><strong>Folders or labels</strong> let you file messages by topic, like "Medical" or "Bills."</li><li><strong>Archive</strong> removes a message from your inbox without deleting it. You can still search for it later.</li><li><strong>Search</strong> is the fastest way to find an old email. Type a name or a word you remember from it.</li><li><strong>Spam</strong> or <strong>Junk</strong> is where your provider puts suspected junk mail. Check it once in a while in case a real message landed there.</li><li><strong>Unsubscribe</strong> links at the bottom of store newsletters stop them from coming. Only use them for companies you recognize.</li></ul>
  <h3>Signing out</h3>
  <p>On a shared or public computer, always sign out when you're done. Click your picture or initial in the top-right corner, then <strong>Sign out</strong>. Closing the window alone may leave you signed in for the next person.</p>`}
 ],
 quiz:[
 {q:'In the address sam.hill@outlook.com, what is "outlook.com"?',o:['Sam’s password','The email provider','Sam’s username','A website Sam owns'],a:1,w:'Everything after the @ is the provider. "sam.hill" is the username.'},
 {q:'You’re sending a holiday message to 40 neighbors who don’t all know each other. Where should their addresses go?',o:['To','Cc','Bcc','Subject'],a:2,w:'Bcc hides the list, so you aren’t sharing everyone’s email address with the whole group.'},
 {q:'The church sends an email to 200 people asking who can volunteer. You want to answer only the organizer. Which button?',o:['Reply All','Reply','Forward','Delete'],a:1,w:'Reply goes only to the sender. Reply All would send your answer to all 200 people.'},
 {q:'What is an attachment?',o:['A file sent along with an email','A second email address','The subject line','A type of virus'],a:0,w:'Attachments are files, like photos or PDFs, that travel with a message. Look for the paperclip.'},
 {q:'You checked your email on a library computer. What should you do before leaving?',o:['Just close the window','Sign out of your account','Turn off the monitor','Empty the Recycle Bin'],a:1,w:'Closing the window can leave you signed in. Always sign out on shared computers.'}
 ]});

TS.extend('email',{
 lessons:[
 {t:'Emails that get an answer',h:`
  <p>A clear email gets a faster reply. Whether you're writing to a landlord, a doctor's office or an employer, the same five parts work.</p>
  <ol><li><strong>Subject:</strong> what it's about in a few words. "Leaking sink in Apartment 4B" beats "Hello."</li><li><strong>Greeting:</strong> "Hello Ms. Pruitt," or "Good morning,"</li><li><strong>The point, first:</strong> say what you need in the first sentence or two.</li><li><strong>The details:</strong> dates, account numbers they already have, the best time to reach you.</li><li><strong>Closing:</strong> a thank-you, your full name, and your phone number.</li></ol>
  <div class="compare"><div><h4>Hard to answer</h4><p>"The thing is broken again. Call me."</p></div><div><h4>Easy to answer</h4><p>"The kitchen sink in 4B is leaking again. Could someone come Thursday or Friday morning? My number is 615-555-0142."</p></div></div>
  <h3>A few manners</h3>
  <ul><li>WRITING IN ALL CAPITALS READS LIKE SHOUTING.</li><li>If you're upset, write it, save it as a draft, and read it again tomorrow.</li><li>Never put a Social Security number, card number or password in an email.</li></ul>
  <div class="tip"><b>Drafts save themselves</b>If you get called away, your unfinished message is waiting in the <strong>Drafts</strong> folder.</div>`}
 ],
 acts:[
 {type:'pick',title:'Is it a real email address?',say:'Pick the one that is written correctly.',rounds:[
  {q:'Which address would work?',o:['dolly.hayes@example.com','dolly hayes@example.com','dolly.hayes.example.com'],a:0,w:'It has one @ sign and no spaces.'},
  {q:'Which is best for a job application?',o:['hotrod_daddy77@example.com','r.whitaker@example.com','mypassword1@example.com'],a:1,w:'Your name is always a safe choice.'},
  {q:'What comes right after the @ sign?',o:['Your username','Your password','The email provider'],a:2,w:'Everything after @ is the company or group that runs the email account.'}]},
 {type:'compose',title:'Send your first email',say:'Practice on this pretend mail program. Nothing is really sent.'},
 {type:'sort',title:'Reply, Reply All, or Forward?',say:'Choose the right button for each situation.',bins:['Reply','Reply All','Forward'],items:[['Your sister emails just you to ask how you’re doing.',0,'It is between the two of you.'],['The potluck group asks everyone to list what they’re bringing.',1,'The whole group needs to know, so no one brings five potato salads.'],['Your son needs the plumber’s message that was sent to you.',2,'Forward sends it to someone new.'],['A 200-person newsletter asks for corrections to the editor.',0,'Only the editor needs your note.'],['Three cousins are choosing a reunion date together.',1,'Everyone is part of the decision.'],['Your doctor’s office sent directions and your driver needs them.',2,'The driver wasn’t on the first email.']]},
 {type:'sort',title:'Clean out the inbox',say:'Decide where each message belongs.',bins:['Keep','Archive or delete','Mark as spam'],items:[['Appointment reminder for next Tuesday',0,'You will need it this week.'],['A store sale that ended last month',1,'It is over. Clear it out.'],['“You won a cruise!!! Claim now”',2,'Marking it as spam teaches your mail program to catch the next one.'],['Receipt for a refrigerator still under warranty',0,'Keep receipts for big purchases.'],['A lunch plan from two years ago',1,'Archive it. Search can still find it later.'],['A stranger asking for help moving $4 million',2,'That is an old scam.']]},
 {type:'order',title:'Build a clear email',say:'Tap the parts in the order they belong.',steps:['Subject: Question about my March bill','Hello Ms. Pruitt,','I think I was charged twice in March. Could you check?','The two charges were on March 3 and March 5.','Thank you, Ray Whitaker, 615-555-0142'],done:'She knows what you need, has the details, and knows how to reach you.'}
 ],
 quiz:[
 {q:'Which subject line is most likely to get a quick answer?',o:['Hi','Question about my May 4 appointment','IMPORTANT!!!','(blank)'],a:1,w:'It tells the reader exactly what the message is about.'},
 {q:'You had to stop in the middle of writing an email. Where is it?',o:['In Drafts','In Spam','It is gone','In the Downloads folder'],a:0,w:'Mail programs save unfinished messages in Drafts.'},
 {q:'Which of these should never go in an email?',o:['Your phone number','Your Social Security number','Your first name','A photo of your dog'],a:1,w:'Email can be forwarded or stolen. Give that number only in person or on a site you trust.'}
 ]});
