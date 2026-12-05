const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('assert');
(async()=>{
 const browser=await chromium.launch({...(process.env.BROWSER_PATH ? {executablePath:process.env.BROWSER_PATH} : {}),headless:true});
 const page=await browser.newPage({reducedMotion:'reduce'}); const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/api.emailjs.com/**',route=>route.abort()); // No real enquiries can leave this test.
 await page.goto('http://127.0.0.1:8765');
 assert.equal(await page.locator('h1').count(),1);
 const broken=await page.locator('a[href^="#"]').evaluateAll(links=>links.map(a=>a.getAttribute('href')).filter(h=>!document.getElementById(h.slice(1))));assert.deepEqual(broken,[]);
 for(const width of [320,390,768,1024,1440]) {
  await page.setViewportSize({width,height:900});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`overflow at ${width}`);
  if(width===390 || width===1440) await page.screenshot({path:require('os').tmpdir()+`/portfolio-${width}.png`,fullPage:true});
 }
 await page.setViewportSize({width:390,height:844});
 await page.locator('#nav-toggle').click(); assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'true');
 await page.keyboard.press('Escape'); assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'false');
 await page.locator('#theme-button').click();assert(await page.locator('body').evaluate(b=>b.classList.contains('dark-theme')));
 await page.screenshot({path:require('os').tmpdir()+'/portfolio-dark.png',fullPage:true});
 await page.locator('[data-service="automation"]').first().click();assert.equal(await page.locator('#contact-service').inputValue(),'automation');
 await page.locator('#contact-submit').click();assert.equal(await page.locator('#contact-name').evaluate(e=>e.validity.valueMissing),true);
 await page.locator('#contact-name').fill('Test Person');await page.locator('#contact-email').fill('test@example.com');await page.locator('#contact-project').fill('A test project for validation only.');
 await page.evaluate(()=>{window.portfolioAnalyticsId='G-TEST';window.events=[];window.gtag=(...args)=>window.events.push(args);window.emailjs={sendForm:()=>Promise.reject(new Error('mock failure'))};});
 await page.locator('#contact-submit').click();await page.waitForFunction(()=>document.getElementById('contact-message').textContent.includes('could not be sent'));
 assert.equal(await page.locator('#contact-name').inputValue(),'Test Person');assert.equal(await page.evaluate(()=>window.events.length),0);
 await page.evaluate(()=>{window.emailjs.sendForm=(...args)=>{window.sentPayload=new FormData(args[2]).get('user_project');return new Promise(resolve=>window.finishSend=()=>resolve({status:200}));};});
 await page.locator('#contact-submit').click();assert(await page.locator('#contact-submit').isDisabled());
 await page.evaluate(()=>window.finishSend());await page.waitForFunction(()=>document.getElementById('contact-message').textContent.includes('Thank you'));
 assert.equal(await page.locator('#contact-name').inputValue(),'');assert((await page.evaluate(()=>window.sentPayload)).includes('AI integration or automation'));
 assert.deepEqual(await page.evaluate(()=>window.events),[['event','contact_form_success']]);
 await page.evaluate(()=>{window.emailjs=undefined});
 await page.locator('#contact-name').fill('Test Person');await page.locator('#contact-email').fill('test@example.com');await page.locator('#contact-project').fill('Provider unavailable test.');await page.locator('#contact-submit').click();await page.waitForFunction(()=>document.getElementById('contact-message').textContent.includes('could not be sent'));
 const assets=await page.locator('[src],link[rel="stylesheet"],a[download]').evaluateAll(es=>es.map(e=>e.getAttribute('src')||e.getAttribute('href')).filter(x=>x&&!x.startsWith('http')));
 for(const asset of assets) assert((await page.request.get('http://127.0.0.1:8765/'+asset)).ok(),asset);
 assert.equal(await page.locator('#contact-service option').count(),4);
 await page.evaluate(()=>{ document.querySelectorAll('[data-event]').forEach(a=>{a.addEventListener('click',e=>e.preventDefault());a.click();}); });
 assert.deepEqual(await page.evaluate(()=>window.events.map(e=>e[1])),['contact_form_success','project_enquiry_click','email_click','whatsapp_click']);
 assert.deepEqual(errors,[]); console.log('PASS: five viewport sizes; light/dark; menu keyboard access; anchors; local assets/CV; required fields; mocked failure/success/missing provider; loading; analytics payload; no JS errors.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
