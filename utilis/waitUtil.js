

export async function waitForElement(locator){
    await locator.waitFor({
        state : 'visible', 
        Timeout : 6000
    })
}