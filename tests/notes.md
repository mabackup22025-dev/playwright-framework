versions
--------

.github
========
.yaml file 
scripted pipeline

pre-build, post build


we do manually in jenkins  called decarated pipeline


npm init playwright@latest 

npx playwright install  -> browser 

node modules version -> 

-----
npm init -y -->pakage.json  -->metadata,  scripts
npm install --save-dev @playwright/test  -->  1.62
npx playwright install --> browser 

Those three commands set up a Playwright Test project from scratch in Node.js:

npm init -y — Creates a default package.json file in your current folder without asking interactive questions.

npm install --save-dev @playwright/test — Installs the Playwright test runner and assertion library as a development dependency (devDependencies).

npx playwright install — Downloads the browser binaries (Chromium, Firefox, and WebKit) that Playwright uses to run tests.
----
npm -> manager ->  npm install -> when 
npx -> executor

lock -> version lock - freeze

config.js --> central configuration

when directory change->no test found


epadi excute aaguthu, error we get


fully parallel -> disable 
1 ) 1st
2 ) 1 st 

1) 2 nd 
2) 2 nd 

fully parallel -> enable 
1 ) 1st, 2nd
2) 1st, 2nd 

retry 
---


workers
-----
simultaous run , to optimize time

test-3 without parallel workers
==============================
each test 5 min -> single worker  -15min

worker -3 workers
=============== 
5min

trace
======

trace   when test fail in ci i first investigate the trace/ screenshot/ video the connect the points to get were issue occurs
----
In trace --> url is visible so we get an evidence in which page it is navigated

screenshot, video = no url will be shown 
evidence, screenshot, record, network, console,

viewports -> screensize, here no maximum window method like selenium
--------

launchoptions -> slowmo -> each actions take sometime
-------

Browsers
------
chromium
firefox
webkit

we have chrome and edge also inside chromium




.gitignore
----------



framework
---------
project understand -deponds on project
playwright framework


cucumber, testng, 



selenium-> tool, xml, src -> 

playwright -> complete framwork ->pakage.json-> no build management tool
entire frame
is not tool, 
it does not need cucumber, tesng framwork
no dependency to insatll


namely import 
default import {}


1) worker -2 
fully parallel true 

1) worker -2 
fully parallel false




1,2 spec file  
1) valid 
2) invalid



workers 2, or n --> they will divide
It will complete 1 file and move to next file 
============================================

fully parallel True:
login A - test A2
[chromium] › tests\validateLogin-A.spec.js:7:1 › login A - test A1
login A - test A1
[chromium] › tests\validateLogin-B.spec.js:7:1 › login B - test B1
login B - test B1
[chromium] › tests\validateLogin-B.spec.js:16:1 › login B - test B2
login B - test B


It will take multiple files at time 
===================================

fully parallel False:
[chromium] › tests\validateLogin-A.spec.js:7:1 › login A - test A1
login A - test A1
[chromium] › tests\validateLogin-B.spec.js:7:1 › login B - test B1
login B - test B1
[chromium] › tests\validateLogin-A.spec.js:17:1 › login A - test A2
login A - test A2
[chromium] › tests\validateLogin-B.spec.js:16:1 › login B - test B2
login B - test B1

Debug  1) trace 2) debug mode 3) await page.pause() 4) ui mode 
=====
npx playwright test  --headed  
await page.pause() only works when running via terminal in headed mode
npx playwright test -g 'login A' --headed --debug   
npx playwright test tests/sauceTaskpom.spec.js --debug
npx playwright test --ui   //dom network calls







utils --> helper functions --> handle panrathuku
===============================================

drop-down
frame

locator Vs selector
===================

page.locator -> playwright method fill, click-> auto waiting, retry mechanism 
selector -> attrtibute value, string, id, xpath, css which is passed inside the locator



page.waitForSelector('#id')


'#id' = selector 

//div/a/h2 => xpath 
//div>a>h2 = css

// div  a h2 => css


CI will run faster bcoz of headless  --> so syncronize issue  we may face there  

local pass -> jenkins --> fail

trace check -> syncronize-> utilis-> wait for locator visible(dynamic wait) --> then perform click action 

playwright feature --> inbuilt Autowait checks  -> browser actions
================================================================
await, async -> javascript method
================================

task- saucedemo
====

login - alert handle  js alert(browser based)                              popup -> inspect pana mudim  
menu- dynaimc catalog- slider- test extract-print  go back, click, logout 

assertion

dynamic catalog -slider-  page.back

menu -logout

named and default import
=======================

• Rule: You are the author, so you decide! Just make sure the export in the page file matches the import in the test file:
	• If you wrote export class LoginPage → use import { LoginPage } from ... (Named)
	• If you wrote export default class LoginPage → use import LoginPage from ... (Default)


//inner text() -> parent node -->inside sub node--> all text, hidden text, space inside sub node 

//textcontent() -> particular node -> text content-> visible text in UI



Ai mcp use pani test data, scripts develop panom, work speed up panom // to make work faster
devlop faster pananum 
validate panom


context // isolated window , separate cookies, 

page.



all tabs
=========
context.page 

wait for event -> download/ window 
================================

upload -> set input files 
=========================

alert handling
==============
page.on()


frame
====
framelocator


fill(), type()
=================
press squentially()


select // non select drop-down
==============================


what is promise  --> object
================
	To handle async  operation.

	promise.all() -----> waitforEvent, click  --> both return promise

	promise.all() --> even 1 fail--> fail  -> hard assertion
	promise.allset()--> It will show each one pass, fail -->  soft assertion


javascript -> single thread -> sync
playwright -> async, browser actions --> api call 




Javascript -> promise -> consider this as async function, so i can use await --> 
multiple files upload at a time, and remove all

playwright - autowait method -> it will element to get ready for perform action.
javascript - await line by line sequential 

fixture - reusable content 


fixture - extend 
customise fixture 

to create instance for page class 





spec file --> what to test --> only work flow will 
page class --> how to test --> test logic methods will be implemented in action methods in page class.
		 --> locators and actions were separated in page class, 


we designed and maintained playwright framwrok in our project, where we followed pom design pattern. 

we have several layers 

page, test, utility, hooks, fixture, config, report 

page layer 	// how to test --> test logic methods will be implemented in action methods in page class
==========

we have pages folder to maintain all the page classes,  for each module we have a specific page class where we can separate and maintain all the locators and action methods so that we can reuse in our test files by creating object for the page class. 


Test Layer     // what to test --> only work flow will be there , more readable 
============

we maintain all our ply test files in one folder

utility layer
============

we had managed all the helper functions in the utilis folder 



fixture // reusable component 
========

we had created customized fixtures for the page class instance    // using extend method   extend playwright method

//extends   inheritance  Javascript concept


Test data
==========

we maintain our test datas in .json files


hooks VS fixtures 
==================
hooks // common  -> not a reusable , without calling automaticaaly it will work
before all 
before each


fixtures // reusable --> need to call 
===================================

Browser - instance --> chrome
context - session
page - tab


##trace  very imp    debug anaysis
====================

trace : step by step excution sumaary, detailed excution summary  , only on failure by default --> debug analysis 

video : retain on failure

screenshot : only on failure 



reprt VS trace 
===============

report --> pass percentage   , for our summary 
To share to team --> 




fs - file system 
file create panrathu


local saving // not local save    ###screenshot and video
====================================================

screenshot of on specific page --> in script
screenshot on failure --> config.js file   (or) test.info in after each 



recursive will make sure no duplicate folder is created / conflict 



playwright       // selenium java -> property file 
==========
env file
========

to work with diff environment 
dev , QA 
url, credentials 


we need dotenv library 
=========
npm install dotenv

PS D:\hn-playwright-fwork> npm install dotenv

added 1 package, and audited 7 packages in 2s

1 package is looking for funding
  run `npm fund` for details

found 0 vulnerabilities
PS D:\hn-playwright-fwork> 


dev , QA,  pre-prod,  prod 
dev, QA--> beta11, pre-prod -->beta1, prod


$env:ENV="dev"; npx playwright test -g '12Using pom

