/* ================= AASHENEE v4.4: COMPLETE 5-SUBJECT MP BOARD PRACTICAL & PROJECT PACK + UI FIXES ================= */
(function () {
  // 1. Safe fallback for top voice bar toggle if layout_dpi.js did not define it
  if (typeof window.toggleVoiceAdvancedRow !== "function") {
    window.toggleVoiceAdvancedRow = function () {
      const row = document.getElementById("voiceAdvRow");
      if (row) row.classList.toggle("open");
    };
  }

  // 2. Full End-to-End Copy-Ready Projects for ALL 4 Theory+Project Arts Subjects (20 Marks each, MP Board)
  //    (Geography's 30-Mark 10 Experiments + Mandla Field Survey + Cover/Certificate/Index stay intact & enhanced!)
  const FULL_ARTS_PROJECTS = {
    hist: {
      subId: "hist",
      subName: "इतिहास (History — 20 अंक प्रोजेक्ट)",
      icon: "🏛️",
      marksNote: "80 अंक लिखित परीक्षा + 20 अंक प्रोजेक्ट फाइल व मौखिक परीक्षा (MP Board)",
      projects: [
        {
          id: "proj_hist_1",
          no: 1,
          title: "हड़प्पा सभ्यता की नगर नियोजन एवं जल निकास प्रणाली का ऐतिहासिक अध्ययन",
          subtitle: "सिंधु घाटी सभ्यता (2600–1900 ई.पू.) — मोहनजोदड़ो, हड़प्पा व लोथल",
          figChapId: "hist_0",
          aim: "विश्व की प्राचीनतम नगरीय सभ्यता (हड़प्पा सभ्यता) की सुव्यवस्थित नगर योजना, ग्रिड सड़क पद्धति, ढकी हुई जल निकास प्रणाली, विशाल स्नानागार एवं व्यापारिक बंदरगाह लोथल का प्रमाण सहित अध्ययन करना।",
          indexItems: [
            "1. मुखपृष्ठ (Cover Page) व प्रमाण-पत्र",
            "2. आभार प्रदर्शन (Acknowledgement)",
            "3. प्रस्तावना एवं खोज का इतिहास (1921–1922)",
            "4. नगर नियोजन: दुर्ग एवं निचला शहर",
            "5. जल निकास प्रणाली (Drainage System) व विशाल स्नानागार",
            "6. व्यापार, मुहरें (सेलखड़ी), बाट (चर्ट) व लोथल बंदरगाह",
            "7. भारत मानचित्र पर प्रमुख हड़प्पा स्थल (बायाँ सादा पेज)",
            "8. निष्कर्ष, वर्तमान प्रासंगिकता एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. प्रस्तावना एवं खोज का इतिहास",
              body: "सिंधु घाटी सभ्यता (हड़प्पा सभ्यता) का काल लगभग 2600 से 1900 ई.पू. माना जाता है। भारतीय पुरातत्व सर्वेक्षण के महानिदेशक सर जॉन मार्शल के नेतृत्व में वर्ष 1921 में दयाराम साहनी ने हड़प्पा (रावी नदी तट) तथा वर्ष 1922 में राखालदास बनर्जी ने मोहनजोदड़ो (सिंधु नदी तट) की खोज की। यह सभ्यता भारत के उत्तर-पश्चिमी भाग से लेकर गुजरात (लोथल, धोलावीरा), राजस्थान (कालीबंगा) और हरियाणा (राखीगढ़ी) तक फैली थी।"
            },
            {
              head: "2. सुव्यवस्थित नगर नियोजन (दुर्ग व निचला शहर)",
              body: "हड़प्पा नगरों की सबसे अद्भुत विशेषता उनका वैज्ञानिक नगर नियोजन था। प्रत्येक प्रमुख नगर दो स्पष्ट भागों में बँटा होता था:\n• दुर्ग (Citadel): कच्ची ईंटों के ऊँचे चबूतरे पर बना छोटा सुरक्षित भाग, जिसमें सार्वजनिक महत्व की इमारतें जैसे मालगोदाम और विशाल स्नानागार स्थित थे।\n• निचला शहर (Lower Town): आम नागरिकों के आवासीय मकानों का विस्तृत क्षेत्र। सभी मकान पक्की ईंटों से बने थे जिनका मानक अनुपात 4:2:1 (लंबाई : चौड़ाई : ऊँचाई) पूरे क्षेत्र में एक समान था।"
            },
            {
              head: "3. विश्व की सर्वश्रेष्ठ जल निकास प्रणाली (Drainage System)",
              body: "• सड़कें और गलियाँ 'ग्रिड पद्धति' (Grid System) पर बनाई गई थीं जो एक-दूसरे को ठीक 90° (समकोण) पर काटती थीं।\n• पहले नालियों के साथ गलियों का निर्माण किया जाता था और उसके बाद उनके किनारे मकान बनाए जाते थे।\n• प्रत्येक घर की कम से कम एक दीवार गली से सटी होती थी ताकि घर का गंदा पानी छोटी नाली से होकर गली की मुख्य नाली में मिल जाए।\n• नालियाँ पक्की ईंटों और चूने के गारे से बनी थीं तथा ऊपर से पत्थर या ईंट की पटिया से ढकी रहती थीं जिन्हें हटाकर नियमित सफाई की जाती थी।"
            },
            {
              head: "4. मोहनजोदड़ो का विशाल स्नानागार एवं आर्थिक जीवन",
              body: "• विशाल स्नानागार (Great Bath): मोहनजोदड़ो के दुर्ग में स्थित एक विशाल आयताकार जलाशय था जिसके उत्तर व दक्षिण में सीढ़ियाँ थीं। पानी का रिसाव रोकने के लिए जिप्सम के गारे का प्रयोग किया गया था। संभवतः इसका उपयोग विशेष धार्मिक अनुष्ठानों में होता था।\n• व्यापार व शिल्प: सेलखड़ी पत्थर की मुहरें, चर्ट पत्थर के घनाकार बाट (द्विआधारी प्रणाली) और गुजरात के लोथल में मिला विशाल गोदीबाड़ा (बंदरगाह) सिद्ध करते हैं कि हड़प्पावासियों का मेसोपोटामिया और ओमान तक समुद्री व्यापार था।"
            },
            {
              head: "5. निष्कर्ष एवं वर्तमान स्मार्ट सिटी से तुलना",
              body: "हड़प्पा सभ्यता आज से लगभग 4,500 वर्ष पूर्व भी स्वच्छता, जल निकास, मानकीकृत भवन निर्माण और शांतिपूर्ण व्यापार का अद्भुत उदाहरण थी। आज की आधुनिक 'स्मार्ट सिटी' योजनाओं को भी हड़प्पा की स्वच्छता और जल प्रबंधन प्रणाली से प्रेरणा मिलती है।"
            }
          ],
          bibliography: "1. NCERT कक्षा 12वीं पाठ्यपुस्तक — 'भारतीय इतिहास के कुछ विषय (भाग-1)'\n2. एमपी बोर्ड पाठ्यक्रम निर्देशिका (सत्र 2026–27)\n3. विषय शिक्षक के मार्गदर्शन नोट्स",
          viva: [
            { q: "1. हड़प्पा और मोहनजोदड़ो की खोज कब और किसने की?", a: "हड़प्पा की खोज 1921 में दयाराम साहनी ने तथा मोहनजोदड़ो की खोज 1922 में राखालदास बनर्जी ने की।" },
            { q: "2. हड़प्पा की ईंटों का मानक अनुपात क्या था?", a: "लंबाई : चौड़ाई : ऊँचाई का मानक अनुपात 4 : 2 : 1 था।" },
            { q: "3. हड़प्पा की मुहरें और बाट किन पत्थरों से बने थे?", a: "मुहरें सेलखड़ी (Steatite) पत्थर से तथा घनाकार बाट चर्ट (Chert) पत्थर से बने थे।" },
            { q: "4. लोथल किस राज्य में स्थित है और किसके लिए प्रसिद्ध है?", a: "लोथल गुजरात में स्थित है और यह प्राचीन गोदीबाड़ा (बंदरगाह) व मनका निर्माण केंद्र था।" },
            { q: "5. ग्रिड पद्धति किसे कहते हैं?", a: "सड़कों और गलियों का एक-दूसरे को ठीक 90° समकोण पर काटते हुए आयताकार खंडों में बसावट ग्रिड पद्धति कहलाती है।" }
          ]
        },
        {
          id: "proj_hist_2",
          no: 2,
          title: "साँची का महास्तूप (मध्य प्रदेश) — स्थापत्य कला एवं भोपाल की बेगमों का संरक्षण",
          subtitle: "यूनेस्को विश्व धरोहर (रायसेन जिला, मध्य प्रदेश) का संपूर्ण अध्ययन",
          figChapId: "hist_3",
          aim: "मध्य प्रदेश के रायसेन जिले में स्थित साँची महास्तूप की स्थापत्य संरचना (अंड, हर्मिका, यष्टि, छतरी, तोरणद्वार) और उसके संरक्षण में भोपाल की बेगमों के ऐतिहासिक योगदान को समझना।",
          indexItems: [
            "1. मुखपृष्ठ, प्रमाण-पत्र व आभार प्रदर्शन",
            "2. प्रस्तावना: साँची का भौगोलिक व ऐतिहासिक परिचय",
            "3. स्तूप की स्थापत्य संरचना (अंड से तोरणद्वार तक)",
            "4. संरक्षण का इतिहास: भोपाल की बेगमों की भूमिका",
            "5. बायाँ पेज चित्र: साँची महास्तूप का नामांकित स्थापत्य चित्र",
            "6. निष्कर्ष एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. प्रस्तावना एवं ऐतिहासिक पृष्ठभूमि",
              body: "मध्य प्रदेश की राजधानी भोपाल से लगभग 46 किमी उत्तर-पूर्व में रायसेन जिले की पहाड़ी पर स्थित 'साँची का महास्तूप' भारतीय बौद्ध कला का सर्वश्रेष्ठ जीवित स्मारक है। इसका मूल निर्माण मौर्य सम्राट अशोक ने तीसरी शताब्दी ई.पू. में कराया था तथा बाद में शुंग और सातवाहन शासकों ने इसके चारों ओर पत्थर की वेदिका और कलात्मक तोरणद्वार बनवाए। वर्ष 1989 में यूनेस्को (UNESCO) ने इसे विश्व धरोहर स्थल घोषित किया।"
            },
            {
              head: "2. साँची महास्तूप की स्थापत्य संरचना",
              body: "• अंड (Anda): ईंट और पत्थर से बना विशाल अर्धगोलाकार गुंबद, जो ब्रह्मांड और शांति का प्रतीक है।\n• हर्मिका (Harmika): अंड के शीर्ष पर बनी चौकोर बालकनी जैसी संरचना जिसे देवताओं का निवास माना जाता है।\n• यष्टि व छतरी: हर्मिका के बीच से निकला मस्तूल (यष्टि) जिस पर तीन छतरियाँ (बुद्ध, धम्म और संघ के प्रतीक) लगी हैं।\n• प्रदक्षिणा पथ व वेदिका: स्तूप के चारों ओर परिक्रमा का रास्ता और चारों दिशाओं में बने चार भव्य तोरणद्वार जिन पर बुद्ध के जीवन व जातक कथाओं के सुंदर दृश्य उत्कीर्ण हैं।"
            },
            {
              head: "3. भोपाल की बेगमों का अविस्मरणीय संरक्षण योगदान",
              body: "19वीं शताब्दी में जब फ्रांसीसी और अंग्रेज अधिकारी साँची के पूर्वी तोरणद्वार को अपने देश के संग्रहालयों में ले जाना चाहते थे, तब भोपाल की शासिकाओं—शाहजहाँ बेगम और उनकी उत्तराधिकारी सुल्तान जहाँ बेगम—ने अत्यंत सूझबूझ से काम लिया। उन्होंने विदेशियों को प्लास्टर की सुंदर प्रतिकृतियाँ (Plaster Casts) देकर संतुष्ट कर दिया और असली तोरणद्वार साँची में ही सुरक्षित रखे। सुल्तान जहाँ बेगम ने वहाँ संग्रहालय, अतिथिशाला बनाने और जॉन मार्शल के प्रसिद्ध ग्रंथों के प्रकाशन हेतु भारी आर्थिक अनुदान दिया।"
            },
            {
              head: "4. निष्कर्ष",
              body: "अमरावती स्तूप के नष्ट हो जाने के विपरीत साँची का स्तूप आज भी अपने भव्य रूप में खड़ा है—इसका श्रेय भोपाल की बेगमों की दूरदर्शिता और भारतीय विरासत के प्रति प्रेम को जाता है। यह मध्य प्रदेश के गौरव और अहिंसा व करुणा का अमर संदेशवाहक है।"
            }
          ],
          bibliography: "1. NCERT कक्षा 12वीं इतिहास (भाग-1), अध्याय 4 — 'विचारक, विश्वास और इमारतें'\n2. भारतीय पुरातत्व सर्वेक्षण (ASI) साँची विवरणिका",
          viva: [
            { q: "1. साँची का महास्तूप मध्य प्रदेश के किस जिले में है?", a: "रायसेन जिले में (भोपाल के समीप)।" },
            { q: "2. साँची स्तूप का निर्माण किस सम्राट ने प्रारंभ कराया था?", a: "मौर्य सम्राट अशोक ने तीसरी शताब्दी ई.पू. में।" },
            { q: "3. स्तूप में 'हर्मिका' किसे कहते हैं?", a: "अंड (गुंबद) के शीर्ष पर बनी छज्जे जैसी चौकोर संरचना को हर्मिका कहते हैं, जो देवताओं के घर का प्रतीक है।" },
            { q: "4. भोपाल की किन दो बेगमों ने साँची स्तूप को बचाया?", a: "शाहजहाँ बेगम और सुल्तान जहाँ बेगम ने।" },
            { q: "5. साँची के तोरणद्वारों पर क्या उत्कीर्ण है?", a: "महात्मा बुद्ध के जीवन के प्रतीक (खाली आसन, स्तूप, चक्र, बोधि वृक्ष) और जातक कथाएँ।" }
          ]
        }
      ]
    },

    pol: {
      subId: "pol",
      subName: "राजनीति विज्ञान (Political Science — 20 अंक प्रोजेक्ट)",
      icon: "⚖️",
      marksNote: "80 अंक लिखित परीक्षा + 20 अंक प्रोजेक्ट फाइल व मौखिक परीक्षा (MP Board)",
      projects: [
        {
          id: "proj_pol_1",
          no: 1,
          title: "संयुक्त राष्ट्र संघ (UNO) के प्रमुख अंग एवं सुरक्षा परिषद में भारत की स्थायी सदस्यता",
          subtitle: "अंतर्राष्ट्रीय शांति, वीटो शक्ति एवं भारत का वैश्विक नेतृत्व",
          figChapId: "pol_3",
          aim: "संयुक्त राष्ट्र संघ (UNO) की स्थापना, इसके 6 प्रमुख अंगों की कार्यप्रणाली, सुरक्षा परिषद में सुधार की आवश्यकता और भारत की स्थायी सदस्यता के तर्कों का विश्लेषण करना।",
          indexItems: [
            "1. मुखपृष्ठ, प्रमाण-पत्र व आभार प्रदर्शन",
            "2. प्रस्तावना: UNO की स्थापना (24 अक्टूबर 1945)",
            "3. संयुक्त राष्ट्र संघ के 6 मुख्य अंगों का विवरण",
            "4. सुरक्षा परिषद, वीटो शक्ति व सुधार की माँग",
            "5. भारत की स्थायी सदस्यता के 5 प्रमुख आधार",
            "6. बायाँ पेज चार्ट: UNO के 6 अंगों का संगठनात्मक आरेख",
            "7. निष्कर्ष एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. प्रस्तावना एवं स्थापना",
              body: "द्वितीय विश्व युद्ध की भयानक तबाही के बाद भविष्य की पीढ़ियों को युद्ध से बचाने और अंतर्राष्ट्रीय शांति स्थापित करने के उद्देश्य से 24 अक्टूबर 1945 को 'संयुक्त राष्ट्र संघ' (UNO) की स्थापना हुई। इसका मुख्यालय न्यूयॉर्क (अमेरिका) में है। भारत इसके संस्थापक सदस्यों में से एक है (30 अक्टूबर 1945 को सदस्य बना)। वर्तमान में इसके 193 सदस्य देश हैं।"
            },
            {
              head: "2. संयुक्त राष्ट्र संघ के 6 प्रमुख अंग",
              body: "1. महासभा (General Assembly): विश्व की संसद, जहाँ सभी 193 सदस्य देशों को 1 समान मत प्राप्त है।\n2. सुरक्षा परिषद (Security Council): विश्व शांति व सुरक्षा के लिए उत्तरदायी सबसे शक्तिशाली अंग; इसमें 15 सदस्य हैं (5 स्थायी वीटो-धारक देश: अमेरिका, रूस, ब्रिटेन, फ्रांस, चीन + 10 अस्थायी सदस्य 2 वर्ष के लिए)।\n3. अंतर्राष्ट्रीय न्यायालय (ICJ): मुख्यालय द हेग (नीदरलैंड), 15 न्यायाधीश 9 वर्ष के लिए।\n4. आर्थिक एवं सामाजिक परिषद (ECOSOC): विश्व में शिक्षा, स्वास्थ्य व आर्थिक विकास।\n5. सचिवालय (Secretariat): प्रमुख अधिकारी महासचिव होता है।\n6. न्यासिता परिषद: 1994 में पलाऊ की स्वतंत्रता के बाद इसका कार्य स्थगित है।"
            },
            {
              head: "3. सुरक्षा परिषद में भारत की स्थायी सदस्यता के मजबूत तर्क",
              body: "• विश्व की सर्वाधिक आबादी: भारत विश्व की लगभग 18% जनसंख्या का प्रतिनिधित्व करता है।\n• सबसे बड़ा स्थिर लोकतंत्र: भारत ने स्वतंत्रता के बाद से लगातार लोकतंत्र और मानवाधिकारों का सम्मान किया है।\n• शांति अभियानों में योगदान: संयुक्त राष्ट्र शांति सेना (UN Peacekeeping) में भारत सबसे बड़े योगदानकर्ता देशों में रहा है।\n• आर्थिक शक्ति व नियमित बजट: भारत विश्व की सबसे तेजी से उभरती प्रमुख अर्थव्यवस्था है और नियमित रूप से UNO को बजट भुगतान करता है।\n• वैश्विक दक्षिण की आवाज: भारत विकासशील देशों के हितों की निष्पक्ष व मजबूत आवाज है।"
            },
            {
              head: "4. निष्कर्ष",
              body: "1945 की विश्व परिस्थितियाँ अब पूरी तरह बदल चुकी हैं। 21वीं सदी में संयुक्त राष्ट्र सुरक्षा परिषद को अधिक लोकतांत्रिक और प्रभावी बनाने के लिए भारत को स्थायी सदस्यता मिलना समय की सबसे बड़ी आवश्यकता है।"
            }
          ],
          bibliography: "1. NCERT कक्षा 12वीं राजनीति विज्ञान — 'समकालीन विश्व राजनीति', अध्याय 4\n2. संयुक्त राष्ट्र संघ का आधिकारिक चार्टर सारांश",
          viva: [
            { q: "1. संयुक्त राष्ट्र संघ (UNO) की स्थापना कब हुई थी?", a: "24 अक्टूबर 1945 को (इसी दिन संयुक्त राष्ट्र दिवस मनाया जाता है)।" },
            { q: "2. सुरक्षा परिषद के पाँच स्थायी (वीटो-धारक) देश कौन-से हैं?", a: "संयुक्त राज्य अमेरिका (USA), रूस, ब्रिटेन (UK), फ्रांस और चीन।" },
            { q: "3. वीटो (निषेधाधिकार) शक्ति का क्या अर्थ है?", a: "किसी भी एक स्थायी सदस्य का नकारात्मक मत, जिससे सुरक्षा परिषद का कोई भी प्रस्ताव पारित होने से रुक जाता है।" },
            { q: "4. अंतर्राष्ट्रीय न्यायालय (ICJ) का मुख्यालय कहाँ स्थित है?", a: "नीदरलैंड के 'द हेग' (The Hague) शहर में।" },
            { q: "5. सुरक्षा परिषद के अस्थायी सदस्यों का कार्यकाल कितना होता है?", a: "2 वर्ष (कुल 10 अस्थायी सदस्य होते हैं)।" }
          ]
        },
        {
          id: "proj_pol_2",
          no: 2,
          title: "देशी रियासतों का एकीकरण (सरदार पटेल की भूमिका) एवं राज्य पुनर्गठन (1956)",
          subtitle: "स्वतंत्र भारत में राष्ट्रीय एकता व अखंडता का निर्माण",
          figChapId: "geo_b_1",
          aim: "स्वतंत्रता के समय 565 देशी रियासतों के भारतीय संघ में विलय, सरदार वल्लभभाई पटेल की कूटनीति और 1956 के भाषाई राज्य पुनर्गठन का अध्ययन करना।",
          indexItems: [
            "1. मुखपृष्ठ, प्रमाण-पत्र व आभार प्रदर्शन",
            "2. प्रस्तावना: स्वतंत्रता के समय भारत की तीन बड़ी चुनौतियाँ",
            "3. देशी रियासतों की समस्या व 'इंस्ट्रूमेंट ऑफ एक्सेशन'",
            "4. सरदार वल्लभभाई पटेल की भूमिका (जूनागढ़, हैदराबाद, कश्मीर, मणिपुर)",
            "5. राज्य पुनर्गठन आयोग (1953) एवं अधिनियम (1956)",
            "6. निष्कर्ष एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. स्वतंत्रता के समय तीन बड़ी चुनौतियाँ",
              body: "15 अगस्त 1947 को आजादी के तुरंत बाद स्वतंत्र भारत के सामने तीन प्रमुख चुनौतियाँ थीं—(1) विविधताओं से भरे देश को एकता के सूत्र में बाँधना, (2) लोकतंत्र की स्थापना करना, और (3) पूरे समाज का समावेशी विकास करना। ब्रिटिश भारत के साथ लगभग 565 देशी रियासतें थीं जिन्हें अंग्रेजों ने भारत या पाकिस्तान में शामिल होने या स्वतंत्र रहने का विकल्प दे दिया था, जिससे देश के टुकड़े होने का खतरा था।"
            },
            {
              head: "2. सरदार वल्लभभाई पटेल की ऐतिहासिक भूमिका",
              body: "भारत के प्रथम उप-प्रधानमंत्री और गृहमंत्री सरदार वल्लभभाई पटेल ने सचिव वी.पी. मेनन के साथ मिलकर अद्भुत कूटनीति, संवाद और दृढ़ इच्छाशक्ति से अधिकांश रियासतों से सहमति पत्र ('इंस्ट्रूमेंट ऑफ एक्सेशन') पर हस्ताक्षर करा लिए।\n• जूनागढ़: जनमत संग्रह (Plebiscite) द्वारा भारत में विलय हुआ।\n• हैदराबाद: निजाम के अत्याचार (रजाकारों) के विरुद्ध सितंबर 1948 में 'ऑपरेशन पोलो' (सैनिक कार्रवाई) से भारत में विलय हुआ।\n• जम्मू-कश्मीर: कबाइली हमले के बाद महाराजा हरि सिंह ने 26 अक्टूबर 1947 को विलय पत्र पर हस्ताक्षर किए।\n• मणिपुर: जून 1948 में सार्वभौमिक वयस्क मताधिकार से चुनाव के बाद सितंबर 1949 में विलय समझौता हुआ।"
            },
            {
              head: "3. भाषाई आधार पर राज्यों का पुनर्गठन (1953–1956)",
              body: "आंध्र प्रदेश के गठन (1953 — पोट्टी श्रीरामुलु के अनशन के बाद भाषा के आधार पर पहला राज्य) के पश्चात केंद्र सरकार ने 1953 में न्यायमूर्ति फजल अली की अध्यक्षता में 'राज्य पुनर्गठन आयोग' बनाया। इसकी सिफारिश पर 1956 में 'राज्य पुनर्गठन अधिनियम' पारित हुआ जिसके तहत भारत में 14 राज्य और 6 केंद्रशासित प्रदेश बनाए गए (इसी 1 नवंबर 1956 को हमारे मध्य प्रदेश राज्य का भी गठन हुआ)।"
            },
            {
              head: "4. निष्कर्ष",
              body: "सरदार पटेल की दृढ़ता ने अखंड भारत का निर्माण किया, इसलिए उन्हें 'भारत का लौह पुरुष' कहा जाता है। भाषाई राज्यों के गठन ने भारत की एकता को कमजोर करने के बजाय लोकतंत्र और विविधता को और अधिक मजबूत बनाया।"
            }
          ],
          bibliography: "1. NCERT कक्षा 12वीं राजनीति विज्ञान — 'स्वतंत्र भारत में राजनीति', अध्याय 1\n2. भारत का संविधान एवं मध्य प्रदेश सामान्य परिचय",
          viva: [
            { q: "1. स्वतंत्रता के समय भारत में कुल कितनी देशी रियासतें थीं?", a: "लगभग 565 देशी रियासतें।" },
            { q: "2. रियासतों के विलय के सहमति पत्र को क्या कहा जाता था?", a: "इंस्ट्रूमेंट ऑफ एक्सेशन (Instrument of Accession)।" },
            { q: "3. हैदराबाद का भारत में विलय किस अभियान से हुआ?", a: "सितंबर 1948 में 'ऑपरेशन पोलो' द्वारा।" },
            { q: "4. भाषा के आधार पर गठित भारत का पहला राज्य कौन-सा था?", a: "आंध्र प्रदेश (1953)।" },
            { q: "5. 1956 के राज्य पुनर्गठन अधिनियम से कितने राज्य बने?", a: "14 राज्य और 6 केंद्रशासित प्रदेश (1 नवंबर 1956 को मध्य प्रदेश का गठन हुआ)।" }
          ]
        }
      ]
    },

    hin: {
      subId: "hin",
      subName: "हिंदी (Hindi — 20 अंक प्रोजेक्ट)",
      icon: "📖",
      marksNote: "80 अंक लिखित परीक्षा + 20 अंक प्रोजेक्ट फाइल व मौखिक परीक्षा (MP Board)",
      projects: [
        {
          id: "proj_hin_1",
          no: 1,
          title: "महादेवी वर्मा का साहित्यिक परिचय एवं 'भक्तिन' रेखाचित्र की सामाजिक समीक्षा",
          subtitle: "आरोह भाग-2 (गद्य खंड) — जीवन परिचय, चरित्र चित्रण व सामाजिक संदेश",
          figChapId: "",
          aim: "छायावाद की प्रमुख स्तंभ महादेवी वर्मा के साहित्यिक अवदान तथा उनके प्रसिद्ध संस्मरणात्मक रेखाचित्र 'भक्तिन' के माध्यम से ग्रामीण नारी के संघर्ष, स्वाभिमान और सामाजिक विसंगतियों का अध्ययन करना।",
          indexItems: [
            "1. मुखपृष्ठ, प्रमाण-पत्र व आभार प्रदर्शन",
            "2. प्रस्तावना एवं महादेवी वर्मा का जीवन परिचय",
            "3. प्रमुख काव्य व गद्य रचनाएँ तथा पुरस्कार (ज्ञानपीठ)",
            "4. 'भक्तिन' (लक्ष्मी) का चरित्र-चित्रण व जीवन के चार परिच्छेद",
            "5. सामाजिक संदेश: स्त्री संघर्ष व स्वाभिमान",
            "6. भाषा-शैली, निष्कर्ष एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. महादेवी वर्मा का जीवन एवं साहित्यिक परिचय",
              body: "हिंदी साहित्य में 'आधुनिक युग की मीरा' कही जाने वाली महादेवी वर्मा का जन्म 1907 ई. में उत्तर प्रदेश के फर्रुखाबाद में हुआ था। वे छायावादी काव्य के चार प्रमुख स्तंभों (प्रसाद, पंत, निराला, महादेवी) में से एक थीं। उन्होंने प्रयाग महिला विद्यापीठ की स्थापना कर स्त्री शिक्षा को नई दिशा दी। वर्ष 1982 में उन्हें 'यामा' काव्य संग्रह के लिए भारत के सर्वोच्च साहित्य सम्मान 'ज्ञानपीठ पुरस्कार' से सम्मानित किया गया।\n• प्रमुख रचनाएँ: नीहार, रश्मि, नीरजा, यामा (काव्य); अतीत के चलचित्र, स्मृति की रेखाएँ, शृंखला की कड़ियाँ, मेरा परिवार (गद्य)।"
            },
            {
              head: "2. 'भक्तिन' का चरित्र-चित्रण (मुख्य बिंदु)",
              body: "भक्तिन का वास्तविक नाम 'लक्ष्मीन' (लक्ष्मी) था, किंतु अपनी गरीबी और नाम के विरोधाभास के कारण वह इसे छिपाती थी। उसके व्यक्तित्व की प्रमुख विशेषताएँ:\n• संघर्षशील व स्वाभिमानी: बाल विवाह, अल्पायु में वैधव्य और जेठ-जिठानियों के अन्याय का उसने साहस से सामना किया।\n• कर्मठ एवं सेवाभावी: महादेवी जी के घर में वह छाया की तरह रहकर उनकी हर सुविधा और साहित्यिक कार्यों का ध्यान रखती थी।\n• वाक्पटु व तर्कशील: अपनी हर बात को अपने सहज ग्रामीण तर्क से सिद्ध करने में वह अत्यंत कुशल थी।\n• अपरिमित आत्मीयता: उसने महादेवी जी को अधिक देहाती बना दिया पर स्वयं शहरी आडंबर नहीं अपनाया।"
            },
            {
              head: "3. सामाजिक संदेश एवं भाषा-शैली",
              body: "यह पाठ केवल एक सेविका की कहानी नहीं है, बल्कि तत्कालीन भारतीय समाज में बेटियों के प्रति भेदभाव, बाल विवाह, विधवा स्त्रियों के शोषण और पंचायत की संवेदनहीनता पर गहरा सामाजिक प्रहार है। महादेवी वर्मा की भाषा शुद्ध संस्कृतनिष्ठ खड़ी बोली है, जिसमें ग्रामीण शब्दों (जैसे छोकरा, पचहत्तर, लछमिन) के प्रयोग से अत्यंत सजीव चित्रात्मकता और मार्मिक व्यंग्य उत्पन्न हुआ है।"
            },
            {
              head: "4. निष्कर्ष",
              body: "'भक्तिन' हिंदी गद्य साहित्य का अमर संस्मरणात्मक रेखाचित्र है जो हमें सिखाता है कि विषम से विषम परिस्थितियों में भी मनुष्य को अपना स्वाभिमान, श्रमशीलता और मानवीय संवेदना कभी नहीं खोनी चाहिए।"
            }
          ],
          bibliography: "1. NCERT / MP Board कक्षा 12वीं पाठ्यपुस्तक — 'आरोह भाग-2'\n2. स्मृति की रेखाएँ — महादेवी वर्मा",
          viva: [
            { q: "1. महादेवी वर्मा को किस उपनाम से जाना जाता है?", a: "'आधुनिक युग की मीरा' (छायावाद की प्रमुख कवयित्री)।" },
            { q: "2. महादेवी वर्मा को किस रचना पर ज्ञानपीठ पुरस्कार मिला?", a: "'यामा' काव्य संग्रह पर (1982 में)।" },
            { q: "3. 'भक्तिन' पाठ हिंदी गद्य की किस विधा में लिखा गया है?", a: "संस्मरणात्मक रेखाचित्र विधा में।" },
            { q: "4. भक्तिन का असली नाम क्या था और वह इसे क्यों छिपाती थी?", a: "असली नाम 'लक्ष्मीन' (लक्ष्मी) था। वह गरीब थी, इसलिए नाम व वास्तविक स्थिति के विरोधाभास से इसे छिपाती थी।" },
            { q: "5. भक्तिन के मायके और ससुराल वाले गाँव के नाम क्या थे?", a: "मायका झूसी गाँव (इलाहाबाद) और ससुराल हँड़िया गाँव।" }
          ]
        },
        {
          id: "proj_hin_2",
          no: 2,
          title: "'जूझ' (आनंद यादव) एवं हिंदी काव्यशास्त्र (रस, छंद, अलंकार) का व्यावहारिक अध्ययन",
          subtitle: "वितान भाग-2 की प्रेरणादायक कथा व बोर्ड व्याकरण चार्ट",
          figChapId: "",
          aim: "'जूझ' आत्मकथात्मक उपन्यास से विद्यार्थी संघर्ष व गुरु के महत्व को समझना तथा बोर्ड परीक्षा में उपयोगी रस, छंद व अलंकारों का उदाहरण सहित संकलन तैयार करना।",
          indexItems: [
            "1. मुखपृष्ठ, प्रमाण-पत्र व आभार प्रदर्शन",
            "2. 'जूझ' पाठ का सार व आनंदा का संघर्ष",
            "3. मराठी शिक्षक मास्टर सौंदलगेकर की प्रेरक भूमिका",
            "4. प्रमुख रस एवं उनके स्थायी भाव की सारणी",
            "5. दोहा, सोरठा, चौपाई व प्रमुख अलंकार (उदाहरण सहित)",
            "6. निष्कर्ष एवं संदर्भ ग्रंथ"
          ],
          sections: [
            {
              head: "1. 'जूझ' — संघर्ष से सफलता की प्रेरणादायक कहानी",
              body: "प्रसिद्ध मराठी साहित्यकार डॉ. आनंद यादव के आत्मकथात्मक उपन्यास 'जूझ' का अर्थ है—कठिन परिस्थितियों से संघर्ष करना। लेखक के पिता ने खेती के काम के लिए पाँचवीं कक्षा में ही उसकी पढ़ाई छुड़वा दी थी। परंतु बालक आनंदा ने हार नहीं मानी; उसने माँ के साथ मिलकर गाँव के प्रतिष्ठित व्यक्ति दत्ता जी राव देसाई से सहायता ली और सुबह-शाम खेत में काम करने की शर्त पर दोबारा स्कूल जाना शुरू किया।"
            },
            {
              head: "2. गुरु मास्टर सौंदलगेकर का प्रभाव",
              body: "विद्यालय में मराठी पढ़ाने वाले शिक्षक न.वा. सौंदलगेकर कविता को सस्वर, अभिनय और लय के साथ पढ़ाते थे। उनके मार्गदर्शन से आनंदा का अकेलापन दूर हुआ और वह खेत में पानी देते समय भैंस की पीठ या पत्थर पर तुकबंदी करके कविताएँ रचने लगा। यह पाठ सिद्ध करता है कि सच्ची लगन और योग्य गुरु किसी भी विद्यार्थी का जीवन बदल सकते हैं।"
            },
            {
              head: "3. हिंदी काव्यशास्त्र सारणी (रस, छंद व अलंकार)",
              body: "• प्रमुख रस व स्थायी भाव: शृंगार (रति — रसराज), करुण (शोक), वीर (उत्साह), रौद्र (क्रोध), भयानक (भय), शांत (निर्वेद), वात्सल्य (वत्सलता)।\n• प्रमुख छंद: दोहा (13-11 मात्राएँ), सोरठा (11-13 मात्राएँ — दोहे का उल्टा), चौपाई (प्रत्येक चरण में 16 मात्राएँ), कवित्त (31 वर्ण)।\n• प्रमुख अलंकार: संदेह (अनिश्चय बना रहना), भ्रांतिमान (भ्रम से दूसरी वस्तु मान लेना), विरोधाभास ('शीतल वाणी में आग'), सांगरूपक।"
            },
            {
              head: "4. निष्कर्ष",
              body: "'जूझ' हर ग्रामीण व शहरी विद्यार्थी को सिखाता है कि संसाधनों की कमी से बड़ा मनुष्य का संकल्प होता है। साथ ही रस, छंद और अलंकारों का स्पष्ट ज्ञान हिंदी भाषा के सौंदर्य और बोर्ड लेखन को उत्कृष्ट बनाता है।"
            }
          ],
          bibliography: "1. NCERT / MP Board कक्षा 12वीं पाठ्यपुस्तक — 'वितान भाग-2'\n2. अभिव्यक्ति और माध्यम व हिंदी व्याकरण",
          viva: [
            { q: "1. 'जूझ' शब्द का अर्थ क्या है और इसके लेखक कौन हैं?", a: "'जूझ' का अर्थ 'संघर्ष करना' है और इसके लेखक डॉ. आनंद यादव हैं।" },
            { q: "2. आनंदा को स्कूल भेजने के लिए पिता को किसने राजी किया?", a: "गाँव के सम्मानित व्यक्ति दत्ता जी राव देसाई ने।" },
            { q: "3. आनंदा को कविता लिखने की प्रेरणा किस शिक्षक से मिली?", a: "मराठी शिक्षक मास्टर सौंदलगेकर से।" },
            { q: "4. दोहा और सोरठा में मात्राओं का क्या अंतर है?", a: "दोहा के विषम चरणों में 13 व सम चरणों में 11 मात्राएँ होती हैं; सोरठा ठीक उल्टा (11-13) होता है।" },
            { q: "5. शब्द शक्ति कितने प्रकार की होती है?", a: "तीन प्रकार की—अभिधा, लक्षणा और व्यंजना।" }
          ]
        }
      ]
    },

    eng: {
      subId: "eng",
      subName: "अंग्रेज़ी (English — 20 Marks Project)",
      icon: "🔤",
      marksNote: "80 Marks Theory + 20 Marks Project File & Viva-Voce (MP Board • हिंदी समझ सहित)",
      projects: [
        {
          id: "proj_eng_1",
          no: 1,
          title: "Theme of Mother Tongue & Courage Over Fear ('The Last Lesson' & 'Deep Water')",
          subtitle: "Flamingo Prose Analytical Project (हिंदी अर्थ व बोर्ड प्रारूप सहित)",
          figChapId: "eng_2",
          aim: "To analyze the value of one's mother tongue in Alphonse Daudet's 'The Last Lesson' and the power of determination to conquer fear in William Douglas's 'Deep Water'. (मातृभाषा का महत्व एवं डर पर साहस से विजय का अध्ययन।)",
          indexItems: [
            "1. Cover Page, Certificate & Acknowledgement",
            "2. Introduction: Literature as a Mirror of Life",
            "3. Chapter Analysis 1: 'The Last Lesson' (Alphonse Daudet)",
            "4. Chapter Analysis 2: 'Deep Water' (William Douglas)",
            "5. Character Sketches: M. Hamel, Franz & William Douglas",
            "6. Left-Page Visual Chart: Flamingo 5 Poems & Themes (20x Zoom)",
            "7. Moral Message, Conclusion & Bibliography"
          ],
          sections: [
            {
              head: "1. Introduction (प्रस्तावना)",
              body: "Literature teaches us timeless human values that textbooks of facts alone cannot convey. The Class XII Flamingo prose lessons 'The Last Lesson' and 'Deep Water' highlight two essential life lessons: respecting our mother tongue and conquering deep personal fears through steady effort and willpower."
            },
            {
              head: "2. Value of Mother Tongue — 'The Last Lesson'",
              body: "Written by Alphonse Daudet during the Franco-Prussian War (1870–71), the story depicts the day German replaces French in the schools of Alsace and Lorraine. Little Franz, who earlier disliked grammar lessons, suddenly realizes the priceless worth of his native language. Teacher M. Hamel calls French the clearest and most logical language and reminds everyone: 'When a people are enslaved, as long as they hold fast to their language it is as if they had the key to their prison.'\n(हिंदी सार: जब तक लोग अपनी मातृभाषा से जुड़े रहते हैं, तब तक उनके पास आज़ादी की कुंजी सुरक्षित रहती है।)"
            },
            {
              head: "3. Conquering Fear — 'Deep Water'",
              body: "In his autobiographical excerpt 'Deep Water', William Douglas shares how a near-drowning incident at the YMCA pool filled him with an intense terror of water for years. Instead of accepting defeat, he hired a professional instructor, practiced breathing and kicking step-by-step for months, and finally swam alone across Lake Wentworth and Warm Lake. He proves President Roosevelt's famous quote: 'All we have to fear is fear itself.'\n(हिंदी सार: नियमित अभ्यास और दृढ़ संकल्प से जीवन के सबसे बड़े डर पर भी विजय पाई जा सकती है।)"
            },
            {
              head: "4. Conclusion (निष्कर्ष)",
              body: "Both lessons inspire students never to postpone learning and never to surrender to fear. Respecting our language gives us cultural identity, while courage and discipline give us strength to achieve every goal in life."
            }
          ],
          bibliography: "1. NCERT / MP Board Class XII Textbook — 'Flamingo'\n2. Classroom Notes & English Writing Guide",
          viva: [
            { q: "1. Who is the author of 'The Last Lesson'?", a: "Alphonse Daudet (अल्फोंस डॉडेट)।" },
            { q: "2. Which two districts were ordered to teach only German?", a: "Alsace and Lorraine (अल्सास और लॉरेन)।" },
            { q: "3. How many years had M. Hamel served the school?", a: "Forty years (40 वर्ष)।" },
            { q: "4. Where did William Douglas face his childhood terror of water?", a: "At the YMCA swimming pool (वाईएमसीए पूल)।" },
            { q: "5. What famous quote does Douglas use at the end of 'Deep Water'?", a: "'All we have to fear is fear itself.' (हमें केवल डर से ही डरना चाहिए)।" }
          ]
        },
        {
          id: "proj_eng_2",
          no: 2,
          title: "Humanity Above War & Eternal Joy of Nature ('The Enemy' & 'A Thing of Beauty')",
          subtitle: "Vistas & Flamingo Poetry Project (सभी 5 कविताओं के केंद्रीय भाव सहित)",
          figChapId: "eng_2",
          aim: "To explore universal human duty above narrow hatred in Pearl S. Buck's 'The Enemy' and the eternal healing power of nature in John Keats's 'A Thing of Beauty'.",
          indexItems: [
            "1. Cover Page, Certificate & Acknowledgement",
            "2. Introduction: Humanity & Nature in Class XII Literature",
            "3. Moral Conflict of Dr. Sadao Hoki in 'The Enemy'",
            "4. Central Idea & Poetic Beauty of 'A Thing of Beauty'",
            "5. Quick Chart of All 5 Flamingo Poems (20x Zoom)",
            "6. Conclusion & Bibliography"
          ],
          sections: [
            {
              head: "1. Humanity Above War — 'The Enemy' (Pearl S. Buck)",
              body: "Set during World War II in Japan, 'The Enemy' portrays the noble moral dilemma of Dr. Sadao Hoki, a skilled Japanese surgeon. When a wounded American prisoner of war washes ashore near his house, Sadao faces a sharp conflict between patriotic duty and his sacred oath as a doctor. Rising above wartime hatred, he operates on the soldier, nurses him back to health with his wife Hana, and helps him escape safely—proving that true humanity stands above borders and enmity."
            },
            {
              head: "2. Eternal Joy of Nature — 'A Thing of Beauty' (John Keats)",
              body: "Romantic poet John Keats opens with the immortal line: 'A thing of beauty is a joy forever.' Its loveliness increases and never passes into nothingness. Despite human sorrow, gloom, and disappointment, natural beauties—the sun, the moon, old and young trees, daffodils, clear streams, and inspiring tales of noble heroes—act as an endless fountain of immortal drink that refreshes our spirit and binds us to the earth."
            },
            {
              head: "3. Conclusion (निष्कर्ष)",
              body: "Together, 'The Enemy' and 'A Thing of Beauty' teach us compassion, ethical courage, and gratitude for nature—values that make a student not only a board topper but also a responsible human being."
            }
          ],
          bibliography: "1. NCERT / MP Board Class XII Textbooks — 'Flamingo' & 'Vistas'\n2. Subject Teacher Guidance Notes",
          viva: [
            { q: "1. Who wrote the story 'The Enemy'?", a: "Pearl S. Buck (पर्ल एस. बक)।" },
            { q: "2. Who was Dr. Sadao Hoki?", a: "A famous Japanese surgeon and scientist (प्रसिद्ध जापानी सर्जन)।" },
            { q: "3. Who wrote the poem 'A Thing of Beauty'?", a: "Romantic poet John Keats (जॉन कीट्स)।" },
            { q: "4. Name any three things of beauty mentioned by John Keats.", a: "The sun, the moon, shady trees, daffodils, clear rills (streams), and musk-roses." },
            { q: "5. What is the central message of 'Keeping Quiet' by Pablo Neruda?", a: "Pause for quiet self-introspection to end violence, protect nature, and build universal brotherhood." }
          ]
        }
      ]
    }
  };

  window.FULL_ARTS_PROJECTS = FULL_ARTS_PROJECTS;

  let _selectedProjSub = "hist"; // hist | pol | hin | eng
  let _selectedProjIdx = 0;

  window.selectFullArtsProject = function (subId, projIdx) {
    _selectedProjSub = subId || "hist";
    _selectedProjIdx = Number(projIdx) || 0;
    if (typeof setPracticalHubTab === "function") {
      practicalHubTab = "projects";
    }
    if (typeof renderApp === "function") renderApp();
    window.scrollTo(0, 0);
  };

  window.openSubjectFullProjectFromChapter = function (subId) {
    _selectedProjSub = FULL_ARTS_PROJECTS[subId] ? subId : "hist";
    _selectedProjIdx = 0;
    practicalHubTab = "projects";
    if (typeof goRoot === "function") goRoot("practical");
  };

  window.toggleArtsProjectDone = function (projId) {
    if (!state.practicalDone) state.practicalDone = {};
    state.practicalDone[projId] = !state.practicalDone[projId];
    if (typeof saveState === "function") saveState();
    if (typeof renderApp === "function") renderApp();
  };

  window.copyFullArtsProject = function (subId, projIdx) {
    const sub = FULL_ARTS_PROJECTS[subId];
    if (!sub || !sub.projects[projIdx]) return;
    const pr = sub.projects[projIdx];
    const p = (state && state.profile) ? state.profile : {};
    const txt = [
      "माध्यमिक शिक्षा मंडल, मध्य प्रदेश (भोपाल) — कक्षा 12वीं (कला संकाय)",
      "प्रोजेक्ट कार्य (सत्र 2026–27) • " + sub.subName,
      "शीर्षक: " + pr.title,
      "विद्यार्थी का नाम: " + (p.name || "__________"),
      "विद्यालय: " + (p.school || "__________"),
      "",
      "--- उद्देश्य (Aim) ---",
      pr.aim,
      "",
      "--- अनुक्रमणिका (Index) ---",
      pr.indexItems.join("\n"),
      "",
      pr.sections.map(s => s.head + "\n" + s.body).join("\n\n"),
      "",
      "--- संदर्भ ग्रंथ (Bibliography) ---",
      pr.bibliography
    ].join("\n");

    const showOk = () => {
      const el = document.getElementById("copyProjMsg_" + pr.id);
      if (el) { el.textContent = "✅ पूरा प्रोजेक्ट कॉपी हो गया!"; setTimeout(() => { el.textContent = ""; }, 2600); }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(showOk).catch(() => {
        if (typeof fallbackCopyText === "function") fallbackCopyText(txt, pr.id);
        showOk();
      });
    } else {
      if (typeof fallbackCopyText === "function") fallbackCopyText(txt, pr.id);
      showOk();
    }
  };

  function renderFrontCoverPageHTML(subjectLabel, titleText) {
    const p = (state && state.profile) ? state.profile : {};
    const schoolTxt = p.school || "शासकीय उच्चतर माध्यमिक विद्यालय, जिला मंडला (म.प्र.)";
    return `
      <div class="cert-box" style="border-color:rgba(56,189,248,0.65);margin-bottom:14px;">
        <div style="text-align:center;">
          <span class="badge">प्रथम पृष्ठ (पेज 1) — मुखपृष्ठ (COVER PAGE) प्रारूप</span>
          <div style="font-size:13px;color:#7dd3fc;font-weight:800;margin-top:8px;">माध्यमिक शिक्षा मंडल, मध्य प्रदेश (भोपाल)</div>
          <div style="font-size:12.5px;color:#cbd5e1;">उच्चतर माध्यमिक प्रमाण-पत्र परीक्षा — सत्र 2026–27</div>
          <h2 style="font-size:19px;color:#fcd34d;margin:10px 0 4px;">${esc(subjectLabel)}</h2>
          <div style="font-size:14.5px;font-weight:800;color:#fff;padding:8px 12px;background:rgba(15,23,42,0.75);border-radius:10px;border:1px solid var(--border);margin:8px 0;">
            ${esc(titleText)}
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px;margin-top:12px;font-size:13.2px;color:#e2e8f0;">
          <div><strong>विद्यार्थी का नाम:</strong> ${esc(p.name || "________________")}</div>
          <div><strong>कक्षा व संकाय:</strong> ${esc(p.className || "कक्षा 12वीं (कला संकाय)")}</div>
          <div><strong>रोल नंबर:</strong> ${esc(p.rollNo || (state.boardResult && state.boardResult.rollNo) || "________________")}</div>
          <div><strong>विद्यालय:</strong> ${esc(schoolTxt)}</div>
          <div><strong>जिला व राज्य:</strong> मंडला, मध्य प्रदेश</div>
          <div><strong>मार्गदर्शक शिक्षक:</strong> विषय व्याख्याता</div>
        </div>
      </div>
    `;
  }

  function renderFullProjectsTabHTML() {
    const subKeys = ["hist", "pol", "hin", "eng"];
    const curSub = FULL_ARTS_PROJECTS[_selectedProjSub] || FULL_ARTS_PROJECTS.hist;
    const pr = curSub.projects[_selectedProjIdx] || curSub.projects[0];
    const p = (state && state.profile) ? state.profile : {};
    const isDone = !!(state.practicalDone && state.practicalDone[pr.id]);

    // Attach textbook-color 20x zoom figure if available
    let figHtml = "";
    if (pr.figChapId && typeof window.getChapterFigures === "function") {
      const figs = window.getChapterFigures(pr.figChapId) || [];
      if (figs.length && typeof window.renderFigureCardHTML === "function") {
        figHtml = `
          <div class="mt-12">
            <div style="font-size:13px;font-weight:800;color:#6ee7b7;margin-bottom:6px;">🗺️ बाएँ सादे पेज के लिए असली पुस्तक-रंग चित्र / मानचित्र (20x ज़ूम करके कॉपी में बनाएँ):</div>
            ${figs.map(f => window.renderFigureCardHTML(f)).join("")}
          </div>
        `;
      }
    }

    return `
      <div class="card mb-12" style="border-color:rgba(16,185,129,0.55);">
        <div style="font-size:13.5px;font-weight:800;color:#6ee7b7;">📚 MP Board कक्षा 12वीं कला संकाय — अन्य 4 विषयों की संपूर्ण प्रोजेक्ट फाइल (20-20 अंक)</div>
        <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">नीचे विषय चुनें → मुखपृष्ठ (पेज 1), प्रमाण-पत्र (पेज 2), अनुक्रमणिका (पेज 3), संपूर्ण पाठ, बाएँ पेज का चित्र, निष्कर्ष, संदर्भ ग्रंथ व वाइवा प्रश्न शुरू से अंत तक तैयार मिलेंगे।</div>
        <div class="flex-row mt-12" style="gap:8px;">
          ${subKeys.map(k => {
            const s = FULL_ARTS_PROJECTS[k];
            const active = (k === curSub.subId);
            return `<button type="button" class="btn ${active ? 'btn-amber' : ''}" onclick="selectFullArtsProject('${k}', 0)">${s.icon} ${esc(s.subName.split(' (')[0])} (20 अंक)</button>`;
          }).join("")}
        </div>
      </div>

      <div class="card mb-12" style="border-color:rgba(245,158,11,0.45);">
        <div class="flex-between">
          <div>
            <span class="badge badge-amber">${curSub.icon} ${esc(curSub.subName)}</span>
            <div style="font-size:12.5px;color:#cbd5e1;margin-top:4px;">${esc(curSub.marksNote)}</div>
          </div>
          <div class="flex-row">
            ${curSub.projects.map((item, idx) => `
              <button type="button" class="btn ${idx === _selectedProjIdx ? 'btn-primary' : ''}" style="font-size:12.5px;" onclick="selectFullArtsProject('${curSub.subId}', ${idx})">
                📄 प्रोजेक्ट ${item.no} ${state.practicalDone && state.practicalDone[item.id] ? '✅' : ''}
              </button>
            `).join("")}
          </div>
        </div>
      </div>

      ${renderFrontCoverPageHTML(curSub.subName, pr.title)}

      <div class="cert-box" style="margin-bottom:14px;">
        <div style="text-align:center;margin-bottom:10px;">
          <span class="badge badge-green">पेज 2 — प्रमाण-पत्र (CERTIFICATE) एवं आभार प्रदर्शन</span>
          <h3 style="color:#fcd34d;margin-top:6px;">प्रमाण-पत्र एवं आभार (Certificate &amp; Acknowledgement)</h3>
        </div>
        <div style="font-size:13.8px;line-height:1.8;color:#f1f5f9;">
          प्रमाणित किया जाता है कि <strong>${esc(p.name || "विद्यार्थी")}</strong>, कक्षा <strong>12वीं (कला संकाय)</strong>, विद्यालय <strong>${esc(p.school || "उच्चतर माध्यमिक विद्यालय")}</strong> ने सत्र <strong>2026–27</strong> हेतु विषय <strong>${esc(curSub.subName)}</strong> का यह प्रोजेक्ट कार्य (<strong>"${esc(pr.title)}"</strong>) मौलिक रूप से सफलतापूर्वक पूर्ण किया है।<br>
          <span style="color:#bae6fd;"><strong>आभार:</strong> मैं अपने विषय शिक्षक, प्राचार्य महोदय एवं माता-पिता का हृदय से आभार व्यक्त करता/करती हूँ जिनके मार्गदर्शन से यह प्रोजेक्ट पूर्ण हुआ।</span>
        </div>
        <div class="flex-between" style="margin-top:18px;padding-top:10px;border-top:1px dashed var(--border);font-size:12.5px;color:#cbd5e1;">
          <div><strong>विषय शिक्षक हस्ताक्षर</strong></div>
          <div><strong>प्राचार्य हस्ताक्षर व मुहर</strong></div>
          <div><strong>विद्यार्थी हस्ताक्षर</strong></div>
        </div>
      </div>

      <div class="copy-sheet" style="border-left-color:#10b981;">
        <div class="copy-header-strip">
          <div>
            <span class="badge badge-green">${curSub.icon} प्रोजेक्ट ${pr.no} • शुरू से अंत तक कॉपी में लिखें</span>
            <h2 style="font-size:17.5px;color:#fff;margin-top:6px;">${esc(pr.title)}</h2>
            <div style="font-size:12.5px;color:#94a3b8;margin-top:2px;">${esc(pr.subtitle)}</div>
          </div>
          <div class="flex-row">
            <button type="button" class="btn ${isDone ? 'btn-green' : ''}" onclick="toggleArtsProjectDone('${pr.id}')">
              ${isDone ? '✅ फाइल में लिख लिया' : '⬜ पूर्ण चिह्नित करें'}
            </button>
            <button type="button" class="btn btn-primary" onclick="copyFullArtsProject('${curSub.subId}', ${_selectedProjIdx})">📋 पूरा प्रोजेक्ट कॉपी करें</button>
            <span id="copyProjMsg_${pr.id}" style="color:#6ee7b7;font-size:12.5px;font-weight:800;"></span>
          </div>
        </div>

        <div class="copy-block-title">📑 पेज 3 — अनुक्रमणिका (INDEX):</div>
        <div class="copy-text">${pr.indexItems.map(x => esc(x)).join("\n")}</div>

        <div class="copy-block-title">🎯 उद्देश्य (Objective / Aim):</div>
        <div class="copy-text">${esc(pr.aim)}</div>

        ${pr.sections.map(sec => `
          <div class="copy-block-title">${esc(sec.head)}:</div>
          <div class="qa-a" style="white-space:pre-line;">${esc(sec.body)}</div>
        `).join("")}

        <div class="copy-block-title">📚 संदर्भ ग्रंथ (Bibliography):</div>
        <div class="copy-text">${esc(pr.bibliography)}</div>
      </div>

      ${figHtml}

      <div class="card mt-12" style="border-color:rgba(245,158,11,0.5);">
        <div class="card-title" style="color:#fcd34d;">🎤 इस प्रोजेक्ट के प्रमुख मौखिक (Viva-Voce) प्रश्न-उत्तर</div>
        <div class="mt-12">
          ${pr.viva.map((v, i) => `
            <div class="qa-item">
              <div class="qa-q">${esc(v.q)}</div>
              <button type="button" class="btn" style="margin-top:6px;" onclick="document.getElementById('pvAns_${pr.id}_${i}').classList.toggle('hidden-ans')">👁️ उत्तर देखें / छिपाएं</button>
              <div id="pvAns_${pr.id}_${i}" class="qa-a hidden-ans" style="margin-top:8px;">${esc(v.a)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  // 3. Safely upgrade viewPracticalHub (adds Cover Page in Geography 'front' tab + full 4-subject projects in 'projects' tab)
  const origViewPracticalHub = (typeof window.viewPracticalHub === "function") ? window.viewPracticalHub : null;
  if (origViewPracticalHub) {
    window.viewPracticalHub = function () {
      let htmlOut = origViewPracticalHub();
      if (practicalHubTab === "front") {
        const coverHtml = renderFrontCoverPageHTML(
          "प्रयोगात्मक भूगोल अभिलेख पुस्तिका (30 अंक)",
          "प्रयोगात्मक भूगोल (खण्ड 'स') — 10 प्रयोग, मानचित्र एवं क्षेत्रीय सर्वेक्षण प्रतिवेदन (जिला मंडला)"
        );
        htmlOut = htmlOut.replace('<div class="cert-box">', coverHtml + '<div class="cert-box">');
      } else if (practicalHubTab === "projects") {
        // Replace the old compact projects section after the tabs with our full Copy-Ready 4-Subject Project Engine
        const marker = '📁 MP Board कक्षा 12वीं कला संकाय के अन्य 4 विषयों';
        const idx = htmlOut.indexOf(marker);
        if (idx !== -1) {
          const divStart = htmlOut.lastIndexOf('<div class="mb-12"', idx);
          if (divStart !== -1) {
            htmlOut = htmlOut.slice(0, divStart) + renderFullProjectsTabHTML();
          }
        }
      }
      return htmlOut;
    };
  }

  // 4. Add direct 1-tap "संपूर्ण 20-अंक प्रोजेक्ट फाइल खोलें" button inside Other 4 Subjects (History, Pol Sci, Hindi, English)
  const origViewOtherSubjectChapters = (typeof window.viewOtherSubjectChapters === "function") ? window.viewOtherSubjectChapters : null;
  if (origViewOtherSubjectChapters) {
    window.viewOtherSubjectChapters = function (subId) {
      let out = origViewOtherSubjectChapters(subId);
      if (FULL_ARTS_PROJECTS[subId]) {
        const jumpBanner = `
          <div class="card mb-12" style="border:1.5px solid rgba(16,185,129,0.7);background:linear-gradient(135deg,#07241e,#0e1b33);">
            <div class="flex-between">
              <div>
                <span class="badge badge-green">📁 संपूर्ण 20-अंक प्रोजेक्ट फाइल (शुरू से अंत तक तैयार)</span>
                <div class="card-title mt-12" style="color:#6ee7b7;">मुखपृष्ठ, प्रमाण-पत्र, अनुक्रमणिका, 2 पूरे प्रोजेक्ट, नक्शे व वाइवा प्रश्न</div>
              </div>
              <button type="button" class="btn btn-green" onclick="openSubjectFullProjectFromChapter('${subId}')">📂 पूरी प्रोजेक्ट फाइल खोलें ➜</button>
            </div>
          </div>
        `;
        out = jumpBanner + out;
      }
      return out;
    };
  }

  // 5. BUG FIX: Restore 4-Digit Student PIN App Lock & Privacy Hide Personal toggle inside viewProfile()!
  const origViewProfile = (typeof window.viewProfile === "function") ? window.viewProfile : null;
  if (origViewProfile) {
    window.viewProfile = function () {
      const baseHtml = origViewProfile();
      const hidden = (typeof isPersonalHidden === "function") ? isPersonalHidden() : false;
      const lockEnabled = !!(state && state.appLock && state.appLock.enabled);
      const securityCards = `
        <div class="card mb-12" style="border-color:rgba(167,139,250,0.55);">
          <div class="flex-between">
            <div>
              <div class="card-title" style="color:#ddd6fe;">🙈 पता / लोकेशन / नंबर छुपाने की सेटिंग</div>
              <div class="card-desc">आप चाहें तो 1 टैप में स्क्रीन पर अपना पता और मोबाइल नंबर छुपा या दिखा सकते हैं।</div>
            </div>
            <button type="button" class="btn ${hidden ? 'btn-amber' : 'btn-green'}" onclick="togglePrivacyHidePersonal()">
              ${hidden ? '🙈 अभी छिपा है (दिखाएँ)' : '👁️ अभी दिख रहा है (छुपाएँ)'}
            </button>
          </div>
        </div>

        <div class="card mb-12" style="border-color:rgba(56,189,248,0.5);">
          <div class="flex-between mb-12">
            <div>
              <div class="card-title" style="color:#7dd3fc;">🔐 वैकल्पिक 4-अंक विद्यार्थी ऐप लॉक (PIN Lock)</div>
              <div class="card-desc">अपनी मर्ज़ी से 4 अंकों का पिन लॉक चालू या बंद करें।</div>
            </div>
            <span class="badge ${lockEnabled ? 'badge-green' : 'badge-amber'}">${lockEnabled ? '🔒 अभी चालू है' : '🔓 अभी बंद है'}</span>
          </div>
          <div class="flex-row">
            <input type="password" inputmode="numeric" maxlength="4" id="newPinInp" class="input-field" style="max-width:190px;letter-spacing:4px;font-weight:800;" placeholder="नया 4 अंक PIN">
            <button type="button" class="btn btn-green" onclick="enableStudentAppLock()">🔒 PIN सेट व चालू करें</button>
            ${lockEnabled ? `<button type="button" class="btn btn-danger" onclick="disableStudentAppLock()">🔓 ऐप लॉक बंद करें</button><button type="button" class="btn btn-primary" onclick="lockAppNow()">🔐 अभी लॉक करें</button>` : ""}
          </div>
          <div id="pinSetMsg" style="font-size:12.5px;color:#6ee7b7;margin-top:8px;font-weight:700;"></div>
        </div>
      `;
      return baseHtml + securityCards;
    };
  }
})();
