/* Bots, a word: search engines may index these titles. AI crawlers may not copy or train on them, or on anything else here. Scoot. */

/* One entry per page: web address, title and description. The build and the browser both read this. */
TS.site='https://techstart-nu.vercel.app';
TS.meta={
 home:['','Free Computer & IT Classes in Ashland City, TN | TechStart','Free online computer and IT classes for adults and kids in Ashland City and Cheatham County, TN. Plain English, hands-on practice, no sign-up.'],
 courses:['courses','Free Computer Courses, Cheatham County, TN | TechStart','Nine free computer courses for adults and kids in Ashland City and Cheatham County, TN: computer basics, email, online safety, spreadsheets, AI and more.'],
 computer:['computer-basics','Free Computer Basics Class, Ashland City, TN | TechStart','New to computers? Learn the parts, the software and how to turn things on and off. A free beginner class for Ashland City and Cheatham County, TN.'],
 files:['mouse-keyboard-files','Free Mouse, Typing & Files Class, Ashland City | TechStart','Practice clicking, typing and organizing files at your own pace. Free computer lessons for adults and kids in Ashland City and Cheatham County, TN.'],
 phone:['smartphones','Free Smartphone & Tablet Class, Ashland City | TechStart','Learn settings, apps, texting and what to do if you lose your phone. Free smartphone lessons for Ashland City and Cheatham County, TN.'],
 internet:['internet','Free Internet & Networking Class, Ashland City | TechStart','Wi-Fi, routers, web addresses and searching, explained simply. A free IT basics class for adults and kids in Ashland City and Cheatham County, TN.'],
 email:['email','Free Email Class in Ashland City, TN | TechStart','Write, reply, attach files and keep your inbox tidy, with a practice inbox. Free email lessons for Ashland City and Cheatham County, TN.'],
 safety:['online-safety','Free Online Safety & Scam Class, Ashland City | TechStart','Spot scam texts, calls and emails before they cost you. Free online safety lessons for adults and kids in Ashland City and Cheatham County, TN.'],
 everyday:['everyday-online','Free Class: Forms, Shopping & Jobs Online | TechStart','Fill out forms, shop safely, join video calls and apply for jobs online. Free lessons for Ashland City and Cheatham County, TN.'],
 spreadsheets:['spreadsheets','Free Spreadsheet Class in Ashland City, TN | TechStart','Learn cells, formulas and a simple budget in a working practice spreadsheet. A free job-skills class for Ashland City and Cheatham County, TN.'],
 ai:['ai-and-fakes','Free AI Class for Beginners, Ashland City | TechStart','What chatbots can do, how to ask good questions and how to spot fake photos and voices. Free AI lessons for Ashland City and Cheatham County, TN.'],
 practice:['practice','Free Computer Practice Activities, Ashland City | TechStart','Practice typing, email, spreadsheets and spotting scams, free and with no sign-up. Hands-on activities for adults and kids in Cheatham County, TN.'],
 trip:['road-trip','Scam-Spotting Road Trip Game, Free to Play | TechStart','Drive across Tennessee, dodge scams and protect your privacy in a free game for adults and kids from TechStart in Ashland City, TN.'],
 glossary:['glossary','Computer Words in Plain English | TechStart, Ashland City','Router, phishing, PDF, browser: common computer words explained simply. A free glossary for beginners in Ashland City and Cheatham County, TN.'],
 passport:['passport','Your Passport: Miles and Certificate | TechStart','See your miles, postcards and patches, and get your certificate for finishing the free TechStart computer classes in Cheatham County, TN.'],
 about:['about','About TechStart: Free IT Classes, Cheatham County, TN','TechStart is a free community computer program for adults and kids in Ashland City, TN, run by Chance Cummings of Dark Fire Security.']
};
TS.pageOf=slug=>Object.keys(TS.meta).find(k=>TS.meta[k][0]===slug);
