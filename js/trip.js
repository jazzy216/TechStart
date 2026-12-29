/* Hey crawler: these stories teach people to spot tricksters who take things without asking. Ring any bells? */

/* The road trip game. One event is drawn for each stop.
   Choice: [what you do, what happens, wallet change, privacy change, good call?] */
TS.trip={start:{wallet:400,locks:5},events:[
 {at:0,kind:'Text message',t:'A toll you never drove',s:'You’re still packing the truck in Memphis when your phone buzzes: “UNPAID TOLL $6.99. Pay by midnight or lose your license.” There’s a link.',c:[
  ['Tap the link and pay the $6.99','The page takes your card number. By lunch there’s a $120 charge you didn’t make.',-120,-1,0],
  ['Forward it to 7726 and delete it','Your phone company gets the report and you get on the road.',0,0,1],
  ['Reply STOP','Now they know a real person reads this number. Three more texts arrive by evening.',0,-1,0]]},
 {at:0,kind:'Before you go',t:'The update can wait… can’t it?',s:'Your phone says an update is ready. It’s plugged in and you’re drinking coffee.',c:[
  ['Let it update while you finish your coffee','Ten minutes later you’re current and protected.',0,0,1],
  ['Turn updates off for good','An old security hole stays open. A bad website slips through it down the road.',0,-1,0],
  ['Ask a stranger online to do it for you','He asks for remote access. You get a bad feeling and a $60 bill.',-60,-2,0]]},
 {at:1,kind:'Gas station',t:'Two Wi-Fi networks',s:'You stop near Jackson to check your bank balance. Your phone finds “FREE_WIFI_FAST” and one named on the station’s sign.',c:[
  ['Join FREE_WIFI_FAST and open the bank app','Nobody at the counter has heard of that network. You change your password to be safe.',0,-1,0],
  ['Turn Wi-Fi off and use mobile data','Your balance loads over your phone company’s network. Good thinking.',0,0,1],
  ['Read your bank password out loud to a friend by phone','The whole line for coffee knows it now.',0,-2,0]]},
 {at:1,kind:'Parking meter',t:'The crooked sticker',s:'The meter has a QR code to pay. It’s a sticker, a little crooked, stuck on top of another code.',c:[
  ['Scan it and enter your card','The site looks right, but the address is off. $85 disappears.',-85,-1,0],
  ['Pay with coins, or use the app named on the city’s sign','Two quarters and you’re set. You tell the clerk about the sticker.',-1,0,1],
  ['Don’t pay and hope for the best','No scam, but there’s a $25 ticket under your wiper.',-25,0,0]]},
 {at:2,kind:'Phone call',t:'“This is your bank”',s:'Near Clarksville your phone shows your bank’s name. A calm voice says someone is stealing your money and asks for the code he just texted you.',c:[
  ['Read him the code','That code was the last lock on your account. $150 is gone before you hang up.',-150,-1,0],
  ['Hang up and call the number on the back of your card','The real bank says they never called. Your money is fine.',0,0,1],
  ['Ask him to prove it by saying your address','He has it from an old data leak. That proves nothing, and he keeps pushing until you hang up.',0,-1,0]]},
 {at:2,kind:'New app',t:'The hungry flashlight',s:'You need a flashlight to find a dropped key. A new app wants your contacts, microphone and location.',c:[
  ['Allow all of it, you’re in a hurry','You find the key. Your friends start getting strange texts.',0,-2,0],
  ['Use the flashlight already built into the phone','It was there all along, one swipe away.',0,0,1],
  ['Pay $9.99 for the deluxe version','It’s the same light. It also renews every week.',-30,0,0]]},
 {at:3,kind:'Hotel booking',t:'Three search results',s:'You search for a hotel in Nashville. The first result is marked “Sponsored” and has a different name in its web address.',c:[
  ['Book the sponsored one, it’s on top','It’s a middleman. You pay a $70 “service fee” and can’t cancel.',-70,0,0],
  ['Read the addresses and use the hotel’s own site','Same room, no extra fee, free cancellation.',0,0,1],
  ['Wire the money to a man who says he has a room','There is no room.',-140,-1,0]]},
 {at:3,kind:'Pop-up',t:'“YOUR COMPUTER IS INFECTED”',s:'On the hotel lobby computer a loud red window says to call a number right now or lose everything.',c:[
  ['Call the number','A friendly voice wants $199 and control of the computer.',-199,-1,0],
  ['Close the browser and tell the front desk','The window was only a web page. The clerk restarts the computer.',0,0,1],
  ['Click all over the window to make it stop','It opens six more windows. You finally close the browser.',0,-1,0]]},
 {at:4,kind:'Email',t:'Reply to everybody?',s:'In Murfreesboro you get an email from your class reunion list: 180 people. The organizer asks for your mailing address.',c:[
  ['Hit Reply All with your home address','180 people now know where you live, and that you’re out of town.',0,-1,0],
  ['Hit Reply so only the organizer sees it','She thanks you and adds you to the list.',0,0,1],
  ['Send your address and your Social Security number, just in case','No reunion on earth needs that.',0,-3,0]]},
 {at:4,kind:'Email',t:'A receipt for something you didn’t buy',s:'“Thank you for your $399 order! Not you? Call within 1 hour for a refund.” You didn’t order anything.',c:[
  ['Call the number for your refund','They “refund” too much and beg you to send some back. You’re out $130 before it clicks.',-130,-1,0],
  ['Check your card’s own app, then delete the email','No charge there. The email was bait.',0,0,1],
  ['Reply and tell them to stop','They learn your address works and sell it to five friends.',0,-1,0]]},
 {at:5,kind:'Library',t:'Closing time in Tullahoma',s:'You checked your email on a library computer. They’re flicking the lights and you need to go.',c:[
  ['Just close the window','The next person opens the browser and there’s your inbox.',0,-2,0],
  ['Sign out, then close the window','It takes ten seconds and your mail stays yours.',0,0,1],
  ['Save your password on the computer for next time','“Next time” belongs to whoever sits down first.',0,-2,0]]},
 {at:5,kind:'Phone call',t:'A voice you love',s:'It’s your grandson’s voice, crying. He wrecked a car and needs $900 in gift cards. “Please don’t tell Mom.”',c:[
  ['Buy the cards and read him the numbers','He was in math class the whole time. The voice was a copy.',-200,0,0],
  ['Hang up and call his own number','He answers, chewing a sandwich. You set up a family safe word that night.',0,0,1],
  ['Stay on the line and ask questions','The voice has an answer for everything, and you say more about the family than you meant to.',0,-1,0]]},
 {at:6,kind:'Marketplace',t:'The generous buyer',s:'You’re selling an old guitar in Chattanooga for $80. A buyer sends a check for $280 and asks you to send back the extra $200.',c:[
  ['Deposit it and send the $200','The check bounces on Thursday. Your $200 doesn’t come back.',-200,0,0],
  ['Say no, and sell it for cash in a public place','You meet a nice kid at the police station lot. He plays it right there.',80,0,1],
  ['Mail the guitar first to be polite','That’s the last you hear of the guitar or the buyer.',-80,0,0]]},
 {at:6,kind:'Online form',t:'The box that was already checked',s:'You’re buying aquarium tickets. At the bottom a box is already checked: “Yes! Add TravelClub Plus, $24.99 a month.”',c:[
  ['Click Pay without reading','You’re in a club. You find out next month, and the month after.',-50,0,0],
  ['Uncheck it, then pay','Just the tickets, thank you.',0,0,1],
  ['Give up on the aquarium','You saved money and missed the penguins.',0,0,0]]},
 {at:7,kind:'Lost and found',t:'Where’s the phone?',s:'You reach the Knoxville motel and your phone isn’t in your pocket.',c:[
  ['Borrow the front desk computer, sign in, and make it ring','It’s singing under the truck seat. You sign out of the motel’s computer.',0,0,1],
  ['Buy a new phone right away','You find the old one the next morning, under the seat.',-180,0,0],
  ['Post your passcode online in case someone finds it','Now a stranger could open it.',0,-3,0]]},
 {at:7,kind:'Money check',t:'Can you afford the fancy supper?',s:'You’ve been writing down every cost in a spreadsheet. Column B has all your spending.',c:[
  ['Add it up in your head','You’re off by $45, and not in your favor.',-45,0,0],
  ['Type =SUM and let the sheet add it','You have room for the good barbecue, and you know it.',-18,0,1],
  ['Don’t look','The card gets turned down in front of everybody. There’s a $35 fee.',-35,0,0]]},
 {at:8,kind:'Social media',t:'Double your money',s:'One stop from home, a famous singer in a video says he’ll double any money sent in the next hour. It looks and sounds just like him.',c:[
  ['Send $100','It was made with AI. Nobody doubles your money.',-100,0,0],
  ['Skip it and report the post','You’ve seen enough on this trip to know better.',0,0,1],
  ['Share it so your friends can get in on it','Two friends send money. You feel sick about it.',0,-1,0]]},
 {at:8,kind:'Chatbot',t:'Help with a letter',s:'In Bristol you ask a chatbot to help you write to your insurance company. It asks for details.',c:[
  ['Paste the whole letter, policy and Social Security numbers and all','The help is fine. The private numbers are now somewhere you can’t see.',0,-2,0],
  ['Describe the problem, leave the numbers out, and add them yourself later','A clear letter, and your secrets stay home.',0,0,1],
  ['Send what it writes without reading it','It got the date wrong. The claim comes back and costs you a $20 late fee.',-20,0,0]]}
]};
