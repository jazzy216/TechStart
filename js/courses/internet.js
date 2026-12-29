TS.course({id:'internet',title:'The Internet & Networking',color:'orange',mins:30,
 blurb:'How your device gets online, what Wi-Fi and routers do, and how to browse and search with confidence.',
 lessons:[
 {t:'What the internet actually is',h:`
  <p>The <strong>internet</strong> is a worldwide network of computers connected to each other. When you visit a website, your device sends a request across that network to another computer, called a <strong>server</strong>, which sends the page back to you.</p>
  <p>A <strong>network</strong> is simply two or more devices connected so they can share information. Your home network connects your phone, laptop, TV and printer. The internet connects millions of networks like yours.</p>
  <h3>Internet vs. the web</h3>
  <p>People use the words the same way, but there's a difference. The <strong>internet</strong> is the network itself, the roads. The <strong>World Wide Web</strong> is the collection of websites that travel on it, like the cars on those roads. Email, video calls and streaming also travel on the internet.</p>
  <div class="tip"><b>Who provides it?</b>The company you pay for internet at home is your <strong>Internet Service Provider</strong>, or ISP. AT&amp;T, Comcast (Xfinity), Spectrum and local electric co-ops are common ISPs in Tennessee.</div>`},
 {t:'How your home gets online',h:`
  <p>Most homes have two boxes, sometimes combined into one. Here's the path your information takes:</p>
  <div class="flow">
    <div class="node"><b>Your device</b><small>phone, laptop</small></div><span class="arrow">→</span>
    <div class="node"><b>Wi-Fi</b><small>radio signal</small></div><span class="arrow">→</span>
    <div class="node"><b>Router</b><small>runs your home network</small></div><span class="arrow">→</span>
    <div class="node"><b>Modem</b><small>connects to the ISP</small></div><span class="arrow">→</span>
    <div class="node"><b>Internet</b><small>the rest of the world</small></div>
  </div>
  <ul><li>The <strong>modem</strong> connects your home to your ISP through a cable, phone line, or fiber.</li><li>The <strong>router</strong> shares that one connection with all the devices in your house and creates your Wi-Fi.</li><li><strong>Wi-Fi</strong> is wireless networking: it uses radio signals instead of cables.</li><li>An <strong>Ethernet cable</strong> plugs a device straight into the router. It's usually faster and steadier than Wi-Fi.</li></ul>
  <h3>When the internet stops working</h3>
  <ol><li>Check whether other devices are also offline. If only one is, restart that device.</li><li>If everything is offline, unplug the modem and router, wait 30 seconds, plug the modem back in, wait two minutes, then plug in the router.</li><li>If the lights still show a problem, call your ISP. There may be an outage in your area.</li></ol>`},
 {t:'Addresses on the network',h:`
  <p>Every device on a network needs an address so information reaches the right place, the same way every house needs a street address for mail.</p>
  <div class="compare"><div><h3>IP address</h3><p>A number like <code>192.168.1.25</code> that identifies a device on a network. Your router hands these out automatically.</p></div><div><h3>Domain name</h3><p>The easy-to-remember name for a website, like <code>tn.gov</code>. Computers look up the matching IP address for you.</p></div></div>
  <p>The system that turns names into numbers is called <strong>DNS</strong>, the Domain Name System. It works like the contacts list in your phone: you tap "Mom," and the phone looks up her number.</p>
  <h3>Reading a web address</h3>
  <div class="addr" aria-label="Parts of a web address">
    <span class="p1"><i>https://</i><small>secure connection</small></span>
    <span class="p2"><i>www.</i><small>web</small></span>
    <span class="p3"><i>ashlandcitytn.gov</i><small>domain name</small></span>
    <span class="p4"><i>/departments</i><small>page on the site</small></span>
  </div>
  <p>The <strong>domain name</strong> is the part that tells you who you're really talking to. <code>ashlandcitytn.gov</code> is the Town of Ashland City. <code>ashlandcitytn.gov.pay-fines.example</code> is <em>not</em>; that domain is actually <code>pay-fines.example</code>. Read the part right before the first single slash.</p>`},
 {t:'Browsing and searching',h:`
  <p>A <strong>web browser</strong> is the app you use to visit websites. Common browsers are <strong>Google Chrome</strong>, <strong>Microsoft Edge</strong>, <strong>Safari</strong> (Apple) and <strong>Firefox</strong>. They all do the same job.</p>
  <h3>Parts of the browser</h3>
  <ul><li><strong>Address bar:</strong> the long box at the top where you type a web address or a search.</li><li><strong>Back and Forward arrows:</strong> move between pages you've visited.</li><li><strong>Refresh</strong> (circular arrow): reloads the page.</li><li><strong>Tabs:</strong> let you keep several pages open at once. Press <kbd>Ctrl</kbd> + <kbd>T</kbd> for a new tab.</li></ul>
  <h3>Searching well</h3>
  <ul><li>Type a few key words instead of a full sentence: <em>library hours Ashland City</em> works well.</li><li>Put words in quotes to search for that exact phrase: <em>"Cheatham County" property tax</em>.</li><li>Results marked <strong>Sponsored</strong> or <strong>Ad</strong> are paid advertisements. They're not always the official site.</li></ul>
  <div class="tip"><b>Wi-Fi in public</b>Library and coffee-shop Wi-Fi is shared with strangers. It's fine for reading the news, but wait until you're home to do banking.</div>`}
 ],
 quiz:[
 {q:'What does a router do in your home?',o:['Prints documents','Shares one internet connection with all your devices and creates Wi-Fi','Stores your photos','Cools down the computer'],a:1,w:'The router runs your home network. The modem is what connects that network to your ISP.'},
 {q:'Everything in your house lost internet at once. What is a good first step?',o:['Buy a new laptop','Unplug the modem and router, wait 30 seconds, and plug them back in','Delete your browser','Change your email password'],a:1,w:'Restarting the modem and router fixes most home internet outages. If it doesn’t, call your ISP.'},
 {q:'Which of these is a web browser?',o:['Microsoft Edge','Microsoft Excel','A modem','An Ethernet cable'],a:0,w:'Edge, Chrome, Safari and Firefox are browsers. Excel is a spreadsheet program.'},
 {q:'In the address https://www.tn.gov.renew-license.net/start, what is the real domain?',o:['tn.gov','www','renew-license.net','start'],a:2,w:'The real domain is the part just before the first single slash: renew-license.net. Scammers put trusted names in front to fool you.'},
 {q:'What does DNS do?',o:['Turns website names into IP addresses','Blocks all viruses','Makes Wi-Fi faster','Prints web pages'],a:0,w:'DNS works like a phone contacts list, matching a name you know to the number computers use.'}
 ]});

TS.extend('internet',{
 lessons:[
 {t:'Wi-Fi, mobile data, and staying connected',h:`
  <p>A phone or tablet can reach the internet two ways. <strong>Wi-Fi</strong> uses a nearby router. <strong>Mobile data</strong> uses your phone company's towers and works almost anywhere you have signal.</p>
  <div class="compare"><div><h3>Wi-Fi</h3><p>Usually has no limit at home. Good for videos, big downloads and video calls.</p></div><div><h3>Mobile data</h3><p>May have a monthly limit. Good for maps, messages and email when you're out.</p></div></div>
  <h3>Joining a Wi-Fi network</h3>
  <ol><li>Open <strong>Settings</strong>, then <strong>Wi-Fi</strong>. On a computer, click the Wi-Fi symbol near the clock.</li><li>Pick the network's name from the list.</li><li>Type the password. Capitals matter. At home it's often printed on a sticker on the router.</li></ol>
  <p>Your device remembers the network, so next time it connects on its own.</p>
  <h3>Out in public</h3>
  <ul><li>Ask staff for the exact network name. Anyone can name a network "Free Wi-Fi."</li><li>Save banking and shopping for home, or turn Wi-Fi off and use mobile data.</li><li>Look for <code>https://</code> at the start of the address. It means the connection between you and the site is scrambled so others can't read it. It does <em>not</em> prove the site is honest.</li></ul>
  <div class="tip"><b>No internet at home?</b>Most public libraries offer free computers and Wi-Fi, and many lend out hotspots. In Ashland City, ask at the front desk of the Cheatham County Public Library.</div>`}
 ],
 acts:[
 {type:'sort',title:'Does it need the internet?',say:'Some things work fine without a connection.',bins:['Needs internet','Works without it'],items:[['Sending an email',0,'The message has to travel across the internet.'],['Typing a letter in Word',1,'The program and file are on your computer.'],['A video call with family',0,'Picture and sound go both ways over the internet.'],['Looking at photos saved on your computer',1,'They are already in your storage.'],['Checking today’s weather',0,'New information has to be fetched.'],['Playing Solitaire',1,'The game runs on your own device.'],['Watching a show on a streaming app',0,'The show is sent to you as you watch.']]},
 {type:'network',title:'Fix the home network',say:'The internet is down on every device. Get this house back online.'},
 {type:'url',title:'Who am I really talking to?',say:'Tap the part of each address that is the real domain name.',rounds:[
  {parts:['https://','www.','tn.gov','/health'],a:2,w:'tn.gov is the State of Tennessee’s real website.'},
  {parts:['https://','mybank.','secure-login.example','/account'],a:2,w:'The word “mybank” is out front to fool you. The site belongs to secure-login.example.'},
  {parts:['https://','catalog.','library.example','/search','?q=gardening'],a:2,w:'library.example is the domain. “catalog.” is one section of the library’s site.'},
  {parts:['http://','tn.gov.','pay-ticket.example','/tn.gov'],a:2,w:'Two “tn.gov”s and neither one counts. The part right before the first single slash is pay-ticket.example.'}]},
 {type:'pick',title:'Pick the better search',say:'Which words will find the answer faster?',rounds:[
  {q:'You want to know when the library in Ashland City opens.',o:['Ashland City TN library hours','books','can you please tell me about when I could go to a library'],a:0,w:'A few specific words beat a long sentence or a single vague word.'},
  {q:'You need the exact tax form your neighbor mentioned.',o:['taxes','form 1040 IRS','money papers'],a:1,w:'Use the exact name and who makes it.'},
  {q:'The first result says “Sponsored.” What does that mean?',o:['It is the official site','Someone paid for it to be there','It is the best answer'],a:1,w:'It is an advertisement. The official site may be further down.'}]},
 {type:'sort',title:'Public Wi-Fi: go ahead or wait?',say:'You are at a coffee shop on the free Wi-Fi.',bins:['Go ahead','Wait until home'],items:[['Reading the news',0,'Nothing private is involved.'],['Paying your credit card bill',1,'Save money matters for a network you trust.'],['Looking up a recipe',0,'No harm if someone saw it.'],['Filing your taxes',1,'That has your Social Security number in it.'],['Checking store hours',0,'Public information.'],['Changing your bank password',1,'Do that at home, or on mobile data.']]}
 ],
 quiz:[
 {q:'What does https:// at the start of an address tell you?',o:['The site is honest','The connection is scrambled so others can’t read it','The site is free','The site is made by the government'],a:1,w:'It protects the connection. A scam site can have it too, so still read the domain name.'},
 {q:'You want to watch a long movie on your phone without using up your plan. What should you use?',o:['Mobile data','Wi-Fi','Bluetooth','Airplane mode'],a:1,w:'Video uses a lot of data. Wi-Fi at home usually has no limit.'},
 {q:'Where can you often find your home Wi-Fi password?',o:['On a sticker on the router','On your driver’s license','In the Recycle Bin','On your power bill'],a:0,w:'Many routers come with the network name and password printed on a label.'}
 ]});
