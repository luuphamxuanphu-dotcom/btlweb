// Chạy: npm start (cổng 5179) rồi node tests/browser/dictionary-pronunciation.cjs
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const b=await chromium.launch({args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']});try{
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  const base='http://127.0.0.1:5179/pages/';
  await page.goto(base+'student-dashboard.html');
  if(await page.locator('[data-login="1"]').count()) await page.locator('[data-login="1"]').click();
  await page.waitForSelector('.sidebar');
  await page.route('https://api.dictionaryapi.dev/**',route=>route.abort());

  // Từ điển: lỗi ô rỗng, debounce, cụm từ, nghĩa Việt, bộ lọc, rỗng, lưu nhanh, lịch sử.
  await page.goto(base+'student-dictionary.html');
  await page.waitForSelector('.dict-wod');
  assert.match(await page.locator('#dict-history').textContent(),/Chưa có lịch sử tra/);
  await page.locator('#dict-form [type=submit]').click();
  await page.waitForSelector('.dict-error');
  assert.equal(await page.locator('#dict-input').getAttribute('aria-invalid'),'true');
  // Trạng thái Đang tải chỉ kéo dài ~180 ms nên ghi nhận bằng MutationObserver.
  await page.evaluate(()=>{window.__sawLoading=false;new MutationObserver(()=>{if(document.querySelector('.dict-loading'))window.__sawLoading=true;}).observe(document.querySelector('#dict-result'),{childList:true,subtree:true});});
  await page.locator('#dict-input').pressSequentially('dead',{delay:40});
  await page.waitForSelector('.dict-results .dict-row');
  assert.equal(await page.evaluate(()=>window.__sawLoading),true);
  assert.match(await page.locator('.dict-results').textContent(),/deadline/);
  await page.fill('#dict-input','on time');
  await page.waitForSelector('text=kết quả cho “on time”');
  await page.fill('#dict-input','bang chung');
  await page.waitForFunction(()=>document.querySelector('.dict-results')?.textContent.includes('evidence'));
  await page.fill('#dict-input','');
  await page.selectOption('#dict-type','adj');
  await page.waitForSelector('text=từ theo bộ lọc');
  assert.match(await page.locator('.dict-results').textContent(),/available/);
  await page.fill('#dict-input','zzzq');
  await page.waitForSelector('.dict-empty [data-empty-clear]');
  await page.locator('[data-empty-clear]').click();
  await page.waitForSelector('.dict-empty [data-empty-online]');
  await page.fill('#dict-input','abc123');
  await page.waitForSelector('text=Từ khóa chưa hợp lệ');
  await page.fill('#dict-input','bias');
  await page.waitForSelector('[data-quick-save]');
  await page.locator('[data-quick-save]').first().click();
  await page.waitForFunction(()=>document.querySelector('#saved-words')?.textContent.includes('bias'));
  await page.fill('#dict-input','on time');
  await page.locator('#dict-form [type=submit]').click();
  await page.waitForFunction(()=>document.querySelector('.dict-head h2')?.textContent.trim()==='on time');
  await page.reload();
  await page.waitForSelector('.history-chip');
  assert.match(await page.locator('#dict-history').textContent(),/on time/);
  await page.goto(base+'student-flashcard.html');
  await page.waitForSelector('#personal-list');
  assert.match(await page.locator('#personal-list').textContent(),/bias/);

  // Phát âm: mẹo ẩn sau nút, chấm bị khóa khi chưa đọc, luyện không micro, chấm, ghi âm micro giả.
  await page.goto(base+'student-pronunciation.html');
  await page.waitForSelector('.practice-item');
  assert.equal(await page.locator('#tips-panel').isHidden(),true);
  await page.locator('[data-toggle="tips-panel"]').click();
  assert.equal(await page.locator('#tips-panel').isVisible(),true);
  assert.equal(await page.locator('[data-score]').isDisabled(),true);
  await page.locator('[data-simulate]').click();
  await page.waitForTimeout(1200);
  await page.locator('[data-stop]').click();
  for(const name of ['allWords','stress','ending']) await page.locator(`[name=${name}]`).check();
  await page.locator('[data-score]').click();
  await page.waitForSelector('.score-card');
  assert.equal((await page.locator('.score-number').textContent()).trim(),'100');
  await page.waitForFunction(()=>document.querySelector('#completion-text').textContent.startsWith('1/'));
  await page.locator('[data-next]').click();
  await page.locator('[data-record]').click();
  await page.waitForTimeout(2000);
  await page.locator('[data-stop]').click();
  await page.waitForFunction(()=>!document.querySelector('[data-score]').disabled,null,{timeout:8000});
  await page.reload();
  await page.waitForSelector('.practice-item');
  assert.match(await page.locator('.practice-item').first().textContent(),/100 điểm/);

  for(const slug of ['student-dictionary','student-pronunciation']){
    await page.goto(base+slug+'.html?demo=error');
    await page.waitForSelector('[data-retry]');
    await page.goto(base+slug+'.html?demo=empty');
    await page.waitForSelector('.empty, .dict-empty');
  }
  assert.deepEqual(errors,[]);
  console.log('PASS dictionary + pronunciation: debounce, filters, phrase, VN meaning, empty/error states, quick save -> flashcards, history reload, tips disclosure, simulated + mic attempt scoring, demo states');
}finally{await b.close()}})().catch(error=>{console.error(error);process.exitCode=1});
