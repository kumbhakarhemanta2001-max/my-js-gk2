var qData = [
    
    { q: "কোন চোল রাজা 'গঙ্গইকোণ্ডচোলপুরম' শহরটি প্রতিষ্ঠা করেছিলেন?", a: "প্রথম রাজেন্দ্র চোল", opts: ["রাজরাজ চোল", "প্রথম পরান্তক", "কুলোতুঙ্গ চোল", "প্রথম রাজেন্দ্র চোল"] },
    { q: "বিজয়নগর সাম্রাজ্যের কোন শাসক 'গজবেটেকরা' (হাতি শিকারি) উপাধি ধারণ করেছিলেন?", a: "দ্বিতীয় দেবরায়", opts: ["প্রথম হরিহর", "কৃষ্ণদেব রায়", "দ্বিতীয় দেবরায়", "অচ্যুত রায়"] },
    { q: "দিল্লির কোন সুলতান প্রথমবার আমলাতন্ত্রের ওপর নিয়ন্ত্রণ আনতে 'দাগ' ও 'হুলিয়া' প্রথা চালু করেন?", a: "আলাউদ্দিন খিলজি", opts: ["ইলতুৎমিস", "আলাউদ্দিন খিলজি", "বলবন", "মহম্মদ বিন তুঘলক"] },
    { q: "মৌর্য আমলে 'সন্নিকর্তা' বলতে কোন পদাধিকারীকে বোঝানো হতো?", a: "রাজকোষাধ্যক্ষ", opts: ["রাজকোষাধ্যক্ষ", "প্রধান কর সংগ্রাহক", "বিচারপতি", "নগরপাল"] }, 
    
    
    { q: "১৮৫৭ সালের মহাবিদ্রোহের সময় লখনউতে বিদ্রোহের নেতৃত্ব কে দিয়েছিলেন?", a: "বেগম হযরত মহল", opts: ["নানা সাহেব", "বেগম হযরত মহল", "কুনওয়ার সিং", "খান বাহাদুর খাঁ"] },
    { q: "১৯৩২ সালে স্বাক্ষরিত 'পুনা চুক্তি' কাদের মধ্যে হয়েছিল?", a: "গান্ধীজি ও বি.আর. আম্বেদকর", opts: ["গান্ধীজি ও লর্ড আরউইন", "গান্ধীজি ও জিন্নাহ", "গান্ধীজি ও বি.আর. আম্বেদকর", "নেহেরু ও আম্বেদকর"] },
    { q: "কত সালে এবং কোথায় ভারতীয় জাতীয় কংগ্রেসের অধিবেশনে প্রথমবার 'জন গণ মন' গাওয়া হয়েছিল?", a: "১৯১১, কলকাতা", opts: ["১৮৯৬, কলকাতা", "১৯১১, কলকাতা", "১৯০৫, বেনারস", "১৯২৪, বেলগাঁও"] },

    
    { q: "ভারতের বৃহত্তম ক্যানিয়ন (Great Canyon of India) কোন নদীতে অবস্থিত?", a: "পেন্নার নদী", opts: ["নর্মদা", "পেন্নার নদী", "কৃষ্ণা", "চম্বল"] },
    { q: "কোন প্রণালী (Strait) দক্ষিণ আমেরিকা ও অ্যান্টার্কটিকা মহাদেশকে আলাদা করেছে?", a: "ড্রেক প্যাসেজ", opts: ["ম্যাগেলান প্রণালী", "ড্রেক প্যাসেজ", "বেরিং প্রণালী", "জিব্রাল্টার প্রণালী"] },
    { q: "পৃথিবীর দীর্ঘতম সেচ খাল 'ইন্দিরা গান্ধী খাল' কোন নদী থেকে জল পায়?", a: "শতদ্রু ও বিপাশা", opts: ["শতদ্রু", "শতদ্রু ও বিপাশা", "বিপাশা ও রাভি", "ঝিলাম ও সিন্ধু"] },
    { q: "উত্তর-পূর্ব ভারতের বৃহত্তম সাধু জলের হ্রদ 'লোকটাক' কোন রাজ্যে অবস্থিত?", a: "মণিপুর", opts: ["মিজোরাম", "মেঘালয়", "মণিপুর", "অরুণাচল প্রদেশ"] },

    
    { q: "ভারতের কোন পঞ্চবার্ষিকী পরিকল্পনা মূলত 'মহালনোবিশ মডেল'-এর ওপর ভিত্তি করে তৈরি হয়েছিল?", a: "দ্বিতীয়", opts: ["প্রথম", "দ্বিতীয়", "তৃতীয়", "চতুর্থ"] },
    { q: "যখন ভারতের মুদ্রাস্ফীতি (Inflation) বৃদ্ধি পায়, তখন RBI সাধারণত কোনটি করে?", a: "Repo Rate বৃদ্ধি করে", opts: ["Repo Rate কমায়", "Repo Rate বৃদ্ধি করে", "CRR কমায়", "মুদ্রা ছাপানো বন্ধ করে"] },
    { q: "ভারতে 'জিএসটি কাউন্সিল' (GST Council)-এর চেয়ারম্যান কে হন?", a: "কেন্দ্রীয় অর্থমন্ত্রী", opts: ["প্রধানমন্ত্রী", "নীতি আয়োগের ভাইস-চেয়ারম্যান", "কেন্দ্রীয় অর্থমন্ত্রী", "RBI গভর্নর"] },

    
    { q: "কোন হরমোনটি উদ্ভিদের বার্ধক্য বিলম্বিত করতে সাহায্য করে এবং কোষ বিভাজনে অংশ নেয়?", a: "সাইটোকিনিন", opts: ["অক্সিন", "জিব্বেরেলিন", "সাইটোকিনিন", "অ্যাবসিসিক অ্যাসিড"] },
    { q: "সাবানের বুদবুদ রঙিন দেখার কারণ আলোর কোন ধর্ম?", a: "ব্যতিচার (Interference)", opts: ["প্রতিসরণ", "প্রতিফলন", "ব্যতিচার (Interference)", "বিচ্ছুরণ"] },
    { q: "কোন গ্যাসটি 'লাফিং গ্যাস' নামে পরিচিত হলেও এটি একটি গ্রিনহাউস গ্যাস?", a: "নাইট্রাস অক্সাইড", opts: ["নাইট্রিক অক্সাইড", "নাইট্রাস অক্সাইড", "নাইট্রোজেন ডাই অক্সাইড", "কার্বন মনোক্সাইড"] },
    { q: "মানুষের লালারসে বিদ্যমান কোন এনজাইমটি স্টার্চকে ভাঙতে সাহায্য করে?", a: "টায়ালিন", opts: ["পেপসিন", "টায়ালিন", "ট্রিপসিন", "লাইপেজ"] },

    
    { q: "ওরাং জাতীয় উদ্যান ও টাইগার রিজার্ভ ভারতের কোন রাজ্যে অবস্থিত?", a: "অসম", opts: ["অরুণাচল প্রদেশ", "অসম", "মিজোরাম", "পশ্চিমবঙ্গ"] },
    { q: "বিখ্যাত কুচিপুড়ি নৃত্যশৈলী ভারতের কোন রাজ্যের ঐতিহ্য?", a: "অন্ধ্রপ্রদেশ", opts: ["তামিলনাড়ু", "অন্ধ্রপ্রদেশ", "কেরল", "ওড়িশা"] },
    { q: "সত্রিয়া (Sattriya) কোন রাজ্যের ধ্রুপদী নৃত্য?", a: "অসম", opts: ["মণিপুর", "ওড়িশা", "কেরল", "অসম"] },
    { q: "কুনো ন্যাশনাল পার্ক, যা সম্প্রতি চিতা পুনঃস্থাপনের জন্য খবরে ছিল, সেটি কোথায় অবস্থিত?", a: "মধ্যপ্রদেশ", opts: ["মধ্যপ্রদেশ", "রাজস্থান", "গুজরাট", "ছত্তিশগড়"] },
    { q: "উত্তরপ্রদেশের অযোধ্যা শহরটি কোন নদীর তীরে অবস্থিত?", a: "সরযূ", opts: ["গঙ্গা", "যমুনা", "সরযূ", "গোমতী"] },

    
    { q: "বিখ্যাত বই 'The General Theory of Employment, Interest and Money'-এর লেখক কে?", a: "জন মেনার্ড কেইনস", opts: ["অ্যাডাম স্মিথ", "জন মেনার্ড কেইনস", "ডেভিড রিকার", "অ্যালফ্রেড মার্শাল"] },
    { q: "প্রথম ভারতীয় হিসেবে কে 'অ্যাবেল পুরস্কার' (গণিতের নোবেল) পেয়েছিলেন?", a: "এস. আর. শ্রীনিবাস বর্ধন", opts: ["সি.আর. রাও", "এস. আর. শ্রীনিবাস বর্ধন", "শকুন্তলা দেবী", "মঞ্জুল ভার্গব"] },
    { q: "থমাস কাপ (Thomas Cup) কোন খেলার সাথে যুক্ত?", a: "ব্যাডমিন্টন", opts: ["ফুটবল", "হকি", "টেনিস", "ব্যাডমিন্টন"] },
    { q: "'পোলো' খেলায় প্রতিটি দলে কতজন করে খেলোয়াড় থাকে?", a: "৪ জন", opts: ["৪ জন", "৫ জন", "৭ জন", "৯ জন"] },

    
    { q: "নিম্নের কোন বাঁকুড়া জেলার গুরুত্বপূর্ণ বাঁধটি কংসাবতী ও কুমারী নদীর সংযোগস্থলে নির্মিত?", a: "মুকুন্দপুর বাঁধ", opts: ["মুকুন্দপুর বাঁধ", "তিলাইয়া বাঁধ", "পাঞ্চেত বাঁধ", "মৈথন বাঁধ"] },
    { q: "ভারতের প্রথম 'ডার্ক স্কাই রিজার্ভ' কোথায় স্থাপিত হয়েছে?", a: "লাদাখ", opts: ["হিমাচল প্রদেশ", "লাদাখ", "সিকিম", "উত্তরাখণ্ড"] },
    { q: "২০২৩ সালের দাদাসাহেব ফালকে লাইফটাইম অ্যাচিভমেন্ট পুরস্কারে কাকে ভূষিত করা হয়েছে?", a: "ওয়াহিদা রেহমান", opts: ["আশা পারেখ", "ওয়াহিদা রেহমান", "রেখা", "অমিতাভ বচ্চন"] },
    { q: "কোন দেশ সম্প্রতি 'ব্রিকস' (BRICS) গ্রুপে যোগ দেওয়ার আমন্ত্রণ প্রত্যাখ্যান করেছে?", a: "আর্জেন্টিনা", opts: ["মিশর", "ইথিওপিয়া", "আর্জেন্টিনা", "ইরান"] },
    { q: "নিচের কোনটিকে 'ভোরের তারা' বা Morning Star বলা হয়?", a: "শুক্র", opts: ["শুক্র", "বুধ", "মঙ্গল", "বৃহস্পতি"] }, 
    { q: "সংবিধানের কত নম্বর ধারায় 'অস্পৃশ্যতা দূরীকরণ' (Abolition of Untouchability) বর্ণিত?", a: "১৭ নম্বর ধারা", opts: ["১৪ নম্বর ধারা", "১৫ নম্বর ধারা", "১৬ নম্বর ধারা", "১৭ নম্বর ধারা"] },
    { q: "রক্ত জমাট বাঁধতে কোন ভিটামিন সাহায্য করে?", a: "ভিটামিন K", opts: ["ভিটামিন A", "ভিটামিন D", "ভিটামিন E", "ভিটামিন K"] },
    { q: "আগা খান কাপ (Aga Khan Cup) কোন খেলার সাথে সম্পর্কিত?", a: "হকি", opts: ["ফুটবল", "হকি", "পোলো", "গলফ"] },
    { q: "ভারতের দীর্ঘতম জাতীয় সড়ক কোনটি?", a: "NH 44", opts: ["NH 2", "NH 7", "NH 44", "NH 10"] },
    { q: "আইন-ই-আকবরি গ্রন্থের রচয়িতা কে?", a: "আবুল ফজল", opts: ["বৈরাম খাঁ", "আবুল ফজল", "ফৈজি", "বাদাউনি"] },
    { q: "মাইটোকনড্রিয়ার ভেতরের ভাঁজগুলোকে কী বলা হয়?", a: "ক্রিস্টি", opts: ["ম্যাট্রিক্স", "ক্রিস্টি", "সিস্টার্নি", "অক্সিজোম"] },
    { q: "ভারতের প্রথম লোকপাল (Lokpal) কে নিযুক্ত হয়েছিলেন?", a: "পিনাকী চন্দ্র ঘোষ", opts: ["দীপক মিশ্র", "পিনাকী চন্দ্র ঘোষ", "রঞ্জন গগৈ", "শরদ অরবিন্দ বোবদে"] },
    { q: "কর্কটক্রান্তি রেখা ভারতের কয়টি রাজ্যের ওপর দিয়ে গেছে?", a: "৮টি", opts: ["৬টি", "৭টি", "৮টি", "৯টি"] }
];

var curQ = 0, correctCount = 0, wrongCount = 0, qTimer, secLeft = 30;

function beginQuizNow() {
    document.getElementById("start-area").style.display = "none";
    document.getElementById("quiz-main-container").style.display = "block";
    displayNextQuestion();
}

function runTimer() {
    secLeft = 30;
    document.getElementById("timer-box").innerHTML = secLeft;
    clearInterval(qTimer);
    qTimer = setInterval(function() {
        secLeft--;
        document.getElementById("timer-box").innerHTML = secLeft;
        if(secLeft <= 0) { 
            clearInterval(qTimer); 
            wrongCount++; 
            revealCorrectAns(); 
        }
    }, 1000);
}

function displayNextQuestion() {
    if (curQ >= qData.length) { 
        showFinalSummary(); 
        return; 
    }
    runTimer();
    var currentData = qData[curQ];
    document.getElementById("quiz-progress").innerHTML = "প্রশ্ন: " + (curQ + 1) + " / " + qData.length;
    document.getElementById("main-q-text").innerHTML = (curQ + 1) + ". " + currentData.q;
    
    var optContainer = document.getElementById("main-opt-container");
    optContainer.innerHTML = "";
    
    currentData.opts.forEach(function(val) {
        var b = document.createElement("button");
        b.className = "opt-btn"; 
        b.innerHTML = val;
        b.onclick = function() { validateUserChoice(b, val); };
        optContainer.appendChild(b);
    });
}

function validateUserChoice(btn, selected) {
    clearInterval(qTimer);
    var allButtons = document.querySelectorAll(".opt-btn");
    allButtons.forEach(function(item) { item.disabled = true; });

    if (selected === qData[curQ].a) {
        btn.classList.add("correct-ans");
        correctCount++;
       
        document.getElementById("score-val").innerHTML = correctCount;
    } else {
        btn.classList.add("wrong-ans");
        wrongCount++;
        allButtons.forEach(function(item) { 
            if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans"); 
        });
    }
    setTimeout(moveForward, 1200);
}

function revealCorrectAns() {
    var allButtons = document.querySelectorAll(".opt-btn");
    allButtons.forEach(function(item) {
        if(item.innerHTML === qData[curQ].a) item.classList.add("correct-ans");
        item.disabled = true;
    });
    setTimeout(moveForward, 1200);
}

function moveForward() {
    curQ++;
    displayNextQuestion();
}

function showFinalSummary() {
    document.getElementById("question-area").style.display = "none";
    document.getElementById("quiz-progress").style.display = "none";
    document.getElementById("timer-box").style.display = "none";
    
    var penalty = Math.floor(wrongCount / 3);
    var finalScore = correctCount - penalty;
    if(finalScore < 0) finalScore = 0;

    var resPanel = document.getElementById("result-area");
    resPanel.style.display = "block";
    
    var feedback = "";
    var feedbackClass = "";

    if(finalScore >= 35) {
        feedback = "Outstanding! You are a genius.";
        feedbackClass = "res-outstanding";
    } else if(finalScore >= 28) {
        feedback = "Very Good! Keep it up.";
        feedbackClass = "res-vgood";
    } else if(finalScore >= 20) {
        feedback = "Good Performance.";
        feedbackClass = "res-good";
    } else {
        feedback = "Good try, more practice needed.";
        feedbackClass = "res-try";
    }

    
    resPanel.innerHTML = `
        <div class="final-card ${feedbackClass}">
            <h2 style="color: inherit;">কুইজ সমাপ্ত!</h2>
            <hr style="opacity: 0.2;">
            <p>সঠিক উত্তর: <b>${correctCount}</b></p>
            <p>ভুল উত্তর: <b>${wrongCount}</b></p>
            <p>নেগেটিভ মার্কিং: <b>-${penalty}</b></p>
            <div class="final-score-box">
                আপনার চূড়ান্ত স্কোর: <span style="color: #e67e22; font-weight: bold;">${finalScore} / ${qData.length}</span>
            </div>
            <h3 class="feedback-text" style="color: inherit;">${feedback}</h3>
            <button onclick="location.reload()" class="retry-btn">আবার চেষ্টা করুন</button>
        </div>
    `;
}