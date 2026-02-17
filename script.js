// ================= PASSWORDS =================
const EXAM_PASSWORD = "101";
const TEACHER_PASSWORD = "102";

// ================= VARIABLES =================
let currentQuestion = 0;
let answers = [];
let navStart = 0;
const NAV_SIZE = 14;


// ================= QUESTION BANK =================
// 👉 Put your 100 questions here
const questionBank = [

{
q:"Information security protects information from:",
a:[
{text:"Unauthorized access", correct:true},
{text:"Software updates", correct:false},
{text:"Hardware failure", correct:false},
{text:"Fast internet", correct:false}
]
},
{
q:"Information accessible only to authorized users is called:",
a:[
{text:"Confidentiality", correct:true},
{text:"Integrity", correct:false},
{text:"Availability", correct:false},
{text:"Authenticity", correct:false}
]
},
{
q:"Trustworthiness of data is known as:",
a:[
{text:"Integrity", correct:true},
{text:"Confidentiality", correct:false},
{text:"Availability", correct:false},
{text:"Backup", correct:false}
]
},
{
q:"Ensuring systems are accessible when needed refers to:",
a:[
{text:"Availability", correct:true},
{text:"Integrity", correct:false},
{text:"Authenticity", correct:false},
{text:"Encryption", correct:false}
]
},
{
q:"A security policy defines:",
a:[
{text:"Allowed interactions in a security domain", correct:true},
{text:"Internet speed", correct:false},
{text:"Password length only", correct:false},
{text:"Hardware setup", correct:false}
]
},
{
q:"Which is NOT part of CIA triad?",
a:[
{text:"Authenticity", correct:true},
{text:"Confidentiality", correct:false},
{text:"Integrity", correct:false},
{text:"Availability", correct:false}
]
},
{
q:"Ensuring a user is genuine refers to:",
a:[
{text:"Authenticity", correct:true},
{text:"Integrity", correct:false},
{text:"Confidentiality", correct:false},
{text:"Backup", correct:false}
]
},
{
q:"Digital signatures provide:",
a:[
{text:"Non-repudiation", correct:true},
{text:"Availability", correct:false},
{text:"Confidentiality", correct:false},
{text:"Speed", correct:false}
]
},
{
q:"Security, usability, and functionality form a:",
a:[
{text:"Triangle", correct:true},
{text:"Square", correct:false},
{text:"Circle", correct:false},
{text:"Chain", correct:false}
]
},
{
q:"Increasing security usually decreases:",
a:[
{text:"Functionality and usability", correct:true},
{text:"Internet speed", correct:false},
{text:"Storage", correct:false},
{text:"Backup", correct:false}
]
},
{
q:"Passive attacks involve:",
a:[
{text:"Monitoring network traffic", correct:true},
{text:"Deleting files", correct:false},
{text:"Installing malware", correct:false},
{text:"Modifying data", correct:false}
]
},
{
q:"Example of passive attack:",
a:[
{text:"Footprinting", correct:true},
{text:"DoS attack", correct:false},
{text:"Spoofing", correct:false},
{text:"Malware", correct:false}
]
},
{
q:"Active attacks include:",
a:[
{text:"DoS attack", correct:true},
{text:"Sniffing", correct:false},
{text:"Monitoring traffic", correct:false},
{text:"Recon only", correct:false}
]
},
{
q:"Shoulder surfing is a:",
a:[
{text:"Close-in attack", correct:true},
{text:"Passive attack", correct:false},
{text:"Distribution attack", correct:false},
{text:"Active attack", correct:false}
]
},
{
q:"Insider attacks are performed by:",
a:[
{text:"Trusted persons", correct:true},
{text:"External hackers only", correct:false},
{text:"Customers", correct:false},
{text:"Students", correct:false}
]
},
{
q:"Distribution attacks occur when attackers:",
a:[
{text:"Tamper software before installation", correct:true},
{text:"Monitor traffic", correct:false},
{text:"Guess passwords", correct:false},
{text:"Send spam only", correct:false}
]
},
{
q:"Attack equals Motive plus Method plus:",
a:[
{text:"Vulnerability", correct:true},
{text:"Password", correct:false},
{text:"Tool", correct:false},
{text:"Firewall", correct:false}
]
},
{
q:"One motive of attackers is:",
a:[
{text:"Financial gain", correct:true},
{text:"Improve security", correct:false},
{text:"Backup files", correct:false},
{text:"Upgrade system", correct:false}
]
},
{
q:"Malware that demands payment is:",
a:[
{text:"Ransomware", correct:true},
{text:"Virus", correct:false},
{text:"Worm", correct:false},
{text:"Trojan", correct:false}
]
},
{
q:"Fake emails to steal info is:",
a:[
{text:"Phishing", correct:true},
{text:"Sniffing", correct:false},
{text:"Footprinting", correct:false},
{text:"Replay attack", correct:false}
]
},
{
q:"Ethical hackers are also called:",
a:[
{text:"White hats", correct:true},
{text:"Black hats", correct:false},
{text:"Script kiddies", correct:false},
{text:"Gray hats only", correct:false}
]
},
{
q:"Black hat hackers use skills for:",
a:[
{text:"Illegal purposes", correct:true},
{text:"Security testing", correct:false},
{text:"Education", correct:false},
{text:"Research only", correct:false}
]
},
{
q:"Script kiddies are:",
a:[
{text:"Unskilled users of hacking tools", correct:true},
{text:"Security experts", correct:false},
{text:"Government agents", correct:false},
{text:"Teachers", correct:false}
]
},
{
q:"Hacktivists hack for:",
a:[
{text:"Political or social causes", correct:true},
{text:"Homework", correct:false},
{text:"School grades", correct:false},
{text:"Games", correct:false}
]
},
{
q:"State-sponsored hackers work for:",
a:[
{text:"Governments", correct:true},
{text:"Students", correct:false},
{text:"Libraries", correct:false},
{text:"Schools", correct:false}
]
},
{
q:"Ethical hacking requires:",
a:[
{text:"Permission", correct:true},
{text:"Malware", correct:false},
{text:"Viruses", correct:false},
{text:"Spam", correct:false}
]
},
{
q:"Ethical hackers report:",
a:[
{text:"Vulnerabilities", correct:true},
{text:"Passwords", correct:false},
{text:"Secrets", correct:false},
{text:"Emails", correct:false}
]
},
{
q:"Ethical hacking helps organizations:",
a:[
{text:"Find weaknesses", correct:true},
{text:"Lose data", correct:false},
{text:"Slow computers", correct:false},
{text:"Delete backups", correct:false}
]
},
{
q:"Hacking means:",
a:[
{text:"Exploiting vulnerabilities", correct:true},
{text:"Updating software", correct:false},
{text:"Installing printer", correct:false},
{text:"Buying hardware", correct:false}
]
},
{
q:"A hacker is someone who:",
a:[
{text:"Breaks into systems", correct:true},
{text:"Writes books", correct:false},
{text:"Repairs chairs", correct:false},
{text:"Sells phones", correct:false}
]
},
{
q:"First phase of cyber kill chain:",
a:[
{text:"Reconnaissance", correct:true},
{text:"Delivery", correct:false},
{text:"Installation", correct:false},
{text:"Command", correct:false}
]
},
{
q:"Reconnaissance involves:",
a:[
{text:"Gathering information", correct:true},
{text:"Deleting data", correct:false},
{text:"Encrypting files", correct:false},
{text:"Restarting PC", correct:false}
]
},
{
q:"Creating malware payload happens in:",
a:[
{text:"Weaponization", correct:true},
{text:"Delivery", correct:false},
{text:"Installation", correct:false},
{text:"Scanning", correct:false}
]
},
{
q:"Sending malware to victim is:",
a:[
{text:"Delivery", correct:true},
{text:"Exploitation", correct:false},
{text:"Recon", correct:false},
{text:"Analysis", correct:false}
]
},
{
q:"Exploiting vulnerability occurs in:",
a:[
{text:"Exploitation", correct:true},
{text:"Delivery", correct:false},
{text:"Recon", correct:false},
{text:"Installation", correct:false}
]
},
{
q:"Maintaining long-term access is:",
a:[
{text:"Installation", correct:true},
{text:"Delivery", correct:false},
{text:"Recon", correct:false},
{text:"Scanning", correct:false}
]
},
{
q:"Communication channel stage is:",
a:[
{text:"Command and Control", correct:true},
{text:"Recon", correct:false},
{text:"Delivery", correct:false},
{text:"Scanning", correct:false}
]
},
{
q:"Final stage of kill chain:",
a:[
{text:"Actions on Objectives", correct:true},
{text:"Delivery", correct:false},
{text:"Recon", correct:false},
{text:"Installation", correct:false}
]
},
{
q:"Cyber kill chain has:",
a:[
{text:"7 phases", correct:true},
{text:"3 phases", correct:false},
{text:"5 phases", correct:false},
{text:"10 phases", correct:false}
]
},
{
q:"Cyber kill chain helps organizations:",
a:[
{text:"Understand attacks", correct:true},
{text:"Increase viruses", correct:false},
{text:"Delete files", correct:false},
{text:"Slow internet", correct:false}
]
},
{
q:"First hacking phase:",
a:[
{text:"Reconnaissance", correct:true},
{text:"Scanning", correct:false},
{text:"Access", correct:false},
{text:"Cleaning", correct:false}
]
},
{
q:"Phase after reconnaissance:",
a:[
{text:"Scanning", correct:true},
{text:"Delivery", correct:false},
{text:"Installation", correct:false},
{text:"Cleanup", correct:false}
]
},
{
q:"Real hacking occurs in:",
a:[
{text:"Gaining access", correct:true},
{text:"Recon", correct:false},
{text:"Scanning", correct:false},
{text:"Review", correct:false}
]
},
{
q:"Maintaining access means:",
a:[
{text:"Keeping control", correct:true},
{text:"Deleting system", correct:false},
{text:"Formatting disk", correct:false},
{text:"Installing games", correct:false}
]
},
{
q:"Clearing tracks means:",
a:[
{text:"Hiding evidence", correct:true},
{text:"Restarting PC", correct:false},
{text:"Logging out", correct:false},
{text:"Deleting printer", correct:false}
]
},
{
q:"Indicators of Compromise are:",
a:[
{text:"Signs of intrusion", correct:true},
{text:"Computer parts", correct:false},
{text:"Passwords", correct:false},
{text:"Updates", correct:false}
]
},
{
q:"Example of IoC:",
a:[
{text:"Multiple login failures", correct:true},
{text:"Fast internet", correct:false},
{text:"New mouse", correct:false},
{text:"Clean screen", correct:false}
]
},
{
q:"Email IoC example:",
a:[
{text:"Sender address", correct:true},
{text:"Monitor size", correct:false},
{text:"RAM size", correct:false},
{text:"Keyboard type", correct:false}
]
},
{
q:"Network IoC example:",
a:[
{text:"IP address", correct:true},
{text:"Mouse", correct:false},
{text:"Speaker", correct:false},
{text:"Printer", correct:false}
]
},
{
q:"Host-based IoC example:",
a:[
{text:"File hash", correct:true},
{text:"USB cable", correct:false},
{text:"Monitor", correct:false},
{text:"Desk", correct:false}
]
},
{
q:"A major reason organizations need information security is:",
a:[
{text:"Protection of sensitive information", correct:true},
{text:"Increase internet speed", correct:false},
{text:"Improve gaming", correct:false},
{text:"Add more RAM", correct:false}
]
},
{
q:"Routine tasks rely on computers mainly for:",
a:[
{text:"Accessing and storing information", correct:true},
{text:"Playing music", correct:false},
{text:"Watching movies", correct:false},
{text:"Charging phones", correct:false}
]
},
{
q:"Complex IT infrastructure increases risk of:",
a:[
{text:"Security breach impact", correct:true},
{text:"Fast internet", correct:false},
{text:"Printer errors", correct:false},
{text:"Mouse failure", correct:false}
]
},
{
q:"Proper disposal of USB drives helps protect:",
a:[
{text:"Confidentiality", correct:true},
{text:"Availability", correct:false},
{text:"Integrity", correct:false},
{text:"Speed", correct:false}
]
},
{
q:"Access control helps maintain:",
a:[
{text:"Integrity", correct:true},
{text:"Availability", correct:false},
{text:"Functionality", correct:false},
{text:"Usability", correct:false}
]
},
{
q:"Clustered machines improve:",
a:[
{text:"Availability", correct:true},
{text:"Integrity", correct:false},
{text:"Authenticity", correct:false},
{text:"Confidentiality", correct:false}
]
},
{
q:"Smart cards help ensure:",
a:[
{text:"Authenticity", correct:true},
{text:"Availability", correct:false},
{text:"Integrity", correct:false},
{text:"Storage", correct:false}
]
},
{
q:"Digital certificates are used for:",
a:[
{text:"Authentication", correct:true},
{text:"Gaming", correct:false},
{text:"Printing", correct:false},
{text:"Backup", correct:false}
]
},
{
q:"A balanced security system considers:",
a:[
{text:"Security, usability, and functionality", correct:true},
{text:"Speed only", correct:false},
{text:"Storage only", correct:false},
{text:"Internet only", correct:false}
]
},
{
q:"Lack of skilled cybersecurity professionals is a:",
a:[
{text:"Security challenge", correct:true},
{text:"Hardware upgrade", correct:false},
{text:"Backup method", correct:false},
{text:"Programming error", correct:false}
]
},
{
q:"BYOD policies create issues with:",
a:[
{text:"Data removal and retrieval", correct:true},
{text:"Monitor size", correct:false},
{text:"Mouse speed", correct:false},
{text:"Keyboard layout", correct:false}
]
},
{
q:"Moving data to cloud without configuration causes:",
a:[
{text:"Security risk", correct:true},
{text:"Better speed", correct:false},
{text:"Free storage", correct:false},
{text:"Printer setup", correct:false}
]
},
{
q:"Weak supply-chain links cause:",
a:[
{text:"Security vulnerabilities", correct:true},
{text:"More RAM", correct:false},
{text:"Faster PC", correct:false},
{text:"Better internet", correct:false}
]
},
{
q:"Shadow IT increases risk of:",
a:[
{text:"Unpatched vulnerabilities", correct:true},
{text:"Better performance", correct:false},
{text:"More storage", correct:false},
{text:"Better security", correct:false}
]
},
{
q:"Reconnaissance is mainly used to:",
a:[
{text:"Gather target information", correct:true},
{text:"Delete files", correct:false},
{text:"Install antivirus", correct:false},
{text:"Backup data", correct:false}
]
},
{
q:"Network traffic analysis is an example of:",
a:[
{text:"Passive attack", correct:true},
{text:"Active attack", correct:false},
{text:"Close-in attack", correct:false},
{text:"Distribution attack", correct:false}
]
},
{
q:"Spoofing is considered:",
a:[
{text:"Active attack", correct:true},
{text:"Passive attack", correct:false},
{text:"Close-in attack", correct:false},
{text:"Distribution attack", correct:false}
]
},
{
q:"Pod slurping refers to:",
a:[
{text:"Data theft using USB device", correct:true},
{text:"Network monitoring", correct:false},
{text:"Firewall update", correct:false},
{text:"Password reset", correct:false}
]
},
{
q:"Cloud computing threats may allow:",
a:[
{text:"Access to other clients data", correct:true},
{text:"Faster CPU", correct:false},
{text:"More RAM", correct:false},
{text:"Free storage", correct:false}
]
},
{
q:"Mobile threats increase because:",
a:[
{text:"Smartphone use is increasing", correct:true},
{text:"Phones are slow", correct:false},
{text:"Phones are big", correct:false},
{text:"Phones are cheap", correct:false}
]
},
{
q:"SQL injection targets:",
a:[
{text:"Web applications", correct:true},
{text:"Mouse drivers", correct:false},
{text:"Keyboard ports", correct:false},
{text:"Monitors", correct:false}
]
},
{
q:"IoT devices are risky due to:",
a:[
{text:"Limited security controls", correct:true},
{text:"Large size", correct:false},
{text:"High cost", correct:false},
{text:"Slow CPU", correct:false}
]
},
{
q:"PCI DSS is for protecting:",
a:[
{text:"Cardholder information", correct:true},
{text:"Passwords", correct:false},
{text:"Student grades", correct:false},
{text:"Music files", correct:false}
]
},
{
q:"ISO/IEC 27001 focuses on:",
a:[
{text:"Information security management", correct:true},
{text:"Video editing", correct:false},
{text:"Gaming", correct:false},
{text:"Hardware repair", correct:false}
]
},
{
q:"HIPAA protects:",
a:[
{text:"Health information", correct:true},
{text:"Game scores", correct:false},
{text:"Photos", correct:false},
{text:"Movies", correct:false}
]
},
{
q:"SOX Act improves:",
a:[
{text:"Financial disclosure accuracy", correct:true},
{text:"Internet speed", correct:false},
{text:"Gaming", correct:false},
{text:"Storage", correct:false}
]
},
{
q:"DMCA protects:",
a:[
{text:"Copyrighted digital content", correct:true},
{text:"Passwords", correct:false},
{text:"Emails", correct:false},
{text:"RAM", correct:false}
]
},
{
q:"Cyber kill chain was developed by:",
a:[
{text:"Lockheed Martin", correct:true},
{text:"Google", correct:false},
{text:"Microsoft", correct:false},
{text:"Amazon", correct:false}
]
},
{
q:"Delivery phase sends:",
a:[
{text:"Malicious payload", correct:true},
{text:"Antivirus", correct:false},
{text:"Updates", correct:false},
{text:"Backup", correct:false}
]
},
{
q:"Command and Control allows:",
a:[
{text:"Remote communication", correct:true},
{text:"Printer setup", correct:false},
{text:"Disk formatting", correct:false},
{text:"RAM upgrade", correct:false}
]
},
{
q:"Actions on Objectives aims to:",
a:[
{text:"Achieve attacker goal", correct:true},
{text:"Install antivirus", correct:false},
{text:"Restart PC", correct:false},
{text:"Backup data", correct:false}
]
},
{
q:"TTP stands for:",
a:[
{text:"Tactics, Techniques, Procedures", correct:true},
{text:"Tools, Tests, Programs", correct:false},
{text:"Targets, Tools, Plans", correct:false},
{text:"Tracks, Tests, Phases", correct:false}
]
},
{
q:"Tactics describe:",
a:[
{text:"How attackers operate", correct:true},
{text:"Keyboard type", correct:false},
{text:"Mouse speed", correct:false},
{text:"CPU size", correct:false}
]
},
{
q:"Techniques refer to:",
a:[
{text:"Technical methods used", correct:true},
{text:"Office rules", correct:false},
{text:"Laptop size", correct:false},
{text:"Monitor brand", correct:false}
]
},
{
q:"Procedures refer to:",
a:[
{text:"Steps attackers follow", correct:true},
{text:"Internet plan", correct:false},
{text:"Computer model", correct:false},
{text:"Cable type", correct:false}
]
},
{
q:"Indicators of Compromise help:",
a:[
{text:"Detect possible intrusion", correct:true},
{text:"Increase speed", correct:false},
{text:"Improve gaming", correct:false},
{text:"Add RAM", correct:false}
]
},
{
q:"Atomic indicators include:",
a:[
{text:"IP addresses", correct:true},
{text:"Mouse", correct:false},
{text:"Keyboard", correct:false},
{text:"Monitor", correct:false}
]
},
{
q:"Computed indicators include:",
a:[
{text:"Hash values", correct:true},
{text:"Speaker", correct:false},
{text:"Printer", correct:false},
{text:"Router cable", correct:false}
]
},
{
q:"Behavioral indicators detect:",
a:[
{text:"Suspicious activities", correct:true},
{text:"CPU brand", correct:false},
{text:"RAM size", correct:false},
{text:"Screen size", correct:false}
]
},
{
q:"Unusual outbound traffic is a:",
a:[
{text:"Indicator of Compromise", correct:true},
{text:"Backup method", correct:false},
{text:"Firewall", correct:false},
{text:"Software update", correct:false}
]
},
{
q:"Ethical hackers must always:",
a:[
{text:"Get client authorization", correct:true},
{text:"Hack secretly", correct:false},
{text:"Steal data", correct:false},
{text:"Delete logs", correct:false}
]
},
{
q:"Ethical hacking is used to:",
a:[
{text:"Identify vulnerabilities", correct:true},
{text:"Destroy systems", correct:false},
{text:"Slow networks", correct:false},
{text:"Erase backups", correct:false}
]
},
{
q:"A Tiger Team is:",
a:[
{text:"Group performing full security test", correct:true},
{text:"Gaming team", correct:false},
{text:"Repair team", correct:false},
{text:"Cleaning team", correct:false}
]
},
{
q:"Ethical hackers must follow:",
a:[
{text:"Nondisclosure Agreement", correct:true},
{text:"Game rules", correct:false},
{text:"School rules", correct:false},
{text:"Printer guide", correct:false}
]
},
{
q:"Ethical hacking limitations mean:",
a:[
{text:"Security cannot be perfect", correct:true},
{text:"Hackers always win", correct:false},
{text:"No security needed", correct:false},
{text:"Internet stops", correct:false}
]
}


];


// ================= RANDOM SELECT =================
function getRandomQuestions(bank, count){
    let shuffled = [...bank].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, bank.length));
}

// Select 50 questions
let questions = getRandomQuestions(questionBank, 50);

// Shuffle choices once
questions.forEach(q => q.a.sort(() => Math.random() - 0.5));


// ================= PAGE SWITCH =================
function showPage(id){
    document.querySelectorAll(".page")
        .forEach(p => p.classList.add("hidden"));
    document.getElementById(id)
        .classList.remove("hidden");
}


// ================= NAVIGATION =================
function goToPassword(){
    if(studentName.value.trim()=="" ||
       studentCourse.value.trim()==""){
        alert("Fill all fields");
        return;
    }
    showPage("passwordPage");
}

function startExam(){
    if(examPassword.value !== EXAM_PASSWORD){
        alert("Wrong password");
        return;
    }
    showPage("quizPage");
    loadQuestion();
}


// ================= LOAD QUESTION =================
function loadQuestion(){

    let q = questions[currentQuestion];

    questionTitle.textContent =
        `Question ${currentQuestion+1}: ${q.q}`;

    choices.innerHTML = "";

    q.a.forEach((opt,index)=>{
        choices.innerHTML += `
        <label>
            <input type="radio" name="choice" value="${index}">
            <span>${String.fromCharCode(65+index)}. ${opt.text}</span>
        </label>`;
    });

    if(answers[currentQuestion] !== undefined){
        let selected =
        document.querySelector(
        `input[value="${answers[currentQuestion]}"]`);
        if(selected) selected.checked = true;
    }

    navStart = Math.floor(currentQuestion / NAV_SIZE) * NAV_SIZE;

    updateProgress();
    createQuestionNav();

    if(typeof nextBtn !== "undefined"){
        nextBtn.textContent =
        currentQuestion === questions.length-1
        ? "Finish Exam" : "Next";
    }
}


// ================= NEXT / PREV =================
function nextQuestion(){

    let selected =
    document.querySelector('input[name="choice"]:checked');

    if(!selected){
        alert("Please select an answer first.");
        return;
    }

    answers[currentQuestion] = Number(selected.value);

    if(currentQuestion === questions.length-1){
        if(confirm("Finish exam? Some questions may be unanswered.")){
            finishExam();
        }
        return;
    }

    currentQuestion++;
    loadQuestion();
}

// ✅ Previous works anytime
function prevQuestion(){
    if(currentQuestion > 0){
        currentQuestion--;
        loadQuestion();
    }
}


// ================= PROGRESS =================
function updateProgress(){
    let percent =
        ((currentQuestion+1)/questions.length)*100;
    progressBar.style.width = percent + "%";
}


// ================= QUESTION NAV =================
function createQuestionNav(){

    questionNav.innerHTML = "";

    let end = navStart + NAV_SIZE;

    questions.slice(navStart,end).forEach((_,i)=>{

        let real = navStart + i;

        let btn = document.createElement("button");
        btn.textContent = real+1;
        btn.className="qBtn";

        if(answers[real]!==undefined)
            btn.classList.add("answered");

        if(real===currentQuestion)
            btn.classList.add("current");

        btn.onclick=()=>{
            currentQuestion = real;
            loadQuestion();
        };

        questionNav.appendChild(btn);
    });
}

function scrollNav(dir){
    navStart += dir*NAV_SIZE;
    if(navStart<0) navStart=0;
    if(navStart>=questions.length)
        navStart=Math.floor((questions.length-1)/NAV_SIZE)*NAV_SIZE;
    createQuestionNav();
}


// ================= FINISH EXAM =================
function finishExam(){

    showPage("resultPage");

    let score=0;
    questions.forEach((q,i)=>{
        if(q.a[answers[i]]?.correct) score++;
    });

    basicResult.innerHTML = `
        <p><b>Name:</b> ${studentName.value}</p>
        <p><b>Section:</b> ${studentCourse.value}</p>
        <p><b>Score:</b> ${score} / ${questions.length}</p>
    `;
}


// ================= RESULT SUMMARY =================
function askPassword(){
    let pass = prompt("Enter teacher password:");
    if(pass !== TEACHER_PASSWORD){
        alert("Wrong password!");
        return;
    }
    showSummary();
}

function showSummary(){

    let out = `<h3>Result Summary</h3>
    <button class="hideBtn" onclick="hideSummary()">Hide</button>`;

    questions.forEach((q,i)=>{
        let ans = answers[i];
        let student =
            ans!==undefined ? q.a[ans].text : "No Answer";
        let correct = q.a.find(a=>a.correct).text;

        out+=`
        <div class="resultCard">
        <p><b>${i+1}. ${q.q}</b></p>
        ${q.a.map((c,j)=>
        `<div>${String.fromCharCode(65+j)}. ${c.text}</div>`).join("")}
        <p>Student Answer: ${student}</p>
        <p>Correct Answer: ${correct}</p>
        </div>`;
    });

    summary.innerHTML = out;
    summary.classList.remove("hidden");
}

function hideSummary(){
    summary.classList.add("hidden");
}
