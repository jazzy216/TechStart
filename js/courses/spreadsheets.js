TS.course({id:'spreadsheets',title:'Spreadsheet Basics',color:'green',mins:35,
 blurb:'Rows, columns and cells, then real formulas you can try yourself to total a household budget.',
 lessons:[
 {t:'What a spreadsheet is for',h:`
  <p>A <strong>spreadsheet</strong> is a grid for organizing numbers and lists. It does the math for you and updates the totals the moment you change a number. Common spreadsheet programs are <strong>Microsoft Excel</strong>, <strong>Google Sheets</strong> (free in a browser) and <strong>Apple Numbers</strong>.</p>
  <h3>Everyday uses</h3>
  <ul><li>A monthly household budget</li><li>A list of medications and when to take them</li><li>Tracking mileage or hours for work</li><li>A contact list for a club or church group</li><li>Keeping score for a card league</li></ul>
  <div class="tip"><b>Free option</b>If you have a Gmail account, you already have Google Sheets. Go to <code>sheets.google.com</code> and click the blank page to start.</div>`},
 {t:'Rows, columns, and cells',h:`
  <p>The grid is made of <strong>columns</strong> that run up and down, labeled with letters (A, B, C…), and <strong>rows</strong> that run side to side, labeled with numbers (1, 2, 3…).</p>
  <p>Each box is a <strong>cell</strong>. A cell's name is its column letter followed by its row number, like a seat at a ballgame: <code>B3</code> is column B, row 3. The cell you've clicked on has a thick border; that's the <strong>active cell</strong>.</p>
  <div class="table-scroll"><table class="sheet" aria-label="Example grid"><thead><tr><th><span class="vh">Row</span></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
   <tr><th>1</th><td class="out" style="background:transparent;color:var(--ink)">Item</td><td class="out" style="background:transparent;color:var(--ink)">Cost</td><td></td></tr>
   <tr><th>2</th><td class="out" style="background:transparent;color:var(--ink)">Rent</td><td class="out" style="background:transparent;color:var(--ink)">850</td><td></td></tr>
   <tr><th>3</th><td class="out" style="background:transparent;color:var(--ink)">Electric</td><td class="sel out" style="background:transparent;color:var(--ink)">142</td><td></td></tr>
  </tbody></table></div>
  <p>In the grid above, the highlighted cell is <code>B3</code> and it contains <code>142</code>.</p>
  <h3>Entering data</h3>
  <ul><li>Click a cell and type. Press <kbd>Enter</kbd> to move down, or <kbd>Tab</kbd> to move right.</li><li>Put a <strong>heading</strong> in row 1 of each column so you remember what it holds.</li><li>Type numbers without dollar signs or commas; you can format them as money later.</li></ul>`},
 {t:'Formulas: let it do the math',h:`
  <p>A <strong>formula</strong> tells the spreadsheet to calculate something. Every formula starts with an equals sign <code>=</code>.</p>
  <div class="table-scroll"><table class="t"><thead><tr><th>Formula</th><th>What it does</th></tr></thead><tbody>
   <tr><td><code>=B2+B3</code></td><td>Adds two cells</td></tr>
   <tr><td><code>=B2-B3</code></td><td>Subtracts</td></tr>
   <tr><td><code>=B2*12</code></td><td>Multiplies (the star means "times")</td></tr>
   <tr><td><code>=B2/4</code></td><td>Divides</td></tr>
   <tr><td><code>=SUM(B2:B6)</code></td><td>Adds every cell from B2 through B6</td></tr>
   <tr><td><code>=AVERAGE(B2:B6)</code></td><td>Finds the average</td></tr>
   <tr><td><code>=MAX(B2:B6)</code> / <code>=MIN(B2:B6)</code></td><td>Finds the largest or smallest</td></tr>
  </tbody></table></div>
  <p>The colon in <code>B2:B6</code> means "through." It's called a <strong>range</strong>.</p>
  <p>The practice sheet below is a small monthly budget. Try the formulas there, and change the amounts to watch the answer update.</p>`},
 {t:'Sorting, formatting, and saving',h:`
  <h3>Sorting</h3>
  <p>To put a list in order, click any cell in the column, then use <strong>Data → Sort</strong>. "A to Z" puts names in alphabetical order; "Smallest to Largest" orders numbers. Select the whole table first so each row stays together.</p>
  <h3>Formatting</h3>
  <ul><li>Make headings <strong>bold</strong> with <kbd>Ctrl</kbd> + <kbd>B</kbd>.</li><li>Show numbers as money with the <strong>$</strong> button or <strong>Format → Number → Currency</strong>.</li><li>Widen a column by dragging the line between two column letters.</li><li><strong>Freeze</strong> the top row (View → Freeze) so headings stay visible as you scroll.</li></ul>
  <h3>Saving and sharing</h3>
  <p>Google Sheets saves automatically as you type. In Excel, press <kbd>Ctrl</kbd> + <kbd>S</kbd> often. To share, click the <strong>Share</strong> button in the top-right corner and type the other person's email address.</p>
  <div class="tip"><b>Check your work</b>Click a cell with a formula and look at the formula bar at the top. It shows the formula, so you can see exactly what's being added.</div>`}
 ],
 quiz:[
 {q:'What is the name of the cell in column C, row 5?',o:['5C','C5','Row C5','CC'],a:1,w:'Column letter first, then row number: C5.'},
 {q:'Every spreadsheet formula starts with…',o:['A dollar sign $','The word FORMULA','An equals sign =','A colon :'],a:2,w:'The = sign tells the spreadsheet to calculate instead of showing text.'},
 {q:'What does =SUM(B2:B6) do?',o:['Adds B2 and B6 only','Adds every cell from B2 through B6','Averages B2 through B6','Counts how many cells are empty'],a:1,w:'The colon means "through," so it adds B2, B3, B4, B5 and B6.'},
 {q:'Your rent is in B2. Which formula gives your rent for a whole year?',o:['=B2+12','=B2/12','=B2*12','=SUM(12)'],a:2,w:'The star * multiplies, so =B2*12 is twelve months of rent.'},
 {q:'Columns are labeled with ___ and rows are labeled with ___.',o:['numbers, letters','letters, numbers','colors, shapes','dates, names'],a:1,w:'Columns use letters (A, B, C) and rows use numbers (1, 2, 3).'}
 ]});

TS.extend('spreadsheets',{
 lessons:[
 {t:'Build a budget, start to finish',h:`
  <p>Let's put it all together. A useful budget answers one question: <strong>after the bills, what's left?</strong></p>
  <ol><li><strong>List your income</strong> at the top: paychecks, Social Security, anything regular.</li><li><strong>List your expenses</strong> below it, one per row.</li><li><strong>Total the expenses</strong> with <code>=SUM()</code>.</li><li><strong>Subtract</strong> the total from your income. That's what's left.</li></ol>
  <p>If income is in <code>B2</code> and the expense total is in <code>B8</code>, the last formula is <code>=B2-B8</code>. A negative answer means more is going out than coming in.</p>
  <h3>Making it work for real life</h3>
  <ul><li>For bills you pay once a year, divide by 12 and set that much aside each month: <code>=600/12</code>.</li><li>Look at last month's bank statement. Most people forget subscriptions.</li><li>Copy the sheet for each new month so you can compare.</li></ul>
  <div class="tip"><b>Start small</b>Five lines you keep up with are better than fifty you give up on.</div>`}
 ],
 acts:[
 {type:'sort',title:'Spreadsheet or letter?',say:'Pick the best program for each job.',bins:['Spreadsheet','Word processor'],items:[['Adding up a month of gas receipts',0,'Lots of numbers to total.'],['Writing to your landlord',1,'That is a letter.'],['A sign-up list with names and phone numbers',0,'Rows and columns keep lists tidy.'],['A resume',1,'Mostly words and layout.'],['Scores for a bowling league',0,'It can add and rank them for you.'],['A flyer for a yard sale',1,'Words and pictures on a page.']]},
 {type:'cells',title:'Find the cell',say:'Click the cell each prompt asks for.'},
 {type:'sheet',title:'Try real formulas',say:'Type a formula in the box, or tap an idea, then press Enter.',mode:'free'},
 {type:'match',title:'Match the button to the job',say:'Tap a tool, then tap what it does.',pairs:[['Sort','Puts a list in order'],['Bold','Makes headings stand out'],['Currency ($)','Shows numbers as money'],['Freeze','Keeps the top row in view'],['Share','Lets another person open it']]},
 {type:'sheet',title:'Finish this budget',say:'Two formulas are missing. Fill in the total, then what’s left.',mode:'budget'}
 ],
 quiz:[
 {q:'Income is in B2 and total expenses are in B8. Which formula shows what’s left?',o:['=B8-B2','=B2-B8','=B2+B8','=SUM(B2)'],a:1,w:'Start with what comes in and subtract what goes out.'},
 {q:'Your car insurance is $600 once a year. How much should you set aside each month?',o:['$600','$60','$50','$12'],a:2,w:'600 divided by 12 is 50. In a spreadsheet, that’s =600/12.'},
 {q:'You change a number that a SUM formula includes. What happens?',o:['Nothing until you retype the formula','The total updates by itself','The file is deleted','The number turns red'],a:1,w:'Formulas recalculate right away. That’s the best thing about spreadsheets.'}
 ]});
