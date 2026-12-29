TS.course({id:'ai',title:'AI Helpers & Spotting Fakes',color:'green',mins:25,
 blurb:'What chatbots can and can’t do, how to ask good questions, and how to tell when a picture or voice is fake.',
 lessons:[
 {t:'What is an AI helper?',h:`
  <p><strong>Artificial intelligence</strong>, or AI, is software that has learned patterns from huge amounts of writing, pictures or sound. A <strong>chatbot</strong> is an AI you talk to by typing or speaking. ChatGPT, Claude, Gemini and Copilot are well-known ones.</p>
  <p>You ask in plain words and it writes back. It isn't a person, and it can be <strong>wrong while sounding sure</strong>.</p>
  <div class="compare"><div><h3>Good at</h3><p>Drafting a letter, explaining a word, suggesting supper from what's in the fridge, making a list, putting something in simpler words.</p></div><div><h3>Be careful with</h3><p>Medicine, legal and money decisions, today's news, phone numbers, prices, and anything where a mistake would hurt.</p></div></div>
  <h3>AI you may already use</h3>
  <ul><li>Your phone finishing a word as you type</li><li>Maps picking a route around traffic</li><li>Email moving junk to the spam folder</li><li>A bank noticing a strange charge</li></ul>
  <div class="tip"><b>Think of it this way</b>It's like a well-read neighbor who loves to help and hates to say "I don't know." Listen, then check anything important.</div>`},
 {t:'Asking good questions',h:`
  <p>What you type to a chatbot is called a <strong>prompt</strong>. The more it knows about what you need, the better it does.</p>
  <h3>Tell it three things</h3>
  <ol><li><strong>What you want:</strong> "Write a short thank-you note."</li><li><strong>Who and why:</strong> "It's for my neighbor, who mowed my lawn while I was sick."</li><li><strong>How it should sound:</strong> "Friendly, four sentences."</li></ol>
  <h3>Then keep talking</h3>
  <p>You don't have to start over. Say what to change:</p>
  <ul><li>"Make it shorter."</li><li>"Use simpler words."</li><li>"Explain that like I've never used a computer."</li><li>"Give me three more ideas."</li></ul>
  <h3>Always read it first</h3>
  <p>Before you send anything AI wrote, read it all the way through. Fix what's wrong and make it sound like you.</p>
  <div class="tip"><b>Try this one</b>"I'm learning to use a computer. Explain what a web browser is in three sentences." You can ask the same thing five ways and it won't get tired.</div>`},
 {t:'Fake pictures, voices, and videos',h:`
  <p>AI can now make a photo of something that never happened, or copy a person's voice from a short clip. A fake like that is often called a <strong>deepfake</strong>. The good ones can't be spotted by eye, so don't count on looking closely.</p>
  <h3>Ask about the source instead</h3>
  <ul><li><strong>Who posted it?</strong> A name you know, or an account made last week?</li><li><strong>Is anyone else reporting it?</strong> Big news shows up in many places.</li><li><strong>What does it want?</strong> If it makes you furious or scared and wants you to share or pay, slow down.</li></ul>
  <h3>The voice on the phone</h3>
  <p>Scammers use copied voices to pretend a family member is in trouble. It can sound just like them. Hang up and call that person on the number you already have.</p>
  <div class="tip warn"><b>Pick a family safe word</b>Choose a word only your family knows. If someone calls in an "emergency," ask for it. No word, no money.</div>`},
 {t:'Checking facts and keeping secrets',h:`
  <h3>Check before you trust</h3>
  <ol><li>Ask, "Where did you get that?" and open the source if there is one.</li><li>Look it up somewhere else, such as a .gov site or your library.</li><li>For health, call your doctor or pharmacist. For legal papers, talk to a lawyer or legal aid.</li></ol>
  <h3>What not to type</h3>
  <p>What you type to a chatbot may be stored. Treat it like a postcard. Leave out:</p>
  <ul><li>Social Security, bank and card numbers</li><li>Passwords and security codes</li><li>Other people's private business</li></ul>
  <p>You can still get help. Say "my landlord" instead of a name, or black out the account number before you share a letter.</p>
  <h3>Beware of copycats</h3>
  <p>Scammers make fake AI apps and ads. Type the company's address yourself or use the official app store. The well-known chatbots have free versions, so you don't need to pay to try one.</p>
  <div class="tip"><b>You're the boss</b>AI can suggest. You decide. If an answer doesn't sit right, trust that feeling and check it.</div>`}
 ],
 acts:[
 {type:'sort',title:'Good job for AI, or check with a person?',say:'Where would a mistake hurt?',bins:['Fine for AI','Check with a person'],items:[['Ideas for a birthday poem',0,'Nothing bad happens if it’s silly.'],['Whether two medicines are safe together',1,'Ask your pharmacist. It’s free.'],['Making a paragraph easier to read',0,'You can see for yourself whether it’s right.'],['Whether to sign a contract',1,'Talk to a lawyer or legal aid.'],['Supper from chicken, rice and beans',0,'A great use for it.'],['Chest pain and what to do about it',1,'Call 911.'],['A packing list for a weekend trip',0,'You’ll notice if it forgets socks.']]},
 {type:'pick',title:'Pick the better prompt',say:'Which one will get the most useful answer?',rounds:[
  {q:'You need a note to your grandson’s teacher.',o:['write note','Write a short, polite note to my grandson’s 3rd grade teacher. He’ll miss Friday for a dentist visit.','teacher'],a:1,w:'It says what you want, who it’s for, and why.'},
  {q:'The answer used a lot of hard words. What should you say?',o:['Give up and close it','“Say that again in simpler words.”','WRONG!!!'],a:1,w:'Just ask. You can keep steering it.'},
  {q:'It wrote you a letter to the power company. What comes next?',o:['Send it right away','Read it, fix anything wrong, then send it','Ask it to send your password too'],a:1,w:'Your name goes on it, so it has to be right.'}]},
 {type:'pick',title:'Real or fake? What would you do?',say:'You can’t always tell by looking. Choose the best next step.',rounds:[
  {q:'A shocking photo of a famous person is all over your feed. It was posted by an account you’ve never heard of.',o:['Share it so others know','See whether trusted news outlets are reporting it','Zoom in and count the fingers'],a:1,w:'Checking the source works even when the fake is perfect.'},
  {q:'Your niece’s voice is on the phone, crying. She needs bail money and says not to tell anyone.',o:['Hang up and call her own number','Send the money fast','Stay on the line until she calms down'],a:0,w:'A voice can be copied. Her real phone will settle it.'},
  {q:'A video shows a well-known pastor offering to double any money you send him.',o:['Send a small amount to test it','It must be real, he’s on video','Skip it. Nobody doubles your money'],a:2,w:'Famous faces are copied to sell scams.'},
  {q:'What’s a good plan to make with your family this week?',o:['Never answer the phone again','A safe word to use in emergencies','Share one password'],a:1,w:'It takes one minute to set up and stops a very convincing scam.'}]},
 {type:'sort',title:'Okay to type, or keep it private?',say:'You’re asking a chatbot for help.',bins:['Okay to type','Keep it private'],items:[['“What does ‘deductible’ mean?”',0,'A general question gives nothing away.'],['Your Social Security number',1,'Never. No chatbot needs it.'],['“Help me plan a garden in Ashland City, Tennessee.”',0,'Naming your town is fine. Leave out your street address.'],['A photo of your debit card',1,'That shows the whole number.'],['Your neighbor’s health problems, with her name',1,'That’s hers to share. Leave the name out.'],['“Make this recipe serve twelve.”',0,'Ask away.']]}
 ],
 quiz:[
 {q:'A chatbot gives you an answer that sounds very sure. What does that tell you?',o:['It must be right','It could still be wrong','A person wrote it','It costs money'],a:1,w:'AI can be wrong and confident at the same time. Check anything important.'},
 {q:'What is a prompt?',o:['What you type to an AI','A type of virus','A late fee','A printer part'],a:0,w:'It’s your question or instructions.'},
 {q:'Which question should go to your pharmacist instead of a chatbot?',o:['Ideas for a bake sale','A synonym for “happy”','Whether two medicines are safe together','A joke for a card'],a:2,w:'A mistake there could hurt you, and pharmacists answer for free.'},
 {q:'Your grandson’s voice calls asking for money right now. What is the best move?',o:['Hang up and call his own number','Buy gift cards','Read him your card number','Keep it secret like he asked'],a:0,w:'Voices can be copied. Call the number you already have.'},
 {q:'Which is safe to type into a chatbot?',o:['Your bank password','Your Social Security number','A question about growing tomatoes','A photo of your debit card'],a:2,w:'General questions are fine. Private numbers are not.'},
 {q:'What’s the most reliable way to judge a shocking photo?',o:['Count the fingers','Check who posted it and whether trusted news is reporting it','See how many likes it has','Ask whether it makes you angry'],a:1,w:'Good fakes look perfect. The source is what gives them away.'},
 {q:'You want a better answer from a chatbot. What helps most?',o:['Typing in capitals','Saying what you want, who it’s for, and how it should sound','Using as few words as possible','Asking at night'],a:1,w:'Details help it fit the answer to you.'}
 ]});
