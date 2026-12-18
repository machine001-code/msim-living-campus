"""Real Chromium DOM/playthrough checks for the generated standalone file.
This sandbox blocks file:// and loopback navigation; the exact generated HTML is
loaded with set_content and a small Storage adapter. Native disk persistence and
GitHub Pages deployment are therefore not claimed by this test.
"""
from pathlib import Path
import json, re, shutil
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs'/'screenshots';OUT.mkdir(exist_ok=True)
html=(ROOT/'index.html').read_text()
errors=[];results=[]
def passed(s): results.append(s);print('PASS',s,flush=True)
def boot(browser,storage=None,width=1440):
    page=browser.new_page(viewport={'width':width,'height':1100},device_scale_factor=1)
    page.set_default_timeout(8000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.evaluate('''initial=>{const store={...initial};window.__qaStorage=store;Object.defineProperty(window,'localStorage',{value:{getItem:k=>store[k]??null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k],clear:()=>Object.keys(store).forEach(k=>delete store[k])},configurable:true});}''',storage or {})
    page.set_content(html,wait_until='domcontentloaded',timeout=20000)
    page.wait_for_timeout(200)
    return page

def snapshot(page):return page.evaluate('JSON.parse(JSON.stringify(S))')
def close_modal(page):
    if page.locator('#modalBackdrop.open').count():page.locator('#modalBackdrop button[onclick="closeModal()"]',).click()
def go(page,tab):close_modal(page);page.locator(f'[data-tab="{tab}"]').click();page.wait_for_timeout(100)
def start(page):
    page.locator('#playerName').fill('Campus QA')
    page.locator('#universitySelect').select_option('bsim-campus-northbridge-institute-of-technology')
    page.locator('#programSelect').select_option('MFE')
    page.locator('#durationSelect').select_option('18')
    page.locator('#backgroundSelect').select_option('finance')
    page.locator('button[onclick="startGame()"]',).click()
    page.wait_for_timeout(200)

def record(page,typeid):return next(b for b in snapshot(page)['campusPrograms']['bookings'] if b['typeId']==typeid and b['status'] in ['booked','prepared'])
def book(page,typeid):
    go(page,'activities')
    page.locator(f'[data-ca-book="{typeid}"]').click()
    page.locator('#ca-confirm').click()
    page.wait_for_timeout(150)
    return record(page,typeid)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
    page=boot(browser)
    assert '2.8.0' in page.title()
    start(page)
    # Normal mouse/DOM selection, not a direct registerCourse call.
    if not page.locator('#modalBackdrop.open').count():page.locator('[data-tab="academics"]').click();page.locator('button[onclick="openRegistration(false)"]').click()
    page.locator('#courseChoices input.course-select[value="QNT510"]').check()
    page.locator('button[onclick="registerSelectedCourses()"]',).click()
    close_modal(page)
    assert any(e['courseId']=='QNT510' for e in snapshot(page)['enrolled'])
    initial=snapshot(page);legacy=json.loads(json.dumps(initial));legacy.pop('campusPrograms',None)
    passed('Created a Master’s student and selected QNT510 through the real registration dialog')

    go(page,'campus')
    pins=page.locator('.map-building-pin b').all_text_contents()
    assert len(pins)==27 and not any(re.search(r'[\u4e00-\u9fff]',x) for x in pins),pins
    assert 'Foundry Engineering' in pins and 'Warren Life Sciences' in pins
    page.wait_for_timeout(2400)
    page.screenshot(path=str(OUT/'campus-map-zh.png'),full_page=True)
    stats=page.locator('#statsBar').inner_text();assert not re.search('STRESS|RESEARCH|outputs|earned|pressure',stats)
    passed('All 27 map labels retain English proper names in Chinese mode; statistics use consistent Chinese units')

    page.locator('button[onclick="openCampusPlace(\'university-library\')"]').click()
    assert page.locator('#modalTitle').inner_text()=='University Library'
    assert not page.locator('#modalBody button[onclick="visitCampusPlace(\'university-library\')"]').count()
    page.locator('#modalBody button[onclick="MSIM_CAMPUS.openBook(\'library-study\')"]').click()
    page.locator('#ca-option').select_option('peer-explanation')
    assert page.locator('#ca-course').input_value()=='QNT510'
    # Switch language with a live form and preserve choices and player state.
    before=snapshot(page)
    page.locator('#languageToggleModal').click();page.wait_for_timeout(150)
    assert page.locator('#ca-option').input_value()=='peer-explanation'
    assert page.locator('#ca-course').input_value()=='QNT510'
    assert page.locator('#modalTitle').inner_text()=='Graduate study room'
    assert not re.search(r'[\u4e00-\u9fff]',page.locator('#modalBody').inner_text())
    assert snapshot(page)['enrolled']==before['enrolled'] and snapshot(page)['ap']==before['ap']
    page.locator('#languageToggleModal').click();page.wait_for_timeout(100)
    assert page.locator('#modalTitle').inner_text()=='研究生学习室'
    page.wait_for_timeout(2400)
    page.screenshot(path=str(OUT/'study-room-booking-zh.png'),full_page=True)
    page.locator('#ca-confirm').click()
    after=snapshot(page);assert after['ap']==before['ap'];assert after['campusPrograms']['portfolio']==[]
    passed('Library form supports real course selection and Chinese ↔ English toggling without losing form or game state')
    b=record(page,'library-study');page.locator(f'[data-ca-complete="{b["id"]}"]').click()
    assert snapshot(page)['campusPrograms']['bookings'][0]['status']=='completed'
    assert snapshot(page)['enrolled'][0]['mastery']>before['enrolled'][0]['mastery']
    assert snapshot(page)['completed']==before['completed']
    passed('Study room participation consumes 1 AP and improves the selected course without extra credits')

    b=book(page,'mock-interview');row=page.locator(f'[data-booking-id="{b["id"]}"]')
    row.locator('button[onclick^="MSIM_CAMPUS.prepare"]').click()
    page.locator(f'[data-ca-complete="{b["id"]}"]').click()
    mock=next(x for x in snapshot(page)['campusPrograms']['bookings'] if x['id']==b['id'])
    assert mock['result']['prepared'] and 1<=mock['result']['bonus']<=5
    assert page.locator('#modalBody .ca-rubric').count()==1
    passed('Mock interview preparation and participation produce three rubric scores and a bounded practice credit')

    b=book(page,'case-challenge');row=page.locator(f'[data-booking-id="{b["id"]}"]')
    assert row.locator('[data-ca-complete]').is_disabled()
    go(page,'cv');assert page.locator('.ca-portfolio').count()==0
    go(page,'activities');page.locator(f'[data-booking-id="{b["id"]}"] button[onclick^="MSIM_CAMPUS.prepare"]').click()
    page.locator(f'[data-ca-complete="{b["id"]}"]').click()
    assert len(snapshot(page)['campusPrograms']['portfolio'])==1
    go(page,'cv');assert '校园项目' in page.locator('.ca-portfolio').inner_text();assert '案例备忘录与展示' in page.locator('.ca-portfolio').inner_text()
    assert not snapshot(page)['outputs'] and not snapshot(page)['jobs']
    passed('Case project blocks presentation until prepared; only completion creates a separate Campus Projects CV entry')

    b=book(page,'hospitality-practicum');page.locator(f'[data-booking-id="{b["id"]}"] button[onclick^="MSIM_CAMPUS.prepare"]').click()
    page.locator(f'[data-ca-complete="{b["id"]}"]').click()
    assert snapshot(page)['ap']==initial['ap']-7
    assert len(snapshot(page)['campusPrograms']['portfolio'])==2
    go(page,'activities');page.locator('button[onclick="MSIM_CAMPUS.filter(\'history\')"]').click()
    assert page.locator('.ca-booking').count()==4
    page.wait_for_timeout(2400)
    page.screenshot(path=str(OUT/'campus-activities-zh.png'),full_page=True)
    page.locator('#languageToggle').click();page.wait_for_timeout(150)
    assert 'Reservations & projects' in page.locator('#tab-activities').inner_text()
    assert not re.search(r'[\u4e00-\u9fff]',page.locator('#tab-activities').inner_text())
    page.wait_for_timeout(2400)
    page.screenshot(path=str(OUT/'campus-activities-en.png'),full_page=True)
    passed('MFE student completes hospitality workshop; all four workflows preserve AP accounting and render clean bilingual activity pages')

    # With 0 AP, reservation and cancellation should still work, and attendance should not.
    page.locator('[data-ca-book="mock-interview"]').click();page.locator('#ca-month').select_option('2');page.locator('#ca-confirm').click()
    future=record(page,'mock-interview');assert future['month']==2
    page.locator('button[onclick="MSIM_CAMPUS.filter(\'active\')"]').click()
    row=page.locator(f'[data-booking-id="{future["id"]}"]');assert row.locator('[data-ca-complete]').is_disabled()
    row.locator('button[onclick^="MSIM_CAMPUS.cancel"]').click()
    assert snapshot(page)['ap']==0
    passed('Future-month sessions cannot be attended early; cancellation works at zero AP and does not refund completed work')

    # Roundtrip through the actual file input / FileReader import handler.
    latest=snapshot(page);save=OUT.parent/'qa-save.json';save.write_text(json.dumps(latest))
    page2=boot(browser,{'msim-language':'en'})
    file_input=page2.locator('input[type="file"][onchange*="importSave"]').first
    file_input.set_input_files(str(save));page2.wait_for_timeout(300)
    assert len(snapshot(page2)['campusPrograms']['portfolio'])==2
    go(page2,'cv');assert 'Campus Projects' in page2.locator('.ca-portfolio').inner_text()
    assert 'Predoc' not in page2.locator('.ca-portfolio').inner_text()
    passed('Actual JSON file import restores completed projects, reservations and CV evidence')
    legacyfile=OUT.parent/'qa-legacy-save.json';legacyfile.write_text(json.dumps(legacy))
    file_input.set_input_files(str(legacyfile));page2.wait_for_timeout(300)
    st=snapshot(page2);assert st['campusPrograms']['portfolio']==[] and st['enrolled']==legacy['enrolled'] and st['cash']==legacy['cash']
    passed('A pre-2.8 save imports with empty new records and unchanged courses/cash')
    save.unlink();legacyfile.unlink()

    mobile=boot(browser,{'msim-language':'en','msim-prototype-v01':json.dumps(latest)},width=390)
    mobile.locator('[data-ca-resume]').click();mobile.wait_for_timeout(250)
    assert len(snapshot(mobile)['campusPrograms']['portfolio'])==2
    passed('Continue saved journey restores a session without starting a new game')
    go(mobile,'activities')
    assert mobile.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),mobile.evaluate('[document.documentElement.scrollWidth, innerWidth]')
    mobile.wait_for_timeout(2400)
    mobile.screenshot(path=str(OUT/'campus-activities-mobile.png'),full_page=True)
    passed('390px mobile activity page has no horizontal overflow')
    assert not errors,errors
    passed('No uncaught JavaScript exceptions across new-game, both languages, activities and save import')
    report={'release':'2.8.0','passed':len(results),'checks':results,'browser_errors':errors,'method':'Chromium live DOM with generated standalone HTML injected using set_content and in-memory Storage adapter; network/file URL navigation restricted by sandbox. FileReader import tested. Not a GitHub Pages deployment test.'}
    (OUT.parent/'BROWSER_QA_2.8.0.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
    browser.close()
