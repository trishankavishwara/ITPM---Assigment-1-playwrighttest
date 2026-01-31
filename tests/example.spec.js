import { test, expect } from "@playwright/test";

const INPUT_SELECTOR = 'textarea[placeholder="Input Your Singlish Text Here."]';
const OUTPUT_SELECTOR = "div.whitespace-pre-wrap.overflow-y-auto.bg-slate-50";

test.beforeEach(async ({ page }) => {
    await page.goto("https://www.swifttranslator.com/");
    await page.waitForTimeout(2000); // Wait for page to load
});

// Test Cases Array
const testCases = [
    {
        id: "Pos_Fun_0001",
        input: "mama kaeema kanavaa",
        expected: "මම කෑම කනවා",
        
    },
    {
        id: "Pos_Fun_0002",
        input: "mama vathura bivvaa namuth thaama mata vathura thibahaa thiyenavaa",
        expected: "මම වතුර බිව්වා නමුත් තාම මට වතුර තිබහා තියෙනවා",
        
    },
    {
        id: "Pos_Fun_0003",
        input: "adha godaak avva unath api adha anivaaryayenma vaedata yanna epaeyi",
        expected: "අද ගොඩාක් අව්ව උනත් අපි අද අනිවාර්යයෙන්ම වැඩට යන්න එපැයි",
        
    },
    {
        id: "Pos_Fun_0004",
        input: "mata help ekak oone",
        expected: "මට help එකක් ඕනෙ",
        
    },
    {
        id: "Pos_Fun_0005",
        input: "mama heta  ennam",
        expected: "මම  හෙට එන්නම්",
        
    },
    {
        id: "Pos_Fun_0006",
        input: "karuNaakara hemin yanna",
        expected: "කරුණාකර හෙමින් යන්න",
        
    },
    {
        id: "Pos_Fun_0007",
        input: "dhaenma methanata enna",
        expected: "දැන්ම මෙතනට එන්න",
        
    },
    {
        id: "Pos_Fun_0008",
        input: "kohomadha oyaata?",
        expected: "කොහොමද ඔයාට?",
        
    },
    {
        id: "Pos_Fun_0009",
        input: "chuuti dhuvaa",
        expected: "චූටි දුවා",
        
    },
    {
        id: "Pos_Fun_0010",
        input: "suba udhaeesanak",
        expected: "සුබ උදෑසනක්",
        
    },
    {
        id: "Pos_Fun_0011",
        input: "sathutu venna epaa",
        expected: "සතුටු වෙන්න එපා",
        
    },
    {
        id: "Pos_Fun_0012",
        input: "machan  mokadha venne?",
        expected: "මචන්  මොකද වෙන්නෙ?",
        
    },
    {
        id: "Pos_Fun_0013",
        input: "malli mal kadanavaa",
        expected: "මල්ලි මල් කඩනවා",
        
    },
    {
        id: "Pos_Fun_0014",
        input: "kaeema kaeevaa",
        expected: "කෑම කෑවා",
        
    },
    {
        id: "Pos_Fun_0015",
        input: "thava thava dhenna",
        expected: "තව තව දෙන්න",
        
    },
    {
        id: "Pos_Fun_0016",
        input: "mama heta udheeta ennam",
        expected: "මම හෙට උදේට එන්නම්",
        
    },
    {
        id: "Pos_Fun_0017",
        input: "adha udhaeesana godaak vaessa nisaa mama paasala yanna godhak parakku vunaa. emanisaa bus ekee yanavaata vadaa thriiviil ekaka yanna hithuvaa. namuth paare vaahana thadhabadhaya godaak thibunaa. me nisaa mata panthiya aaramba venna kalin methanata enna baeri vunaa. eth mama hithanava heta idhan vath veelaasanin enna puluvan vei kiyala.",
        expected: "අද උදෑසන ගොඩාක් වැස්ස නිසා මම පාසල යන්න ගොදක් පරක්කු වුනා. එමනිසා bus එකේ යනවාට වඩා ත්‍රීවීල් එකක යන්න හිතුවා. නමුත් පාරෙ වාහන තදබදය ගොඩාක් තිබුනා. මෙ නිසා මට පන්තිය ආරම්බ වෙන්න කලින් මෙතනට එන්න බැරි වුනා. එත් මම හිතනව හෙට ඉදන් වත් වේලාසනින් එන්න පුලුවන් වේ කියල.",
        
    },
    {
        id: "Pos_Fun_0018",
        input: "api okkoma yamu?",
        expected: "අපි ඔක්කොම යමු?",
        
    },
    {
        id: "Pos_Fun_0019",
        input: "mama heta enne naehae",
        expected: "මම හෙට එන්නෙ නැහැ",
        
    },
    {
        id: "Pos_Fun_0020",
        input: "maathara yanavaa",
        expected: "මාතර යනවා",
        
    },
    {
        id: "Pos_Fun_0021",
        input: "mama ASAP ennam",
        expected: "මම ASAP එන්නම්",
        
    },
    {
        id: "Pos_Fun_0022",
        input: "9.30 AM ta enna",
        expected: "9.30 AM ට එන්න",
        
    },
    {
        id: "Pos_Fun_0023",
        input: "Rs 1000 k dhenna",
        expected: "Rs 1000 ක් දෙන්න",
        
    },
    {
        id: "Pos_Fun_0024",
        input: "dhesaembar 10 nivaadu",
        expected: "දෙසැම්බර් 10 නිවාඩු",
        
    },
    {
        id: "Pos_Fun_0025",
        input: "vathura 2L oonee",
        expected: "වතුර 2L ඕනේ",
        
    },

     // Negative Functionality Tests
    { id: 'Neg_Fun_0001', input: '', expected: '' },
    { id: 'Neg_Fun_0002', input: '769939492', expected: '769939492' },
    { id: 'Neg_Fun_0003', input: '#%$^*@', expected: '#%$^*@' },
    { id: 'Neg_Fun_0004', input: 'Hello Dear', expected: 'Hello Dear' },
    { id: 'Neg_Fun_0005', input: 'mama 567 karanavaa', expected: 'මම 567 කරනවා' },
    { id: 'Neg_Fun_0006', input: 'mama  yanavaa', expected: 'මම  යනවා' },
    { id: 'Neg_Fun_0007', input: 'zzz ccc xxx', expected: 'zzz ccc xxx' },
    { id: 'Neg_Fun_0008', input: 'm@m@ giy@@', expected: 'm@m@ ගිය්@@' },
    { id: 'Neg_Fun_0009', input: 'machan thx bn', expected: 'මචන් තx බ්න්' },
    { id: 'Neg_Fun_0010', input: 'maru bn meeka', expected: 'මරු බ්න් මේක' },

     // Positive UI Scenarios
    { id: 'Pos_UI_0001', input: 'mama', expected: 'මම' },
    { id: 'Pos_UI_0002', input: "Click 'Clear' button", expected: "Input box should become empty" },

    // Negative UI Scenarios
    { id: 'Neg_UI_0001', input: '(Paragraph > 5000 chars)', expected: 'System should show a warning or stop input' },
    { id: 'Neg_UI_0002', input: 'Text with HTML tags', expected: '<b>Test</b>' }


];

// Loop through all test cases
for (const testCase of testCases) {
    test(`${testCase.id}: ${testCase.name}`, async ({ page }) => {
        console.log(`Running ${testCase.id}: ${testCase.input}`);
        
        // Clear input field
        await page.locator(INPUT_SELECTOR).clear();
        
        // Type the input
        await page.locator(INPUT_SELECTOR).fill(testCase.input);
        
        // Wait for conversion (if real-time)
        await page.waitForTimeout(3000);
        
        // Get the output
        const outputElement = page.locator(OUTPUT_SELECTOR);
        const actualOutput = await outputElement.textContent();
        
        // For negative test cases, we expect failure
        if (testCase.shouldFail) {
            console.log(`Negative test - Actual output: "${actualOutput}"`);
            // We expect either empty output or wrong output
            expect(actualOutput).not.toBe(testCase.input); // Should not be same as input
        } else {
            console.log(`Expected: "${testCase.expected}"`);
            console.log(`Actual: "${actualOutput}"`);
            
            // For positive tests, check if output contains expected text
            if (testCase.expected) {
                expect(actualOutput).toContain(testCase.expected);
            }
        }
        
        // Take screenshot
        await page.screenshot({ 
            path: `screenshots/${testCase.id}.png`,
            fullPage: true 
        });
        
        console.log(`✅ ${testCase.id} completed`);
    });
}

// UI Test
test("Pos_UI_0001: Real-time conversion updates", async ({ page }) => {
    const testInput = "mama";
    
    // Type character by character
    await page.locator(INPUT_SELECTOR).clear();
    
    for (let i = 0; i < testInput.length; i++) {
        await page.locator(INPUT_SELECTOR).press(testInput[i]);
        await page.waitForTimeout(500); // Wait after each character
        
        const output = await page.locator(OUTPUT_SELECTOR).textContent();
        console.log(`After typing "${testInput.substring(0, i+1)}": ${output}`);
    }
    
    // Final output should contain something
    const finalOutput = await page.locator(OUTPUT_SELECTOR).textContent();
    expect(finalOutput.trim().length).toBeGreaterThan(0);
    
    console.log("✅ UI test completed");
});
 