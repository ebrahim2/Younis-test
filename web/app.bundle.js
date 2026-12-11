'use strict';
/* يونس راديو v9.3 — الحزمة المدمجة السريعة (12 وحدة برمجية في ملف واحد) */

/* ===== MODULE: stations.js ===== */
// يونس راديو — بيانات القنوات والسور (الإصدار v8.0)
// تم ضغط قوائم السور الكاملة (1-114) لتقليل حجم الملف وتسريع التحميل

const ALL_SURAH_NUMS = Array.from({ length: 114 }, (_, i) => i + 1);

const SURAH_NAMES = ["الفاتحة", "البقرة", "آل عمران", "النساء", "المائدة", "الأنعام", "الأعراف", "الأنفال", "التوبة", "يونس", "هود", "يوسف", "الرعد", "إبراهيم", "الحجر", "النحل", "الإسراء", "الكهف", "مريم", "طه", "الأنبياء", "الحج", "المؤمنون", "النور", "الفرقان", "الشعراء", "النمل", "القصص", "العنكبوت", "الروم", "لقمان", "السجدة", "الأحزاب", "سبأ", "فاطر", "يس", "الصافات", "ص", "الزمر", "غافر", "فصلت", "الشورى", "الزخرف", "الدخان", "الجاثية", "الأحقاف", "محمد", "الفتح", "الحجرات", "ق", "الذاريات", "الطور", "النجم", "القمر", "الرحمن", "الواقعة", "الحديد", "المجادلة", "الحشر", "الممتحنة", "الصف", "الجمعة", "المنافقون", "التغابن", "الطلاق", "التحريم", "الملك", "القلم", "الحاقة", "المعارج", "نوح", "الجن", "المزمل", "المدثر", "القيامة", "الإنسان", "المرسلات", "النبأ", "النازعات", "عبس", "التكوير", "الانفطار", "المطففين", "الانشقاق", "البروج", "الطارق", "الأعلى", "الغاشية", "الفجر", "البلد", "الشمس", "الليل", "الضحى", "الشرح", "التين", "العلق", "القدر", "البينة", "الزلزلة", "العاديات", "القارعة", "التكاثر", "العصر", "الهمزة", "الفيل", "قريش", "الماعون", "الكوثر", "الكافرون", "النصر", "المسد", "الإخلاص", "الفلق", "الناس"];

const RAW_BUILTIN_STATIONS = [{"id":"cairo","name":"إذاعة القرآن الكريم من القاهرة","url":"https://stream.radiojar.com/8s5u5tpdtwzuv","group":"إذاعات القرآن الكريم","subtag":"بث مباشر 24 ساعة"},{"id":"saudi","name":"إذاعة القرآن الكريم من السعودية","url":"https://stream.radiojar.com/0tpy1h0kxtzuv","group":"إذاعات القرآن الكريم","subtag":"بث مباشر 24 ساعة"},{"id":"nogoum-fm","name":"نجوم إف إم 100.6 (مصر)","url":"https://audio.nrpstream.com/listen/nogoumfm/radio.mp3","group":"أغاني وترفيه","subtag":"مصر • بوب وترفيه","searchHint":"nogoum"},{"id":"nile-fm","name":"نايل إف إم 104.2 (مصر)","url":"https://audio.nrpstream.com/listen/nile_fm/radio.mp3","group":"أغاني وترفيه","subtag":"مصر • أغاني غربي وترفيه","searchHint":"nile fm"},{"id":"radio-9090","name":"الراديو 9090 (مصر)","url":"https://9090streaming.mobtada.com/9090FMEGYPT","group":"أغاني وترفيه","subtag":"مصر • منوعات وأغاني","searchHint":"9090"},{"id":"mega-fm","name":"ميجا إف إم 92.7 (مصر)","url":"https://nebula.shoutca.st/proxy/megafm?mp=/stream","group":"أغاني وترفيه","subtag":"مصر • أغاني وبرامج","searchHint":"mega fm"},{"id":"nagham-fm","name":"نغم إف إم 105.3 (مصر)","url":"https://ahmsamir.radioca.st/stream","group":"أغاني وترفيه","subtag":"مصر • طرب وأغاني","searchHint":"nagham"},{"id":"sha3by-fm","name":"شعبي إف إم 95.0 (مصر)","url":"https://radio95.radioca.st/stream/1/","group":"أغاني وترفيه","subtag":"مصر • أغاني شعبية","searchHint":"sha3by"},{"id":"umm-kulthum","name":"إذاعة أم كلثوم (طرب أصيل)","url":"https://stream.radiojar.com/4wqre23fytzuv","group":"أغاني وترفيه","subtag":"طرب كلاسيكي 24 ساعة","searchHint":"umm kulthum"},{"id":"rotana-fm","name":"روتانا إف إم (السعودية)","url":"https://curiosity.shoutca.st/proxy/rotanafm?mp=/stream","group":"أغاني وترفيه","subtag":"السعودية • أغاني خليجية وعربية","searchHint":"rotana fm"},{"id":"mbc-fm","name":"إم بي سي إف إم (MBC FM)","url":"https://mbcfm-riyadh-prod-dub.shahid.net/out/v1/69c8a03f507d422f99cf5c07291c9e3a/index.m3u8","group":"أغاني وترفيه","subtag":"السعودية • طرب وبرامج","searchHint":"mbc fm"},{"id":"panorama-fm","name":"بانوراما إف إم (Panorama FM)","url":"https://shls-panoramafm-prod-dub.shahid.net/out/v1/66262e420d824475aaae794dc2d69f14/index.m3u8","group":"أغاني وترفيه","subtag":"السعودية • أغاني عربية حديثة","searchHint":"panorama fm"},{"id":"mix-fm-ksa","name":"مكس إف إم السعودية (Mix FM)","url":"https://s2.voscast.com:11377/live.mp3","group":"أغاني وترفيه","subtag":"السعودية • منوعات وموسيقى","searchHint":"mix fm"},{"id":"radio-masr","name":"راديو مصر 88.7","url":"https://live.radiomasr.net/RADIOMASR","group":"أخبار ومنوعات","subtag":"مصر • أخبار وبرامج حوارية","searchHint":"radio masr"},{"id":"bbc-arabic","name":"بي بي سي عربي (BBC Arabic)","url":"https://stream.live.vc.bbcmedia.co.uk/bbc_arabic_radio","group":"أخبار ومنوعات","subtag":"أخبار دولية وتحليلات","searchHint":"bbc arabic"},{"id":"monte-carlo","name":"مونت كارلو الدولية (MCD)","url":"https://montecarlodoualiya128k.ice.infomaniak.ch/mc-doualiya.mp3","group":"أخبار ومنوعات","subtag":"أخبار وثقافة وموسيقى","searchHint":"monte carlo"},{"id":"skynews-arabia","name":"سكاي نيوز عربية","url":"https://radio.skynewsarabia.com/stream/radio/skynewsarabia","group":"أخبار ومنوعات","subtag":"أخبار عاجلة واقتصاد","searchHint":"sky news arabia"},{"id":"aljazeera-audio","name":"الجزيرة — البث الصوتي المباشر","url":"https://live-hls-audio-web-aja.getaj.net/VOICE-AJA/index.m3u8","group":"أخبار ومنوعات","subtag":"أخبار وبرامج مباشرة","searchHint":"aljazeera"},{"id":"al-arabiya-fm","name":"العربية إف إم (Al Arabiya FM)","url":"https://fm.alarabiya.net/fm/alarabiya_fm_128k.mp3","group":"أخبار ومنوعات","subtag":"أخبار وتقارير على مدار الساعة","searchHint":"alarabiya"},{"id":"sawt-el-arab","name":"إذاعة البرنامج العام (مصر)","url":"https://icecast.ertu.org/albarnamig.mp3","group":"أخبار ومنوعات","subtag":"مصر • برامج عامة وثقافة","searchHint":"general program"},{"id":"ibrahim-alakdar","name":"إبراهيم الأخضر","url":"https://backup.qurango.net/radio/ibrahim_alakdar","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ibrahim-akhdar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ibrahim-aldosari","name":"ابراهيم الدوسري","url":"https://backup.qurango.net/radio/ibrahim_aldosari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ibrahim-dosari/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"shaik-abu-bakr-al-shatri","name":"شيخ أبو بكر الشاطري","url":"https://backup.qurango.net/radio/shaik_abu_bakr_al_shatri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abubakr-shatri/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-alhawashi","name":"أحمد الحواشي","url":"https://backup.qurango.net/radio/ahmad_alhawashi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-hawashi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmed-altrabulsi","name":"أحمد الطرابلسي","url":"https://backup.qurango.net/radio/ahmed_altrabulsi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-alajmy","name":"أحمد العجمي","url":"https://backup.qurango.net/radio/ahmad_alajmy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-ajmi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-khader-altarabulsi","name":"أحمد خضر الطرابلسي","url":"https://backup.qurango.net/radio/ahmad_khader_altarabulsi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-tarabulsi/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-shaheen","name":"أحمد خليل شاهين","url":"https://backup.qurango.net/radio/ahmad_shaheen","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-shaheen/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-deban","name":"أحمد ديبان","url":"https://backup.qurango.net/radio/ahmad_deban","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-deeban/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-saber","name":"أحمد صابر","url":"https://backup.qurango.net/radio/ahmad_saber","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-saber/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-binhameed","name":"أحمد طالب بن حميد","url":"https://backup.qurango.net/radio/a_binhameed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-humaid/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,2,3,4,5,6,7,8,10,11,12,13,15,18,19,20,21,22,25,26,27,28,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"ahmed-amer","name":"أحمد عامر","url":"https://backup.qurango.net/radio/ahmed_amer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-amer/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ahmad-nauina","name":"أحمد نعينع","url":"https://backup.qurango.net/radio/ahmad_nauina","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ahmad-naina/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"idrees-abkr","name":"إدريس أبكر","url":"https://backup.qurango.net/radio/idrees_abkr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/idrees-abkar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sneineh","name":"محمد أبوسنينة","url":"https://backup.qurango.net/radio/sneineh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abusnaina/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"akram-alalaqmi","name":"أكرم العلاقمي","url":"https://backup.qurango.net/radio/akram_alalaqmi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/akram-alaqmi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"addokali-mohammad-alalim","name":"الدوكالي محمد العالم","url":"https://backup.qurango.net/radio/addokali_mohammad_alalim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/dokali-alim/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"alzain-mohammad-ahmad","name":"الزين محمد أحمد","url":"https://backup.qurango.net/radio/alzain_mohammad_ahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/zain-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"aloyoon-alkoshi","name":"العيون الكوشي","url":"https://backup.qurango.net/radio/aloyoon_alkoshi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/laayoun-kouchi/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"alfateh-alzubair","name":"الفاتح محمد الزبير","url":"https://backup.qurango.net/radio/alfateh_alzubair","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/fateh-zubair/r1/","rewaya":"الدوري عن أبي عمرو - مرتل","list":"all"}},{"id":"alqaria-yassen","name":"القارئ ياسين","url":"https://backup.qurango.net/radio/alqaria_yassen","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yassen-jazairi/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"bader","name":"بدر التركي","url":"https://backup.qurango.net/radio/bader","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/badr-turki/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"bandar-balilah","name":"بندر بليلة","url":"https://backup.qurango.net/radio/bandar_balilah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/bandar-baleela/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"tawfeeq-assayegh","name":"توفيق الصايغ","url":"https://backup.qurango.net/radio/tawfeeq_assayegh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/tawfeeq-sayegh/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"jamal-shaker-abdullah","name":"جمال شاكر عبدالله","url":"https://backup.qurango.net/radio/jamal_shaker_abdullah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/jamal-abdullah/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"jamaan-alosaimi","name":"جمعان العصيمي","url":"https://backup.qurango.net/radio/jamaan_alosaimi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/jamaan-osaimi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"hatem-fareed-alwaer","name":"حاتم فريد الواعر","url":"https://backup.qurango.net/radio/hatem_fareed_alwaer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hatem-waer/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-aljileel","name":"خالد الجليل","url":"https://backup.qurango.net/radio/khalid_aljileel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-jalil/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khaled-alqahtani","name":"خالد القحطاني","url":"https://backup.qurango.net/radio/khaled_alqahtani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-qahtani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-almohana","name":"خالد المهنا","url":"https://backup.qurango.net/radio/khalid_almohana","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-mohanna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalid-abdulkafi","name":"خالد عبدالكافي","url":"https://backup.qurango.net/radio/khalid_abdulkafi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalid-abdulkafi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"khalifa-altunaiji","name":"خليفة الطنيجي","url":"https://backup.qurango.net/radio/khalifa_altunaiji","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/khalifa-tunaiji/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"zaki-daghistani","name":"زكي داغستاني","url":"https://backup.qurango.net/radio/zaki_daghistani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/zaki-daghistani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saad-alghamdi","name":"سعد الغامدي","url":"https://backup.qurango.net/radio/saad_alghamdi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saad-ghamdi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saud-alshuraim","name":"سعود الشريم","url":"https://backup.qurango.net/radio/saud_alshuraim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saud-shuraim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sahl-yassin","name":"سهل ياسين","url":"https://backup.qurango.net/radio/sahl_yassin","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/sahl-yassin/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"sayeed-ramadan","name":"سيد رمضان","url":"https://backup.qurango.net/radio/sayeed_ramadan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/sayed-ramadan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"shirazad-taher","name":"شيرزاد عبدالرحمن طاهر","url":"https://backup.qurango.net/radio/shirazad_taher","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/shirzad-taher/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saber-abdulhakm","name":"صابر عبدالحكم","url":"https://backup.qurango.net/radio/saber_abdulhakm","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saber-abdulhakam/r2/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"saleh-alhabdan","name":"صالح الهبدان","url":"https://backup.qurango.net/radio/saleh_alhabdan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/saleh-habdan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"salah-albudair","name":"صلاح البدير","url":"https://backup.qurango.net/radio/salah_albudair","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-budair/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"salah-alhashim","name":"صلاح الهاشم","url":"https://backup.qurango.net/radio/salah_alhashim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-hashim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"slaah-bukhatir","name":"صلاح بو خاطر","url":"https://backup.qurango.net/radio/slaah_bukhatir","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/salah-bukhatir/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"tareq-abdulgani-daawob","name":"طارق عبدالغني دعوب","url":"https://backup.qurango.net/radio/tareq_abdulgani_daawob","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/tareq-daawob/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"adel-alkhalbany","name":"عادل الكلباني","url":"https://backup.qurango.net/radio/adel_alkhalbany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/adel-kalbani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"adel-ryyan","name":"عادل ريان","url":"https://backup.qurango.net/radio/adel_ryyan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/adel-rayyan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdelbari-altoubayti","name":"عبدالبارئ الثبيتي","url":"https://backup.qurango.net/radio/abdelbari_altoubayti","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbari-thubaiti/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulbari-mohammad","name":"عبدالبارئ محمد","url":"https://backup.qurango.net/radio/abdulbari_mohammad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbari-muhammad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulbasit-abdulsamad-mojawwad","name":"عبدالباسط عبدالصمد (مجود)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"abdulbasit-abdulsamad-warsh","name":"عبدالباسط عبدالصمد (ورش عن نافع)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad_warsh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية ورش عن نافع"},{"id":"abdulbasit-abdulsamad","name":"عبدالباسط عبدالصمد (مرتل)","url":"https://backup.qurango.net/radio/abdulbasit_abdulsamad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulbasit-abdulsamad/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrahman-alsudaes","name":"عبدالرحمن السديس","url":"https://backup.qurango.net/radio/abdulrahman_alsudaes","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-sudais/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-alshahhat","name":"عبدالرحمن الشحات","url":"https://backup.qurango.net/radio/a_alshahhat","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-shahat/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrahman-almajed","name":"عبدالرحمن الماجد","url":"https://backup.qurango.net/radio/abdulrahman_almajed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrahman-majed/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulrasheed-soufi-khalaf","name":"عبدالرشيد صوفي (خلف عن حمزة)","url":"https://backup.qurango.net/radio/abdulrasheed_soufi_khalaf","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية خلف عن حمزة"},{"id":"abdulrasheed-soufi-assosi","name":"عبدالرشيد صوفي (السوسي عن أبي عمرو)","url":"https://backup.qurango.net/radio/abdulrasheed_soufi_assosi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulrasheed-sufi/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية السوسي"},{"id":"abdul-aziz-alahmad","name":"عبدالعزيز الأحمد","url":"https://backup.qurango.net/radio/abdul_aziz_alahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulaziz-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"a-sheim","name":"عبدالعزيز سحيم","url":"https://backup.qurango.net/radio/a_sheim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdelaziz-sheim/r1/","rewaya":"ورش عن نافع - مرتل","list":[1,18,19,31,49,50,51,55,56,66,67,72,75,87,89,112]}},{"id":"buajan","name":"عبدالله البعيجان","url":"https://backup.qurango.net/radio/buajan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-buaijan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-alkhalaf","name":"عبدالله الخلف","url":"https://backup.qurango.net/radio/abdullah_alkhalaf","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-khalaf/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-alkandari","name":"عبدالله الكندري","url":"https://backup.qurango.net/radio/abdullah_alkandari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-kandari/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-almattrod","name":"عبدالله المطرود","url":"https://backup.qurango.net/radio/abdullah_almattrod","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-matrood/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-almousa","name":"عبدالله الموسى","url":"https://backup.qurango.net/radio/abdullah_almousa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-mousa/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-basfer","name":"عبدالله بصفر","url":"https://backup.qurango.net/radio/abdullah_basfer","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-basfar/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-khayyat","name":"عبدالله خياط","url":"https://backup.qurango.net/radio/abdullah_khayyat","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-khayyat/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdullah-aljohany","name":"عبدالله عواد الجهني","url":"https://backup.qurango.net/radio/abdullah_aljohany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdullah-juhani/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsin-alharthy","name":"عبدالمحسن الحارثي","url":"https://backup.qurango.net/radio/abdulmohsin_alharthy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-harthi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsin-alobaikan","name":"عبدالمحسن العبيكان","url":"https://backup.qurango.net/radio/abdulmohsin_alobaikan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-obaikan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulmohsen-alqasim","name":"عبدالمحسن القاسم","url":"https://backup.qurango.net/radio/abdulmohsen_alqasim","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulmohsen-qasim/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulhadi-kanakeri","name":"عبدالهادي أحمد كناكري","url":"https://backup.qurango.net/radio/abdulhadi_kanakeri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulhadi-kanakeri/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"abdulwadood-haneef","name":"عبدالودود حنيف","url":"https://backup.qurango.net/radio/abdulwadood_haneef","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/abdulwadood-haneef/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-alhuthaifi-qalon","name":"علي الحذيفي (قالون عن نافع)","url":"https://backup.qurango.net/radio/ali_alhuthaifi_qalon","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية قالون عن نافع"},{"id":"ali-alhuthaifi","name":"علي بن عبدالرحمن الحذيفي","url":"https://backup.qurango.net/radio/ali_alhuthaifi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-hudhaifi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-jaber","name":"علي جابر","url":"https://backup.qurango.net/radio/ali_jaber","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-jaber/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ali-hajjaj-alsouasi","name":"علي حجاج السويسي","url":"https://backup.qurango.net/radio/ali_hajjaj_alsouasi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/ali-souissi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"emad-hafez","name":"عماد زهير حافظ","url":"https://backup.qurango.net/radio/emad_hafez","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/imad-hafez/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"omar-alqazabri","name":"عمر القزابري","url":"https://backup.qurango.net/radio/omar_alqazabri","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/omar-kazabri/r1/","rewaya":"ورش عن نافع - مرتل","list":"all"}},{"id":"fares-abbad","name":"فارس عباد","url":"https://backup.qurango.net/radio/fares_abbad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/fares-abbad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"majed-alzamel","name":"ماجد الزامل","url":"https://backup.qurango.net/radio/majed_alzamel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/majed-zamil/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"maher","name":"ماهر المعيقلي","url":"https://backup.qurango.net/radio/maher","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/maher-muaiqly/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"maher-shakhashero","name":"ماهر شخاشيرو","url":"https://backup.qurango.net/radio/maher_shakhashero","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/maher-shakhashiro/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"qeniwa","name":"محمد الأمين قنيوة","url":"https://backup.qurango.net/radio/qeniwa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-qeniwa/r1/","rewaya":"قالون عن نافع - مرتل","list":"all"}},{"id":"mohammad-altablaway","name":"محمد الطبلاوي","url":"https://backup.qurango.net/radio/mohammad_altablaway","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-tablawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-allohaidan","name":"محمد اللحيدان","url":"https://backup.qurango.net/radio/mohammed_allohaidan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-luhaidan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-ayyub","name":"محمد أيوب","url":"https://backup.qurango.net/radio/mohammed_ayyub","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"ayyoub2","name":"محمد أيوب - قراءة مميزة","url":"https://backup.qurango.net/radio/ayyoub2","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-ayyub/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-jibreel","name":"محمد جبريل","url":"https://backup.qurango.net/radio/mohammed_jibreel","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-jibreel/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-rashad-alshareef","name":"محمد رشاد الشريف","url":"https://backup.qurango.net/radio/mohammad_rashad_alshareef","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-shareef/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-saleh-alim-shah","name":"محمد صالح عالم شاه","url":"https://backup.qurango.net/radio/mohammad_saleh_alim_shah","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-shah/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-siddiq-alminshawi","name":"محمد صديق المنشاوي (مرتل)","url":"https://backup.qurango.net/radio/mohammed_siddiq_alminshawi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-siddiq-alminshawi-mojawwad","name":"محمد صديق المنشاوي (مجود)","url":"https://backup.qurango.net/radio/mohammed_siddiq_alminshawi_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mohammad-alabdullah-albizi","name":"محمد عبدالحكيم سعيد العبدالله (البزي)","url":"https://backup.qurango.net/radio/mohammad_alabdullah_albizi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdullah/r2/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mohammad-alabdullah-aldorai","name":"محمد عبدالحكيم سعيد العبدالله (الدوري)","url":"https://backup.qurango.net/radio/mohammad_alabdullah_aldorai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdullah/r2/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mohammad-abdullkarem","name":"محمد عبدالكريم (حفص)","url":"https://backup.qurango.net/radio/mohammad_abdullkarem","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammad-abdullkarem-alasbahani","name":"محمد عبدالكريم (الأصبهاني)","url":"https://backup.qurango.net/radio/mohammad_abdullkarem_alasbahani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-abdulkareem/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mohammed-osman-khan","name":"محمد عثمان خان","url":"https://backup.qurango.net/radio/mohammed_osman_khan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muhammad-khan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmood-al-rifai","name":"محمود الرفاعي","url":"https://backup.qurango.net/radio/mahmood_al_rifai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmood-alsheimy","name":"محمود الشيمي","url":"https://backup.qurango.net/radio/mahmood_alsheimy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-sheimy/r1/","rewaya":"الدوري عن الكسائي - مرتل","list":"all"}},{"id":"mahmoud-khalil-alhussary","name":"محمود خليل الحصري (مرتل)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmoud-khalil-alhussary-mojawwad","name":"محمود خليل الحصري (مجود)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mahmoud-khalil-alhussary-warsh","name":"محمود خليل الحصري (ورش عن نافع)","url":"https://backup.qurango.net/radio/mahmoud_khalil_alhussary_warsh","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-husary/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • رواية ورش عن نافع"},{"id":"mahmoud-ali--albanna","name":"محمود علي البنا (مرتل)","url":"https://backup.qurango.net/radio/mahmoud_ali__albanna","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-banna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mahmoud-ali--albanna-mojawwad","name":"محمود علي البنا (مجود)","url":"https://backup.qurango.net/radio/mahmoud_ali__albanna_mojawwad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mahmoud-banna/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"},"subtag":"بث مباشر • المصحف المجود"},{"id":"mishary-alafasi","name":"مشاري العفاسي","url":"https://backup.qurango.net/radio/mishary_alafasi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mishary-alafasy/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-ismail","name":"مصطفى إسماعيل","url":"https://backup.qurango.net/radio/mustafa_ismail","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-ismail/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-allahoni","name":"مصطفى اللاهوني","url":"https://backup.qurango.net/radio/mustafa_allahoni","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-lahouni/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mustafa-raad-alazawy","name":"مصطفى رعد العزاوي","url":"https://backup.qurango.net/radio/mustafa_raad_alazawy","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/mustafa-azzawi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"moeedh-alharthi","name":"معيض الحارثي","url":"https://backup.qurango.net/radio/moeedh_alharthi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/moeedh-harthi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-aldori-an-abi-amr","name":"مفتاح السلطني (الدوري عن أبي عمرو)","url":"https://backup.qurango.net/radio/muftah_alsaltany_aldori_an_abi_amr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-aldorai","name":"مفتاح السلطني (الدوري عن الكسائي)","url":"https://backup.qurango.net/radio/muftah_alsaltany_aldorai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany","name":"مفتاح السلطني (حفص)","url":"https://backup.qurango.net/radio/muftah_alsaltany","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"muftah-alsaltany-ibn-thakwan-an-ibn-","name":"مفتاح السلطني (ابن ذكوان)","url":"https://backup.qurango.net/radio/muftah_alsaltany_ibn_thakwan_an_ibn_amr","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/muftah-saltani/r3/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"mousa-bilal","name":"موسى بلال","url":"https://backup.qurango.net/radio/mousa_bilal","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/musa-bilal/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-alosfor","name":"ناصر العصفور","url":"https://backup.qurango.net/radio/nasser_alosfor","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-asfour/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-alqatami","name":"ناصر القطامي","url":"https://backup.qurango.net/radio/nasser_alqatami","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-qatami/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nasser-almajed","name":"ناصر الماجد","url":"https://backup.qurango.net/radio/nasser_almajed","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nasser-majed/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nabil-al-rifay","name":"نبيل الرفاعي","url":"https://backup.qurango.net/radio/nabil_al_rifay","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/nabil-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"neamah-alhassan","name":"نعمة الحسان","url":"https://backup.qurango.net/radio/neamah_alhassan","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/neama-hassan/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"nourin-siddig","name":"نورين محمد صديق","url":"https://backup.qurango.net/radio/nourin_siddig","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/noreen-siddiq/r1/","rewaya":"الدوري عن أبي عمرو - مرتل","list":"all"}},{"id":"hani-arrifai","name":"هاني الرفاعي","url":"https://backup.qurango.net/radio/hani_arrifai","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hani-rifai/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"hazza","name":"هزاع البلوشي","url":"https://backup.qurango.net/radio/hazza","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/hazza-balushi/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,6,8,12,13,14,15,17,18,19,20,21,22,25,29,30,31,32,34,35,36,37,38,39,40,41,42,43,44,45,46,47,49,50,51,52,53,54,55,56,57,61,63,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"hitham-aljadani","name":"هيثم الجدعاني","url":"https://backup.qurango.net/radio/hitham_aljadani","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/haitham-jadani/r1/","rewaya":"حفص عن عاصم - مرتل","list":[1,2,3,4,6,7,8,9,10,11,12,13,14,15,16,17,19,20,21,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,61,62,63,64,67,68,69,70,72,75,76,77,78,79,80,81,82,83,84,85,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114]}},{"id":"waleed-alnaehi","name":"وليد النائحي","url":"https://backup.qurango.net/radio/waleed_alnaehi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/waleed-naehi/r1/","rewaya":"قالون عن نافع من طريق أبي نشيط - مرتل","list":"all"}},{"id":"yasser-aldosari","name":"ياسر الدوسري","url":"https://backup.qurango.net/radio/yasser_aldosari","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-dosari/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yasser-alqurashi","name":"ياسر القرشي","url":"https://backup.qurango.net/radio/yasser_alqurashi","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-qurashi/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yasser-almazroyee","name":"ياسر المزروعي","url":"https://backup.qurango.net/radio/yasser_almazroyee","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yasser-mazrouei/r1/","rewaya":"قراءة يعقوب الحضرمي بروايتي رويس وروح - مرتل","list":"all"}},{"id":"yahya-hawwa","name":"يحيى حوا","url":"https://backup.qurango.net/radio/yahya_hawwa","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yahya-hawwa/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yousef-alshoaey","name":"يوسف الشويعي","url":"https://backup.qurango.net/radio/yousef_alshoaey","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yousef-shoaey/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"yousef-bin-noah-ahmad","name":"يوسف بن نوح أحمد","url":"https://backup.qurango.net/radio/yousef_bin_noah_ahmad","group":"القرّاء","surahs":{"server":"https://cdn.mp3quran.net/audio/yousef-ahmad/r1/","rewaya":"حفص عن عاصم - مرتل","list":"all"}},{"id":"athkar-sabah","name":"أذكار الصباح","url":"https://backup.qurango.net/radio/athkar_sabah","group":"الأذكار والرقية"},{"id":"athkar-masa","name":"أذكار المساء","url":"https://backup.qurango.net/radio/athkar_masa","group":"الأذكار والرقية"},{"id":"roqiah","name":"الرقية الشرعية","url":"https://backup.qurango.net/radio/roqiah","group":"الأذكار والرقية"},{"id":"sakeenah","name":"آيات السكينة","url":"https://backup.qurango.net/radio/sakeenah","group":"الأذكار والرقية"},{"id":"eid","name":"تكبيرات العيد","url":"https://backup.qurango.net/radio/eid","group":"الأذكار والرقية"},{"id":"fatwa","name":"الفتاوى العامة","url":"https://backup.qurango.net/radio/fatwa","group":"التفسير والسيرة والحديث"},{"id":"almukhtasar-fi-alsiyra","name":"المختصر في السيرة النبوية","url":"https://backup.qurango.net/radio/almukhtasar_fi_alsiyra","group":"التفسير والسيرة والحديث"},{"id":"mukhtasartafsir","name":"المختصر في تفسير القرآن الكريم","url":"https://backup.qurango.net/radio/mukhtasartafsir","group":"التفسير والسيرة والحديث"},{"id":"tafseer","name":"تفسير القران الكريم","url":"https://backup.qurango.net/radio/tafseer","group":"التفسير والسيرة والحديث"},{"id":"tabri","name":"تفسير القران الكريم-الخلاصة من تفسير الطبري","url":"https://backup.qurango.net/radio/tabri","group":"التفسير والسيرة والحديث"},{"id":"gareeb-quran","name":"تفسير غريب القرآن","url":"https://backup.qurango.net/radio/gareeb-quran","group":"التفسير والسيرة والحديث"},{"id":"fi-zilal-alsiyra","name":"في ظلال السيرة النبوية - 400 حلقة عن سيرة نبينا محمد صلى الله عليه وسلم","url":"https://backup.qurango.net/radio/fi_zilal_alsiyra","group":"التفسير والسيرة والحديث"},{"id":"alanbiya","name":"قصص الأنبياء","url":"https://backup.qurango.net/radio/alanbiya","group":"التفسير والسيرة والحديث"},{"id":"shmaeel","name":"الشمائل المحمدية","url":"https://backup.qurango.net/radio/shmaeel","group":"التفسير والسيرة والحديث"},{"id":"riyad","name":"رياض الصالحين","url":"https://backup.qurango.net/radio/riyad","group":"التفسير والسيرة والحديث"},{"id":"saheh-bokharee","name":"صحيح البخاري","url":"https://backup.qurango.net/radio/saheh-bokharee","group":"التفسير والسيرة والحديث"},{"id":"saheh-muslim","name":"صحيح مسلم","url":"https://backup.qurango.net/radio/saheh-muslim","group":"التفسير والسيرة والحديث"},{"id":"sahabah","name":"صور من حياة الصحابة والتابعين رضوان الله عليهم","url":"https://backup.qurango.net/radio/sahabah","group":"التفسير والسيرة والحديث"},{"id":"ramadan","name":"فضل شهر رمضان","url":"https://backup.qurango.net/radio/ramadan","group":"التفسير والسيرة والحديث"},{"id":"alaikhtiarat-alfiqhayh-bin-baz","name":"كتاب الاختيارات الفقهية في مسائل العبادات والمعاملات","url":"https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz","group":"التفسير والسيرة والحديث"},{"id":"mix","name":"العامة - متنوعة لمختلف القراء","url":"https://backup.qurango.net/radio/mix","group":"تلاوات متنوعة"},{"id":"salma","name":"تلاوات خاشعة","url":"https://backup.qurango.net/radio/salma","group":"تلاوات متنوعة"},{"id":"tarateel","name":"تراتيل قصيرة متميزة","url":"https://backup.qurango.net/radio/tarateel","group":"تلاوات متنوعة"},{"id":"albaqarah","name":"سورة البقرة - لعدد من القراء","url":"https://backup.qurango.net/radio/albaqarah","group":"تلاوات متنوعة"},{"id":"surah-al-mulk","name":"سورة الملك","url":"https://backup.qurango.net/radio/Surah_Al-Mulk","group":"تلاوات متنوعة"},{"id":"translation-quran-spanish-afs","name":"ترجمة معاني القرآن باللغة الأسبانية","url":"https://backup.qurango.net/radio/translation_quran_spanish_afs","group":"ترجمات المعاني"},{"id":"translation-quran-albanian","name":"ترجمة معاني القرآن باللغة الألبانية","url":"https://backup.qurango.net/radio/translation_quran_albanian","group":"ترجمات المعاني"},{"id":"translation-quran-german","name":"ترجمة معاني القرآن باللغة الألمانية","url":"https://backup.qurango.net/radio/translation_quran_german","group":"ترجمات المعاني"},{"id":"translation-quran-tamazight","name":"ترجمة معاني القرآن باللغة الأمازيغية","url":"https://backup.qurango.net/radio/translation_quran_tamazight","group":"ترجمات المعاني"},{"id":"translation-quran-english-basit","name":"ترجمة معاني القرآن بالإنجليزية (عبدالباسط)","url":"https://backup.qurango.net/radio/translation_quran_english_basit","group":"ترجمات المعاني"},{"id":"translation-quran-english-bsfr","name":"ترجمة معاني القرآن بالإنجليزية (بصفر)","url":"https://backup.qurango.net/radio/translation_quran_english_bsfr","group":"ترجمات المعاني"},{"id":"translation-quran-english-walk-basit","name":"ترجمة معاني القرآن باللغة الإنجليزية -ترجمة والك","url":"https://backup.qurango.net/radio/translation_quran_english_walk_basit","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-sds-shur","name":"ترجمة معاني القرآن بالأوردية (السديس والشريم)","url":"https://backup.qurango.net/radio/translation_quran_urdu_sds_shur","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-minsh","name":"ترجمة معاني القرآن بالأوردية (المنشاوي)","url":"https://backup.qurango.net/radio/translation_quran_urdu_minsh","group":"ترجمات المعاني"},{"id":"translation-quran-urdu-basit","name":"ترجمة معاني القرآن باللغة الأوردية - عبدالباسط عبدالصمد","url":"https://backup.qurango.net/radio/translation_quran_urdu_basit","group":"ترجمات المعاني"},{"id":"translation-quran-portuguese","name":"ترجمة معاني القرآن باللغة البرتغالية","url":"https://backup.qurango.net/radio/translation_quran_portuguese","group":"ترجمات المعاني"},{"id":"translation-quran-bosnia","name":"ترجمة معاني القرآن باللغة البوسنية","url":"https://backup.qurango.net/radio/translation_quran_bosnia","group":"ترجمات المعاني"},{"id":"translation-quran-turkish","name":"ترجمة معاني القرآن باللغة التركية","url":"https://backup.qurango.net/radio/translation_quran_turkish","group":"ترجمات المعاني"},{"id":"translation-quran-russia","name":"ترجمة معاني القرآن باللغة الروسية","url":"https://backup.qurango.net/radio/translation_quran_Russia","group":"ترجمات المعاني"},{"id":"translation-quran-chinese","name":"ترجمة معاني القرآن باللغة الصينية","url":"https://backup.qurango.net/radio/translation_quran_chinese","group":"ترجمات المعاني"},{"id":"translation-quran-farsi","name":"ترجمة معاني القرآن باللغة الفارسية","url":"https://backup.qurango.net/radio/translation_quran_farsi","group":"ترجمات المعاني"},{"id":"translation-quran-french","name":"ترجمة معاني القرآن باللغة الفرنسية","url":"https://backup.qurango.net/radio/translation_quran_french","group":"ترجمات المعاني"},{"id":"translation-quran-kurdish","name":"ترجمة معاني القرآن باللغة الكردية","url":"https://backup.qurango.net/radio/translation_quran_kurdish","group":"ترجمات المعاني"},{"id":"translation-quran-korean","name":"ترجمة معاني القرآن باللغة الكورية","url":"https://backup.qurango.net/radio/translation_quran_Korean","group":"ترجمات المعاني"},{"id":"translation-quran-hungarian","name":"ترجمة معاني القرآن باللغة المجرية","url":"https://backup.qurango.net/radio/translation_quran_hungarian","group":"ترجمات المعاني"},{"id":"translation-quran-hausa","name":"ترجمة معاني القرآن باللغة الهوسا","url":"https://backup.qurango.net/radio/Translation_Quran_Hausa","group":"ترجمات المعاني"},{"id":"translation-quran-greek","name":"ترجمة معاني القرآن باللغة اليونانية","url":"https://backup.qurango.net/radio/translation_quran_greek","group":"ترجمات المعاني"},{"id": "shaban-alsayyad", "name": "شعبان عبد العزيز الصياد (دولة التلاوة)", "url": "https://stream.radiojar.com/8s5u5tpdtwzuv", "group": "القرّاء", "sub": "دولة التلاوة المصرية • روائع المحافل", "surahs": {"server": "https://server11.mp3quran.net/shaban/", "rewaya": "حفص عن عاصم - دولة التلاوة", "list": "all"}},{"id": "kamel-albahtimi", "name": "كامل يوسف البهتيمي (دولة التلاوة)", "url": "https://backup.qurango.net/radio/mohammed_refaat", "group": "القرّاء", "sub": "دولة التلاوة المصرية • المصحف المجود", "surahs": {"server": "https://server11.mp3quran.net/kamel/", "rewaya": "حفص عن عاصم - مجود", "list": "all"}},{"id": "abdelnasser-harak", "name": "عبد الناصر حرك (دولة التلاوة)", "url": "https://stream.radiojar.com/8s5u5tpdtwzuv", "group": "القرّاء", "sub": "دولة التلاوة المصرية • تلاوات الفجر والمحافل", "surahs": {"server": "https://server12.mp3quran.net/harak/", "rewaya": "حفص عن عاصم - محافل", "list": "all"}},{"id": "ahmed-mohammed-ramadan", "name": "أحمد محمد رمضان (دولة التلاوة)", "url": "https://stream.radiojar.com/8s5u5tpdtwzuv", "group": "القرّاء", "sub": "دولة التلاوة المصرية • تلاوات إذاعية", "surahs": {"server": "https://server12.mp3quran.net/ramadan/", "rewaya": "حفص عن عاصم - إذاعي", "list": "all"}},{"id": "taha-alnomani", "name": "طه النعماني (دولة التلاوة)", "url": "https://backup.qurango.net/radio/mahmoud_ali__albanna_mojawwad", "group": "القرّاء", "sub": "دولة التلاوة المصرية • مرتل ومجود", "surahs": {"server": "https://server12.mp3quran.net/taha/", "rewaya": "حفص عن عاصم - مرتل ومجود", "list": "all"}},{"id": "alsayed-saeed", "name": "السيد سعيد (دولة التلاوة)", "url": "https://stream.radiojar.com/8s5u5tpdtwzuv", "group": "القرّاء", "sub": "دولة التلاوة المصرية • سلطان القراء وسورة يوسف", "surahs": {"server": "https://server12.mp3quran.net/s_saeed/", "rewaya": "حفص عن عاصم - محافل", "list": "all"}},{"id": "alsayed-metwally", "name": "السيد متولي عبد العال (دولة التلاوة)", "url": "https://backup.qurango.net/radio/mustafa_ismail", "group": "القرّاء", "sub": "دولة التلاوة المصرية • قمة التجويد", "surahs": {"server": "https://server12.mp3quran.net/s_metwally/", "rewaya": "حفص عن عاصم - مجود", "list": "all"}}];

const BUILTIN_STATIONS = RAW_BUILTIN_STATIONS.map(st => {
  if (st.surahs && st.surahs.list === 'all') {
    return { ...st, surahs: { ...st.surahs, list: ALL_SURAH_NUMS } };
  }
  return st;
});


// إحداثيات المدن لحساب اتجاه القبلة بدقة حتى بدون GPS
const CITY_COORDS = {
  'Abha|Saudi Arabia|4': { lat: 18.2164, lng: 42.5053, label: 'أبها' },
  'Khamis Mushait|Saudi Arabia|4': { lat: 18.3067, lng: 42.7294, label: 'خميس مشيط' },
  'Riyadh|Saudi Arabia|4': { lat: 24.7136, lng: 46.6753, label: 'الرياض' },
  'Jeddah|Saudi Arabia|4': { lat: 21.4858, lng: 39.1925, label: 'جدة' },
  'Makkah|Saudi Arabia|4': { lat: 21.3891, lng: 39.8579, label: 'مكة المكرمة' },
  'Madinah|Saudi Arabia|4': { lat: 24.5247, lng: 39.5692, label: 'المدينة المنورة' },
  'Dammam|Saudi Arabia|4': { lat: 26.4207, lng: 50.0888, label: 'الدمام' },
  'Cairo|Egypt|5': { lat: 30.0444, lng: 31.2357, label: 'القاهرة' },
  'Alexandria|Egypt|5': { lat: 31.2001, lng: 29.9187, label: 'الإسكندرية' },
  'Mansoura|Egypt|5': { lat: 31.0409, lng: 31.3785, label: 'المنصورة' },
  'Tanta|Egypt|5': { lat: 30.7865, lng: 31.0004, label: 'طنطا' },
  'Asyut|Egypt|5': { lat: 27.1783, lng: 31.1859, label: 'أسيوط' }
};

// أذكار الصباح والمساء والنوم المقروءة (تفاعلية بعدّاد)
const AZKAR_DATA = {
  morning: [
    { id: 'm1', title: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ', count: 1, note: 'من قالها حين يصبح أجير من الجن حتى يمسي' },
    { id: 'm2', title: 'المعوذات (الإخلاص والفلق والناس)', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ... • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... • قُلْ أَعُوذُ بِرَبِّ النَّاسِ...', count: 3, note: 'تكفيك من كل شيء (ثلاث مرات)' },
    { id: 'm3', title: 'أصبحنا وأصبح الملك لله', text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.', count: 1, note: 'رواه مسلم' },
    { id: 'm4', title: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.', count: 1, note: 'من قالها موقناً بها فمات من يومه دخل الجنة' },
    { id: 'm5', title: 'بسم الله الذي لا يضر', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.', count: 3, note: 'لم يضره شيء (ثلاث مرات)' },
    { id: 'm6', title: 'رضيت بالله رباً', text: 'رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا.', count: 3, note: 'حق على الله أن يرضيه يوم القيامة' },
    { id: 'm7', title: 'يا حي يا قيوم', text: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.', count: 1, note: 'حديث حسن' },
    { id: 'm8', title: 'سبحان الله وبحمده', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ.', count: 3, note: 'رواه مسلم' },
    { id: 'm9', title: 'الصلاة على النبي ﷺ', text: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ.', count: 10, note: 'أدركته شفاعتي يوم القيامة' }
  ],
  evening: [
    { id: 'e1', title: 'آية الكرسي', text: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ...', count: 1, note: 'من قالها حين يمسي أجير من الجن حتى يصبح' },
    { id: 'e2', title: 'المعوذات (الإخلاص والفلق والناس)', text: 'قُلْ هُوَ اللَّهُ أَحَدٌ... • قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ... • قُلْ أَعُوذُ بِرَبِّ النَّاسِ...', count: 3, note: 'تكفيك من كل شيء (ثلاث مرات)' },
    { id: 'e3', title: 'أمسينا وأمسى الملك لله', text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.', count: 1, note: 'رواه مسلم' },
    { id: 'e4', title: 'سيد الاستغفار', text: 'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ.', count: 1, note: 'من قالها موقناً بها فمات من ليلته دخل الجنة' },
    { id: 'e5', title: 'أعوذ بكلمات الله التامات', text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.', count: 3, note: 'تحفظ من كل شر ولدغة (ثلاث مرات)' },
    { id: 'e6', title: 'بسم الله الذي لا يضر', text: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.', count: 3, note: 'لم يضره شيء حتى يصبح' },
    { id: 'e7', title: 'اللهم إني أسألك العفو والعافية', text: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي.', count: 1, note: 'رواه أبو داود وابن ماجه' },
    { id: 'e8', title: 'سبحان الله وبحمده', text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.', count: 33, note: 'غُفرت خطاياه وإن كانت مثل زبد البحر' }
  ],
  sleep: [
    { id: 's1', title: 'باسمك اللهم أموت وأحيا', text: 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا.', count: 1, note: 'رواه البخاري' },
    { id: 's2', title: 'خواتيم سورة البقرة', text: 'آمَنَ الرَّسُولُ بِمَا أُنزِلَ إِلَيْهِ مِن رَّبِّهِ وَالْمُؤْمِنُونَ ۚ كُلٌّ آمَنَ بِاللَّهِ وَمَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ...', count: 1, note: 'من قرأهما في ليلة كفتاه' },
    { id: 's3', title: 'التسبيح قبل النوم', text: 'سُبْحَانَ اللَّهِ (33) • الْحَمْدُ لِلَّهِ (33) • اللَّهُ أَكْبَرُ (34).', count: 33, note: 'خير من خادم (وصية النبي ﷺ لفاطمة)' },
    { id: 's4', title: 'اللهم قني عذابك', text: 'اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ.', count: 3, note: 'يُقال ثلاث مرات عند النوم' },
    { id: 's5', title: 'الحمد لله الذي أطعمنا وسقانا', text: 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ.', count: 1, note: 'رواه مسلم' }
  ],
  wakeup: [
    { id: 'w1', title: 'الحمد لله الذي أحيانا', text: 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ.', count: 1, note: 'رواه البخاري' },
    { id: 'w2', title: 'الحمد لله الذي عافاني في جسدي', text: 'الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ.', count: 1, note: 'رواه الترمذي' },
    { id: 'w3', title: 'ذكر الاستيقاظ ليلاً (مُستجاب الدعاء)', text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، الْحَمْدُ لِلَّهِ، وَسُبْحَانَ اللَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ، اللَّهُمَّ اغْفِرْ لِي.', count: 1, note: 'من قالها ثم دعا استُجيب له — رواه البخاري' },
    { id: 'w4', title: 'أواخر سورة آل عمران', text: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ...', count: 1, note: 'كان النبي ﷺ يقرؤها عند استيقاظه من الليل' }
  ]
};

// باقة بودكاست عربية منتقاة (RSS + بحث iTunes المباشر + حلقات سيرة وتلاوات جاهزة)
const CURATED_PODCASTS = [
  { id: 'pod-fnjan', name: 'بودكاست فنجان (ثمانية)', category: 'ثقافة وحوار', rss: 'https://feeds.transistor.fm/fnjan', itunesQuery: 'فنجان ثمانية', desc: 'حوارات معمّقة حول الثقافة والأعمال والمجتمع' },
  { id: 'pod-socrates', name: 'بودكاست سقراط (ثمانية)', category: 'اقتصاد وإدارة', rss: 'https://feeds.transistor.fm/socrates', itunesQuery: 'سقراط ثمانية', desc: 'لقاءات مع قادة التحول وصنّاع القرار' },
  { id: 'pod-waai', name: 'بودكاست وعي', category: 'ديني وتربوي', rss: 'https://anchor.fm/s/132c96c0/podcast/rss', itunesQuery: 'بودكاست وعي', desc: 'تزكية النفس والوعي الإسلامي المعاصر' },
  { id: 'pod-bdoon', name: 'بودكاست بدون ورق', category: 'حوارات ومعرفة', rss: 'https://anchor.fm/s/405875f8/podcast/rss', itunesQuery: 'بدون ورق', desc: 'حوارات فكرية وعلمية وتاريخية طويلة' },
  { id: 'pod-fajr', name: 'بودكاست الفجر (ثمانية)', category: 'أخبار يومية', rss: 'https://feeds.transistor.fm/alfajr', itunesQuery: 'الفجر ثمانية', desc: 'ملخص أخبار اليوم في دقائق كل صباح' },
  { id: 'pod-ehki', name: 'بودكاست أسمار / تاريخ', category: 'تاريخ ومعرفة', rss: 'https://feeds.transistor.fm/asmar', itunesQuery: 'بودكاست تاريخ عربي', desc: 'قصص تاريخية وثقافية عربية شيّقة' },
  { id: 'pod-seerah-direct', name: 'سلسلة سور وتلاوات مختارة (تشغيل فوري)', category: 'تشغيل فوري بدون بروكسي', isDirectCatalog: true, desc: 'حلقات وسور كاملة تعمل مباشرة من الخادم السريع دون الحاجة لأي وسيط RSS', episodes: [
    { id: 'dir-ep-1', title: 'سورة الكهف كاملة — ماهر المعيقلي', audioUrl: 'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/018.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-2', title: 'سورة البقرة كاملة — مشاري العفاسي', audioUrl: 'https://cdn.mp3quran.net/audio/mishary-alafasy/r1/002.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-3', title: 'سورة يس كاملة — ياسر الدوسري', audioUrl: 'https://cdn.mp3quran.net/audio/yasser-dosari/r1/036.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-4', title: 'سورة الرحمن — محمد صديق المنشاوي', audioUrl: 'https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/055.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-5', title: 'سورة الملك — سعد الغامدي', audioUrl: 'https://cdn.mp3quran.net/audio/saad-ghamdi/r1/067.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-6', title: 'سورة يوسف — خالد الجليل', audioUrl: 'https://cdn.mp3quran.net/audio/khalid-jalil/r1/012.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-7', title: 'سورة مريم — إدريس أبكر', audioUrl: 'https://cdn.mp3quran.net/audio/idrees-abkar/r1/019.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' },
    { id: 'dir-ep-8', title: 'سورة الواقعة — محمود خليل الحصري', audioUrl: 'https://cdn.mp3quran.net/audio/mahmoud-husary/r1/056.mp3', pubDate: 'تشغيل مباشر', podcastName: 'تلاوات مختارة' }
  ] }
];

// باقة الأذكار والأدعية والآيات القرآنية الدورية (105 آية ودعاء وذِكر — v8.0)
const SPIRITUAL_REMINDERS = [
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الرعد • 28",
    "text": "﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الشرح • 5-6",
    "text": "﴿ فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الطلاق • 2-3",
    "text": "﴿ وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الزمر • 53",
    "text": "﴿ قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ ۚ إِنَّ اللَّهَ يَغْفِرُ الذُّنُوبَ جَمِيعًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 152",
    "text": "﴿ فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 201",
    "text": "﴿ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة آل عمران • 173",
    "text": "﴿ حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 286",
    "text": "﴿ لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الضحى • 5",
    "text": "﴿ وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة غافر • 60",
    "text": "﴿ وَقَالَ رَبُّكُمُ ادْعُونِي أَسْتَجِبْ لَكُمْ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة طه • 25-26",
    "text": "﴿ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الأحزاب • 56",
    "text": "﴿ إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ ۚ يَا أَيُّهَا الَّذِينَ آمَنُوا صَلُّوا عَلَيْهِ وَسَلِّمُوا تَسْلِيمًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الحديد • 4",
    "text": "﴿ وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللَّهُ بِمَا تَعْمَلُونَ بَصِيرٌ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة طه • 114",
    "text": "﴿ وَقُل رَّبِّ زِدْنِي عِلْمًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة يس • 82",
    "text": "﴿ إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 186",
    "text": "﴿ وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة إبراهيم • 7",
    "text": "﴿ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الطلاق • 3",
    "text": "﴿ وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ ۚ إِنَّ اللَّهَ بَالِغُ أَمْرِهِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة يوسف • 86",
    "text": "﴿ إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة غافر • 44",
    "text": "﴿ وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ ۚ إِنَّ اللَّهَ بَصِيرٌ بِالْعِبَادِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة التوبة • 40",
    "text": "﴿ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الشعراء • 80",
    "text": "﴿ وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة آل عمران • 8",
    "text": "﴿ رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الفرقان • 74",
    "text": "﴿ رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة القصص • 24",
    "text": "﴿ رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة إبراهيم • 40",
    "text": "﴿ رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة هود • 88",
    "text": "﴿ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ ۚ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الأنبياء • 87",
    "text": "﴿ لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الكهف • 10",
    "text": "﴿ رَبَّنَا آتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة المؤمنون • 118",
    "text": "﴿ وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة نوح • 10-11",
    "text": "﴿ فَقُلْتُ اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا ۝ يُرْسِلِ السَّمَاءَ عَلَيْكُم مِّدْرَارًا ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة النجم • 39",
    "text": "﴿ وَأَن لَّيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَىٰ ۝ وَأَنَّ سَعْيَهُ سَوْفَ يُرَىٰ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة البقرة • 216",
    "text": "﴿ وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ ۗ وَاللَّهُ يَعْلَمُ وَأَنتُمْ لَا تَعْلَمُونَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة العنكبوت • 69",
    "text": "﴿ وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللَّهَ لَمَعَ الْمُحْسِنِينَ ﴾"
  },
  {
    "type": "quran",
    "icon": "📖",
    "tag": "آية قرآنية",
    "ref": "سورة الزلزلة • 7",
    "text": "﴿ فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ﴾"
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه الترمذي",
    "text": "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى دِينِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء نبوي",
    "ref": "رواه الترمذي",
    "text": "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الرزق",
    "ref": "رواه الترمذي",
    "text": "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء تفريج الهم",
    "ref": "رواه البخاري",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للوالدين",
    "ref": "سورة الإسراء • 24",
    "text": "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا — اللَّهُمَّ اغْفِرْ لِوَالِدَيَّ وَبَارِكْ فِي أَعْمَارِهِمْ وَارْحَمْ مَوْتَانَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الصباح",
    "ref": "رواه ابن ماجه",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء جامع",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ أَصْلِحْ لِي دِينِي الَّذِي هُوَ عِصْمَةُ أَمْرِي، وَأَصْلِحْ لِي دُنْيَايَ الَّتِي فِيهَا مَعَاشِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التيسير",
    "ref": "صحيح ابن حبان",
    "text": "اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا، وَأَنْتَ تَجْعَلُ الْحَزْنَ إِذَا شِئْتَ سَهْلًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الاستغاثة",
    "ref": "حديث حسن",
    "text": "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء العافية",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء حفظ النعمة",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الخير كله",
    "ref": "رواه ابن ماجه",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الجنة",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَمَا قَرَّبَ إِلَيْهَا مِنْ قَوْلٍ أَوْ عَمَلٍ، وَأَعُوذُ بِكَ مِنَ النَّارِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء القلب",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ مُصَرِّفَ الْقُلُوبِ صَرِّفْ قُلُوبَنَا عَلَى طَاعَتِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الشفاء",
    "ref": "رواه البخاري",
    "text": "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ، اشْفِ أَنْتَ الشَّافِي، لَا شِفَاءَ إِلَّا شِفَاؤُكَ، شِفَاءً لَا يُغَادِرُ سَقَمًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الكرب",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ لَا إِلَهَ إِلَّا أَنْتَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء المغفرة",
    "ref": "متفق عليه",
    "text": "اللَّهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا وَلَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء النور",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا، وَفِي بَصَرِي نُورًا، وَفِي سَمْعِي نُورًا، وَاجْعَلْ لِي نُورًا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التقوى",
    "ref": "رواه مسلم",
    "text": "اللَّهُمَّ آتِ نَفْسِي تَقْوَاهَا، وَزَكِّهَا أَنْتَ خَيْرُ مَنْ زَكَّاهَا، أَنْتَ وَلِيُّهَا وَمَوْلَاهَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الرضا",
    "ref": "رواه النسائي",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ، وَبَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ، وَلَذَّةَ النَّظَرِ إِلَى وَجْهِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء حسن الخاتمة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اجْعَلْ خَيْرَ عُمُرِي آخِرَهُ، وَخَيْرَ عَمَلِي خَوَاتِمَهُ، وَخَيْرَ أَيَّامِي يَوْمَ أَلْقَاكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء البركة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ بَارِكْ لَنَا فِي أَوْقَاتِنَا وَأَعْمَارِنَا وَأَرْزَاقِنَا وَأَهْلِينَا وَأَوْلَادِنَا."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الحفظ",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء القناعة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي، وَبَارِكْ لِي فِيهِ، وَاخْلُفْ عَلَيَّ كُلَّ غَائِبَةٍ لِي بِخَيْرٍ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء التوفيق",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اخْتَرْ لِي وَلَا تُخَيِّرْنِي، فَإِنَّ الْخِيَرَةَ فِيمَا اخْتَرْتَهُ لِي، وَارْضِنِي بِهِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الصبر",
    "ref": "سورة الأعراف • 126",
    "text": "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَتَوَفَّنَا مُسْلِمِينَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الأهل",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ أَلِّفْ بَيْنَ قُلُوبِنَا، وَأَصْلِحْ ذَاتَ بَيْنِنَا، وَاهْدِنَا سُبُلَ السَّلَامِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للعمل",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ التَّوْفِيقَ وَالسَّدَادَ وَالْإِخْلَاصَ فِي الْقَوْلِ وَالْعَمَلِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء السكينة",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ أَنْزِلِ السَّكِينَةَ وَالطُّمَأْنِينَةَ عَلَى قُلُوبِنَا، وَاشْرَحْ صُدُورَنَا بِذِكْرِكَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الفرج",
    "ref": "دعاء مأثور",
    "text": "يَا فَارِجَ الْهَمِّ وَيَا كَاشِفَ الْغَمِّ، فَرِّجْ هَمِّي وَيَسِّرْ أَمْرِي وَارْحَمْ ضَعْفِي وَقِلَّةَ حِيلَتِي."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء للمسلمين",
    "ref": "دعاء مأثور",
    "text": "اللَّهُمَّ اغْفِرْ لِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ وَالْمُسْلِمِينَ وَالْمُسْلِمَاتِ، الْأَحْيَاءِ مِنْهُمْ وَالْأَمْوَاتِ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء البدن",
    "ref": "رواه أبو داود",
    "text": "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ."
  },
  {
    "type": "dua",
    "icon": "🤲",
    "tag": "دعاء الثبات",
    "ref": "رواه النسائي",
    "text": "اللَّهُمَّ إِنِّي أَسْأَلُكَ الثَّبَاتَ فِي الْأَمْرِ، وَالْعَزِيمَةَ عَلَى الرُّشْدِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذِكرٌ وثواب",
    "ref": "كلمتان حبيبتان إلى الرحمن",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "كنز الجنة",
    "ref": "كنز من كنوز الجنة",
    "text": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ الْعَلِيِّ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الصلاة على النبي ﷺ",
    "ref": "صلى الله عليه بها عشراً",
    "text": "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستغفار",
    "ref": "غُفر له وإن فرّ من الزحف",
    "text": "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ وَأَتُوبُ إِلَيْهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "دعاء ذي النون",
    "ref": "ما دعا بها مسلم إلا استجيب له",
    "text": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الباقيات الصالحات",
    "ref": "أحب الكلام إلى الله",
    "text": "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التوحيد",
    "ref": "أفضل ما قلت أنا والنبيون",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الحمد والشكر",
    "ref": "تملأ الميزان",
    "text": "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التوكل",
    "ref": "كفاه الله ما أهمه",
    "text": "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "غرس الجنة",
    "ref": "غُرست له نخلة في الجنة",
    "text": "سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "سيد الاستغفار",
    "ref": "من قالها موقناً دخل الجنة",
    "text": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذِكرٌ مضاعف",
    "ref": "رواه مسلم",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الحفظ من الشر",
    "ref": "لم يضره شيء (3 مرات)",
    "text": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الرضا",
    "ref": "حق على الله أن يرضيه",
    "text": "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستعاذة",
    "ref": "تحفظ من كل شر",
    "text": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "كفارة المجلس",
    "ref": "رواه الترمذي",
    "text": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَسْتَغْفِرُكَ وَأَتُوبُ إِلَيْكَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تكبير وتعظيم",
    "ref": "رواه مسلم",
    "text": "اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "صلاة إبراهيمية",
    "ref": "أكمل صيغ الصلاة على النبي ﷺ",
    "text": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "حطّ الخطايا",
    "ref": "تُغفر وإن كانت مثل زبد البحر",
    "text": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ (مائة مرة في اليوم)."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ألف حسنة",
    "ref": "يُكتب له ألف حسنة",
    "text": "سُبْحَانَ اللَّهِ، سُبْحَانَ اللَّهِ، سُبْحَانَ اللَّهِ — ردّدها بقلبك الآن."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "استغفار سريع",
    "ref": "النبي ﷺ كان يستغفر أكثر من 70 مرة",
    "text": "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ • أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "شكر النعمة",
    "ref": "من قالها أدّى شكر يومه",
    "text": "اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذكر عند الكرب",
    "ref": "رواه البخاري",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ الْعَظِيمُ الْحَلِيمُ، لَا إِلَهَ إِلَّا اللَّهُ رَبُّ الْعَرْشِ الْعَظِيمِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "التسبيح الكامل",
    "ref": "خير مما طلعت عليه الشمس",
    "text": "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "يا ذا الجلال",
    "ref": "ألِظّوا بها",
    "text": "يَا ذَا الْجَلَالِ وَالْإِكْرَامِ، يَا حَيُّ يَا قَيُّومُ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الاستعانة",
    "ref": "ذكر خفيف وعظيم",
    "text": "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "حمد دائم",
    "ref": "على كل حال",
    "text": "الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ، وَنَعُوذُ بِاللَّهِ مِنْ حَالِ أَهْلِ النَّارِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الثناء على الله",
    "ref": "أحب الذكر",
    "text": "لَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ، لَا إِلَهَ إِلَّا اللَّهُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تسبيح الملائكة",
    "ref": "رواه مسلم",
    "text": "سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "دعاء الاستفتاح",
    "ref": "تسبيح عظيم",
    "text": "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ، وَتَبَارَكَ اسْمُكَ، وَتَعَالَى جَدُّكَ، وَلَا إِلَهَ غَيْرُكَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "استغفار للوالدين",
    "ref": "برّ دائم",
    "text": "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "ذكر الميزان",
    "ref": "ثقيلة في الميزان",
    "text": "الْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ، وَسُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ تَمْلَآنِ مَا بَيْنَ السَّمَاوَاتِ وَالْأَرْضِ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "الصلاة على النبي ﷺ",
    "ref": "كفاية الهم ومغفرة الذنب",
    "text": "اللَّهُمَّ صَلِّ عَلَى نَبِيِّنَا مُحَمَّدٍ عَدَدَ مَا ذَكَرَهُ الذَّاكِرُونَ وَغَفَلَ عَنْ ذِكْرِهِ الْغَافِلُونَ."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تذكير بالقرآن",
    "ref": "بكل حرف عشر حسنات",
    "text": "اقرأ الآن سورة الإخلاص (قُلْ هُوَ اللَّهُ أَحَدٌ...) ثلاث مرات فإنها تعدل ثلث القرآن."
  },
  {
    "type": "zikr",
    "icon": "📿",
    "tag": "تذكير بالذكر",
    "ref": "لا يزال لسانك رطباً بذكر الله",
    "text": "توقّف 5 ثوانٍ الآن وقل من قلبك: سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ."
  }
];
;

/* ===== MODULE: app.js ===== */
// يونس راديو — المنطق البرمجي الرئيسي (الإصدار v8.0 — Fixed Podcasts + Embedded Logo + 105 Azkar)

const APP_VERSION = 'v12.0';

const STORAGE_KEYS = {
  FAVS: 'arab_radio_favs_v2',
  CUSTOM: 'arab_radio_custom_v2',
  VOL: 'arab_radio_vol_v2',
  THEME: 'arab_radio_theme_v2',
  PRAYER_CFG: 'arab_radio_prayer_v2',
  RECENT: 'younis_radio_recent_v2',
  LAST_PLAYED: 'younis_radio_last_v2',
  SURAH_POS: 'younis_radio_surah_pos_v2',
  STATS: 'younis_radio_stats_v2',
  TASBIH: 'younis_radio_tasbih_v2',
  QURAN_FONT: 'younis_radio_qfont_v2',
  HIDDEN_IDS: 'younis_radio_hidden_v21',
  URL_OVERRIDES: 'younis_radio_overrides_v21'
};

const RADIO_API_MIRRORS = [
  'https://de1.api.radio-browser.info',
  'https://at1.api.radio-browser.info',
  'https://fi1.api.radio-browser.info'
];

const MUEZZIN_OPTIONS = {
  makkah: { label: '🕋 أذان الحرم المكي', urls: ['https://cdn.aladhan.com/audio/adhans/a1.mp3', 'https://www.islamcan.com/audio/adhan/azan1.mp3'] },
  madinah: { label: '🕌 أذان المسجد النبوي', urls: ['https://cdn.aladhan.com/audio/adhans/a2.mp3', 'https://www.islamcan.com/audio/adhan/azan2.mp3'] },
  aqsa: { label: '🇵🇸 أذان المسجد الأقصى', urls: ['https://cdn.aladhan.com/audio/adhans/a3.mp3', 'https://www.islamcan.com/audio/adhan/azan3.mp3'] },
  refaat: { label: '🎙️ أذان الشيخ محمد رفعت', urls: ['https://www.islamcan.com/audio/adhan/azan12.mp3', 'https://cdn.aladhan.com/audio/adhans/a1.mp3'] },
  chime: { label: '🔔 نغمة تنبيه هادئة فقط', urls: [] }
};
const ADHAN_AUDIO_URLS = MUEZZIN_OPTIONS.makkah.urls;

const CATEGORY_META = [
  { id: 'HOME', label: 'الرئيسية', short: 'الرئيسية', icon: '🏠', styleClass: '' },
  { id: 'ALL', label: 'الراديو والبث المباشر', short: 'الراديو', icon: '📻', styleClass: '' },
  { id: 'MUSHAF', label: 'المصحف الشريف', short: 'المصحف', icon: '📖', styleClass: 'cat-quran' },
  { id: 'MY_DAY', label: 'يومي الإيماني', short: 'يومي', icon: '🌙', styleClass: 'cat-azkar' },
  { id: 'WORSHIP', label: 'العبادة والبث المباشر', short: 'العبادة', icon: '🕌', styleClass: 'cat-quran' },
  { id: 'LIBRARY', label: 'المكتبة والإحصائيات', short: 'المكتبة', icon: '📚', styleClass: 'cat-azkar' },
  { id: 'DAWLAT_TILAWA', label: 'دولة التلاوة المصرية', short: 'دولة التلاوة', icon: '👑', styleClass: 'cat-quran' },
  { id: 'STORIES', label: 'قصص الأنبياء والصحابة', short: 'القصص', icon: '📖', styleClass: 'cat-azkar' },
  { id: 'SERMONS', label: 'خطب ودروس المشايخ', short: 'خطب ودروس', icon: '🎙️', styleClass: 'cat-quran' },
  { id: 'FAVS', label: 'المفضلة', short: 'المفضلة', icon: '⭐', styleClass: '' },
  { id: 'PLAYLISTS', label: 'قوائمي المخصصة', short: 'قوائمي', icon: '📂', styleClass: '' },
  { id: 'PODCASTS', label: 'البودكاست العربي', short: 'بودكاست', icon: '🎧', styleClass: 'cat-music' },
  { id: 'RECENT', label: 'الأخيرة', short: 'الأخيرة', icon: '🕒', styleClass: '' },
  { id: 'أغاني وترفيه', label: 'أغاني وترفيه', short: 'أغاني وترفيه', icon: '🎵', styleClass: 'cat-music' },
  { id: 'أخبار ومنوعات', label: 'أخبار ومنوعات', short: 'أخبار ومنوعات', icon: '📰', styleClass: 'cat-news' },
  { id: 'إذاعات القرآن الكريم', label: 'إذاعات القرآن الكريم', short: 'إذاعات القرآن', icon: '🕌', styleClass: 'cat-quran' },
  { id: 'القرّاء', label: 'قرّاء القرآن الكريم', short: 'القرّاء', icon: '🎙️', styleClass: 'cat-quran' },
  { id: 'الأذكار والرقية', label: 'الأذكار والرقية', short: 'الأذكار والرقية', icon: '📿', styleClass: 'cat-azkar' },
  { id: 'التفسير والسيرة والحديث', label: 'التفسير والسيرة والحديث', short: 'تفسير وسيرة', icon: '📖', styleClass: 'cat-azkar' },
  { id: 'تلاوات متنوعة', label: 'تلاوات متنوعة', short: 'تلاوات متنوعة', icon: '✨', styleClass: 'cat-quran' },
  { id: 'ترجمات المعاني', label: 'ترجمات المعاني', short: 'ترجمات', icon: '🌍', styleClass: 'cat-quran' },
  { id: 'CUSTOM', label: 'محطاتي المضافة', short: 'محطاتي', icon: '📌', styleClass: '' },
  { id: 'DIRECTORY', label: 'دليل المحطات المباشر', short: 'الدليل المباشر', icon: '🌐', styleClass: '' }
];

const GROUP_ORDER_IN_ALL = [
  'إذاعات القرآن الكريم',
  'أغاني وترفيه',
  'أخبار ومنوعات',
  'محطاتي المضافة',
  'الأذكار والرقية',
  'تلاوات متنوعة',
  'التفسير والسيرة والحديث',
  'القرّاء',
  'ترجمات المعاني'
];

const PRAYER_AR = {
  Fajr: 'الفجر',
  Dhuhr: 'الظهر',
  Asr: 'العصر',
  Maghrib: 'المغرب',
  Isha: 'العشاء'
};

const SPEED_OPTIONS = [1, 1.25, 1.5, 0.75];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// Smart Arabic text normalization for accurate search without hamza/tashkeel friction
function normalizeArabic(str) {
  if (!str) return '';
  return String(str)
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTimeMMSS(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const total = Math.floor(sec);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) {
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const state = {
  activeCategory: 'HOME',
  searchQuery: '',
  favorites: loadJSON(STORAGE_KEYS.FAVS, ['cairo', 'saudi', 'nogoum-fm', 'radio-9090', 'radio-masr']),
  customStations: loadJSON(STORAGE_KEYS.CUSTOM, []),
  recentIds: loadJSON(STORAGE_KEYS.RECENT, []),
  surahPositions: loadJSON(STORAGE_KEYS.SURAH_POS, {}),
  stats: loadJSON(STORAGE_KEYS.STATS, { day: todayKey(), todaySec: 0, totalSec: 0, plays: {} }),
  tasbih: loadJSON(STORAGE_KEYS.TASBIH, { phrase: 'سبحان الله', target: 33, count: 0, day: todayKey(), todayTotal: 0 }),
  quranFontSize: loadJSON(STORAGE_KEYS.QURAN_FONT, 24),
  directoryStations: [],
  directoryLoading: false,
  healthStatus: {},
  healthChecking: false,
  currentStation: null,
  currentSurah: null,
  activeQueue: [],
  isPlaying: false,
  hls: null,
  reconnectAttempts: 0,
  reconnectTimerId: null,
  targetVolume: loadJSON(STORAGE_KEYS.VOL, 80) / 100,
  fadeAnimId: null,
  speedIdx: 0,
  sleepTimerId: null,
  sleepEndTime: null,
  activeSurahModalStation: null,
  quranTextCache: {},
  fallbackAttemptedFor: null,
  prayerCfg: loadJSON(STORAGE_KEYS.PRAYER_CFG, {
    cityVal: 'Abha|Saudi Arabia|4',
    gpsCoords: null,
    pauseAtPrayer: true,
    playAdhanAudio: false,
    preReminderMin: 5,
    resumeAfterMin: 'after_adhan',
    barVisible: true
  }),
  userPausedManually: false,
  pausedForPrayer: false,
  prayerTimings: null,
  lastRenderedNextPrayerKey: null,
  lastTriggeredPrayerKey: null,
  lastPreReminderKey: null,
  prayerResumeTimerId: null,
  deferredInstallPrompt: null,
  smartBannerAction: null,
  hiddenIds: loadJSON(STORAGE_KEYS.HIDDEN_IDS, []),
  urlOverrides: loadJSON(STORAGE_KEYS.URL_OVERRIDES, {}),
  auditRunning: false,
  auditAbort: false,
  auditItems: [],
  packItems: [],
  packSelectedIds: new Set(),
  activePackCode: 'EG'
};

// DOM References
const audio = document.getElementById('audioPlayer');
const adhanAudio = document.getElementById('adhanAudio');
const navList = document.getElementById('navList');
const quickTabs = document.getElementById('quickTabs');
const stationsContainer = document.getElementById('stationsContainer');
const searchInput = document.getElementById('searchInput');
const searchClearBtn = document.getElementById('searchClearBtn');
const sectionTitle = document.getElementById('sectionTitle');
const sectionMeta = document.getElementById('sectionMeta');
const healthCheckBtn = document.getElementById('healthCheckBtn');
const directoryPanel = document.getElementById('directoryPanel');
const playerName = document.getElementById('playerName');
const playerStatus = document.getElementById('playerStatus');
const statusDot = document.getElementById('statusDot');
const channelIndexBadge = document.getElementById('channelIndexBadge');
const playPauseBtn = document.getElementById('playPauseBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volPct = document.getElementById('volPct');
const muteBtn = document.getElementById('muteBtn');
const findAltBtn = document.getElementById('findAltBtn');
const sleepTimerSelect = document.getElementById('sleepTimerSelect');
const timerBadge = document.getElementById('timerBadge');
const surahProgressStrip = document.getElementById('surahProgressStrip');
const surahSeekSlider = document.getElementById('surahSeekSlider');
const surahCurrentTimeEl = document.getElementById('surahCurrentTime');
const surahDurationEl = document.getElementById('surahDuration');
const speedToggleBtn = document.getElementById('speedToggleBtn');

function showToast(msg, meta = null) {
  if (window.v41IslandNotify && window.v41IslandNotify(msg, meta)) {
    return;
  }
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 3200);
}

function getAllLocalStations() {
  const hiddenSet = new Set(state.hiddenIds);
  const combined = [...state.customStations, ...BUILTIN_STATIONS];
  return combined
    .filter(s => !hiddenSet.has(s.id))
    .map(s => state.urlOverrides[s.id] ? { ...s, url: state.urlOverrides[s.id] } : s);
}

function findStationById(id) {
  return getAllLocalStations().find(s => s.id === id) || state.directoryStations.find(s => s.id === id) || null;
}

const THEME_META_COLORS = {
  nabawi: '#0f766e',
  makkah: '#c89b3c',
  rawdah: '#047857',
  ramadan: '#f59e0b',
  'cairo-gold': '#d97706',
  'azhar-marble': '#8b2635',
  'alex-sea': '#0284c7',
  'nile-dusk': '#b45309',
  'asir-mist': '#15803d',
  'diriyah-najd': '#a16207',
  'andalus-zellige': '#1d4ed8',
  'sham-jasmine': '#be185d',
  'ottoman-iznik': '#0e7490',
  'samarkand-lapis': '#1e40af',
  'mughal-jade': '#047857',
  'malay-teak': '#92400e',
  'shinqit-terra': '#b45309',
  'fajr-mist': '#38bdf8',
  parchment: '#8c5a2b',
  oled: '#000000',
  dark: '#10b981',
  light: '#059669'
};

function setTheme(theme) {
  const valid = THEME_META_COLORS[theme] ? theme : 'dark';
  document.documentElement.setAttribute('data-theme', valid);
  saveJSON(STORAGE_KEYS.THEME, valid);
  const sel = document.getElementById('themeSelect');
  if (sel) sel.value = valid;
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', THEME_META_COLORS[valid]);
}

// Smooth Volume Fade Helper
function fadeAudioTo(targetVol, durationMs = 700, onDone = null) {
  cancelAnimationFrame(state.fadeAnimId);
  if (audio.muted) {
    if (onDone) onDone();
    return;
  }
  const startVol = audio.volume;
  const startTime = performance.now();
  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / durationMs);
    audio.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * progress));
    if (progress < 1) {
      state.fadeAnimId = requestAnimationFrame(step);
    } else if (onDone) {
      onDone();
    }
  };
  state.fadeAnimId = requestAnimationFrame(step);
}

function applyVolume(val, announce = false) {
  cancelAnimationFrame(state.fadeAnimId);
  const clamped = Math.max(0, Math.min(100, Math.round(val)));
  volumeSlider.value = clamped;
  state.targetVolume = clamped / 100;
  audio.volume = state.targetVolume;
  audio.muted = clamped === 0;
  volPct.textContent = clamped + '%';
  muteBtn.textContent = clamped === 0 ? '🔇' : (clamped < 45 ? '🔉' : '🔊');
  saveJSON(STORAGE_KEYS.VOL, clamped);
  if (announce) showToast(`مستوى الصوت: ${clamped}%`);
}

// Navigation & Category Switching
let v98RadioScrollMap = {};
function switchCategory(catId, opts) {
  if (catId === 'HOME' || catId === 'ALL') {
    try {
      const sb = document.querySelector('.sidebar');
      const bd = document.querySelector('.sidebar-backdrop');
      if (sb && sb.classList.contains('open')) sb.classList.remove('open');
      if (bd && bd.classList.contains('open')) bd.classList.remove('open');
      document.body.classList.remove('sidebar-open');
    } catch {}
  }
  const prevCat = state.activeCategory;
  if (prevCat) {
    v98RadioScrollMap[prevCat] = window.scrollY || 0;
  }
  const sameCat = (prevCat === catId);
  state.activeCategory = catId;
  setMenuOpen(false);
  renderNavAndTabs(!sameCat);
  syncBottomNavActive(catId);
  if (catId === 'DIRECTORY' && state.directoryStations.length === 0) {
    fetchDirectory('country', 'EG');
  } else {
    renderStations();
  }
  const savedY = v98RadioScrollMap[catId];
  if (sameCat) {
    // Stay right where the user is!
  } else if (savedY && savedY > 20) {
    requestAnimationFrame(() => window.scrollTo({ top: savedY, behavior: 'auto' }));
  } else if (!opts || !opts.preserveScroll) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  if (window.v98OnNavigate) window.v98OnNavigate(catId, opts);
}

const V11_NAV_GROUPS = [
  { id: 'quran', icon: '📖', title: 'القرآن والتلاوة', cats: ['MUSHAF', 'DAWLAT_TILAWA', 'القرّاء', 'إذاعات القرآن الكريم', 'تلاوات متنوعة', 'ترجمات المعاني'] },
  { id: 'islamic', icon: '🕌', title: 'الإسلاميات والقصص', cats: ['MY_DAY', 'WORSHIP', 'STORIES', 'SERMONS', 'LIBRARY', 'التفسير والسيرة والحديث', 'الأذكار والرقية'] },
  { id: 'variety', icon: '🎧', title: 'المنوعات والبودكاست', cats: ['PODCASTS', 'أغاني وترفيه', 'أخبار ومنوعات', 'DIRECTORY'] },
  { id: 'mine', icon: '⭐', title: 'مفضلتي وقوائمي', cats: ['FAVS', 'PLAYLISTS', 'RECENT', 'CUSTOM'] }
];

function v11GetOpenNavGroup() {
  return localStorage.getItem('younis_v11_open_nav_grp') || '';
}
function v11SetOpenNavGroup(gid) {
  localStorage.setItem('younis_v11_open_nav_grp', gid || '');
}

function renderNavAndTabs(centerTabs = false) {
  const all = getAllLocalStations();
  const sbEl = document.getElementById('sidebar');
  const prevSbScroll = sbEl ? sbEl.scrollTop : 0;
  const prevQtScroll = quickTabs ? quickTabs.scrollLeft : 0;
  navList.innerHTML = '';
  quickTabs.innerHTML = '';

  const getCatBadge = (cat) => {
    if (cat.id === 'HOME') return '✨';
    if (cat.id === 'ALL') return all.length;
    if (cat.id === 'MUSHAF') return '114';
    if (cat.id === 'MY_DAY') return (window.v6GetMyDayBadge ? window.v6GetMyDayBadge() : '✨');
    if (cat.id === 'WORSHIP') return (window.v7GetWorshipBadge ? window.v7GetWorshipBadge() : '🕌');
    if (cat.id === 'LIBRARY') return 'جديد';
    if (cat.id === 'DAWLAT_TILAWA') return '7';
    if (cat.id === 'STORIES') return '50';
    if (cat.id === 'SERMONS') return 'جديد';
    if (cat.id === 'FAVS') return state.favorites.length;
    if (cat.id === 'RECENT') return state.recentIds.length;
    if (cat.id === 'CUSTOM') return state.customStations.length;
    if (cat.id === 'PLAYLISTS') return (window.v4GetPlaylistsCount ? window.v4GetPlaylistsCount() : 4);
    if (cat.id === 'PODCASTS') return 'تراث';
    if (cat.id === 'DIRECTORY') return 'مباشر';
    return all.filter(s => s.group === cat.id).length;
  };

  const makeNavBtn = (cat, isChild = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'nav-item' + (isChild ? ' nav-sub-item' : '') + (state.activeCategory === cat.id ? ' active' : '');
    btn.innerHTML = `
      <span class="nav-label"><span>${cat.icon}</span><span>${cat.label}</span></span>
      <span class="nav-badge">${getCatBadge(cat)}</span>
    `;
    btn.onclick = () => switchCategory(cat.id);
    return btn;
  };

  // Build quick tabs horizontally as before (for fast top switching in Radio view)
  CATEGORY_META.forEach(cat => {
    if (!['HOME', 'MUSHAF', 'MY_DAY', 'WORSHIP', 'LIBRARY'].includes(cat.id)) {
      const qbtn = document.createElement('button');
      qbtn.type = 'button';
      qbtn.className = 'qtab' + (state.activeCategory === cat.id ? ' active' : '');
      qbtn.innerHTML = `<span>${cat.icon}</span><span>${cat.short}</span>`;
      qbtn.onclick = () => switchCategory(cat.id);
      quickTabs.appendChild(qbtn);
    }
  });

  // 1. Pinned Top Items (HOME & ALL Radio)
  ['HOME', 'ALL'].forEach(pid => {
    const cat = CATEGORY_META.find(c => c.id === pid);
    if (cat) navList.appendChild(makeNavBtn(cat, false));
  });

  // 2. Determine which Accordion group is open (auto-highlight active category's group)
  const activeGrp = V11_NAV_GROUPS.find(g => g.cats.includes(state.activeCategory));
  let openGrpId = v11GetOpenNavGroup();
  if (openGrpId === '' && activeGrp) openGrpId = activeGrp.id;

  const placedIds = new Set(['HOME', 'ALL']);

  const orderedGroups = (window.v111GetOrderedNavGroups ? window.v111GetOrderedNavGroups(V11_NAV_GROUPS) : V11_NAV_GROUPS);
  const reorderActive = !!window.v111NavReorderMode;

  orderedGroups.forEach((grp, gIdx) => {
    const groupCats = grp.cats.map(cid => CATEGORY_META.find(c => c.id === cid)).filter(Boolean);
    groupCats.forEach(c => placedIds.add(c.id));
    if (!groupCats.length) return;

    const isOpen = (openGrpId === grp.id);
    const hasActive = groupCats.some(c => c.id === state.activeCategory);

    const wrap = document.createElement('div');
    wrap.className = 'nav-acc-group' + (isOpen ? ' is-open' : '') + (hasActive ? ' has-active' : '');

    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'nav-acc-head';
    head.setAttribute('aria-expanded', String(isOpen));
    head.innerHTML = `
      <span class="nav-acc-title"><span>${grp.icon}</span><span>${grp.title}</span></span>
      <span class="nav-acc-right">
        ${reorderActive ? `<span class="v111-ord-btns"><span class="v111-ord-btn" data-ord-dir="-1" title="رفع لأعلى" style="${gIdx===0?'opacity:0.3;pointer-events:none;':''}">▲</span><span class="v111-ord-btn" data-ord-dir="1" title="نزول لأسفل" style="${gIdx===orderedGroups.length-1?'opacity:0.3;pointer-events:none;':''}">▼</span></span>` : ''}
        <span class="nav-badge">${groupCats.length}</span>
        <span class="nav-acc-chevron">⌄</span>
      </span>
    `;
    if (reorderActive) {
      head.querySelectorAll('.v111-ord-btn').forEach(ob => {
        ob.onclick = (ev) => {
          ev.stopPropagation();
          const dir = parseInt(ob.getAttribute('data-ord-dir'), 10);
          if (window.v111MoveNavGroup) window.v111MoveNavGroup(grp.id, dir, V11_NAV_GROUPS);
        };
      });
    }
    head.onclick = () => {
      const nextOpen = isOpen ? '__none__' : grp.id;
      v11SetOpenNavGroup(nextOpen);
      renderNavAndTabs(false);
    };

    const body = document.createElement('div');
    body.className = 'nav-acc-body';
    if (isOpen) {
      groupCats.forEach(c => body.appendChild(makeNavBtn(c, true)));
    }

    wrap.appendChild(head);
    wrap.appendChild(body);
    navList.appendChild(wrap);
  });

  // Safety net: render any ungrouped categories if added in future
  CATEGORY_META.forEach(cat => {
    if (!placedIds.has(cat.id)) navList.appendChild(makeNavBtn(cat, false));
  });

  if (sbEl) sbEl.scrollTop = prevSbScroll;
  if (centerTabs && window.v91CenterActiveTab) window.v91CenterActiveTab(quickTabs);
  else if (quickTabs) quickTabs.scrollLeft = prevQtScroll;
}

function getFilteredStations() {
  const qNorm = normalizeArabic(state.searchQuery);

  if (state.activeCategory === 'DIRECTORY') {
    if (!qNorm) return state.directoryStations;
    return state.directoryStations.filter(s =>
      normalizeArabic(s.name).includes(qNorm) || normalizeArabic(s.tags || '').includes(qNorm)
    );
  }

  let list = [];
  if (state.activeCategory === 'PLAYLISTS') {
    list = window.v4GetActivePlaylistStations ? window.v4GetActivePlaylistStations() : [];
  } else if (state.activeCategory === 'FAVS') {
    // Preserve user's custom favorite order!
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    list = state.favorites.map(id => allMap.get(id)).filter(Boolean);
  } else if (state.activeCategory === 'RECENT') {
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    list = state.recentIds.map(id => allMap.get(id)).filter(Boolean);
  } else if (state.activeCategory === 'CUSTOM') {
    list = [...state.customStations];
  } else if (state.activeCategory === 'ALL') {
    list = getAllLocalStations();
  } else {
    list = getAllLocalStations().filter(s => s.group === state.activeCategory);
  }

  if (qNorm) {
    list = list.filter(s =>
      normalizeArabic(s.name).includes(qNorm) ||
      normalizeArabic(s.group || '').includes(qNorm) ||
      normalizeArabic(s.subtag || '').includes(qNorm)
    );
  }
  return list;
}

function createStationCard(station, queueRef, idxInList = -1, totalInList = 0) {
  const isCurrent = state.currentStation && state.currentStation.id === station.id && !state.currentSurah;
  const isFav = state.favorites.includes(station.id);
  const isCustom = !!station.isCustom;
  const isDir = !!station.isDirectory;
  const isFavView = state.activeCategory === 'FAVS' && !state.searchQuery.trim();
  const health = state.healthStatus[station.id];

  const card = document.createElement('div');
  card.className = 'station-card' + (isCurrent && state.isPlaying ? ' playing' : '');
  card.dataset.stationId = station.id;

  const eqHtml = (isCurrent && state.isPlaying)
    ? '<span class="eq"><span></span><span></span><span></span></span>'
    : '▶';

  const metaExtra = isDir
    ? `${station.country || ''} ${station.bitrate ? '• ' + station.bitrate + ' kbps' : ''}`
    : (station.subtag || (station.surahs ? station.surahs.rewaya : station.group));

  let healthHtml = '';
  if (health === 'ok') healthHtml = '<span class="health-badge ok">✅ شغال</span>';
  else if (health === 'fail') healthHtml = '<span class="health-badge fail">❌ متوقف</span>';
  else if (health === 'checking') healthHtml = '<span class="health-badge checking">⏳ جاري الفحص</span>';

  const avatarMeta = getStationVisualMeta(station);
  card.innerHTML = `
    <div class="card-top">
      <div class="card-title-group">
        ${window.v11BuildStationCover ? window.v11BuildStationCover(station, avatarMeta) : `<div class="station-avatar ${avatarMeta.cls}" aria-hidden="true">${avatarMeta.svg}</div>`}
        <div style="min-width:0; flex:1;">
          <div class="station-title">${escapeHtml(station.name)}</div>
          <div class="station-group-tag">
            <span>${escapeHtml(metaExtra || '')}</span>
            ${station.codec ? `<span class="pill">${escapeHtml(station.codec)}</span>` : ''}
            ${healthHtml}
          </div>
        </div>
      </div>
      <div class="card-top-right">
        ${!isDir ? `<button class="fav-btn ${isFav ? 'is-fav' : ''}" title="إضافة/إزالة من المفضلة">${isFav ? '★' : '☆'}</button>` : ''}
      </div>
    </div>
    <div class="card-actions">
      <button class="btn btn-sm ${isCurrent && state.isPlaying ? 'btn-primary' : ''} btn-play-main">
        ${eqHtml} <span>${isCurrent && state.isPlaying ? 'قيد التشغيل' : 'تشغيل'}</span>
      </button>
      ${station.surahs ? `<button class="btn btn-sm btn-gold btn-surahs">📖 السور</button>` : ''}
      ${isDir ? `<button class="btn btn-sm btn-gold btn-save-dir">+ حفظ</button>` : ''}
      ${!isDir ? `<button class="btn btn-sm btn-icon btn-pl-st" title="إضافة إلى قائمة تشغيل">📂</button>` : ''}
      ${!isDir ? `<button class="btn btn-sm btn-icon btn-share-st" title="نسخ رابط مباشر للقناة">🔗</button>` : ''}
      ${isFavView && idxInList > 0 ? `<button class="btn btn-sm btn-icon btn-move-up" title="تقديم للأعلى">▲</button>` : ''}
      ${isFavView && idxInList >= 0 && idxInList < totalInList - 1 ? `<button class="btn btn-sm btn-icon btn-move-down" title="تأخير للأسفل">▼</button>` : ''}
      ${isCustom ? `<button class="btn btn-sm btn-icon btn-edit-custom" title="تعديل القناة">✏️</button>` : ''}
      ${isCustom ? `<button class="btn btn-sm btn-danger btn-icon btn-del-custom" title="حذف القناة">🗑️</button>` : ''}
    </div>
  `;

  const triggerPlayStation = () => {
    const activeNow = state.currentStation && state.currentStation.id === station.id && !state.currentSurah;
    if (activeNow && state.isPlaying) {
      pauseAudio();
    } else {
      state.activeQueue = queueRef;
      playStation(station);
    }
  };
  card.querySelector('.btn-play-main').onclick = (e) => { e.stopPropagation(); triggerPlayStation(); };
  card.addEventListener('click', (e) => {
    if (e.target.closest('button, a, input')) return;
    triggerPlayStation();
  });

  const favBtn = card.querySelector('.fav-btn');
  if (favBtn) favBtn.onclick = () => toggleFavorite(station.id);

  const surahBtn = card.querySelector('.btn-surahs');
  if (surahBtn) surahBtn.onclick = () => openSurahModal(station);

  const saveDirBtn = card.querySelector('.btn-save-dir');
  if (saveDirBtn) saveDirBtn.onclick = () => saveDirectoryStation(station);

  const plBtn = card.querySelector('.btn-pl-st');
  if (plBtn) plBtn.onclick = () => { if (window.v4OpenPlaylistPicker) window.v4OpenPlaylistPicker(station); };

  const shareBtn = card.querySelector('.btn-share-st');
  if (shareBtn) shareBtn.onclick = () => shareStationLink(station);

  const upBtn = card.querySelector('.btn-move-up');
  if (upBtn) upBtn.onclick = () => moveFavorite(station.id, -1);

  const downBtn = card.querySelector('.btn-move-down');
  if (downBtn) downBtn.onclick = () => moveFavorite(station.id, 1);

  const editBtn = card.querySelector('.btn-edit-custom');
  if (editBtn) editBtn.onclick = () => openEditStationModal(station);

  const delBtn = card.querySelector('.btn-del-custom');
  if (delBtn) delBtn.onclick = () => deleteCustomStation(station.id);

  return card;
}

// Fast DOM-friendly update for playing state without full grid rebuild
function syncPlayingCardUI() {
  const activeId = (state.currentStation && !state.currentSurah && state.isPlaying)
    ? state.currentStation.id
    : null;

  document.querySelectorAll('.station-card').forEach(card => {
    const isNowPlaying = card.dataset.stationId === activeId;
    const wasPlaying = card.classList.contains('playing');
    if (isNowPlaying === wasPlaying) return;

    card.classList.toggle('playing', isNowPlaying);
    const btn = card.querySelector('.btn-play-main');
    if (btn) {
      btn.classList.toggle('btn-primary', isNowPlaying);
      btn.innerHTML = isNowPlaying
        ? '<span class="eq"><span></span><span></span><span></span></span> <span>قيد التشغيل</span>'
        : '▶ <span>تشغيل</span>';
    }
  });

  syncOverlayUI();
}

function renderStations() {
  const catInfo = CATEGORY_META.find(c => c.id === state.activeCategory) || CATEGORY_META[0];
  sectionTitle.textContent = `${catInfo.icon} ${catInfo.label}`;
  directoryPanel.style.display = state.activeCategory === 'DIRECTORY' ? 'block' : 'none';
  const plPanel = document.getElementById('playlistsPanel');
  const podPanel = document.getElementById('podcastsPanel');
  const homePanel = document.getElementById('homePanel');
  const myDayPanel = document.getElementById('myDayPanel');
  const mushafPanel = document.getElementById('mushafPanel');
  const worshipPanel = document.getElementById('worshipPanel');
  const libraryPanel = document.getElementById('libraryPanel');
  const dawlatPanel = document.getElementById('dawlatPanel');
  const storiesPanel = document.getElementById('storiesPanel');
  const sermonsPanel = document.getElementById('sermonsPanel');
  const isCustomHub = ['HOME', 'MY_DAY', 'MUSHAF', 'WORSHIP', 'LIBRARY', 'DAWLAT_TILAWA', 'STORIES', 'SERMONS'].includes(state.activeCategory);
  const isRadioView = !isCustomHub;

  if (homePanel) homePanel.classList.toggle('visible', state.activeCategory === 'HOME');
  if (plPanel) plPanel.classList.toggle('visible', state.activeCategory === 'PLAYLISTS');
  if (podPanel) podPanel.classList.toggle('visible', state.activeCategory === 'PODCASTS');
  if (myDayPanel) myDayPanel.classList.toggle('visible', state.activeCategory === 'MY_DAY');
  if (mushafPanel) mushafPanel.classList.toggle('visible', state.activeCategory === 'MUSHAF');
  if (worshipPanel) worshipPanel.classList.toggle('visible', state.activeCategory === 'WORSHIP');
  if (libraryPanel) libraryPanel.classList.toggle('visible', state.activeCategory === 'LIBRARY');
  if (dawlatPanel) dawlatPanel.classList.toggle('visible', state.activeCategory === 'DAWLAT_TILAWA');
  if (storiesPanel) storiesPanel.classList.toggle('visible', state.activeCategory === 'STORIES');
  if (sermonsPanel) sermonsPanel.classList.toggle('visible', state.activeCategory === 'SERMONS');

  stationsContainer.style.display = isCustomHub ? 'none' : '';
  const sdBar = document.getElementById('speedDialBar');
  if (sdBar && isCustomHub) sdBar.style.display = 'none';
  if (quickTabs) quickTabs.style.display = isRadioView ? 'flex' : 'none';
  const secHead = document.querySelector('.section-header');
  if (secHead) secHead.style.display = state.activeCategory === 'HOME' ? 'none' : 'flex';
  const pBar = document.getElementById('prayerBar');
  if (pBar) {
    if (state.activeCategory === 'HOME') {
      pBar.style.display = 'none';
    } else {
      pBar.style.display = state.prayerCfg.barVisible === false ? 'none' : 'flex';
    }
  }
  const sBanner = document.getElementById('smartBanner');
  if (sBanner && state.activeCategory === 'HOME') sBanner.style.display = 'none';

  if (isCustomHub) {
    healthCheckBtn.style.display = 'none';
    if (state.activeCategory === 'HOME' && window.v8RenderHomeView) window.v8RenderHomeView();
    if (state.activeCategory === 'MY_DAY' && window.v6RenderMyDayView) window.v6RenderMyDayView();
    if (state.activeCategory === 'MUSHAF' && window.v7RenderMushafView) window.v7RenderMushafView();
    if (state.activeCategory === 'WORSHIP' && window.v7RenderWorshipView) window.v7RenderWorshipView();
    if (state.activeCategory === 'LIBRARY' && window.v7RenderLibraryView) window.v7RenderLibraryView();
    if (state.activeCategory === 'DAWLAT_TILAWA' && window.v10RenderDawlatView) window.v10RenderDawlatView();
    if (state.activeCategory === 'STORIES' && window.v10RenderStoriesView) window.v10RenderStoriesView();
    if (state.activeCategory === 'SERMONS' && window.v10RenderSermonsView) window.v10RenderSermonsView();
    return;
  }
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (state.activeCategory === 'PLAYLISTS' && window.v4RenderPlaylistsBar) window.v4RenderPlaylistsBar();
  if (state.activeCategory === 'PODCASTS') {
    if (window.v4RenderPodcastsView) window.v4RenderPodcastsView();
    return;
  }
  healthCheckBtn.style.display =
    (state.activeCategory === 'FAVS' || state.activeCategory === 'CUSTOM' || state.activeCategory === 'أغاني وترفيه' || state.activeCategory === 'أخبار ومنوعات')
      ? 'inline-flex' : 'none';

  if (state.activeCategory === 'DIRECTORY' && state.directoryLoading) {
    sectionMeta.textContent = 'جاري جلب الإذاعات الشغالة...';
    stationsContainer.innerHTML = `<div class="stations-grid">${Array.from({length: 8}, () => '<div class="skeleton-card"></div>').join('')}</div>`;
    return;
  }

  const list = getFilteredStations();
  sectionMeta.textContent = `${list.length} قناة`;

  if (list.length === 0) {
    const emptyMsg = state.activeCategory === 'RECENT'
      ? 'لم تستمع لأي قناة بعد — ستظهر آخر القنوات التي تشغلها هنا تلقائياً.'
      : 'لا توجد قنوات مطابقة حالياً.';
    stationsContainer.innerHTML = `<div class="empty-state">${emptyMsg}</div>`;
    return;
  }

  stationsContainer.innerHTML = '';

  if (state.activeCategory === 'ALL' && !state.searchQuery.trim()) {
    const groupedMap = new Map();
    GROUP_ORDER_IN_ALL.forEach(g => groupedMap.set(g, []));
    list.forEach(st => {
      const g = st.group || 'محطاتي المضافة';
      if (!groupedMap.has(g)) groupedMap.set(g, []);
      groupedMap.get(g).push(st);
    });

    const frag = document.createDocumentFragment();
    groupedMap.forEach((groupStations, groupName) => {
      if (!groupStations.length) return;
      const meta = CATEGORY_META.find(c => c.id === groupName) || { icon: '📻', styleClass: '' };
      const block = document.createElement('section');
      block.className = 'group-block';

      const limit = (groupName === 'القرّاء' || groupName === 'ترجمات المعاني') ? 8 : groupStations.length;
      const shown = groupStations.slice(0, limit);

      const heading = document.createElement('div');
      heading.className = `group-heading ${meta.styleClass || ''}`;
      heading.innerHTML = `
        <div class="group-heading-left">
          <span>${meta.icon}</span>
          <h3>${escapeHtml(groupName)}</h3>
          <span class="group-count">${groupStations.length} قناة</span>
        </div>
        ${groupStations.length > limit
          ? `<button class="btn btn-sm btn-blue view-all-group-btn">عرض الكل (${groupStations.length}) ←</button>`
          : `<button class="btn btn-sm view-all-group-btn">فتح القسم</button>`
        }
      `;
      heading.querySelector('.view-all-group-btn').onclick = () => {
        const targetId = CATEGORY_META.some(c => c.id === groupName) ? groupName : 'CUSTOM';
        switchCategory(targetId);
      };

      const grid = document.createElement('div');
      grid.className = 'stations-grid';
      shown.forEach(st => grid.appendChild(createStationCard(st, groupStations)));

      block.appendChild(heading);
      block.appendChild(grid);
      frag.appendChild(block);
    });
    stationsContainer.appendChild(frag);
  } else {
    const grid = document.createElement('div');
    grid.className = 'stations-grid';
    const frag = document.createDocumentFragment();
    list.forEach((st, idx) => frag.appendChild(createStationCard(st, list, idx, list.length)));
    grid.appendChild(frag);
    stationsContainer.appendChild(grid);
  }

  updateChannelIndexBadge();
}

function updateChannelIndexBadge() {
  if (!state.currentStation || state.currentSurah) {
    channelIndexBadge.style.display = 'none';
    return;
  }
  const q = state.activeQueue.length ? state.activeQueue : getFilteredStations();
  const idx = q.findIndex(s => s.id === state.currentStation.id);
  if (idx >= 0) {
    channelIndexBadge.textContent = `قناة ${idx + 1} / ${q.length}`;
    channelIndexBadge.style.display = 'inline-block';
  } else {
    channelIndexBadge.style.display = 'none';
  }
}

// Audio Engine (HLS + Reconnect + Fade + Surah Resume)
function destroyHls() {
  if (state.hls) {
    state.hls.destroy();
    state.hls = null;
  }
}

function clearReconnectTimer() {
  if (state.reconnectTimerId) {
    clearTimeout(state.reconnectTimerId);
    state.reconnectTimerId = null;
  }
}

function setPlayerStatus(type, text, showAlt = false) {
  statusDot.className = 'status-dot ' + type;
  playerStatus.textContent = text;
  findAltBtn.style.display = showAlt ? 'inline-flex' : 'none';
  syncOverlayUI();
}

function recordRecent(station) {
  if (!station || station.isDirectory) return;
  state.recentIds = [station.id, ...state.recentIds.filter(id => id !== station.id)].slice(0, 12);
  saveJSON(STORAGE_KEYS.RECENT, state.recentIds);
  saveJSON(STORAGE_KEYS.LAST_PLAYED, {
    stationId: station.id,
    surahNum: state.currentSurah ? state.currentSurah.surahNum : null
  });
}

function playStreamUrl(url, resumeAtSec = 0) {
  clearReconnectTimer();
  destroyHls();
  audio.pause();
  if (!window.v10BypassNativeOnce && window.AndroidBridge && typeof window.AndroidBridge.exoPlay === 'function' && url && !url.startsWith('blob:')) {
    try {
      window.v10NativeActive = true;
      window.v10LastNativeUrl = url;
      window.v10LastNativeResume = resumeAtSec || 0;
      const stName = state.currentStation ? state.currentStation.name : 'يونس راديو';
      const stSub = state.currentSurah && typeof SURAH_NAMES !== 'undefined'
        ? ('سورة ' + (SURAH_NAMES[state.currentSurah.surahNum - 1] || state.currentSurah.surahNum))
        : ((state.currentStation && state.currentStation.group) || 'بث مباشر');
      const isLive = !(state.currentSurah || (state.currentStation && state.currentStation.isRecorded));
      const vol = audio.muted ? 0 : Math.max(0.05, state.targetVolume || 0.9);
      if (typeof window.AndroidBridge.exoPlayWithVol === 'function') {
        window.AndroidBridge.exoPlayWithVol(url, stName, stSub, isLive, Math.floor((resumeAtSec || 0) * 1000), vol);
      } else {
        window.AndroidBridge.exoPlay(url, stName, stSub, isLive, Math.floor((resumeAtSec || 0) * 1000));
      }
      state.isPlaying = true;
      playPauseBtn.textContent = '⏸';
      setPlayerStatus('loading', 'جاري الاتصال بالبث...', false);
      syncPlayingCardUI();
      return;
    } catch {}
  }
  window.v10BypassNativeOnce = false;
  window.v10NativeActive = false;
  const isHls = url.toLowerCase().includes('.m3u8');

  const startPlayback = () => {
    if (resumeAtSec > 3 && !isHls) {
      const seekOnce = () => {
        if (Number.isFinite(audio.duration) && resumeAtSec < audio.duration - 5) {
          audio.currentTime = resumeAtSec;
        }
        audio.removeEventListener('loadedmetadata', seekOnce);
      };
      audio.addEventListener('loadedmetadata', seekOnce);
    }
    audio.volume = audio.muted ? 0 : Math.min(0.15, state.targetVolume);
    audio.playbackRate = state.currentSurah ? SPEED_OPTIONS[state.speedIdx] : 1;
    audio.play()
      .then(() => fadeAudioTo(state.targetVolume, 100))
      .catch(handlePlayError);
  };

  if (isHls && window.Hls && Hls.isSupported()) {
    if (window.v91CreateHls) {
      state.hls = window.v91CreateHls(audio, url, startPlayback, handlePlayError);
    } else {
      state.hls = new Hls({ enableWorker: true });
      state.hls.loadSource(url);
      state.hls.attachMedia(audio);
      state.hls.on(Hls.Events.MANIFEST_PARSED, startPlayback);
      state.hls.on(Hls.Events.ERROR, (_, data) => { if (data.fatal) handlePlayError(); });
    }
  } else {
    audio.src = url;
    audio.load();
    startPlayback();
  }
}

function playStation(station) {
  state.userPausedManually = false;
  state.pausedForPrayer = false;
  if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
  state.currentStation = station;
  state.currentSurah = null;
  state.fallbackAttemptedFor = null;
  state.reconnectAttempts = 0;
  surahProgressStrip.classList.remove('visible');
  playerName.textContent = station.name;
  const g = station.group || '';
  document.getElementById('playerArt').textContent =
    g.includes('القرآن') || station.surahs ? '🕌' : (g.includes('أخبار') ? '📰' : '🎵');
  setPlayerStatus('loading', 'جاري الاتصال بالبث المباشر...', false);
  playPauseBtn.textContent = '⏸';
  recordRecent(station);
  updateMediaSession(station.name, g || 'بث مباشر');
  playStreamUrl(station.url);
  applyStationMood(station);
  if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(true);
  updateChannelIndexBadge();
  syncPlayingCardUI();
}

function playSurah(station, surahNum) {
  state.userPausedManually = false;
  state.pausedForPrayer = false;
  if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
  state.currentStation = station;
  state.currentSurah = { station, surahNum };
  state.reconnectAttempts = 0;
  const padded = String(surahNum).padStart(3, '0');
  const url = station.surahs.server + padded + '.mp3';
  const sName = SURAH_NAMES[surahNum - 1] || ('سورة ' + surahNum);
  const posKey = `${station.id}:${surahNum}`;
  const savedSec = state.surahPositions[posKey] || 0;

  surahProgressStrip.classList.add('visible');
  surahSeekSlider.value = 0;
  surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
  surahDurationEl.textContent = '00:00';
  speedToggleBtn.textContent = `${SPEED_OPTIONS[state.speedIdx]}x`;

  playerName.textContent = `${station.name} — سورة ${sName}`;
  document.getElementById('playerArt').textContent = '📖';
  setPlayerStatus('loading', savedSec > 5 ? `استكمال من ${formatTimeMMSS(savedSec)}...` : 'جاري تحميل السورة...', false);
  playPauseBtn.textContent = '⏸';
  recordRecent(station);
  updateMediaSession(`سورة ${sName}`, station.name);
  if (window.v4PlaySurahWithOfflineSupport) {
    window.v4PlaySurahWithOfflineSupport(url, savedSec);
  } else {
    playStreamUrl(url, savedSec);
  }
  renderSurahGrid(document.getElementById('surahSearchInput').value);
  applyStationMood(station);
  if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(true);
  updateChannelIndexBadge();
  syncPlayingCardUI();
}

function pauseAudio(reasonText = 'متوقف مؤقتاً', smoothFade = true) {
  clearReconnectTimer();
  const finish = () => {
    if (window.v10NativeActive && window.AndroidBridge && typeof window.AndroidBridge.exoPause === 'function') {
      try { window.AndroidBridge.exoPause(); } catch {}
    }
    audio.pause();
    audio.volume = state.targetVolume;
    state.isPlaying = false;
    playPauseBtn.textContent = '▶';
    setPlayerStatus('', reasonText, false);
    document.title = `يونس راديو ${APP_VERSION} — القرآن الكريم والإذاعات العربية`;
    syncPlayingCardUI();
  };
  if (smoothFade && state.isPlaying && !audio.muted) {
    fadeAudioTo(0, 450, finish);
  } else {
    finish();
  }
}

function togglePlayPause() {
  if (!state.currentStation) {
    const list = getFilteredStations();
    if (list.length > 0) {
      state.activeQueue = list;
      playStation(list[0]);
    }
    return;
  }
  if (state.isPlaying) {
    state.userPausedManually = true;
    pauseAudio();
  } else {
    state.userPausedManually = false;
    state.pausedForPrayer = false;
    if (window.v92StopAdhanNow) window.v92StopAdhanNow(false);
    setPlayerStatus('loading', 'جاري استئناف التشغيل...', false);
    if (window.v10NativeActive && window.AndroidBridge && typeof window.AndroidBridge.exoResume === 'function') {
      try {
        window.AndroidBridge.exoResume();
        state.isPlaying = true;
        playPauseBtn.textContent = '⏸';
        setPlayerStatus('playing', 'بث مباشر شغال الآن', true);
        syncPlayingCardUI();
        return;
      } catch {}
    }
    if (!audio.src && !state.hls) {
      if (state.currentSurah) {
        playSurah(state.currentSurah.station, state.currentSurah.surahNum);
      } else {
        playStation(state.currentStation);
      }
      return;
    }
    audio.volume = audio.muted ? 0 : Math.min(0.15, state.targetVolume);
    audio.play()
      .then(() => fadeAudioTo(state.targetVolume, 550))
      .catch(handlePlayError);
  }
}

async function tryAutoFallbackStream(station) {
  if (!station || !station.searchHint) return false;
  setPlayerStatus('loading', 'جاري البحث عن رابط بث بديل تلقائياً...', false);
  for (const base of RADIO_API_MIRRORS) {
    try {
      const url = `${base}/json/stations/byname/${encodeURIComponent(station.searchHint)}?limit=8&order=clickcount&reverse=true&hidebroken=true`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const items = await res.json();
      const candidate = items.find(i => {
        const u = (i.url_resolved || i.url || '').trim();
        return u && u.startsWith('https://') && u !== station.url;
      });
      if (candidate) {
        const altUrl = (candidate.url_resolved || candidate.url).trim();
        station.url = altUrl;
        state.urlOverrides[station.id] = altUrl;
        saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
        showToast(`تم التحويل تلقائياً وحفظ رابط شغال لـ ${station.name}`);
        playStreamUrl(altUrl);
        return true;
      }
    } catch {}
  }
  return false;
}

async function handlePlayError() {
  // Silent Auto-Reconnect for live streams (up to 2 attempts before fallback)
  if (state.currentStation && !state.currentSurah && navigator.onLine && state.reconnectAttempts < 2) {
    state.reconnectAttempts++;
    setPlayerStatus('loading', `إعادة الاتصال تلقائياً (${state.reconnectAttempts}/2)...`, false);
    clearReconnectTimer();
    state.reconnectTimerId = setTimeout(() => {
      if (state.currentStation) playStreamUrl(state.currentStation.url);
    }, state.reconnectAttempts * 2200);
    return;
  }

  if (state.currentStation && !state.currentSurah && state.currentStation.searchHint && state.fallbackAttemptedFor !== state.currentStation.id) {
    state.fallbackAttemptedFor = state.currentStation.id;
    const ok = await tryAutoFallbackStream(state.currentStation);
    if (ok) return;
  }

  state.isPlaying = false;
  playPauseBtn.textContent = '▶';
  setPlayerStatus('error', 'تعذر تشغيل هذا الرابط حالياً', true);
  syncPlayingCardUI();
}

audio.addEventListener('playing', () => {
  state.isPlaying = true;
  state.reconnectAttempts = 0;
  playPauseBtn.textContent = '⏸';
  setPlayerStatus('live', state.currentSurah ? 'قيد التشغيل (سورة)' : 'بث مباشر شغال الآن', false);
  if (state.currentStation) {
    document.title = `▶ ${playerName.textContent} — يونس راديو`;
  }
  if (window.v4UpdateStreamQuality) window.v4UpdateStreamQuality('live');
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  syncPlayingCardUI();
});

audio.addEventListener('waiting', () => {
  setPlayerStatus('loading', 'جاري التحميل المؤقت...', false);
  if (window.v4UpdateStreamQuality) window.v4UpdateStreamQuality('buffering');
});

audio.addEventListener('error', () => {
  if (audio.src) handlePlayError();
});

// Surah progress bar & position persistence
let lastPosSaveSec = 0;
audio.addEventListener('timeupdate', () => {
  if (!state.currentSurah) return;
  const cur = audio.currentTime || 0;
  const dur = audio.duration || 0;
  surahCurrentTimeEl.textContent = formatTimeMMSS(cur);
  const npCur = document.getElementById('npSurahCur');
  const npDur = document.getElementById('npSurahDur');
  const npSeek = document.getElementById('npSurahSeek');
  if (npCur) npCur.textContent = formatTimeMMSS(cur);
  if (Number.isFinite(dur) && dur > 0) {
    if ('mediaSession' in navigator && typeof navigator.mediaSession.setPositionState === 'function') {
      try {
        navigator.mediaSession.setPositionState({ duration: dur, playbackRate: audio.playbackRate || 1, position: Math.min(cur, dur) });
      } catch {}
    }
    surahDurationEl.textContent = formatTimeMMSS(dur);
    surahSeekSlider.max = Math.floor(dur);
    surahSeekSlider.value = Math.floor(cur);
    if (npDur) npDur.textContent = formatTimeMMSS(dur);
    if (npSeek) { npSeek.max = Math.floor(dur); npSeek.value = Math.floor(cur); }
  }
  if (Math.abs(cur - lastPosSaveSec) >= 5) {
    lastPosSaveSec = cur;
    const key = `${state.currentSurah.station.id}:${state.currentSurah.surahNum}`;
    state.surahPositions[key] = Math.floor(cur);
    saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
  }
});

audio.addEventListener('ended', () => {
  if (state.currentSurah) {
    const key = `${state.currentSurah.station.id}:${state.currentSurah.surahNum}`;
    delete state.surahPositions[key];
    saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
    if (window.v4MarkSurahCompleted) window.v4MarkSurahCompleted(state.currentSurah.surahNum, true);
    if (window.v4IsSurahLoopEnabled && window.v4IsSurahLoopEnabled()) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
      return;
    }

    const list = state.currentSurah.station.surahs.list;
    const idx = list.indexOf(state.currentSurah.surahNum);
    if (idx >= 0 && idx < list.length - 1) {
      playSurah(state.currentSurah.station, list[idx + 1]);
      return;
    }
  }
  state.isPlaying = false;
  playPauseBtn.textContent = '▶';
  setPlayerStatus('', 'انتهى التشغيل', false);
  syncPlayingCardUI();
});

// Auto-resume stream if internet connection returns
window.addEventListener('online', () => {
  if (state.currentStation && !state.currentSurah && statusDot.classList.contains('error')) {
    showToast('عاد الاتصال بالإنترنت — جاري إعادة تشغيل البث...');
    state.reconnectAttempts = 0;
    playStreamUrl(state.currentStation.url);
  }
});

function playAdjacent(step) {
  if (state.currentSurah) {
    const list = state.currentSurah.station.surahs.list;
    const idx = list.indexOf(state.currentSurah.surahNum);
    const nextIdx = (idx + step + list.length) % list.length;
    playSurah(state.currentSurah.station, list[nextIdx]);
    return;
  }
  let list = state.activeQueue.length ? state.activeQueue : getFilteredStations();
  if (!list.length) list = getAllLocalStations();
  if (!list.length) return;
  const idx = state.currentStation ? list.findIndex(s => s.id === state.currentStation.id) : -1;
  const nextIdx = idx === -1 ? 0 : (idx + step + list.length) % list.length;
  state.activeQueue = list;
  playStation(list[nextIdx]);
  showToast(`${step > 0 ? '⏭ القناة التالية' : '⏮ القناة السابقة'}: ${list[nextIdx].name}`);
}

function updateMediaSession(title, artist) {
  if ('mediaSession' in navigator) {
    navigator.mediaSession.metadata = new MediaMetadata({
      title,
      artist,
      album: `يونس راديو ${APP_VERSION}`,
      artwork: [
        { src: './icons/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: './icons/icon-512.png', sizes: '512x512', type: 'image/png' }
      ]
    });
    navigator.mediaSession.setActionHandler('play', () => togglePlayPause());
    navigator.mediaSession.setActionHandler('pause', () => pauseAudio());
    navigator.mediaSession.setActionHandler('previoustrack', () => playAdjacent(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => playAdjacent(1));
    try {
      navigator.mediaSession.setActionHandler('seekbackward', (d) => {
        if (state.currentSurah) audio.currentTime = Math.max(0, audio.currentTime - (d.seekOffset || 15));
      });
      navigator.mediaSession.setActionHandler('seekforward', (d) => {
        if (state.currentSurah && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.min(audio.duration, audio.currentTime + (d.seekOffset || 15));
        }
      });
      navigator.mediaSession.setActionHandler('seekto', (d) => {
        if (state.currentSurah && typeof d.seekTime === 'number' && Number.isFinite(audio.duration)) {
          audio.currentTime = Math.max(0, Math.min(audio.duration, d.seekTime));
        }
      });
    } catch {}
  }
}

// Favorites, Reordering, Custom Station CRUD
function toggleFavorite(id) {
  const idx = state.favorites.indexOf(id);
  if (idx >= 0) {
    state.favorites.splice(idx, 1);
    showToast('تمت الإزالة من المفضلة');
  } else {
    state.favorites.push(id);
    showToast('تمت الإضافة إلى المفضلة ⭐');
  }
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function moveFavorite(id, dir) {
  const idx = state.favorites.indexOf(id);
  const newIdx = idx + dir;
  if (idx < 0 || newIdx < 0 || newIdx >= state.favorites.length) return;
  [state.favorites[idx], state.favorites[newIdx]] = [state.favorites[newIdx], state.favorites[idx]];
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  renderStations();
  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function openEditStationModal(station) {
  document.getElementById('stationModalTitle').textContent = 'تعديل القناة الإذاعية';
  document.getElementById('editStationId').value = station.id;
  document.getElementById('newStationName').value = station.name;
  document.getElementById('newStationUrl').value = station.url;
  document.getElementById('newStationGroup').value = station.group || 'محطاتي المضافة';
  document.getElementById('saveStationBtn').textContent = 'حفظ التعديلات';
  document.getElementById('addModal').classList.add('open');
}

function deleteCustomStation(id) {
  state.customStations = state.customStations.filter(s => s.id !== id);
  state.favorites = state.favorites.filter(fid => fid !== id);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  showToast('تم حذف القناة');
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
}

function saveDirectoryStation(station) {
  const exists = state.customStations.some(s => s.url === station.url);
  if (exists) {
    showToast('القناة محفوظة بالفعل في قائمتك');
    return;
  }
  const newItem = {
    id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
    name: station.name,
    url: station.url,
    group: 'محطاتي المضافة',
    isCustom: true
  };
  state.customStations.unshift(newItem);
  state.favorites.push(newItem.id);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);
  showToast(`تم حفظ "${station.name}" في محطاتي والمفضلة ⭐`);
  renderNavAndTabs();
}

// Share / Deep Linking
function buildShareUrl(station, surahNum = null) {
  const base = window.location.origin + window.location.pathname;
  const params = new URLSearchParams();
  if (surahNum && station) {
    params.set('reciter', station.id);
    params.set('surah', String(surahNum));
  } else if (station) {
    params.set('ch', station.id);
  }
  return `${base}?${params.toString()}`;
}

async function shareStationLink(station, surahNum = null) {
  if (!station) {
    showToast('اختر قناة أولاً لمشاركتها');
    return;
  }
  const url = buildShareUrl(station, surahNum);
  const title = surahNum
    ? `${station.name} — سورة ${SURAH_NAMES[surahNum - 1] || surahNum}`
    : station.name;

  if (navigator.share) {
    try {
      await navigator.share({ title: `يونس راديو: ${title}`, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(`تم نسخ الرابط المباشر لـ "${title}" 🔗`);
  } catch {
    showToast(url);
  }
}

// Health Check Engine (tests visible channels safely using temporary <audio> probe)
function probeAudioUrl(url, timeoutMs = 5500) {
  return new Promise((resolve) => {
    if (url.toLowerCase().includes('.m3u8')) {
      fetch(url, { mode: 'no-cors' }).then(() => resolve('ok')).catch(() => resolve('fail'));
      return;
    }
    const probe = new Audio();
    probe.preload = 'metadata';
    let settled = false;
    const done = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      probe.src = '';
      resolve(res);
    };
    const timer = setTimeout(() => done('fail'), timeoutMs);
    probe.addEventListener('loadedmetadata', () => done('ok'));
    probe.addEventListener('canplay', () => done('ok'));
    probe.addEventListener('error', () => done('fail'));
    probe.src = url;
    probe.load();
  });
}

async function runHealthCheck() {
  if (state.healthChecking) return;
  const list = getFilteredStations();
  if (!list.length) return;
  state.healthChecking = true;
  healthCheckBtn.textContent = '⏳ جاري الفحص...';
  list.forEach(s => { state.healthStatus[s.id] = 'checking'; });
  renderStations();

  let okCount = 0;
  let failCount = 0;
  for (const st of list) {
    const res = await probeAudioUrl(st.url);
    state.healthStatus[st.id] = res;
    if (res === 'ok') okCount++; else failCount++;
    renderStations();
  }
  state.healthChecking = false;
  healthCheckBtn.textContent = '🩺 فحص الروابط';
  showToast(`انتهى الفحص: ${okCount} شغال ✅ • ${failCount} متوقف ❌`);
}

// Live Directory Fetcher
async function fetchDirectory(type, value) {
  const cacheKey = `younis_dir_cache_v113_${type}_${value}`;
  let servedFromCache = false;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    if (cached && Array.isArray(cached.items) && cached.items.length > 0) {
      state.directoryStations = cached.items;
      state.directoryLoading = false;
      servedFromCache = true;
      renderStations();
      if (Date.now() - (cached.ts || 0) < 15 * 60 * 1000) return;
    }
  } catch {}

  if (!servedFromCache) {
    state.directoryLoading = true;
    renderStations();
  }

  let endpoint = '';
  if (type === 'country') {
    endpoint = `/json/stations/bycountrycodeexact/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  } else if (type === 'tag') {
    endpoint = `/json/stations/bytag/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  } else {
    endpoint = `/json/stations/byname/${encodeURIComponent(value)}?limit=60&order=clickcount&reverse=true&hidebroken=true`;
  }

  const fetchMirror = async (base) => {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 5500) : null;
    try {
      const res = await fetch(base + endpoint, ctrl ? { signal: ctrl.signal } : undefined);
      if (tmr) clearTimeout(tmr);
      if (!res.ok) throw new Error('HTTP');
      const j = await res.json();
      if (!Array.isArray(j)) throw new Error('BAD');
      return j;
    } catch (e) {
      if (tmr) clearTimeout(tmr);
      throw e;
    }
  };

  let data = null;
  try {
    if (typeof Promise.any === 'function') {
      data = await Promise.any(RADIO_API_MIRRORS.map(fetchMirror));
    } else {
      for (const base of RADIO_API_MIRRORS) {
        try { data = await fetchMirror(base); break; } catch {}
      }
    }
  } catch {}

  state.directoryLoading = false;
  if (!data) {
    if (!servedFromCache) {
      state.directoryStations = [];
      renderStations();
      showToast('تعذر الاتصال بالدليل العالمي، تأكد من الإنترنت');
    }
    return;
  }

  const seenUrls = new Set();
  state.directoryStations = data
    .filter(item => {
      const u = (item.url_resolved || item.url || '').trim();
      if (!u || !u.startsWith('http') || seenUrls.has(u)) return false;
      seenUrls.add(u);
      return true;
    })
    .map(item => ({
      id: 'dir-' + item.stationuuid,
      name: item.name.trim(),
      url: (item.url_resolved || item.url).trim(),
      group: 'دليل المحطات المباشر',
      country: item.country || '',
      bitrate: item.bitrate || 0,
      codec: item.codec || '',
      tags: item.tags || '',
      favicon: (item.favicon || '').trim(),
      isDirectory: true
    }));

  try {
    localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), items: state.directoryStations }));
  } catch {}
  renderStations();
}

// Smart Contextual Banner (Morning / Evening / Friday Kahf / Night Mulk)
function setupSmartBanner() {
  const banner = document.getElementById('smartBanner');
  const iconEl = document.getElementById('smartBannerIcon');
  const msgEl = document.getElementById('smartBannerMsg');
  const actionBtn = document.getElementById('smartBannerActionBtn');

  const now = new Date();
  const day = now.getDay(); // 5 = Friday
  const hr = now.getHours();

  let suggestion = null;
  if (day === 5 && hr >= 6 && hr <= 17) {
    suggestion = {
      icon: '🕌',
      msg: 'جمعة مباركة — هل تود الاستماع إلى سورة الكهف الآن؟',
      btnText: '📖 تشغيل سورة الكهف',
      action: () => {
        const reciter = findStationById('maher') || getAllLocalStations().find(s => s.surahs);
        if (reciter) playSurah(reciter, 18);
      }
    };
  } else if (hr >= 5 && hr < 11) {
    suggestion = {
      icon: '🌅',
      msg: 'صباح الخير — ابدأ يومك بالاستماع إلى أذكار الصباح',
      btnText: '▶ أذكار الصباح',
      action: () => {
        const st = findStationById('athkar-sabah');
        if (st) playStation(st);
      }
    };
  } else if (hr >= 15 && hr < 20) {
    suggestion = {
      icon: '🌇',
      msg: 'مساء الخير — وقت أذكار المساء والسكينة',
      btnText: '▶ أذكار المساء',
      action: () => {
        const st = findStationById('athkar-masa');
        if (st) playStation(st);
      }
    };
  } else if (hr >= 21 || hr < 4) {
    suggestion = {
      icon: '🌙',
      msg: 'قبل النوم — استمع إلى سورة الملك أو آيات السكينة',
      btnText: '▶ سورة الملك',
      action: () => {
        const st = findStationById('surah-al-mulk');
        if (st) playStation(st);
      }
    };
  }

  if (!suggestion) {
    banner.style.display = 'none';
    return;
  }
  iconEl.textContent = suggestion.icon;
  msgEl.textContent = suggestion.msg;
  actionBtn.textContent = suggestion.btnText;
  state.smartBannerAction = suggestion.action;
  banner.style.display = 'flex';
}

// Prayer Times Engine (Aladhan API + GPS + Adhan Audio + Optimized DOM Updates)
function format12Hour(hhmm) {
  const [hStr, mStr] = hhmm.split(':');
  let h = parseInt(hStr, 10);
  const suffix = h >= 12 ? 'م' : 'ص';
  h = h % 12 || 12;
  return `${h}:${mStr} ${suffix}`;
}

function parsePrayerDate(hhmm, dayOffset = 0) {
  const [h, m] = hhmm.split(':').map(n => parseInt(n, 10));
  const d = new Date();
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
}

function playGentleChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.25);
      gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.25 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.25);
      osc.stop(ctx.currentTime + i * 0.25 + 0.7);
    });
  } catch {}
}

function triggerAdhanAudio(prayerName = 'الصلاة') {
  const mKey = (state.prayerCfg && state.prayerCfg.adhanReciter) || 'makkah';
  const entry = MUEZZIN_OPTIONS[mKey] || MUEZZIN_OPTIONS.makkah;
  const urls = entry.urls || [];
  if (window.v92ShowAdhanBar) window.v92ShowAdhanBar(prayerName, 'playing');
  let idx = 0;
  const tryPlay = () => {
    if (idx >= urls.length) {
      playGentleChime();
      setTimeout(() => { if (window.v92StopAdhanNow) window.v92StopAdhanNow(true); }, 2500);
      return;
    }
    adhanAudio.src = urls[idx++];
    adhanAudio.volume = state.targetVolume;
    adhanAudio.play().catch(tryPlay);
  };
  tryPlay();
}
window.v9TestAdhanAudio = function v9TestAdhanAudio() {
  if (!adhanAudio.paused) {
    adhanAudio.pause();
    adhanAudio.currentTime = 0;
    showToast('تم إيقاف تجربة الأذان');
    return;
  }
  triggerAdhanAudio();
  showToast('🔊 جاري تجربة صوت الأذان المختار (اضغط مرة أخرى للإيقاف)');
};

function v10ComputeOfflinePrayers(lat, lng, methodCode) {
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const sinD = d => Math.sin(d * D2R), cosD = d => Math.cos(d * D2R), tanD = d => Math.tan(d * D2R);
  const asinD = x => Math.asin(Math.max(-1, Math.min(1, x))) * R2D;
  const acosD = x => Math.acos(Math.max(-1, Math.min(1, x))) * R2D;
  const atan2D = (y, x) => Math.atan2(y, x) * R2D, acotD = x => Math.atan(1 / x) * R2D;
  const fixA = a => (a % 360 + 360) % 360, fixH = h => (h % 24 + 24) % 24;
  const now = new Date();
  let y = now.getFullYear(), m = now.getMonth() + 1, d = now.getDate();
  if (m <= 2) { y -= 1; m += 12; }
  const A = Math.floor(y / 100), B = 2 - A + Math.floor(A / 4);
  const jDate = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5 - lng / 360;
  const sunPos = jd => {
    const D = jd - 2451545.0, g = fixA(357.529 + 0.98560028 * D), q = fixA(280.459 + 0.98564736 * D);
    const L = fixA(q + 1.915 * sinD(g) + 0.020 * sinD(2 * g)), e = 23.439 - 0.00000036 * D;
    return { decl: asinD(sinD(e) * sinD(L)), eqT: q / 15 - fixH(atan2D(cosD(e) * sinD(L), cosD(L)) / 15) };
  };
  const mid = t => fixH(12 - sunPos(jDate + t).eqT);
  const angT = (ang, t, dir) => {
    const decl = sunPos(jDate + t).decl, noon = mid(t);
    const cv = (-sinD(ang) - sinD(decl) * sinD(lat)) / (cosD(decl) * cosD(lat));
    if (cv < -1 || cv > 1) return dir === 'ccw' ? 5 : 19;
    return noon + (dir === 'ccw' ? -acosD(cv) / 15 : acosD(cv) / 15);
  };
  const asrT = t => { const decl = sunPos(jDate + t).decl; return angT(-acotD(1 + tanD(Math.abs(lat - decl))), t, 'cw'); };
  const isEgypt = String(methodCode) === '5', fajrAng = isEgypt ? 19.5 : 18.5;
  let ts = { Fajr: 5/24, Dhuhr: 12/24, Asr: 13/24, Maghrib: 18/24, Isha: 19/24 };
  for (let i = 0; i < 2; i++) {
    const F = angT(fajrAng, ts.Fajr, 'ccw'), D = mid(ts.Dhuhr), As = asrT(ts.Asr), M = angT(0.833, ts.Maghrib, 'cw');
    const I = isEgypt ? angT(17.5, ts.Isha, 'cw') : (M + 1.5);
    ts = { Fajr: F/24, Dhuhr: D/24, Asr: As/24, Maghrib: M/24, Isha: I/24 };
  }
  const tz = -now.getTimezoneOffset() / 60;
  const fmt = h => { const mins = Math.round(fixH(h) * 60) % 1440; return String(Math.floor(mins / 60)).padStart(2, '0') + ':' + String(mins % 60).padStart(2, '0'); };
  const out = {};
  for (const k of Object.keys(ts)) { let hr = ts[k] * 24 + tz - lng / 15; if (k === 'Dhuhr' || k === 'Maghrib') hr += 1 / 60; out[k] = fmt(hr); }
  return out;
}

function v10ApplyOfflinePrayerFallback() {
  try {
    let lat = 18.2164, lng = 42.5053, method = '4';
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat; lng = state.prayerCfg.gpsCoords.lng;
    } else if (typeof CITY_COORDS !== 'undefined' && CITY_COORDS[state.prayerCfg.cityVal]) {
      lat = CITY_COORDS[state.prayerCfg.cityVal].lat; lng = CITY_COORDS[state.prayerCfg.cityVal].lng;
      const parts = state.prayerCfg.cityVal.split('|'); method = parts[2] || '4';
    } else if (state.prayerCfg.cityVal && state.prayerCfg.cityVal.includes('|')) {
      const parts = state.prayerCfg.cityVal.split('|'); method = parts[2] || '4';
      if (parts[1] === 'Egypt') { lat = 30.0444; lng = 31.2357; }
    }
    state.prayerTimings = v10ComputeOfflinePrayers(lat, lng, method);
    let hijriText = '', gregToday = '';
    try { hijriText = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch {}
    try { gregToday = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch {}
    const pdEl = document.getElementById('prayerDateText'); if (pdEl && hijriText) pdEl.textContent = hijriText;
    const zdEl = document.getElementById('zenDate'); if (zdEl) zdEl.textContent = gregToday ? `${hijriText}  •  ${gregToday}` : hijriText;
    if (window.v9ApplyAutoPrayerTheme) window.v9ApplyAutoPrayerTheme();
    if (window.v8RenderHomeView && state.activeCategory === 'HOME') window.v8RenderHomeView();
    updatePrayerUI();
  } catch {}
}

async function loadPrayerTimes() {
  const pill = document.getElementById('nextPrayerPill');
  state.lastRenderedNextPrayerKey = null;
  v10ApplyOfflinePrayerFallback();

  try {
    let url = '';
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      const { lat, lng } = state.prayerCfg.gpsCoords;
      url = `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lng}&method=4`;
    } else {
      const [city, country, method] = state.prayerCfg.cityVal.split('|');
      url = `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=${encodeURIComponent(country)}&method=${method}`;
    }
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 7000) : null;
    const res = await fetch(url, ctrl ? { signal: ctrl.signal } : undefined);
    if (tmr) clearTimeout(tmr);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const t = json.data.timings;
    state.prayerTimings = { Fajr: t.Fajr.slice(0, 5), Dhuhr: t.Dhuhr.slice(0, 5), Asr: t.Asr.slice(0, 5), Maghrib: t.Maghrib.slice(0, 5), Isha: t.Isha.slice(0, 5) };
    const hijri = json.data.date.hijri;
    const hijriText = `${hijri.day} ${hijri.month.ar} ${hijri.year} هـ`;
    let gregToday = '';
    try { gregToday = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch {}
    document.getElementById('prayerDateText').textContent = hijriText;
    document.getElementById('zenDate').textContent = gregToday ? `${hijriText}  •  ${gregToday}` : hijriText;
    if (window.v9ApplyAutoPrayerTheme) window.v9ApplyAutoPrayerTheme();
    if (window.v8RenderHomeView && state.activeCategory === 'HOME') window.v8RenderHomeView();
    updatePrayerUI();
  } catch {
    if (!state.prayerTimings && pill) pill.textContent = '🕌 تعذر جلب المواقيت حالياً';
  }
}

function renderPrayerGridCells(nextKey) {
  const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  const grid = document.getElementById('prayerGrid');
  grid.innerHTML = keys.map(k => `
    <div class="prayer-cell ${k === nextKey ? 'upcoming' : ''}">
      <span class="p-name">${PRAYER_AR[k]}</span>
      <span class="p-time">${format12Hour(state.prayerTimings[k])}</span>
    </div>
  `).join('');
  state.lastRenderedNextPrayerKey = nextKey;
}

function updatePrayerUI() {
  if (window.v4CheckRadioAlarm) window.v4CheckRadioAlarm();
  const now = new Date();
  // Clock rendering for Desk & Car modes is handled exclusively by updateCockpitClocks() (zero flicker!)

  // Track listening stats once per second while playing
  if (state.isPlaying && state.currentStation) {
    const tKey = todayKey();
    if (state.stats.day !== tKey) {
      state.stats.day = tKey;
      state.stats.todaySec = 0;
    }
    state.stats.todaySec++;
    state.stats.totalSec++;
    const stName = state.currentStation.name;
    state.stats.plays[stName] = (state.stats.plays[stName] || 0) + 1;
    if (state.stats.totalSec % 15 === 0) saveJSON(STORAGE_KEYS.STATS, state.stats);
  }

  if (!state.prayerTimings) return;
  const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  let nextKey = null;
  let nextDate = null;

  for (const k of keys) {
    const dt = parsePrayerDate(state.prayerTimings[k], 0);
    const diffSec = Math.floor((now - dt) / 1000);
    const triggerId = `${now.toDateString()}-${k}`;

    // Configurable pre-prayer preparation reminder (Default: 5 minutes before prayer + gentle chime!)
    const preMin = state.prayerCfg.preReminderMin !== undefined ? Number(state.prayerCfg.preReminderMin) : 5;
    const preSec = Math.floor((dt - now) / 1000);
    if (preMin > 0 && preSec > (preMin * 60 - 25) && preSec <= (preMin * 60) && state.lastPreReminderKey !== triggerId) {
      state.lastPreReminderKey = triggerId;
      playGentleChime();
      const preMsg = `🕌 استعد للصلاة — يتبقى ${preMin} دقائق على أذان ${PRAYER_AR[k]}`;
      showToast(preMsg);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('يونس راديو — الاستعداد للصلاة', { body: preMsg, icon: './icons/icon-192.png' }); } catch {}
      }
      if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('pre', PRAYER_AR[k], preMsg);
    }

    // Exact prayer time trigger
    if (diffSec >= 0 && diffSec < 45 && state.lastTriggeredPrayerKey !== triggerId) {
      state.lastTriggeredPrayerKey = triggerId;
      const wasPlaying = state.isPlaying;
      if (state.prayerCfg.pauseAtPrayer && wasPlaying) {
        state.pausedForPrayer = true;
        pauseAudio(`🕌 توقف تلقائياً لدخول وقت صلاة ${PRAYER_AR[k]}`, true);
        showToast(`🕌 حان الآن موعد أذان ${PRAYER_AR[k]} — تم إيقاف الراديو تلقائياً`);
        if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('adhan', PRAYER_AR[k], `حان الآن موعد أذان ${PRAYER_AR[k]} — تم إيقاف الراديو تلقائياً`);
      }
      if (!state.prayerCfg.pauseAtPrayer || !wasPlaying) {
        if (window.v5NotifyPrayerEvent) window.v5NotifyPrayerEvent('adhan', PRAYER_AR[k], `حان الآن موعد أذان ${PRAYER_AR[k]}`);
      }
      if (state.prayerCfg.playAdhanAudio) {
        triggerAdhanAudio(PRAYER_AR[k]);
      } else if (state.pausedForPrayer && window.v92ShowAdhanBar) {
        window.v92ShowAdhanBar(PRAYER_AR[k], 'dua');
      }
      const rawResume = state.prayerCfg.resumeAfterMin;
      if (state.prayerCfg.pauseAtPrayer && wasPlaying) {
        clearTimeout(state.prayerResumeTimerId);
        if (String(rawResume) === 'after_adhan') {
          if (!state.prayerCfg.playAdhanAudio) {
            state.prayerResumeTimerId = setTimeout(() => {
              if (state.pausedForPrayer && state.currentStation && !state.isPlaying && window.v92FreshRecoverPlayback) {
                state.pausedForPrayer = false;
                window.v92FreshRecoverPlayback('تم استئناف البث تلقائياً بعد الأذان 🔊');
              }
            }, 3 * 60 * 1000);
          }
        } else {
          const resumeMin = Number(rawResume || 0);
          if (resumeMin > 0) {
            state.prayerResumeTimerId = setTimeout(() => {
              if (state.pausedForPrayer && state.currentStation && !state.isPlaying) {
                state.pausedForPrayer = false;
                if (window.v92FreshRecoverPlayback) window.v92FreshRecoverPlayback('تم استئناف تشغيل الراديو تلقائياً بعد الصلاة 🔊');
                else togglePlayPause();
              }
            }, resumeMin * 60 * 1000);
          }
        }
      }
    }

    if (dt > now && !nextKey) {
      nextKey = k;
      nextDate = dt;
    }
  }

  if (!nextKey) {
    nextKey = 'Fajr';
    nextDate = parsePrayerDate(state.prayerTimings.Fajr, 1);
  }

  const remSec = Math.max(0, Math.floor((nextDate - now) / 1000));
  const hh = String(Math.floor(remSec / 3600)).padStart(2, '0');
  const mm = String(Math.floor((remSec % 3600) / 60)).padStart(2, '0');
  const ss = String(remSec % 60).padStart(2, '0');
  const pillText = `🕌 الصلاة القادمة: ${PRAYER_AR[nextKey]} بعد ${hh}:${mm}:${ss}`;

  const remMinTotal = Math.ceil(remSec / 60);
  const shortRem = remMinTotal >= 60 ? `${Math.floor(remMinTotal / 60)}س ${remMinTotal % 60}د` : `${remMinTotal}د`;
  const nextTime12 = format12Hour(state.prayerTimings[nextKey]);
  const cityLabel = (typeof window.v8GetActiveCityName === 'function') ? window.v8GetActiveCityName() : 'أبها';
  const hijriStr = document.getElementById('prayerDateText')?.textContent?.trim() || '';
  let gregStr = '';
  try {
    gregStr = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
  } catch { gregStr = now.toLocaleDateString('ar'); }
  state.nextPrayerInfo = {
    key: nextKey,
    arName: PRAYER_AR[nextKey],
    nextTime12,
    nextEpochMs: nextDate.getTime(),
    countdown: `${hh}:${mm}:${ss}`,
    remSec,
    cityLabel,
    hijriStr,
    gregStr,
    shortText: `${PRAYER_AR[nextKey]} ${shortRem}`,
    fullText: pillText
  };
  if (window.v8SyncPrayerDisplays) window.v8SyncPrayerDisplays(state.nextPrayerInfo);
  const diPrayerPill = document.getElementById('diCompactPrayer');
  if (diPrayerPill) diPrayerPill.textContent = state.nextPrayerInfo.shortText;
  const diExpPrayer = document.getElementById('diExpPrayerBadge');
  if (diExpPrayer) diExpPrayer.textContent = `🕌 ${state.nextPrayerInfo.shortText}`;

  document.getElementById('nextPrayerPill').textContent = pillText;
  document.getElementById('zenPrayerPill').textContent = pillText;

  // Only re-render grid cells when nextKey actually changes!
  if (state.lastRenderedNextPrayerKey !== nextKey) {
    renderPrayerGridCells(nextKey);
  }
}

// Surahs Modal & Quran Text Reader
function openSurahModal(station) {
  state.activeSurahModalStation = station;
  document.getElementById('surahModalTitle').textContent = `القارئ: ${station.name}`;
  document.getElementById('surahModalSub').textContent = `${station.surahs.rewaya} — ${station.surahs.list.length} سورة متاحة`;
  document.getElementById('surahSearchInput').value = '';
  renderSurahGrid('');
  document.getElementById('surahModal').classList.add('open');
}

function renderSurahGrid(query) {
  if (window.v4RenderSurahGridEnhanced) { window.v4RenderSurahGridEnhanced(query); return; }
  const station = state.activeSurahModalStation;
  if (!station) return;
  const grid = document.getElementById('surahGrid');
  const qNorm = normalizeArabic(query);
  grid.innerHTML = '';

  station.surahs.list.forEach(num => {
    const name = SURAH_NAMES[num - 1] || ('سورة ' + num);
    if (qNorm && !normalizeArabic(name).includes(qNorm) && !String(num).includes(qNorm)) return;

    const isActive = state.currentSurah && state.currentSurah.station.id === station.id && state.currentSurah.surahNum === num;
    const savedPos = state.surahPositions[`${station.id}:${num}`] || 0;

    const btn = document.createElement('button');
    btn.className = 'surah-btn' + (isActive ? ' active' : '');
    btn.innerHTML = `
      <span><span class="surah-num">${num}.</span> سورة ${name}</span>
      ${savedPos > 10 ? `<span class="surah-resume-dot" title="استكمال من ${formatTimeMMSS(savedPos)}">●</span>` : ''}
    `;
    btn.onclick = () => playSurah(station, num);
    grid.appendChild(btn);
  });
}

async function openQuranTextModal() {
  if (window.v4OpenQuranTextEnhanced) { return window.v4OpenQuranTextEnhanced(); }
  if (!state.currentSurah) {
    showToast('اختر سورة من أي قارئ أولاً لقراءتها');
    return;
  }
  const { surahNum, station } = state.currentSurah;
  const sName = SURAH_NAMES[surahNum - 1] || surahNum;
  const box = document.getElementById('quranTextBox');
  document.getElementById('quranTextTitle').textContent = `📖 سورة ${sName}`;
  document.getElementById('quranTextSub').textContent = `بصوت ${station.name}`;
  box.style.fontSize = state.quranFontSize + 'px';
  document.getElementById('quranTextModal').classList.add('open');

  if (state.quranTextCache[surahNum]) {
    box.innerHTML = state.quranTextCache[surahNum];
    return;
  }

  box.innerHTML = '<div style="text-align:center; padding:24px;">⏳ جاري تحميل آيات السورة الكريمة...</div>';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    const ayahs = json.data.ayahs || [];
    const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';

    let html = '';
    if (surahNum !== 1 && surahNum !== 9) {
      html += `<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
    }
    html += ayahs.map((a, idx) => {
      let txt = a.text;
      if (idx === 0 && surahNum !== 1 && surahNum !== 9 && txt.startsWith(bismillahPrefix)) {
        txt = txt.slice(bismillahPrefix.length);
      }
      return `${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span>`;
    }).join(' ');

    state.quranTextCache[surahNum] = html;
    box.innerHTML = html;
  } catch {
    box.innerHTML = '<div style="text-align:center; padding:24px; color:var(--danger);">تعذر تحميل نص السورة حالياً، تأكد من الاتصال بالإنترنت.</div>';
  }
}

// Tasbih Counter
function renderTasbihUI() {
  const tKey = todayKey();
  if (state.tasbih.day !== tKey) {
    state.tasbih.day = tKey;
    state.tasbih.todayTotal = 0;
  }
  document.getElementById('tasbihPhraseSelect').value = state.tasbih.phrase;
  document.getElementById('tasbihTargetSelect').value = String(state.tasbih.target);
  document.getElementById('tasbihCountVal').textContent = state.tasbih.count;
  document.getElementById('tasbihTargetSub').textContent =
    state.tasbih.target > 0 ? `من ${state.tasbih.target}` : 'عدّاد مفتوح';
  document.getElementById('tasbihTodayBadge').textContent = `إجمالي اليوم: ${state.tasbih.todayTotal}`;
  const topBtn = document.getElementById('topTasbihBtn');
  if (topBtn) {
    topBtn.textContent = state.tasbih.todayTotal > 0 ? `📿 السبحة (${state.tasbih.todayTotal})` : '📿 السبحة';
  }
}

// Listening Stats Modal
function renderStatsModal() {
  const todayMins = Math.floor((state.stats.todaySec || 0) / 60);
  const totalMins = Math.floor((state.stats.totalSec || 0) / 60);
  document.getElementById('statTodayMins').textContent = `${todayMins} دقيقة`;
  document.getElementById('statTotalMins').textContent = totalMins >= 60
    ? `${(totalMins / 60).toFixed(1)} ساعة`
    : `${totalMins} دقيقة`;

  const top = Object.entries(state.stats.plays || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const container = document.getElementById('topStationsList');
  if (!top.length) {
    container.innerHTML = '<div class="empty-state" style="padding:18px;">لا توجد بيانات استماع مسجلة بعد.</div>';
    return;
  }
  container.innerHTML = top.map(([name, secs], i) => `
    <div class="top-station-item">
      <span>${i + 1}. ${escapeHtml(name)}</span>
      <span class="pill">${Math.max(1, Math.round(secs / 60))} د</span>
    </div>
  `).join('');
}

// Zen & Car Overlays Sync
function syncOverlayUI() {
  const title = state.currentStation ? playerName.textContent : 'اختر قناة للبدء';
  const statusTxt = playerStatus.textContent || 'جاهز للتشغيل';

  document.getElementById('zenStationName').textContent = title;
  document.getElementById('zenStatus').textContent = statusTxt;
  document.getElementById('zenPlayBtn').textContent = state.isPlaying ? '⏸' : '▶';

  document.getElementById('carStationName').textContent = title;
  document.getElementById('carStationSub').textContent = statusTxt;
  document.getElementById('carPlayBtn').innerHTML = state.isPlaying
    ? '<span>⏸</span><span>إيقاف</span>'
    : '<span>▶</span><span>تشغيل</span>';

  renderCarFavs();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
}

function renderCarFavs() {
  const grid = document.getElementById('carFavsGrid');
  if (!grid) return;
  const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
  const favStations = state.favorites.map(id => allMap.get(id)).filter(Boolean).slice(0, 8);
  grid.innerHTML = '';
  favStations.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'car-fav-btn' + (state.currentStation && state.currentStation.id === st.id ? ' active' : '');
    btn.innerHTML = `<span class="car-fav-idx">${idx + 1}</span><span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(st.name)}</span>`;
    btn.onclick = () => {
      state.activeQueue = favStations;
      playStation(st);
    };
    grid.appendChild(btn);
  });
}

// Sleep Timer with Smooth Fade-out
function setSleepTimer(minutes) {
  clearInterval(state.sleepTimerId);
  if (!minutes || minutes <= 0) {
    state.sleepEndTime = null;
    timerBadge.style.display = 'none';
    return;
  }
  state.sleepEndTime = Date.now() + minutes * 60 * 1000;
  timerBadge.style.display = 'inline-block';
  showToast(`سيتم إيقاف الراديو تلقائياً بعد ${minutes} دقيقة`);

  const updateBadge = () => {
    const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
    if (rem <= 0) {
      clearInterval(state.sleepTimerId);
      pauseAudio('انتهى مؤقت النوم', true);
      timerBadge.style.display = 'none';
      sleepTimerSelect.value = '0';
      showToast('انتهى مؤقت النوم — تم إيقاف الراديو بلطف 🌙');
      return;
    }
    const m = Math.floor(rem / 60);
    const s = String(rem % 60).padStart(2, '0');
    timerBadge.textContent = `⏱️ ${m}:${s}`;
  };
  updateBadge();
  state.sleepTimerId = setInterval(updateBadge, 1000);
}

// Sidebar Drawer Helper
function setMenuOpen(open) {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('menuToggleBtn');
  sidebar.classList.toggle('open', open);
  document.getElementById('sidebarBackdrop').classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
  toggle.setAttribute('aria-expanded', String(open));
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ==================== Event Bindings ====================
playPauseBtn.onclick = togglePlayPause;
document.getElementById('prevBtn').onclick = () => playAdjacent(-1);
document.getElementById('nextBtn').onclick = () => playAdjacent(1);
document.getElementById('shareCurrentBtn').onclick = () => {
  shareStationLink(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
};

// Surah seekbar controls
surahSeekSlider.oninput = (e) => {
  if (!state.currentSurah) return;
  audio.currentTime = Number(e.target.value);
};
document.getElementById('seekBackBtn').onclick = () => {
  if (state.currentSurah) audio.currentTime = Math.max(0, audio.currentTime - 15);
};
document.getElementById('seekFwdBtn').onclick = () => {
  if (state.currentSurah && Number.isFinite(audio.duration)) {
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 15);
  }
};
speedToggleBtn.onclick = () => {
  state.speedIdx = (state.speedIdx + 1) % SPEED_OPTIONS.length;
  const spd = SPEED_OPTIONS[state.speedIdx];
  audio.playbackRate = spd;
  speedToggleBtn.textContent = `${spd}x`;
  showToast(`سرعة التلاوة: ${spd}x`);
};
document.getElementById('readSurahTextBtn').onclick = openQuranTextModal;
document.getElementById('fontSmallerBtn').onclick = () => {
  state.quranFontSize = Math.max(16, state.quranFontSize - 2);
  document.getElementById('quranTextBox').style.fontSize = state.quranFontSize + 'px';
  saveJSON(STORAGE_KEYS.QURAN_FONT, state.quranFontSize);
};
document.getElementById('fontLargerBtn').onclick = () => {
  state.quranFontSize = Math.min(40, state.quranFontSize + 2);
  document.getElementById('quranTextBox').style.fontSize = state.quranFontSize + 'px';
  saveJSON(STORAGE_KEYS.QURAN_FONT, state.quranFontSize);
};

// Volume
applyVolume(loadJSON(STORAGE_KEYS.VOL, 80), false);
volumeSlider.oninput = (e) => applyVolume(Number(e.target.value), false);
document.getElementById('volDownBtn').onclick = () => applyVolume(Number(volumeSlider.value) - 10, true);
document.getElementById('volUpBtn').onclick = () => applyVolume(Number(volumeSlider.value) + 10, true);
muteBtn.onclick = () => {
  audio.muted = !audio.muted;
  muteBtn.textContent = audio.muted ? '🔇' : (state.targetVolume < 0.45 ? '🔉' : '🔊');
  showToast(audio.muted ? 'تم كتم الصوت 🔇' : 'تم تشغيل الصوت 🔊');
};

sleepTimerSelect.onchange = (e) => setSleepTimer(Number(e.target.value));

// Search
searchInput.oninput = (e) => {
  state.searchQuery = e.target.value;
  searchClearBtn.classList.toggle('visible', state.searchQuery.length > 0);
  renderStations();
};
searchClearBtn.onclick = () => {
  searchInput.value = '';
  state.searchQuery = '';
  searchClearBtn.classList.remove('visible');
  renderStations();
  searchInput.focus();
};

document.getElementById('surahSearchInput').oninput = (e) => renderSurahGrid(e.target.value);
healthCheckBtn.onclick = () => openAuditModal('CURRENT_VIEW', true);

// Smart banner buttons
document.getElementById('smartBannerActionBtn').onclick = () => {
  if (state.smartBannerAction) state.smartBannerAction();
};
document.getElementById('smartBannerCloseBtn').onclick = () => {
  document.getElementById('smartBanner').style.display = 'none';
};

// Theme & Sidebar
const _thSel = document.getElementById('themeSelect');
if (_thSel) _thSel.onchange = (e) => setTheme(e.target.value);
document.getElementById('menuToggleBtn').onclick = () => {
  setMenuOpen(!document.getElementById('sidebar').classList.contains('open'));
};
document.getElementById('sidebarCloseBtn').onclick = () => setMenuOpen(false);
document.getElementById('sidebarBackdrop').onclick = () => setMenuOpen(false);
window.matchMedia('(min-width: 981px)').addEventListener('change', (mq) => {
  if (mq.matches) setMenuOpen(false);
});

// Keep content above player bar dynamically
const playerBarEl = document.getElementById('playerBar');
const syncPlayerHeight = () => {
  document.documentElement.style.setProperty('--player-h', playerBarEl.offsetHeight + 'px');
};
if ('ResizeObserver' in window) new ResizeObserver(syncPlayerHeight).observe(playerBarEl);
syncPlayerHeight();

// Topbar & Prayer controls
const _tpBtn = document.getElementById('togglePrayerBarBtn');
if (_tpBtn) {
  _tpBtn.onclick = () => {
    const pm = document.getElementById('prayerSettingsModal');
    if (pm) pm.classList.add('open');
  };
}

const citySelect = document.getElementById('citySelect');
const gpsOptGroup = document.getElementById('gpsOptGroup');
const pauseAtPrayerToggle = document.getElementById('pauseAtPrayerToggle');
const playAdhanAudioToggle = document.getElementById('playAdhanAudioToggle');
const resumeAfterSelect = document.getElementById('resumeAfterSelect');

if (state.prayerCfg.gpsCoords) gpsOptGroup.style.display = '';
citySelect.value = state.prayerCfg.cityVal || 'Abha|Saudi Arabia|4';
pauseAtPrayerToggle.checked = !!state.prayerCfg.pauseAtPrayer;
playAdhanAudioToggle.checked = !!state.prayerCfg.playAdhanAudio;
resumeAfterSelect.value = String(state.prayerCfg.resumeAfterMin ?? 'after_adhan');
document.getElementById('prayerBar').style.display = state.prayerCfg.barVisible === false ? 'none' : 'flex';

citySelect.onchange = () => {
  state.prayerCfg.cityVal = citySelect.value;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  loadPrayerTimes();
};

document.getElementById('gpsLocationBtn').onclick = () => {
  if (!navigator.geolocation) {
    showToast('المتصفح لا يدعم تحديد الموقع الجغرافي');
    return;
  }
  showToast('جاري تحديد موقعك لحساب مواقيت الصلاة...');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.prayerCfg.gpsCoords = {
        lat: Number(pos.coords.latitude.toFixed(4)),
        lng: Number(pos.coords.longitude.toFixed(4))
      };
      state.prayerCfg.cityVal = 'GPS';
      gpsOptGroup.style.display = '';
      citySelect.value = 'GPS';
      saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
      loadPrayerTimes();
      showToast('تم تحديث مواقيت الصلاة حسب موقعك الحالي 📍');
    },
    () => showToast('تعذر الحصول على الموقع — تأكد من السماح بالوصول للموقع')
  );
};

pauseAtPrayerToggle.onchange = () => {
  state.prayerCfg.pauseAtPrayer = pauseAtPrayerToggle.checked;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  showToast(pauseAtPrayerToggle.checked ? 'تم تفعيل الإيقاف التلقائي عند الأذان 🕌' : 'تم إلغاء الإيقاف التلقائي عند الأذان');
};

playAdhanAudioToggle.onchange = () => {
  state.prayerCfg.playAdhanAudio = playAdhanAudioToggle.checked;
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
  showToast(playAdhanAudioToggle.checked ? 'سيتم تشغيل صوت الأذان عند دخول الوقت 🔊' : 'تم إيقاف صوت الأذان التلقائي');
};
const adhanReciterSel = document.getElementById('adhanReciterSelect');
if (adhanReciterSel) {
  adhanReciterSel.value = state.prayerCfg.adhanReciter || 'makkah';
  adhanReciterSel.onchange = () => {
    state.prayerCfg.adhanReciter = adhanReciterSel.value;
    saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
    showToast('تم حفظ صوت المؤذن المختار ✅');
  };
}
const testAdhanBtn = document.getElementById('testAdhanBtn');
if (testAdhanBtn) {
  testAdhanBtn.onclick = () => { if (window.v9TestAdhanAudio) window.v9TestAdhanAudio(); };
}

const preReminderSelect = document.getElementById('preReminderSelect');
if (preReminderSelect) {
  preReminderSelect.value = String(state.prayerCfg.preReminderMin ?? 5);
  preReminderSelect.onchange = () => {
    state.prayerCfg.preReminderMin = Number(preReminderSelect.value);
    saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
    showToast(state.prayerCfg.preReminderMin > 0 ? `🔔 تم ضبط تنبيه الاستعداد قبل الصلاة بـ ${state.prayerCfg.preReminderMin} دقائق` : 'تم إيقاف التنبيه المسبق');
  };
}
resumeAfterSelect.onchange = () => {
  const val = resumeAfterSelect.value;
  state.prayerCfg.resumeAfterMin = val === 'after_adhan' ? 'after_adhan' : Number(val);
  saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
};

// Directory Events
document.getElementById('dirPresets').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#dirPresets .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  fetchDirectory(chip.dataset.type, chip.dataset.val);
});
document.getElementById('dirSearchBtn').onclick = () => {
  const q = document.getElementById('dirSearchInput').value.trim();
  if (!q) return;
  document.querySelectorAll('#dirPresets .chip').forEach(c => c.classList.remove('active'));
  fetchDirectory('search', q);
};
document.getElementById('dirSearchInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('dirSearchBtn').click();
});
findAltBtn.onclick = () => {
  if (!state.currentStation) return;
  const hint = state.currentStation.searchHint || state.currentStation.name.split(' ')[0];
  state.activeCategory = 'DIRECTORY';
  document.getElementById('dirSearchInput').value = hint;
  renderNavAndTabs();
  fetchDirectory('search', hint);
  showToast(`جاري البحث عن روابط بديلة لـ ${state.currentStation.name}...`);
};

// Add / Edit Custom Station
document.getElementById('openAddModalBtn').onclick = () => {
  setMenuOpen(false);
  document.getElementById('stationModalTitle').textContent = 'إضافة قناة إذاعية جديدة';
  document.getElementById('editStationId').value = '';
  document.getElementById('newStationName').value = '';
  document.getElementById('newStationUrl').value = '';
  document.getElementById('newStationGroup').value = 'أغاني وترفيه';
  document.getElementById('saveStationBtn').textContent = 'حفظ وتشغيل';
  document.getElementById('addModal').classList.add('open');
};

document.getElementById('saveStationBtn').onclick = () => {
  const editId = document.getElementById('editStationId').value;
  const name = document.getElementById('newStationName').value.trim();
  const url = document.getElementById('newStationUrl').value.trim();
  const group = document.getElementById('newStationGroup').value;
  if (!name || !url) {
    showToast('من فضلك أدخل اسم القناة ورابط البث');
    return;
  }

  if (editId) {
    const existing = state.customStations.find(s => s.id === editId);
    if (existing) {
      existing.name = name;
      existing.url = url;
      existing.group = group;
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
      closeModal('addModal');
      renderNavAndTabs();
      renderStations();
      showToast('تم حفظ تعديلات القناة ✅');
      return;
    }
  }

  const newStation = { id: 'custom-' + Date.now(), name, url, group, isCustom: true };
  state.customStations.unshift(newStation);
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  closeModal('addModal');
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  state.activeQueue = [newStation, ...getAllLocalStations()];
  playStation(newStation);
  showToast('تمت إضافة القناة وتشغيلها ✅');
};

// Tools Modals: Tasbih, Stats, Zen, Car
document.getElementById('openTasbihBtn').onclick = () => {
  setMenuOpen(false);
  renderTasbihUI();
  document.getElementById('tasbihModal').classList.add('open');
};
document.getElementById('tasbihPhraseSelect').onchange = (e) => {
  state.tasbih.phrase = e.target.value;
  state.tasbih.count = 0;
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihTargetSelect').onchange = (e) => {
  state.tasbih.target = Number(e.target.value);
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihTapBtn').onclick = () => {
  state.tasbih.count++;
  state.tasbih.todayTotal++;
  if (navigator.vibrate) navigator.vibrate(15);
  const reachedTarget = state.tasbih.target > 0 && state.tasbih.count >= state.tasbih.target;
  if (window.v92PlayTasbihSound) window.v92PlayTasbihSound(reachedTarget);
  if (reachedTarget) {
    showToast(`تقبل الله! أتممت ${state.tasbih.target} من "${state.tasbih.phrase}" ✨`);
    if (navigator.vibrate) navigator.vibrate([30, 50, 30]);
    state.tasbih.count = 0;
  }
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};
document.getElementById('tasbihResetBtn').onclick = () => {
  state.tasbih.count = 0;
  saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
  renderTasbihUI();
};

document.getElementById('openStatsBtn').onclick = () => {
  setMenuOpen(false);
  renderStatsModal();
  document.getElementById('statsModal').classList.add('open');
};
document.getElementById('resetStatsBtn').onclick = () => {
  state.stats = { day: todayKey(), todaySec: 0, totalSec: 0, plays: {} };
  saveJSON(STORAGE_KEYS.STATS, state.stats);
  renderStatsModal();
  showToast('تم مسح الإحصائيات المحلية');
};

// Zen & Car Mode
document.getElementById('openZenBtn').onclick = () => {
  setMenuOpen(false);
  syncOverlayUI();
  document.getElementById('zenOverlay').classList.add('open');
  if (window.v95UpdateCockpitClocks) window.v95UpdateCockpitClocks();
  updatePrayerUI();
  requestWakeLock(true);
};
document.getElementById('closeZenBtn').onclick = () => { document.getElementById('zenOverlay').classList.remove('open'); releaseWakeLockIfAuto(); };
document.getElementById('zenPlayBtn').onclick = togglePlayPause;
document.getElementById('zenPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('zenNextBtn').onclick = () => playAdjacent(1);

document.getElementById('openCarBtn').onclick = () => {
  setMenuOpen(false);
  syncOverlayUI();
  document.getElementById('carOverlay').classList.add('open');
  if (window.v95UpdateCockpitClocks) window.v95UpdateCockpitClocks();
  requestWakeLock(true);
};
document.getElementById('closeCarBtn').onclick = () => { document.getElementById('carOverlay').classList.remove('open'); releaseWakeLockIfAuto(); };
document.getElementById('carPlayBtn').onclick = togglePlayPause;
document.getElementById('carPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('carNextBtn').onclick = () => playAdjacent(1);

// Export / Import
document.getElementById('exportBtn').onclick = () => {
  const payload = {
    version: APP_VERSION,
    exportedAt: new Date().toISOString(),
    favorites: state.favorites,
    customStations: state.customStations,
    prayerCfg: state.prayerCfg,
    surahPositions: state.surahPositions,
    tasbih: state.tasbih,
    v7Data: loadJSON('younis_v7_data', null),
    v92Notes: loadJSON('younis_v92_notes', null),
    ramadanJuz: loadJSON('younis_v96_ramadan_juz', null)
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `younis-radio-backup-${APP_VERSION}.json`;
  a.click();
  showToast('تم تصدير نسخة احتياطية من قنواتك وإعداداتك');
};

document.getElementById('importBtn').onclick = () => document.getElementById('importFile').click();
document.getElementById('importFile').onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      if (Array.isArray(parsed.favorites)) state.favorites = parsed.favorites;
      if (Array.isArray(parsed.customStations)) state.customStations = parsed.customStations;
      if (parsed.prayerCfg) state.prayerCfg = { ...state.prayerCfg, ...parsed.prayerCfg };
      if (parsed.surahPositions) state.surahPositions = { ...state.surahPositions, ...parsed.surahPositions };
      if (parsed.tasbih) { state.tasbih = { ...state.tasbih, ...parsed.tasbih }; saveJSON(STORAGE_KEYS.TASBIH, state.tasbih); }
      if (parsed.v7Data) saveJSON('younis_v7_data', parsed.v7Data);
      if (parsed.v92Notes) saveJSON('younis_v92_notes', parsed.v92Notes);
      if (parsed.ramadanJuz) saveJSON('younis_v96_ramadan_juz', parsed.ramadanJuz);
      saveJSON(STORAGE_KEYS.FAVS, state.favorites);
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
      saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
      saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
      renderNavAndTabs();
      renderStations();
      showToast('تم استيراد النسخة الاحتياطية بنجاح ✅');
    } catch {
      showToast('ملف النسخة الاحتياطية غير صالح');
    }
  };
  reader.readAsText(file);
};

// Delegated modal close handlers (guaranteed to work on ALL modals including Theme Studio!)
document.addEventListener('click', (e) => {
  const closeBtn = e.target.closest('[data-close]');
  if (closeBtn) {
    e.preventDefault();
    e.stopPropagation();
    closeModal(closeBtn.dataset.close);
    return;
  }
  if (e.target.classList && e.target.classList.contains('modal-backdrop')) {
    e.target.classList.remove('open');
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMenuOpen(false);
    document.querySelectorAll('.modal-backdrop.open, .fullscreen-overlay.open, .now-playing-sheet.open').forEach(el => el.classList.remove('open'));
    releaseWakeLockIfAuto();
    return;
  }
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlayPause();
  } else if (e.key === 'm' || e.key === 'M') {
    muteBtn.click();
  } else if (e.key === 'z' || e.key === 'Z') {
    document.getElementById('zenOverlay').classList.toggle('open');
    syncOverlayUI();
    updatePrayerUI();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    applyVolume(Number(volumeSlider.value) + 5, true);
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    applyVolume(Number(volumeSlider.value) - 5, true);
  } else if (e.key === 'ArrowLeft' || e.key === 'n' || e.key === 'N') {
    e.preventDefault();
    playAdjacent(1);
  } else if (e.key === 'ArrowRight' || e.key === 'p' || e.key === 'P') {
    e.preventDefault();
    playAdjacent(-1);
  } else if (e.key >= '1' && e.key <= '9' && !e.ctrlKey && !e.altKey && !e.metaKey) {
    if (window.v4PlaySpeedDialIndex) {
      e.preventDefault();
      window.v4PlaySpeedDialIndex(Number(e.key) - 1);
    }
  }
});

// PWA Installation & Service Worker Registration
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  state.deferredInstallPrompt = e;
  document.getElementById('installPwaBtn').style.display = 'inline-flex';
  const desc = document.getElementById('androidInstallDesc');
  const steps = document.getElementById('androidManualSteps');
  if (desc) desc.textContent = 'جهازك يدعم التثبيت المباشر بضغطة واحدة! اضغط الزر بالأسفل:';
  if (steps) steps.style.display = 'none';
});

document.getElementById('installPwaBtn').onclick = async () => {
  if (!state.deferredInstallPrompt) return;
  state.deferredInstallPrompt.prompt();
  const choice = await state.deferredInstallPrompt.userChoice;
  if (choice.outcome === 'accepted') showToast('تم تثبيت يونس راديو على جهازك 📲');
  state.deferredInstallPrompt = null;
  document.getElementById('installPwaBtn').style.display = 'none';
};

if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

// Deep Linking & Session Restore on Startup
function handleStartupSelection() {
  const params = new URLSearchParams(window.location.search);
  const chId = params.get('ch');
  const reciterId = params.get('reciter');
  const surahParam = Number(params.get('surah'));
  const modeParam = params.get('mode');
  if (modeParam === 'car') {
    setTimeout(() => document.getElementById('openCarBtn').click(), 250);
  } else if (modeParam === 'zen') {
    setTimeout(() => document.getElementById('openZenBtn').click(), 250);
  }
  if (window.v4HandleStartupParams) window.v4HandleStartupParams(params);

  if (reciterId && surahParam >= 1 && surahParam <= 114) {
    const reciter = findStationById(reciterId);
    if (reciter && reciter.surahs) {
      playSurah(reciter, surahParam);
      showToast(`تم فتح سورة ${SURAH_NAMES[surahParam - 1]} — ${reciter.name}`);
      return;
    }
  }
  if (chId) {
    const st = findStationById(chId);
    if (st) {
      playStation(st);
      showToast(`تم فتح قناة: ${st.name}`);
      return;
    }
  }

  // Otherwise prepare last played station in player bar ready for 1-click resume
  const last = loadJSON(STORAGE_KEYS.LAST_PLAYED, null);
  if (last && last.stationId) {
    const st = findStationById(last.stationId);
    if (st) {
      state.currentStation = st;
      if (last.surahNum && st.surahs) {
        state.currentSurah = { station: st, surahNum: last.surahNum };
        const sName = SURAH_NAMES[last.surahNum - 1] || last.surahNum;
        playerName.textContent = `${st.name} — سورة ${sName}`;
        surahProgressStrip.classList.add('visible');
        const savedSec = state.surahPositions[`${st.id}:${last.surahNum}`] || 0;
        surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
      } else {
        playerName.textContent = st.name;
      }
      setPlayerStatus('', 'آخر استماع — اضغط ▶ للاستكمال', false);
      const pb = document.querySelector('.player-bar');
      if (pb) pb.style.display = 'flex';
      syncOverlayUI();
      if (window.v91SyncProModes) window.v91SyncProModes();
    }
  }
}

// (App initialization runs at the very end of the file after all modules are ready)


// ==================== v2.1 Smart Station Auditor, Auto-Fixer & Packs Importer ====================

function probeStreamAdvanced(url, timeoutMs = 5500) {
  return new Promise((resolve) => {
    if (!url || !url.startsWith('http')) {
      resolve('fail');
      return;
    }
    const lower = url.toLowerCase();
    if (lower.includes('.pls') || lower.includes('.m3u') && !lower.includes('.m3u8')) {
      resolve('fail');
      return;
    }
    if (lower.includes('.m3u8')) {
      const controller = new AbortController();
      const timer = setTimeout(() => { controller.abort(); resolve('fail'); }, timeoutMs);
      fetch(url, { method: 'GET', mode: 'cors', signal: controller.signal })
        .then(res => { clearTimeout(timer); resolve(res.ok ? 'ok' : 'fail'); })
        .catch(() => {
          // Fallback to Hls or no-cors check for streams without CORS headers
          fetch(url, { method: 'GET', mode: 'no-cors', signal: controller.signal })
            .then(() => { clearTimeout(timer); resolve('ok'); })
            .catch(() => { clearTimeout(timer); resolve('fail'); });
        });
      return;
    }

    const probe = new Audio();
    probe.preload = 'metadata';
    let settled = false;
    const done = (res) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { probe.pause(); probe.src = ''; probe.load(); } catch {}
      resolve(res);
    };
    const timer = setTimeout(() => done('fail'), timeoutMs);
    probe.addEventListener('loadedmetadata', () => done('ok'));
    probe.addEventListener('canplay', () => done('ok'));
    probe.addEventListener('error', () => done('fail'));
    probe.src = url;
    probe.load();
  });
}

function getAuditCandidates(scope) {
  const all = getAllLocalStations();
  if (scope === 'MAIN_ARABIC') {
    return all.filter(s => s.isCustom || !s.url.includes('qurango.net'));
  }
  if (scope === 'CURRENT_VIEW') {
    return getFilteredStations().filter(s => !s.isDirectory);
  }
  if (scope === 'FAVS') {
    const map = new Map(all.map(s => [s.id, s]));
    return state.favorites.map(id => map.get(id)).filter(Boolean);
  }
  return all;
}

function updateRestoreHiddenBtn() {
  const btn = document.getElementById('restoreHiddenBtn');
  const count = state.hiddenIds.length;
  if (count > 0) {
    btn.style.display = 'inline-flex';
    btn.textContent = `♻️ استعادة المخفي (${count})`;
  } else {
    btn.style.display = 'none';
  }
}

function openAuditModal(defaultScope = 'MAIN_ARABIC', autoStart = false) {
  setMenuOpen(false);
  document.getElementById('auditScopeSelect').value = defaultScope;
  updateRestoreHiddenBtn();
  document.getElementById('auditModal').classList.add('open');
  if (autoStart) startStationAudit();
}

function renderAuditResults() {
  const listEl = document.getElementById('auditResultsList');
  const bulkEl = document.getElementById('auditBulkActions');
  const brokenItems = state.auditItems.filter(it => it.status === 'fail');
  const okCount = state.auditItems.filter(it => it.status === 'ok' || it.status === 'fixed').length;
  const failCount = brokenItems.length;

  document.getElementById('auditOkBadge').textContent = `✅ ${okCount} شغال`;
  document.getElementById('auditFailBadge').textContent = `❌ ${failCount} متوقف`;
  bulkEl.style.display = (!state.auditRunning && failCount > 0) ? 'flex' : 'none';

  // Show broken first, then fixed, then working
  const sorted = [...state.auditItems].sort((a, b) => {
    const rank = { fail: 0, fixing: 1, checking: 2, fixed: 3, ok: 4 };
    return (rank[a.status] ?? 5) - (rank[b.status] ?? 5);
  });

  if (!sorted.length) {
    listEl.innerHTML = '<div class="empty-state" style="padding:20px;">لا توجد محطات في هذا النطاق.</div>';
    return;
  }

  listEl.innerHTML = '';
  sorted.forEach(item => {
    const row = document.createElement('div');
    row.className = 'audit-item' + (item.status === 'fail' ? ' broken' : (item.status === 'fixed' ? ' fixed' : ''));

    let statusText = '⏳ في الانتظار...';
    if (item.status === 'checking') statusText = '⏳ جاري الاختبار...';
    else if (item.status === 'ok') statusText = '✅ الرابط شغال';
    else if (item.status === 'fixed') statusText = '✅ تم إصلاح الرابط وتحديثه تلقائياً';
    else if (item.status === 'fixing') statusText = '🔄 جاري البحث عن رابط بديل شغال...';
    else if (item.status === 'fail') statusText = '❌ الرابط متوقف أو محجوب حالياً';

    row.innerHTML = `
      <div class="audit-item-info">
        <div class="audit-item-name">${escapeHtml(item.station.name)}</div>
        <div class="audit-item-meta">${escapeHtml(item.station.group || '')} • ${statusText}</div>
      </div>
      <div class="audit-item-actions">
        ${item.status === 'fail' ? `<button class="btn btn-sm btn-gold btn-fix-one" title="البحث تلقائياً عن رابط بديل شغال">🔄 إصلاح</button>` : ''}
        ${item.status === 'fail' ? `<button class="btn btn-sm btn-danger btn-hide-one" title="حذف/إخفاء المحطة المتوقفة">🗑️</button>` : ''}
        ${item.status === 'ok' || item.status === 'fixed' ? `<button class="btn btn-sm btn-play-one" title="تجربة التشغيل">▶</button>` : ''}
      </div>
    `;

    const fixBtn = row.querySelector('.btn-fix-one');
    if (fixBtn) fixBtn.onclick = () => autoFixSingleAuditItem(item);

    const hideBtn = row.querySelector('.btn-hide-one');
    if (hideBtn) hideBtn.onclick = () => removeOrHideStation(item.station, true);

    const playBtn = row.querySelector('.btn-play-one');
    if (playBtn) playBtn.onclick = () => playStation(item.station);

    listEl.appendChild(row);
  });
}

async function startStationAudit() {
  if (state.auditRunning) return;
  const scope = document.getElementById('auditScopeSelect').value;
  const candidates = getAuditCandidates(scope);
  if (!candidates.length) {
    showToast('لا توجد محطات لفحصها في هذا القسم');
    return;
  }

  state.auditRunning = true;
  state.auditAbort = false;
  state.auditItems = candidates.map(st => ({ station: st, status: 'checking' }));

  document.getElementById('auditProgressWrap').style.display = 'flex';
  document.getElementById('startAuditBtn').style.display = 'none';
  document.getElementById('stopAuditBtn').style.display = 'inline-flex';
  document.getElementById('auditProgressFill').style.width = '0%';
  document.getElementById('auditProgressText').textContent = `جاري فحص 0 / ${candidates.length}...`;
  renderAuditResults();

  let doneCount = 0;
  const BATCH_SIZE = 5;
  for (let i = 0; i < state.auditItems.length; i += BATCH_SIZE) {
    if (state.auditAbort) break;
    const batch = state.auditItems.slice(i, i + BATCH_SIZE);
    await Promise.all(batch.map(async (item) => {
      if (state.auditAbort) return;
      const res = await probeStreamAdvanced(item.station.url, 5500);
      item.status = res;
      state.healthStatus[item.station.id] = res;
      doneCount++;
      const pct = Math.round((doneCount / state.auditItems.length) * 100);
      document.getElementById('auditProgressFill').style.width = pct + '%';
      document.getElementById('auditProgressText').textContent = `جاري فحص ${doneCount} / ${state.auditItems.length} (${pct}%)`;
    }));
    renderAuditResults();
  }

  state.auditRunning = false;
  document.getElementById('startAuditBtn').style.display = 'inline-flex';
  document.getElementById('stopAuditBtn').style.display = 'none';

  const failCount = state.auditItems.filter(it => it.status === 'fail').length;
  const okCount = state.auditItems.filter(it => it.status === 'ok').length;
  document.getElementById('auditProgressText').textContent = state.auditAbort
    ? `تم إيقاف الفحص (${doneCount} / ${state.auditItems.length})`
    : `اكتمل الفحص: ${okCount} شغال ✅ • ${failCount} متوقف ❌`;

  renderAuditResults();
  renderStations();
}

async function findVerifiedReplacementUrl(station) {
  const hint = station.searchHint || station.name.replace(/\(.*?\)/g, '').trim();
  for (const base of RADIO_API_MIRRORS) {
    try {
      const url = `${base}/json/stations/byname/${encodeURIComponent(hint)}?limit=10&order=clickcount&reverse=true&hidebroken=true`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const items = await res.json();
      for (const cand of items) {
        const u = (cand.url_resolved || cand.url || '').trim();
        if (!u || !u.startsWith('https://') || u === station.url) continue;
        const ok = await probeStreamAdvanced(u, 4500);
        if (ok === 'ok') return u;
      }
    } catch {}
  }
  return null;
}

async function autoFixSingleAuditItem(item) {
  item.status = 'fixing';
  renderAuditResults();
  const newUrl = await findVerifiedReplacementUrl(item.station);
  if (newUrl) {
    item.station.url = newUrl;
    if (item.station.isCustom) {
      const target = state.customStations.find(s => s.id === item.station.id);
      if (target) target.url = newUrl;
      saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
    } else {
      state.urlOverrides[item.station.id] = newUrl;
      saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
    }
    state.healthStatus[item.station.id] = 'ok';
    item.status = 'fixed';
    showToast(`✅ تم إصلاح رابط "${item.station.name}" تلقائياً`);
  } else {
    item.status = 'fail';
    showToast(`لم يتم العثور على بديل شغال لـ "${item.station.name}" — يمكنك إزالتها`);
  }
  renderAuditResults();
  renderStations();
}

function removeOrHideStation(station, updateAuditList = false) {
  if (station.isCustom) {
    state.customStations = state.customStations.filter(s => s.id !== station.id);
    saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  } else if (!state.hiddenIds.includes(station.id)) {
    state.hiddenIds.push(station.id);
    saveJSON(STORAGE_KEYS.HIDDEN_IDS, state.hiddenIds);
  }
  state.favorites = state.favorites.filter(id => id !== station.id);
  saveJSON(STORAGE_KEYS.FAVS, state.favorites);

  if (updateAuditList) {
    state.auditItems = state.auditItems.filter(it => it.station.id !== station.id);
    renderAuditResults();
  }
  updateRestoreHiddenBtn();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
}

// Export Clean Updated stations.js Ready for Direct GitHub Upload
function exportCleanStationsJs() {
  const activeStations = getAllLocalStations();
  const cleaned = activeStations.map(st => {
    const copy = { id: st.id, name: st.name, url: st.url, group: st.group || 'محطاتي المضافة' };
    if (st.subtag) copy.subtag = st.subtag;
    if (st.searchHint) copy.searchHint = st.searchHint;
    if (st.surahs) {
      const isAll114 = Array.isArray(st.surahs.list) && st.surahs.list.length === 114;
      copy.surahs = {
        server: st.surahs.server,
        rewaya: st.surahs.rewaya,
        list: isAll114 ? 'all' : st.surahs.list
      };
    }
    return copy;
  });

  const fileContent = `// يونس راديو — بيانات القنوات والسور (محدثة ونظيفة ${APP_VERSION})
// تم تصديرها تلقائياً بعد فحص الروابط وإزالة المتوقف وإضافة الباقات الجديدة

const ALL_SURAH_NUMS = Array.from({ length: 114 }, (_, i) => i + 1);

const SURAH_NAMES = ${JSON.stringify(SURAH_NAMES)};

const RAW_BUILTIN_STATIONS = ${JSON.stringify(cleaned)};

const BUILTIN_STATIONS = RAW_BUILTIN_STATIONS.map(st => {
  if (st.surahs && st.surahs.list === 'all') {
    return { ...st, surahs: { ...st.surahs, list: ALL_SURAH_NUMS } };
  }
  return st;
});
`;

  const blob = new Blob([fileContent], { type: 'application/javascript;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'stations.js';
  a.click();
  showToast(`تم تنزيل stations.js نظيفاً (${cleaned.length} قناة) — ارفعه على GitHub ✅`);
}

// ==================== Verified Station Packs Importer ====================
const PACK_DEFAULT_GROUP = {
  EG: 'أغاني وترفيه',
  SA: 'أغاني وترفيه',
  GULF: 'أغاني وترفيه',
  LEVANT: 'أغاني وترفيه',
  SPORT: 'أخبار ومنوعات',
  TARAB: 'أغاني وترفيه',
  NEWS: 'أخبار ومنوعات',
  QURAN_API: 'إذاعات القرآن الكريم'
};

async function fetchRadioBrowser(endpoint) {
  for (const base of RADIO_API_MIRRORS) {
    try {
      const res = await fetch(base + endpoint);
      if (res.ok) return await res.json();
    } catch {}
  }
  return null;
}

function classifyRadioItem(item, packCode) {
  const txt = normalizeArabic(`${item.name || ''} ${item.tags || ''}`);
  if (packCode === 'QURAN_API' || txt.includes('quran') || txt.includes('قران') || txt.includes('قرآن') || txt.includes('سنه')) {
    return 'إذاعات القرآن الكريم';
  }
  if (packCode === 'NEWS' || packCode === 'SPORT' || txt.includes('news') || txt.includes('sport') || txt.includes('اخبار') || txt.includes('رياضه')) {
    return 'أخبار ومنوعات';
  }
  return PACK_DEFAULT_GROUP[packCode] || 'أغاني وترفيه';
}

async function loadStationPack(packCode) {
  state.activePackCode = packCode;
  state.packItems = [];
  state.packSelectedIds = new Set();
  updatePackImportBtn();

  const listEl = document.getElementById('packsResultsList');
  listEl.innerHTML = '<div class="empty-state" style="padding:24px;">⏳ جاري جلب الإذاعات الشغالة والموثّقة (HTTPS)...</div>';

  const existingUrls = new Set(getAllLocalStations().map(s => s.url.trim().toLowerCase()));
  const existingNames = new Set(getAllLocalStations().map(s => normalizeArabic(s.name)));
  let rawResults = [];

  if (packCode === 'QURAN_API') {
    try {
      const res = await fetch('https://mp3quran.net/api/v3/radios?language=ar');
      if (res.ok) {
        const json = await res.json();
        rawResults = (json.radios || []).map(r => ({
          id: 'mp3q-' + r.id,
          name: (r.name || '').trim(),
          url: (r.url || '').trim(),
          country: 'MP3Quran',
          bitrate: 128,
          codec: 'MP3',
          autoGroup: 'إذاعات القرآن الكريم'
        }));
      }
    } catch {}
  } else {
    let endpoints = [];
    if (packCode === 'EG') endpoints = ['/json/stations/bycountrycodeexact/EG?limit=60&order=clickcount&reverse=true&hidebroken=true'];
    else if (packCode === 'SA') endpoints = ['/json/stations/bycountrycodeexact/SA?limit=50&order=clickcount&reverse=true&hidebroken=true'];
    else if (packCode === 'GULF') {
      endpoints = [
        '/json/stations/bycountrycodeexact/AE?limit=25&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/KW?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/QA?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/OM?limit=10&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'LEVANT') {
      endpoints = [
        '/json/stations/bycountrycodeexact/LB?limit=20&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/JO?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/MA?limit=15&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bycountrycodeexact/TN?limit=15&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'SPORT') {
      endpoints = [
        '/json/stations/byname/sport?limit=40&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/bytag/arabic?limit=40&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'TARAB') {
      endpoints = [
        '/json/stations/bytag/arabic?limit=60&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/byname/tarab?limit=25&order=clickcount&reverse=true&hidebroken=true'
      ];
    } else if (packCode === 'NEWS') {
      endpoints = [
        '/json/stations/bytag/arabic?limit=50&order=clickcount&reverse=true&hidebroken=true',
        '/json/stations/byname/arab?limit=40&order=clickcount&reverse=true&hidebroken=true'
      ];
    }

    const responses = await Promise.all(endpoints.map(ep => fetchRadioBrowser(ep)));
    const flat = responses.filter(Boolean).flat();
    rawResults = flat
      .filter(it => {
        if (it.lastcheckok !== 1) return false;
        const u = (it.url_resolved || it.url || '').trim();
        if (!u.startsWith('https://')) return false;
        if (packCode === 'SPORT') {
          const hay = normalizeArabic(`${it.name} ${it.tags} ${it.country}`);
          return hay.includes('sport') || hay.includes('رياض') || hay.includes('كوره') || hay.includes('on sport');
        }
        if (packCode === 'NEWS') {
          const hay = normalizeArabic(`${it.name} ${it.tags}`);
          return hay.includes('news') || hay.includes('talk') || hay.includes('اخبار') || hay.includes('ثقاف');
        }
        return true;
      })
      .map(it => ({
        id: 'pack-' + it.stationuuid,
        name: (it.name || '').trim(),
        url: (it.url_resolved || it.url).trim(),
        country: it.country || '',
        bitrate: it.bitrate || 0,
        codec: it.codec || '',
        autoGroup: classifyRadioItem(it, packCode)
      }));
  }

  // Deduplicate against existing channels and inside pack
  const seenUrls = new Set(existingUrls);
  const seenNames = new Set(existingNames);
  state.packItems = rawResults.filter(it => {
    const uKey = it.url.toLowerCase();
    const nKey = normalizeArabic(it.name);
    if (!it.name || !it.url.startsWith('https://') || seenUrls.has(uKey) || seenNames.has(nKey)) return false;
    seenUrls.add(uKey);
    seenNames.add(nKey);
    return true;
  }).slice(0, 50);

  renderPackResults();
}

function updatePackImportBtn() {
  document.getElementById('packImportSelectedBtn').textContent = `✅ إضافة المحدد (${state.packSelectedIds.size})`;
}

function renderPackResults() {
  const listEl = document.getElementById('packsResultsList');
  if (!state.packItems.length) {
    listEl.innerHTML = '<div class="empty-state" style="padding:22px;">جميع محطات هذه الباقة موجودة لديك بالفعل أو تعذر الجلب حالياً.</div>';
    updatePackImportBtn();
    return;
  }

  listEl.innerHTML = '';
  state.packItems.forEach(item => {
    const row = document.createElement('div');
    row.className = 'pack-item';
    const checked = state.packSelectedIds.has(item.id);
    row.innerHTML = `
      <input type="checkbox" class="pack-check" ${checked ? 'checked' : ''} />
      <div class="pack-item-info">
        <div class="pack-item-name">${escapeHtml(item.name)}</div>
        <div class="pack-item-meta">${escapeHtml(item.country || '')} • ${escapeHtml(item.autoGroup)} ${item.bitrate ? '• ' + item.bitrate + ' kbps' : ''} ${item.codec ? '• ' + escapeHtml(item.codec) : ''}</div>
      </div>
      <div class="pack-item-actions">
        <button class="btn btn-sm btn-preview-pack" title="تجربة التشغيل قبل الإضافة">▶ تجربة</button>
      </div>
    `;

    const cb = row.querySelector('.pack-check');
    cb.onchange = () => {
      if (cb.checked) state.packSelectedIds.add(item.id);
      else state.packSelectedIds.delete(item.id);
      updatePackImportBtn();
    };

    row.querySelector('.btn-preview-pack').onclick = () => {
      playStation({ ...item, group: item.autoGroup, isDirectory: true });
    };

    listEl.appendChild(row);
  });
  updatePackImportBtn();
}

// Bind v2.1 Audit & Packs Events
document.getElementById('openAuditBtn').onclick = () => openAuditModal('MAIN_ARABIC', false);
document.getElementById('startAuditBtn').onclick = startStationAudit;
document.getElementById('stopAuditBtn').onclick = () => { state.auditAbort = true; };

document.getElementById('autoFixAllBrokenBtn').onclick = async () => {
  const broken = state.auditItems.filter(it => it.status === 'fail');
  if (!broken.length) return;
  showToast(`جاري محاولة إصلاح ${broken.length} محطة متوقفة تلقائياً...`);
  for (const item of broken) {
    await autoFixSingleAuditItem(item);
  }
};

document.getElementById('hideAllBrokenBtn').onclick = () => {
  const broken = state.auditItems.filter(it => it.status === 'fail');
  if (!broken.length) return;
  const count = broken.length;
  broken.forEach(item => removeOrHideStation(item.station, false));
  state.auditItems = state.auditItems.filter(it => it.status !== 'fail');
  renderAuditResults();
  showToast(`تمت إزالة/إخفاء ${count} محطة متوقفة بنجاح ✅`);
};

document.getElementById('restoreHiddenBtn').onclick = () => {
  state.hiddenIds = [];
  saveJSON(STORAGE_KEYS.HIDDEN_IDS, state.hiddenIds);
  updateRestoreHiddenBtn();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  showToast('تمت استعادة جميع المحطات المخفية ♻️');
};

document.getElementById('exportStationsJsBtn').onclick = exportCleanStationsJs;
document.getElementById('exportStationsJsBtn2').onclick = exportCleanStationsJs;

const openPacksHandler = () => {
  setMenuOpen(false);
  document.getElementById('packsModal').classList.add('open');
  if (!state.packItems.length) loadStationPack(state.activePackCode);
};
document.getElementById('openPacksBtn').onclick = openPacksHandler;
document.getElementById('topOpenPacksBtn').onclick = openPacksHandler;

document.getElementById('packPresetChips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  document.querySelectorAll('#packPresetChips .chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  loadStationPack(chip.dataset.pack);
});

document.getElementById('packSelectAllBtn').onclick = () => {
  if (state.packSelectedIds.size === state.packItems.length) {
    state.packSelectedIds.clear();
  } else {
    state.packItems.forEach(it => state.packSelectedIds.add(it.id));
  }
  renderPackResults();
};

document.getElementById('packImportSelectedBtn').onclick = () => {
  if (!state.packSelectedIds.size) {
    showToast('حدد محطة واحدة على الأقل للإضافة');
    return;
  }
  const targetSel = document.getElementById('packTargetGroupSelect').value;
  let added = 0;
  state.packItems.forEach(it => {
    if (!state.packSelectedIds.has(it.id)) return;
    const grp = targetSel === 'AUTO' ? it.autoGroup : targetSel;
    state.customStations.unshift({
      id: 'custom-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: it.name,
      url: it.url,
      group: grp,
      subtag: `${it.country || 'بث مباشر'}${it.bitrate ? ' • ' + it.bitrate + ' kbps' : ''}`,
      searchHint: it.name.split(' ').slice(0, 2).join(' '),
      isCustom: true
    });
    added++;
  });
  saveJSON(STORAGE_KEYS.CUSTOM, state.customStations);
  state.packItems = state.packItems.filter(it => !state.packSelectedIds.has(it.id));
  state.packSelectedIds.clear();
  renderPackResults();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  showToast(`تمت إضافة ${added} محطة شغالة بنجاح ✅`);
};


// ==================== v3.0 App Edition: Graphics, Visualizer, Ambient Mixer, Sheet & Mobile UX ====================

// Custom crisp vector SVG avatars per station category
const VECTOR_ICONS = {
  quran: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.8 2.2-5 4.8-5 8h10c0-3.2-2.2-5.8-5-8z"/><path d="M5 11v9h14v-9"/><path d="M9 20v-4a3 3 0 0 1 6 0v4"/></svg>`,
  reciter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="21"/><line x1="8" y1="21" x2="16" y2="21"/></svg>`,
  azkar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z"/></svg>`,
  news: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8"/><path d="M3.6 15h16.8"/><path d="M12 3a14 14 0 0 0 0 18"/><path d="M12 3a14 14 0 0 1 0 18"/></svg>`,
  music: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  radio: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="12" rx="3"/><path d="M7 8l9-5"/><circle cx="8.5" cy="14" r="2.5"/><line x1="14" y1="12" x2="17" y2="12"/><line x1="14" y1="16" x2="17" y2="16"/></svg>`
};

function getStationVisualMeta(station) {
  const g = (station && station.group) || '';
  if (g === 'إذاعات القرآن الكريم' || g === 'تلاوات متنوعة' || g === 'ترجمات المعاني') {
    return { cls: 'av-quran', mood: 'quran', svg: VECTOR_ICONS.quran, emoji: '🕌' };
  }
  if (g === 'القرّاء' || (station && station.surahs)) {
    return { cls: 'av-quran', mood: 'quran', svg: VECTOR_ICONS.reciter, emoji: '🎙️' };
  }
  if (g === 'الأذكار والرقية' || g === 'التفسير والسيرة والحديث') {
    return { cls: 'av-azkar', mood: 'azkar', svg: VECTOR_ICONS.azkar, emoji: '📿' };
  }
  if (g === 'أخبار ومنوعات') {
    return { cls: 'av-news', mood: 'news', svg: VECTOR_ICONS.news, emoji: '📰' };
  }
  if (g === 'أغاني وترفيه') {
    return { cls: 'av-music', mood: 'music', svg: VECTOR_ICONS.music, emoji: '🎵' };
  }
  return { cls: 'av-default', mood: 'quran', svg: VECTOR_ICONS.radio, emoji: '📻' };
}

function applyStationMood(station) {
  const meta = getStationVisualMeta(station);
  document.documentElement.setAttribute('data-mood', meta.mood);
}

// ===== Live 60fps Canvas Audio Visualizer (100% CORS-Safe across all MP3/AAC/HLS streams) =====
const MOOD_COLORS = {
  quran: ['#10b981', '#34d399', '#38bdf8'],
  azkar: ['#f59e0b', '#fbbf24', '#10b981'],
  news: ['#38bdf8', '#60a5fa', '#2dd4bf'],
  music: ['#a78bfa', '#f472b6', '#38bdf8']
};

function startVisualizerLoop() {
  const miniCanvas = document.getElementById('miniVizCanvas');
  const sheetCanvas = document.getElementById('sheetVizCanvas');
  const zenCanvas = document.getElementById('zenVizCanvas');

  const drawBars = (canvas, barCount, t, active, volScale, colors) => {
    if (!canvas || canvas.offsetParent === null) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, h, w, 0);
    grad.addColorStop(0, colors[0]);
    grad.addColorStop(0.5, colors[1]);
    grad.addColorStop(1, colors[2]);
    ctx.fillStyle = grad;

    const gap = Math.max(3, Math.floor(w / (barCount * 2.8)));
    const barW = Math.max(3, (w - gap * (barCount + 1)) / barCount);

    for (let i = 0; i < barCount; i++) {
      const norm = i / Math.max(1, barCount - 1);
      const centerWeight = 1 - Math.abs(norm - 0.5) * 1.15;
      let amp = 0.08;
      if (active) {
        const wave1 = Math.sin(t * 5.2 + i * 0.58);
        const wave2 = Math.cos(t * 3.1 - i * 0.92);
        const wave3 = Math.sin(t * 7.8 + i * 1.35);
        const raw = (wave1 * 0.45 + wave2 * 0.35 + wave3 * 0.2 + 1) * 0.5;
        amp = (0.14 + raw * 0.78 * centerWeight) * Math.max(0.25, volScale);
      } else {
        amp = 0.08 + 0.04 * Math.sin(t * 1.8 + i * 0.4);
      }
      const bh = Math.max(5, Math.min(h - 6, amp * h));
      const x = gap + i * (barW + gap);
      const y = (h - bh) / 2;
      const r = Math.min(barW / 2, bh / 2);

      ctx.beginPath();
      if (ctx.roundRect) {
        ctx.roundRect(x, y, barW, bh, r);
      } else {
        ctx.rect(x, y, barW, bh);
      }
      ctx.fill();
    }
  };

  let phase = 0;
  let lastDrawTs = 0;
  const sheetEl = document.getElementById('nowPlayingSheet');
  const zenEl = document.getElementById('zenOverlay');
  const carEl = document.getElementById('carOverlay');
  const carCanvas = document.getElementById('carVizCanvas');
  let cachedTheme = '';
  let themeColors = ['#14b8a6', '#2dd4bf', '#fbbf24'];

  const getThemeVizColors = () => {
    const t = document.documentElement.getAttribute('data-theme') || 'nabawi';
    if (t !== cachedTheme) {
      cachedTheme = t;
      const cs = getComputedStyle(document.documentElement);
      const acc = (cs.getPropertyValue('--accent') || '#14b8a6').trim();
      const gld = (cs.getPropertyValue('--gold') || '#fbbf24').trim();
      const accH = (cs.getPropertyValue('--accent-hover') || acc).trim();
      themeColors = [acc, gld, accH];
    }
    return themeColors;
  };

  const tick = (nowTs) => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    const sheetOpen = sheetEl && sheetEl.classList.contains('open');
    const zenOpen = zenEl && zenEl.classList.contains('open');
    const carOpen = carEl && carEl.classList.contains('open');
    const miniHidden = document.body.classList.contains('v8-player-hidden');
    if (miniHidden && !sheetOpen && !zenOpen && !carOpen) return;

    const minFrameMs = state.isPlaying ? 48 : 220;
    if (nowTs - lastDrawTs < minFrameMs) return;
    lastDrawTs = nowTs;

    phase += state.isPlaying ? 0.06 : 0.035;
    const colors = getThemeVizColors();
    const active = state.isPlaying && !audio.muted;
    const volScale = state.targetVolume;

    const drawV10 = (cv, cnt) => {
      const style = window.v10VizStyle || localStorage.getItem('younis_v10_viz') || 'bars';
      if (style === 'bars' || !window.v10DrawCreativeViz) drawBars(cv, cnt, phase, active, volScale, colors);
      else window.v10DrawCreativeViz(cv, style, phase, active, volScale, colors);
    };
    if (!miniHidden) drawV10(miniCanvas, 10);
    if (sheetOpen) drawV10(sheetCanvas, 34);
    if (zenOpen) drawV10(zenCanvas, 28);
    if (carOpen) drawV10(carCanvas, 26);
  };
  requestAnimationFrame(tick);
}

// ===== Wake Lock API (Keeps screen awake in Car Mode, Zen Mode, or Manual Toggle) =====
let wakeLockSentinel = null;
let wakeLockManual = false;

async function requestWakeLock(isAuto = false) {
  if (!('wakeLock' in navigator)) return;
  try {
    if (!wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        updateWakeLockBtnUI();
      });
    }
    if (!isAuto) wakeLockManual = true;
    updateWakeLockBtnUI();
  } catch {}
}

async function releaseWakeLockIfAuto() {
  if (wakeLockManual) return;
  if (wakeLockSentinel) {
    try { await wakeLockSentinel.release(); } catch {}
    wakeLockSentinel = null;
    updateWakeLockBtnUI();
  }
}

async function toggleManualWakeLock() {
  if (!('wakeLock' in navigator)) {
    showToast('متصفحك لا يدعم قفل إضاءة الشاشة');
    return;
  }
  if (wakeLockManual && wakeLockSentinel) {
    wakeLockManual = false;
    try { await wakeLockSentinel.release(); } catch {}
    wakeLockSentinel = null;
    showToast('تم إيقاف قفل إضاءة الشاشة');
  } else {
    await requestWakeLock(false);
    showToast('الشاشة ستبقى مضيئة 💡');
  }
  updateWakeLockBtnUI();
}

function updateWakeLockBtnUI() {
  const btn = document.getElementById('npWakeLockBtn');
  if (!btn) return;
  const active = !!wakeLockSentinel;
  btn.classList.toggle('active', active);
  btn.textContent = active ? '💡 الشاشة مضيئة' : '💡 إبقاء الشاشة';
}

// ===== Pure Web Audio API Offline Ambient Soundscape Mixer (Rain / Ocean / Warm Noise) =====
const ambientEngine = {
  ctx: null,
  source: null,
  gain: null,
  lfo: null,
  mode: 'off',
  volume: 0.30
};

function stopAmbientSound() {
  try {
    if (ambientEngine.source) { ambientEngine.source.stop(); ambientEngine.source.disconnect(); }
    if (ambientEngine.lfo) { ambientEngine.lfo.stop(); ambientEngine.lfo.disconnect(); }
  } catch {}
  ambientEngine.source = null;
  ambientEngine.lfo = null;
  ambientEngine.mode = 'off';
  updateAmbientUI();
}

function startAmbientSound(mode) {
  stopAmbientSound();
  if (mode === 'off') return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) { showToast('المتصفح لا يدعم Web Audio'); return; }
    if (!ambientEngine.ctx) ambientEngine.ctx = new Ctx();
    const ctx = ambientEngine.ctx;
    if (ctx.state === 'suspended') ctx.resume();

    // Generate 4 seconds of seamless stereo noise buffer
    const bufSize = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(2, bufSize, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let lastOut = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        // Brown/Pink hybrid smoothing
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = mode === 'rain' ? (white * 0.25 + lastOut * 2.2) : (lastOut * 3.2);
      }
    }

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (mode === 'rain') {
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      filter.Q.value = 0.6;
      gain.gain.value = ambientEngine.volume * 0.35;
    } else if (mode === 'ocean') {
      filter.type = 'lowpass';
      filter.frequency.value = 460;
      gain.gain.value = ambientEngine.volume * 0.42;
      // Slow breathing LFO to simulate ocean waves
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14;
      lfoGain.gain.value = 220;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();
      ambientEngine.lfo = lfo;
    } else {
      // Warm brown noise for calm focus
      filter.type = 'lowpass';
      filter.frequency.value = 320;
      gain.gain.value = ambientEngine.volume * 0.45;
    }

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();

    ambientEngine.source = src;
    ambientEngine.gain = gain;
    ambientEngine.mode = mode;
    updateAmbientUI();
  } catch {
    showToast('تعذر تشغيل الصوت الخلفي');
  }
}

function updateAmbientUI() {
  const labels = { off: 'متوقف', rain: '🌧️ مطر هادئ', ocean: '🌊 أمواج البحر', warm: '🔥 ضجيج دافئ' };
  const tag = document.getElementById('ambientActiveTag');
  if (tag) tag.textContent = labels[ambientEngine.mode] || 'متوقف';
  document.querySelectorAll('#ambientPills [data-amb]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.amb === ambientEngine.mode);
  });
}

// ===== Expanded "Now Playing" Bottom Sheet Sync & Gestures =====
function syncNowPlayingSheetUI() {
  const sheet = document.getElementById('nowPlayingSheet');
  if (!sheet) return;
  sheet.classList.toggle('is-playing', state.isPlaying);

  const st = state.currentStation;
  const meta = getStationVisualMeta(st);
  document.getElementById('npDiscArt').textContent = state.currentSurah ? '📖' : meta.emoji;
  document.getElementById('npCategoryLabel').textContent = st ? (st.group || 'بث مباشر') : 'يونس راديو • بث مباشر';
  document.getElementById('npStationName').textContent = st ? playerName.textContent : 'اختر قناة لبدء الاستماع';
  document.getElementById('npStatusText').textContent = playerStatus.textContent || 'جاهز للتشغيل';
  document.getElementById('npStatusDot').className = statusDot.className;
  document.getElementById('npPlayBtn').textContent = state.isPlaying ? '⏸' : '▶';

  const npSurahBox = document.getElementById('npSurahBox');
  npSurahBox.classList.toggle('visible', !!state.currentSurah);
  document.getElementById('npSpeedBtn').textContent = `${SPEED_OPTIONS[state.speedIdx]}x`;

  const favBtn = document.getElementById('npFavBtn');
  const isFav = st && state.favorites.includes(st.id);
  favBtn.classList.toggle('active', !!isFav);
  favBtn.textContent = isFav ? '★ بالمفضلة' : '☆ المفضلة';

  const sleepVal = Number(sleepTimerSelect.value || 0);
  const tBtn = document.getElementById('npTimerCycleBtn');
  tBtn.classList.toggle('active', sleepVal > 0);
  tBtn.textContent = sleepVal > 0 ? `⏱️ النوم: ${sleepVal}د` : '⏱️ النوم: إيقاف';
  updateWakeLockBtnUI();
}

function openNowPlayingSheet() {
  syncNowPlayingSheetUI();
  const sheet = document.getElementById('nowPlayingSheet');
  sheet.classList.add('open');
  sheet.setAttribute('aria-hidden', 'false');
}

function closeNowPlayingSheet() {
  const sheet = document.getElementById('nowPlayingSheet');
  sheet.classList.remove('open');
  sheet.setAttribute('aria-hidden', 'true');
}

// Sync Mobile Bottom Navigation Active Highlight
function syncBottomNavActive(catId) {
  document.querySelectorAll('#mobileBottomNav .bnav-btn').forEach(btn => {
    const target = btn.dataset.bnav;
    const isRadioSub = !['HOME', 'MY_DAY', 'MUSHAF', 'WORSHIP', 'LIBRARY'].includes(catId);
    const match = (target === catId) || (target === 'ALL' && isRadioSub) || (target === 'WORSHIP' && catId === 'MY_DAY');
    btn.classList.toggle('active', match);
  });
}

// ===== Bind v3.0 Interactions =====
document.getElementById('playerInfoExpandTrigger').onclick = (e) => {
  if (e.target.closest('#findAltBtn')) return;
  openNowPlayingSheet();
};
document.getElementById('expandSheetBtn').onclick = (e) => {
  e.stopPropagation();
  openNowPlayingSheet();
};
document.getElementById('closeNpSheetBtn').onclick = closeNowPlayingSheet;
document.getElementById('npDragHandle').onclick = closeNowPlayingSheet;
document.getElementById('npPlayBtn').onclick = togglePlayPause;
document.getElementById('npPrevBtn').onclick = () => playAdjacent(-1);
document.getElementById('npNextBtn').onclick = () => playAdjacent(1);
document.getElementById('npShareBtn').onclick = () => shareStationLink(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
document.getElementById('npFavBtn').onclick = () => {
  if (!state.currentStation || state.currentStation.isDirectory) {
    showToast('اختر قناة محفوظة لإضافتها للمفضلة');
    return;
  }
  toggleFavorite(state.currentStation.id);
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};
document.getElementById('npWakeLockBtn').onclick = toggleManualWakeLock;
document.getElementById('npZenBtn').onclick = () => { closeNowPlayingSheet(); document.getElementById('openZenBtn').click(); };
document.getElementById('npCarBtn').onclick = () => { closeNowPlayingSheet(); document.getElementById('openCarBtn').click(); };

const SLEEP_CYCLE = [0, 15, 30, 45, 60];
document.getElementById('npTimerCycleBtn').onclick = () => {
  const cur = Number(sleepTimerSelect.value || 0);
  const next = SLEEP_CYCLE[(SLEEP_CYCLE.indexOf(cur) + 1) % SLEEP_CYCLE.length];
  sleepTimerSelect.value = String(next);
  setSleepTimer(next);
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};

// Surah controls inside Sheet
document.getElementById('npSurahSeek').oninput = (e) => {
  if (state.currentSurah) audio.currentTime = Number(e.target.value);
};
document.getElementById('npSeekBack').onclick = () => document.getElementById('seekBackBtn').click();
document.getElementById('npSeekFwd').onclick = () => document.getElementById('seekFwdBtn').click();
document.getElementById('npSpeedBtn').onclick = () => {
  speedToggleBtn.click();
  syncNowPlayingSheetUI();
  if (window.v4SyncPipWindow) window.v4SyncPipWindow();
  if (window.v4RenderSpeedDial) window.v4RenderSpeedDial();
  if (window.v41SyncIsland) window.v41SyncIsland();
  if (window.v91SyncProModes) window.v91SyncProModes();
};
document.getElementById('npReadTextBtn').onclick = () => {
  closeNowPlayingSheet();
  openQuranTextModal();
};

// Ambient Mixer Events
document.getElementById('ambientPills').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-amb]');
  if (!btn) return;
  startAmbientSound(btn.dataset.amb);
});
document.getElementById('ambientVolSlider').oninput = (e) => {
  const v = Number(e.target.value);
  document.getElementById('ambientVolPct').textContent = v + '%';
  ambientEngine.volume = v / 100;
  if (ambientEngine.gain && ambientEngine.ctx) {
    const mult = ambientEngine.mode === 'rain' ? 0.35 : 0.43;
    ambientEngine.gain.gain.setTargetAtTime(ambientEngine.volume * mult, ambientEngine.ctx.currentTime, 0.08);
  }
};

// Mobile Bottom Navigation Bar Events
document.getElementById('mobileBottomNav').addEventListener('click', (e) => {
  const btn = e.target.closest('.bnav-btn');
  if (!btn) return;
  const target = btn.dataset.bnav;
  if (target === 'MORE') {
    setMenuOpen(true);
  } else {
    switchCategory(target);
  }
});

// Swipe Gestures: Mini Player (Left/Right = Next/Prev) & Expanded Sheet (Swipe Down = Close)
(function initTouchGestures() {
  let startX = 0, startY = 0;
  const miniBar = document.getElementById('playerBar');
  miniBar.addEventListener('touchstart', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });
  miniBar.addEventListener('touchend', (e) => {
    if (!startX && !startY) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    startX = 0; startY = 0;
    if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      playAdjacent(dx < 0 ? 1 : -1);
    } else if (dy < -65 && Math.abs(dy) > Math.abs(dx) * 1.4) {
      openNowPlayingSheet();
    }
  }, { passive: true });

  const sheet = document.getElementById('nowPlayingSheet');
  let sheetY = 0;
  sheet.addEventListener('touchstart', (e) => {
    if (sheet.scrollTop > 10 || e.target.tagName === 'INPUT') { sheetY = 0; return; }
    sheetY = e.touches[0].clientY;
  }, { passive: true });
  sheet.addEventListener('touchend', (e) => {
    if (!sheetY) return;
    const dy = e.changedTouches[0].clientY - sheetY;
    sheetY = 0;
    if (dy > 95) closeNowPlayingSheet();
  }, { passive: true });
})();

// Install Guide Modal Triggers
const openInstallModal = () => {
  setMenuOpen(false);
  const m = document.getElementById('installModal');
  m.classList.add('open');
  const mb = m.querySelector('.modal-body');
  if (mb) mb.scrollTop = 0;
};
document.getElementById('openInstallGuideBtn').onclick = openInstallModal;
document.getElementById('topInstallBtn').onclick = () => {
  if (state.deferredInstallPrompt) {
    document.getElementById('installPwaBtn').click();
  } else {
    openInstallModal();
  }
};

// ==================== Unified App Initializer (invoked after v4-features.js loads) ====================
window.initYounisRadio = function initYounisRadio() {
  if (window.v4InitBeforeRender) window.v4InitBeforeRender();
  setTheme(loadJSON(STORAGE_KEYS.THEME, 'nabawi'));
  setupSmartBanner();
  renderNavAndTabs();
  renderStations();
  renderTasbihUI();
  loadPrayerTimes();
  handleStartupSelection();
  startVisualizerLoop();
  setInterval(updatePrayerUI, 1000);
};
;

/* ===== MODULE: v4-features.js ===== */
// يونس راديو — وحدة المزايا المتقدمة (الإصدار v4.0 — Ultimate Edition)
// تتضمن: التفسير الميسّر وبطاقة الآية، الأذكار التفاعلية، الختمة والتكرار والعلامات المرجعية،
// التحميل بدون إنترنت، بوصلة القبلة، النافذة العائمة (PiP)، كود QR، الاختصار السريع 1-9،
// الثيمات الخمسة، قوائم التشغيل المخصصة، البودكاست العربي (RSS)، مؤشر الجودة، ومنبّه الإذاعة.

(function initV4Module() {
  const V4_KEYS = {
    KHATMAH: 'younis_v4_khatmah',
    BOOKMARKS: 'younis_v4_bookmarks',
    OFFLINE_INDEX: 'younis_v4_offline_surahs',
    AZKAR_PROG: 'younis_v4_azkar_prog',
    PLAYLISTS: 'younis_v4_playlists',
    CUSTOM_PODCASTS: 'younis_v4_custom_podcasts',
    ALARM: 'younis_v4_alarm'
  };

  const OFFLINE_CACHE_NAME = 'younis-offline-surahs-v4';

  const DEFAULT_PLAYLISTS = [
    { id: 'pl-morning', name: '🌅 الصباح', stationIds: ['cairo', 'athkar-sabah', 'radio-masr'] },
    { id: 'pl-work', name: '💼 الشغل والتركيز', stationIds: ['saudi', 'maher', 'sakeenah'] },
    { id: 'pl-car', name: '🚗 السيارة', stationIds: ['nogoum-fm', 'radio-9090', 'umm-kulthum'] },
    { id: 'pl-sleep', name: '🌙 قبل النوم', stationIds: ['surah-al-mulk', 'salma', 'athkar-masa'] }
  ];

  const v4 = {
    khatmahDone: new Set(loadJSON(V4_KEYS.KHATMAH, [])),
    bookmarks: loadJSON(V4_KEYS.BOOKMARKS, []), // [{ id, stationId, stationName, surahNum, timeSec, label }]
    offlineIndex: loadJSON(V4_KEYS.OFFLINE_INDEX, {}), // { url: { stationId, surahNum, name } }
    surahLoop: false,
    tafsirCache: {}, // { surahNum: [ayahTafsirStrings] }
    selectedAyah: null, // { surahNum, ayahNum, text, tafsir }
    azkarTab: 'morning',
    azkarState: loadJSON(V4_KEYS.AZKAR_PROG, { day: todayKey(), remaining: {} }),
    playlists: loadJSON(V4_KEYS.PLAYLISTS, DEFAULT_PLAYLISTS),
    activePlaylistId: null,
    customPodcasts: loadJSON(V4_KEYS.CUSTOM_PODCASTS, []),
    activePodcastId: CURATED_PODCASTS[0] ? CURATED_PODCASTS[0].id : null,
    podcastEpisodesCache: {},
    podcastLoading: false,
    currentEpisode: null,
    alarm: loadJSON(V4_KEYS.ALARM, { enabled: false, time: '06:00', stationId: 'cairo', lastFiredDay: '' }),
    qiblaBearing: 0,
    compassActive: false,
    pipWindow: null,
    qrMode: 'current',
    qrCurrentUrl: ''
  };

  if (v4.playlists.length && !v4.activePlaylistId) {
    v4.activePlaylistId = v4.playlists[0].id;
  }

  // ==================== 1. Speed Dial 1-9 Strip ====================
  function getSpeedDialStations() {
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = state.favorites.map(id => allMap.get(id)).filter(Boolean);
    if (favs.length >= 6) return favs.slice(0, 9);
    const seen = new Set(favs.map(s => s.id));
    const extras = getAllLocalStations().filter(s => !seen.has(s.id)).slice(0, 9 - favs.length);
    return [...favs, ...extras].slice(0, 9);
  }

  window.v4RenderSpeedDial = function v4RenderSpeedDial() {
    const bar = document.getElementById('speedDialBar');
    if (!bar) return;
    const items = getSpeedDialStations();
    if (!items.length) { bar.style.display = 'none'; return; }
    bar.style.display = (typeof state !== 'undefined' && state.activeCategory === 'HOME') ? 'none' : 'flex';
    bar.innerHTML = '<span class="sd-label">⚡ سريع (1–9):</span>';
    items.forEach((st, idx) => {
      const isActive = state.currentStation && state.currentStation.id === st.id && !state.currentSurah;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sd-chip' + (isActive ? ' active' : '');
      btn.title = `اضغط رقم ${idx + 1} لتشغيل ${st.name}`;
      btn.innerHTML = `<span class="sd-num">${idx + 1}</span><span class="sd-name">${escapeHtml(st.name)}</span>`;
      btn.onclick = () => {
        state.activeQueue = items;
        playStation(st);
      };
      bar.appendChild(btn);
    });
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(bar);
  };

  window.v4PlaySpeedDialIndex = function v4PlaySpeedDialIndex(idx) {
    const items = getSpeedDialStations();
    if (idx >= 0 && idx < items.length) {
      state.activeQueue = items;
      playStation(items[idx]);
      showToast(`⚡ اختصار #${idx + 1}: ${items[idx].name}`);
    }
  };

  // ==================== 2. Tap-to-Tafsir & Ayah Share Card (Canvas PNG) ====================
  window.v4OpenQuranTextEnhanced = async function v4OpenQuranTextEnhanced() {
    if (!state.currentSurah) {
      showToast('اختر سورة من أي قارئ أولاً لقراءتها');
      return;
    }
    const { surahNum, station } = state.currentSurah;
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;
    const box = document.getElementById('quranTextBox');
    document.getElementById('quranTextTitle').textContent = `📖 سورة ${sName}`;
    document.getElementById('quranTextSub').textContent = `بصوت ${station.name}`;
    box.style.fontSize = state.quranFontSize + 'px';
    document.getElementById('tafsirDrawer').classList.remove('open');
    document.getElementById('quranTextModal').classList.add('open');

    if (state.quranTextCache['v4_' + surahNum]) {
      box.innerHTML = state.quranTextCache['v4_' + surahNum];
      return;
    }

    box.innerHTML = '<div style="text-align:center; padding:24px;">⏳ جاري تحميل آيات السورة الكريمة...</div>';
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/quran-uthmani`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const ayahs = json.data.ayahs || [];
      const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';

      let html = '';
      if (surahNum !== 1 && surahNum !== 9) {
        html += `<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
      }
      html += ayahs.map((a, idx) => {
        let txt = a.text;
        if (idx === 0 && surahNum !== 1 && surahNum !== 9 && txt.startsWith(bismillahPrefix)) {
          txt = txt.slice(bismillahPrefix.length);
        }
        return `<span class="ayah-clickable" data-surah="${surahNum}" data-ayah="${a.numberInSurah}" data-text="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${a.numberInSurah}</span></span>`;
      }).join(' ');

      state.quranTextCache['v4_' + surahNum] = html;
      box.innerHTML = html;
    } catch {
      box.innerHTML = '<div style="text-align:center; padding:24px; color:var(--danger);">تعذر تحميل نص السورة حالياً، تأكد من الاتصال بالإنترنت.</div>';
    }
  };

  async function showAyahTafsir(surahNum, ayahNum, ayahText, el) {
    document.querySelectorAll('#quranTextBox .ayah-clickable.selected').forEach(x => x.classList.remove('selected'));
    if (el) el.classList.add('selected');

    const drawer = document.getElementById('tafsirDrawer');
    const titleEl = document.getElementById('tafsirTitle');
    const bodyEl = document.getElementById('tafsirBody');
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;

    titleEl.textContent = `📖 التفسير الميسّر — سورة ${sName} (آية ${ayahNum})`;
    bodyEl.textContent = '⏳ جاري جلب التفسير الميسّر...';
    drawer.classList.add('open');
    drawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    v4.selectedAyah = { surahNum, ayahNum, sName, text: ayahText, tafsir: '' };

    try {
      if (!v4.tafsirCache[surahNum]) {
        const res = await fetch(`https://api.alquran.cloud/v1/surah/${surahNum}/ar.muyassar`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const json = await res.json();
        v4.tafsirCache[surahNum] = (json.data.ayahs || []).map(a => a.text);
      }
      const tafsirTxt = v4.tafsirCache[surahNum][ayahNum - 1] || 'التفسير غير متوفر لهذه الآية حالياً.';
      v4.selectedAyah.tafsir = tafsirTxt;
      bodyEl.textContent = tafsirTxt;
    } catch {
      bodyEl.textContent = 'تعذر تحميل التفسير حالياً، تأكد من الاتصال بالإنترنت.';
    }
  }

  function downloadAyahShareCard() {
    if (!v4.selectedAyah) return;
    const { sName, ayahNum, text } = v4.selectedAyah;
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    // Deep Emerald-Midnight gradient background
    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    grad.addColorStop(0, '#071426');
    grad.addColorStop(0.55, '#0b3b36');
    grad.addColorStop(1, '#071a2f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Subtle radial ambient glow
    const rad = ctx.createRadialGradient(540, 460, 40, 540, 460, 480);
    rad.addColorStop(0, 'rgba(16, 185, 129, 0.22)');
    rad.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Ornamental double gold/emerald frame
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, 976, 976);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, 936, 936);

    // Header label
    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(`﴿ سورة ${sName} • الآية ${ayahNum} ﴾`, 540, 160);

    // Word-wrap Arabic Ayah text cleanly
    const fontSize = text.length > 260 ? 36 : (text.length > 150 ? 44 : 52);
    ctx.fillStyle = '#f8fafc';
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;
    const maxWidth = 840;
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';
    for (const w of words) {
      const test = currentLine ? currentLine + ' ' + w : w;
      if (ctx.measureText(test).width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = w;
      } else {
        currentLine = test;
      }
    }
    if (currentLine) lines.push(currentLine);

    const lineH = Math.round(fontSize * 1.85);
    const totalH = lines.length * lineH;
    let startY = Math.max(255, 535 - totalH / 2 + lineH / 2);
    lines.slice(0, 9).forEach((ln, i) => {
      ctx.fillText(ln, 540, startY + i * lineH);
    });

    // Footer branding
    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 28px Cairo, Tahoma, sans-serif';
    ctx.fillText('📻 يونس راديو — القرآن الكريم والإذاعات العربية', 540, 965);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `ayah-${sName}-${ayahNum}.png`;
    a.click();
    showToast('تم حفظ بطاقة الآية المصممة 🖼️');
  }

  document.getElementById('quranTextBox').addEventListener('click', (e) => {
    const span = e.target.closest('.ayah-clickable');
    if (!span) return;
    showAyahTafsir(Number(span.dataset.surah), Number(span.dataset.ayah), span.dataset.text, span);
  });
  document.getElementById('closeTafsirBtn').onclick = () => document.getElementById('tafsirDrawer').classList.remove('open');
  document.getElementById('copyAyahBtn').onclick = async () => {
    if (!v4.selectedAyah) return;
    const full = `﴿ ${v4.selectedAyah.text} ﴾ [سورة ${v4.selectedAyah.sName}: ${v4.selectedAyah.ayahNum}]`;
    try { await navigator.clipboard.writeText(full); showToast('تم نسخ الآية الكريمة 📋'); } catch { showToast(full); }
  };
  document.getElementById('shareAyahCardBtn').onclick = () => {
    if (v4.selectedAyah && window.v8OpenShareSheet) {
      const { sName, ayahNum, text } = v4.selectedAyah;
      window.v8OpenShareSheet({
        header: `﴿ سورة ${sName} • الآية ${ayahNum} ﴾`,
        body: text,
        footer: '📖 المصحف الشريف — يونس راديو',
        plainText: `﴿ ${text} ﴾\n[سورة ${sName}: ${ayahNum}] — يونس راديو`,
        filename: `ayah-${sName}-${ayahNum}.png`
      });
    } else {
      downloadAyahShareCard();
    }
  };

  // ==================== 3. Khatmah Tracker, Surah Loop, Bookmarks & Offline Cache ====================
  function updateKhatmahUI() {
    const done = v4.khatmahDone.size;
    const pct = Math.round((done / 114) * 100);
    const txt = document.getElementById('khatmahProgressText');
    const fill = document.getElementById('khatmahProgressFill');
    const offPill = document.getElementById('offlineCountPill');
    if (txt) txt.textContent = `📖 متابعة الختمة: ${done} / 114 سورة (${pct}%)`;
    if (fill) fill.style.width = pct + '%';
    if (offPill) offPill.textContent = `💾 بدون نت: ${Object.keys(v4.offlineIndex).length}`;
  }

  function renderBookmarksStrip() {
    const strip = document.getElementById('surahBookmarksStrip');
    if (!strip) return;
    const station = state.activeSurahModalStation;
    const filtered = station
      ? v4.bookmarks.filter(b => b.stationId === station.id)
      : v4.bookmarks;

    if (!filtered.length) {
      strip.style.display = 'none';
      return;
    }
    strip.style.display = 'flex';
    strip.innerHTML = '';
    filtered.forEach(bm => {
      const chip = document.createElement('span');
      chip.className = 'bookmark-chip';
      const sName = SURAH_NAMES[bm.surahNum - 1] || bm.surahNum;
      chip.innerHTML = `<span>🔖 ${escapeHtml(bm.label || 'سورة ' + sName)} (${formatTimeMMSS(bm.timeSec)})</span><button class="bookmark-del" title="حذف العلامة">✕</button>`;
      chip.onclick = (e) => {
        if (e.target.classList.contains('bookmark-del')) {
          v4.bookmarks = v4.bookmarks.filter(x => x.id !== bm.id);
          saveJSON(V4_KEYS.BOOKMARKS, v4.bookmarks);
          renderBookmarksStrip();
          return;
        }
        const st = findStationById(bm.stationId);
        if (st && st.surahs) {
          state.surahPositions[`${st.id}:${bm.surahNum}`] = bm.timeSec;
          playSurah(st, bm.surahNum);
          closeModal('surahModal');
          showToast(`تم الانتقال إلى العلامة (${formatTimeMMSS(bm.timeSec)}) 🔖`);
        }
      };
      strip.appendChild(chip);
    });
  }

  window.v4MarkSurahCompleted = function v4MarkSurahCompleted(surahNum, silent = false) {
    if (!v4.khatmahDone.has(surahNum)) {
      v4.khatmahDone.add(surahNum);
      saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
      updateKhatmahUI();
      if (!silent) showToast(`تقبل الله! تم تسجيل سورة ${SURAH_NAMES[surahNum - 1]} في الختمة ✅`);
    }
  };

  window.v4IsSurahLoopEnabled = () => v4.surahLoop;

  async function toggleOfflineSurah(station, surahNum, btnEl) {
    if (!('caches' in window)) {
      showToast('المتصفح لا يدعم التخزين بدون إنترنت');
      return;
    }
    const padded = String(surahNum).padStart(3, '0');
    const url = station.surahs.server + padded + '.mp3';
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;
    const cache = await caches.open(OFFLINE_CACHE_NAME);

    if (v4.offlineIndex[url]) {
      await cache.delete(url);
      delete v4.offlineIndex[url];
      saveJSON(V4_KEYS.OFFLINE_INDEX, v4.offlineIndex);
      updateKhatmahUI();
      renderSurahGrid(document.getElementById('surahSearchInput').value);
      showToast(`تم حذف سورة ${sName} من الذاكرة المحلية`);
      return;
    }

    if (btnEl) btnEl.textContent = '⏳';
    showToast(`جاري تنزيل سورة ${sName} للاستماع بدون نت...`);
    try {
      let res = null;
      try {
        res = await fetch(url);
      } catch {
        res = await fetch(url, { mode: 'no-cors' });
      }
      if (!res) throw new Error('fetch failed');
      await cache.put(url, res.clone());
      v4.offlineIndex[url] = { stationId: station.id, surahNum, name: `سورة ${sName} — ${station.name}` };
      saveJSON(V4_KEYS.OFFLINE_INDEX, v4.offlineIndex);
      updateKhatmahUI();
      renderSurahGrid(document.getElementById('surahSearchInput').value);
      showToast(`✅ تم حفظ سورة ${sName} للاستماع بدون إنترنت`);
    } catch {
      if (btnEl) btnEl.textContent = '⬇️';
      showToast('تعذر تنزيل السورة حالياً، تأكد من الاتصال بالإنترنت');
    }
  }

  let currentOfflineBlobUrl = null;
  window.v4PlaySurahWithOfflineSupport = async function v4PlaySurahWithOfflineSupport(url, resumeAtSec) {
    if (currentOfflineBlobUrl) {
      URL.revokeObjectURL(currentOfflineBlobUrl);
      currentOfflineBlobUrl = null;
    }
    if ('caches' in window && v4.offlineIndex[url]) {
      try {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        const match = await cache.match(url);
        if (match && match.type !== 'opaque') {
          const blob = await match.blob();
          currentOfflineBlobUrl = URL.createObjectURL(blob);
          playStreamUrl(currentOfflineBlobUrl, resumeAtSec);
          showToast('💾 جاري التشغيل من الذاكرة المحلية (بدون إنترنت)');
          return;
        }
      } catch {}
    }
    playStreamUrl(url, resumeAtSec);
  };

  window.v4RenderSurahGridEnhanced = function v4RenderSurahGridEnhanced(query) {
    const station = state.activeSurahModalStation;
    if (!station) return;
    updateKhatmahUI();
    renderBookmarksStrip();

    const grid = document.getElementById('surahGrid');
    const qNorm = normalizeArabic(query);
    grid.innerHTML = '';

    station.surahs.list.forEach(num => {
      const name = SURAH_NAMES[num - 1] || ('سورة ' + num);
      if (qNorm && !normalizeArabic(name).includes(qNorm) && !String(num).includes(qNorm)) return;

      const isActive = state.currentSurah && state.currentSurah.station.id === station.id && state.currentSurah.surahNum === num;
      const savedPos = state.surahPositions[`${station.id}:${num}`] || 0;
      const isDone = v4.khatmahDone.has(num);
      const url = station.surahs.server + String(num).padStart(3, '0') + '.mp3';
      const isCached = !!v4.offlineIndex[url];

      const row = document.createElement('div');
      row.className = 'surah-row-card';
      row.innerHTML = `
        <button class="surah-btn ${isActive ? 'active' : ''}">
          <span><span class="surah-num">${num}.</span> ${name}</span>
          ${savedPos > 10 ? `<span class="surah-resume-dot" title="استكمال من ${formatTimeMMSS(savedPos)}">●</span>` : ''}
        </button>
        <button class="surah-mini-btn ${isDone ? 'done' : ''}" title="${isDone ? 'مكتملة في الختمة' : 'تحديد كمكتملة في الختمة'}">${isDone ? '✓' : '○'}</button>
        <button class="surah-mini-btn ${isCached ? 'cached' : ''}" title="${isCached ? 'محفوظة بدون نت (اضغط للحذف)' : 'تنزيل للاستماع بدون إنترنت'}">${isCached ? '💾' : '⬇️'}</button>
      `;

      row.querySelector('.surah-btn').onclick = () => playSurah(station, num);
      const miniBtns = row.querySelectorAll('.surah-mini-btn');
      miniBtns[0].onclick = () => {
        if (v4.khatmahDone.has(num)) v4.khatmahDone.delete(num);
        else v4.khatmahDone.add(num);
        saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
        renderSurahGrid(document.getElementById('surahSearchInput').value);
      };
      miniBtns[1].onclick = () => toggleOfflineSurah(station, num, miniBtns[1]);
      grid.appendChild(row);
    });
  };

  document.getElementById('surahLoopBtn').onclick = () => {
    v4.surahLoop = !v4.surahLoop;
    const btn = document.getElementById('surahLoopBtn');
    btn.classList.toggle('btn-primary', v4.surahLoop);
    showToast(v4.surahLoop ? '🔁 تم تفعيل تكرار السورة تلقائياً' : 'تم إلغاء تكرار السورة');
  };

  document.getElementById('addBookmarkBtn').onclick = () => {
    if (!state.currentSurah) return;
    const { station, surahNum } = state.currentSurah;
    const curSec = Math.floor(audio.currentTime || 0);
    const sName = SURAH_NAMES[surahNum - 1] || surahNum;
    const defaultLabel = `سورة ${sName}`;
    v4.bookmarks.unshift({
      id: 'bm-' + Date.now(),
      stationId: station.id,
      stationName: station.name,
      surahNum,
      timeSec: curSec,
      label: defaultLabel
    });
    v4.bookmarks = v4.bookmarks.slice(0, 20);
    saveJSON(V4_KEYS.BOOKMARKS, v4.bookmarks);
    renderBookmarksStrip();
    showToast(`🔖 تم حفظ علامة مرجعية عند ${formatTimeMMSS(curSec)}`);
  };

  document.getElementById('resetKhatmahBtn').onclick = () => {
    v4.khatmahDone.clear();
    saveJSON(V4_KEYS.KHATMAH, []);
    renderSurahGrid(document.getElementById('surahSearchInput').value);
    showToast('تم تصفير سجل الختمة');
  };

  // ==================== 4. Interactive Azkar Modal ====================
  function ensureAzkarDay() {
    const t = todayKey();
    if (v4.azkarState.day !== t) {
      v4.azkarState = { day: t, remaining: {} };
      saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
    }
  }

  function renderAzkarDeck() {
    ensureAzkarDay();
    const list = AZKAR_DATA[v4.azkarTab] || [];
    const deck = document.getElementById('azkarDeck');
    deck.innerHTML = '';

    let doneCount = 0;
    list.forEach(z => {
      const rem = (v4.azkarState.remaining[z.id] !== undefined) ? v4.azkarState.remaining[z.id] : z.count;
      const isDone = rem <= 0;
      if (isDone) doneCount++;

      const card = document.createElement('div');
      card.className = 'zikr-card' + (isDone ? ' completed' : '');
      card.innerHTML = `
        <div class="zikr-top">
          <span class="zikr-title">${escapeHtml(z.title)}</span>
          <span class="zikr-counter-badge">${isDone ? '✓ تم' : rem}</span>
        </div>
        <div class="zikr-text">${escapeHtml(z.text)}</div>
        <div class="zikr-note">${escapeHtml(z.note || '')}</div>
      `;
      card.onclick = () => {
        if (rem <= 0) return;
        const next = rem - 1;
        v4.azkarState.remaining[z.id] = next;
        saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
        if (navigator.vibrate) navigator.vibrate(next === 0 ? [25, 40, 25] : 12);
        renderAzkarDeck();
      };
      deck.appendChild(card);
    });

    const pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;
    document.getElementById('azkarProgressFill').style.width = pct + '%';
    document.getElementById('azkarProgressText').textContent = `${doneCount} / ${list.length} مكتمل (${pct}%)`;
    if (doneCount === list.length && list.length > 0) {
      showToast('تقبل الله منك الأذكار وجعلها في ميزان حسناتك ✨');
    }
  }

  document.getElementById('openAzkarBtn').onclick = () => {
    setMenuOpen(false);
    const hr = new Date().getHours();
    v4.azkarTab = hr >= 5 && hr < 14 ? 'morning' : (hr >= 14 && hr < 21 ? 'evening' : 'sleep');
    document.querySelectorAll('#azkarTabChips .chip').forEach(c => c.classList.toggle('active', c.dataset.azkarTab === v4.azkarTab));
    renderAzkarDeck();
    document.getElementById('azkarModal').classList.add('open');
  };
  document.getElementById('azkarTabChips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-azkar-tab]');
    if (!chip) return;
    v4.azkarTab = chip.dataset.azkarTab;
    document.querySelectorAll('#azkarTabChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderAzkarDeck();
  });
  document.getElementById('resetAzkarTabBtn').onclick = () => {
    const list = AZKAR_DATA[v4.azkarTab] || [];
    list.forEach(z => { v4.azkarState.remaining[z.id] = z.count; });
    saveJSON(V4_KEYS.AZKAR_PROG, v4.azkarState);
    renderAzkarDeck();
    showToast('تم إعادة تصفير عدّاد هذه الأذكار');
  };

  // ==================== 5. Qibla Compass (GPS + City Fallback + Live DeviceOrientation) ====================
  function computeQibla(lat, lng) {
    const KAABA_LAT = 21.422487 * Math.PI / 180;
    const KAABA_LNG = 39.826206 * Math.PI / 180;
    const phi = lat * Math.PI / 180;
    const lam = lng * Math.PI / 180;
    const dLam = KAABA_LNG - lam;

    const y = Math.sin(dLam);
    const x = Math.cos(phi) * Math.tan(KAABA_LAT) - Math.sin(phi) * Math.cos(dLam);
    let bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;

    // Haversine distance in km
    const R = 6371;
    const dPhi = KAABA_LAT - phi;
    const a = Math.sin(dPhi / 2) ** 2 + Math.cos(phi) * Math.cos(KAABA_LAT) * Math.sin(dLam / 2) ** 2;
    const distKm = Math.round(2 * R * Math.asin(Math.sqrt(a)));
    return { bearing: Math.round(bearing), distKm };
  }

  function bearingDirectionAr(deg) {
    const dirs = ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'];
    return dirs[Math.round(deg / 45) % 8];
  }

  function refreshQiblaStatic() {
    let lat = 18.3067, lng = 42.7294, label = 'خميس مشيط';
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat;
      lng = state.prayerCfg.gpsCoords.lng;
      label = `موقعك GPS (${lat}, ${lng})`;
    } else if (CITY_COORDS[state.prayerCfg.cityVal]) {
      const c = CITY_COORDS[state.prayerCfg.cityVal];
      lat = c.lat; lng = c.lng; label = c.label;
    }
    const { bearing, distKm } = computeQibla(lat, lng);
    v4.qiblaBearing = bearing;
    document.getElementById('qiblaAngleBadge').textContent = `الزاوية: ${bearing}° (${bearingDirectionAr(bearing)})`;
    document.getElementById('qiblaDistanceBadge').textContent = `المسافة للكعبة: ${distKm} كم`;
    document.getElementById('qiblaLocationNote').textContent = `الموقع المستخدم: ${label}`;
    document.getElementById('qiblaNeedleGroup').setAttribute('transform', `rotate(${bearing} 120 120)`);
  }

  let qiblaSensorReceived = false;
  function handleCompassOrientation(ev) {
    let heading = null;
    if (typeof ev.webkitCompassHeading === 'number' && !Number.isNaN(ev.webkitCompassHeading)) {
      heading = ev.webkitCompassHeading;
    } else if (typeof ev.alpha === 'number' && !Number.isNaN(ev.alpha)) {
      heading = (360 - ev.alpha + 360) % 360;
    }
    if (heading === null) return;
    qiblaSensorReceived = true;
    const svg = document.getElementById('qiblaCompassSvg');
    if (svg) {
      svg.style.transition = 'transform 0.12s linear';
      svg.style.transform = `rotate(${-heading}deg)`;
    }
    const diff = Math.abs(((heading - v4.qiblaBearing + 540) % 360) - 180);
    const noteEl = document.getElementById('qiblaLocationNote');
    if (noteEl) {
      if (diff <= 8) {
        noteEl.textContent = `✅ أنت الآن باتجاه القبلة تماماً (${Math.round(heading)}°) 🕋`;
        noteEl.style.color = 'var(--accent)';
        if (navigator.vibrate) try { navigator.vibrate(15); } catch {}
      } else {
        noteEl.textContent = `اتجاه هاتفك: ${Math.round(heading)}° • وجّه السهم الذهبي للأعلى (${v4.qiblaBearing}°)`;
        noteEl.style.color = '';
      }
    }
  }

  document.getElementById('openQiblaBtn').onclick = () => {
    setMenuOpen(false);
    refreshQiblaStatic();
    document.getElementById('qiblaModal').classList.add('open');
  };

  document.getElementById('enableCompassSensorBtn').onclick = async () => {
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm !== 'granted') { showToast('لم يتم منح صلاحية حساس البوصلة'); return; }
      }
      qiblaSensorReceived = false;
      window.removeEventListener('deviceorientationabsolute', handleCompassOrientation, true);
      window.removeEventListener('deviceorientation', handleCompassOrientation, true);
      window.addEventListener('deviceorientationabsolute', handleCompassOrientation, true);
      window.addEventListener('deviceorientation', handleCompassOrientation, true);
      v4.compassActive = true;
      showToast('تم تفعيل حساس البوصلة الحية — حرّك هاتفك بشكل رقم 8 للمعايرة 🧭');
      setTimeout(() => {
        if (!qiblaSensorReceived) {
          showToast('المتصفح لم يرسل قراءة الحساس — يمكنك الاعتماد على زاوية القبلة الثابتة بالدرجات (' + v4.qiblaBearing + '°)');
        }
      }, 2200);
    } catch {
      showToast('جهازك لا يدعم حساس البوصلة (تعمل الزاوية الثابتة بدقة)');
    }
  };

  document.getElementById('qiblaUseGpsBtn').onclick = () => {
    document.getElementById('gpsLocationBtn').click();
    setTimeout(refreshQiblaStatic, 1800);
  };

  // ==================== 6. Document Picture-in-Picture (Stealth Dynamic Island Floating Over All Apps) ====================
  window.v4SyncPipWindow = function v4SyncPipWindow() {
    if (!v4.pipWindow || v4.pipWindow.closed) { v4.pipWindow = null; return; }
    const doc = v4.pipWindow.document;
    const nameEl = doc.getElementById('pipName');
    const stEl = doc.getElementById('pipStatus');
    const playEl = doc.getElementById('pipPlay');
    const dotEl = doc.getElementById('pipDot');
    if (nameEl) nameEl.textContent = state.currentStation ? playerName.textContent : 'يونس راديو';
    if (stEl) stEl.textContent = playerStatus.textContent || 'جاهز للتشغيل';
    if (playEl) playEl.textContent = state.isPlaying ? '⏸' : '▶';
    if (dotEl) dotEl.className = 'dot ' + (state.isPlaying ? 'live' : '');
  };

  window.v4PipShowAlert = function v4PipShowAlert(icon, tag, msg) {
    if (!v4.pipWindow || v4.pipWindow.closed) return;
    const doc = v4.pipWindow.document;
    const box = doc.getElementById('pipAlertBanner');
    if (!box) return;
    box.textContent = `${icon} ${tag}: ${msg}`;
    box.classList.add('show');
    doc.body.classList.remove('dimmed');
    clearTimeout(box._t);
    box._t = setTimeout(() => {
      box.classList.remove('show');
      if (!doc.body.matches(':hover')) doc.body.classList.add('dimmed');
    }, 10500);
  };

  async function openFloatingPipPlayer() {
    setMenuOpen(false);
    if (!('documentPictureInPicture' in window)) {
      if (window.innerWidth <= 980) {
        openNowPlayingSheet();
        showToast('على الموبايل استخدم الجزيرة العائمة الشفافة المدمجة 🏝️');
      } else {
        showToast('الجزيرة فوق كل البرامج مدعومة في Chrome و Edge على الكمبيوتر');
      }
      return;
    }
    if (v4.pipWindow && !v4.pipWindow.closed) {
      v4.pipWindow.focus();
      return;
    }
    try {
      const pipWin = await window.documentPictureInPicture.requestWindow({ width: 340, height: 112 });
      v4.pipWindow = pipWin;
      pipWin.document.documentElement.dir = 'rtl';
      pipWin.document.documentElement.lang = 'ar';
      pipWin.document.head.innerHTML = `<title>🏝️ يونس راديو</title><style>
        *{box-sizing:border-box;margin:0;padding:0;font-family:'Segoe UI',Tahoma,sans-serif}
        body{background:#070d19;color:#f8fafc;height:100vh;display:flex;flex-direction:column;justify-content:center;gap:8px;padding:10px 14px;overflow:hidden;transition:opacity .4s ease,filter .4s ease}
        body.dimmed{opacity:.36;filter:saturate(.5)}
        body:hover{opacity:1;filter:none}
        .top{display:flex;align-items:center;justify-content:space-between;gap:10px}
        .info{display:flex;align-items:center;gap:8px;min-width:0;flex:1}
        .dot{width:9px;height:9px;border-radius:50%;background:#64748b;flex-shrink:0}
        .dot.live{background:#10b981;box-shadow:0 0 10px #10b981}
        .name{font-size:13.5px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .sub{font-size:11px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ctrls{display:flex;align-items:center;gap:6px;flex-shrink:0}
        button{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.08);color:#fff;border-radius:50%;width:34px;height:34px;font-size:14px;cursor:pointer;display:grid;place-items:center}
        button.play{width:40px;height:40px;background:linear-gradient(135deg,#10b981,#0284c7);border:none;font-size:16px}
        button:hover{filter:brightness(1.2)}
        .alert{display:none;background:rgba(245,158,11,.18);border:1px solid rgba(245,158,11,.55);color:#fef3c7;border-radius:10px;padding:5px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .alert.show{display:block}
      </style>`;
      pipWin.document.body.innerHTML = `
        <div class="alert" id="pipAlertBanner"></div>
        <div class="top">
          <div class="info">
            <span class="dot" id="pipDot"></span>
            <div style="min-width:0;flex:1">
              <div class="name" id="pipName"></div>
              <div class="sub" id="pipStatus"></div>
            </div>
          </div>
          <div class="ctrls">
            <button id="pipPrev" title="السابقة">⏮</button>
            <button id="pipPlay" class="play" title="تشغيل/إيقاف">▶</button>
            <button id="pipNext" title="التالية">⏭</button>
            <button id="pipMute" title="كتم">🔊</button>
          </div>
        </div>
      `;
      pipWin.document.getElementById('pipPlay').onclick = togglePlayPause;
      pipWin.document.getElementById('pipPrev').onclick = () => playAdjacent(-1);
      pipWin.document.getElementById('pipNext').onclick = () => playAdjacent(1);
      pipWin.document.getElementById('pipMute').onclick = () => muteBtn.click();
      pipWin.document.body.addEventListener('mouseleave', () => pipWin.document.body.classList.add('dimmed'));
      pipWin.document.body.addEventListener('mouseenter', () => pipWin.document.body.classList.remove('dimmed'));
      pipWin.addEventListener('pagehide', () => { v4.pipWindow = null; });
      window.v4SyncPipWindow();
    } catch {
      showToast('تعذر فتح الجزيرة العائمة فوق البرامج');
    }
  }
  window.v4OpenFloatingPip = openFloatingPipPlayer;

  const _openPipBtn = document.getElementById('openPipBtn'); if (_openPipBtn) _openPipBtn.onclick = openFloatingPipPlayer;
  document.getElementById('playerPipBtn').onclick = openFloatingPipPlayer;

  // ==================== 7. QR Code Share & Favorites Sync ====================
  function renderQrModal() {
    const base = window.location.origin + window.location.pathname;
    let url = base;
    let caption = 'امسح الكود بكاميرا الموبايل لفتح يونس راديو فوراً';

    if (v4.qrMode === 'current' && state.currentStation) {
      url = buildShareUrl(state.currentStation, state.currentSurah ? state.currentSurah.surahNum : null);
      caption = `مشاركة: ${playerName.textContent}`;
    } else if (v4.qrMode === 'favs') {
      const builtIds = state.favorites.filter(id => !id.startsWith('custom-')).slice(0, 30);
      url = `${base}?importFavs=${encodeURIComponent(builtIds.join(','))}`;
      caption = `نقل ${builtIds.length} قناة من مفضلتك للموبايل بمسحة واحدة ⭐`;
    } else if (v4.qrMode === 'full') {
      const compact = {
        f: state.favorites.filter(id => !id.startsWith('custom-')).slice(0, 30),
        k: [...v4.khatmahDone],
        p: v4.playlists.slice(0, 6).map(pl => [pl.name, pl.stationIds.filter(id => !id.startsWith('custom-')).slice(0, 12)])
      };
      const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(compact)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      url = `${base}?importFull=${b64}`;
      caption = `مزامنة شاملة: ${compact.f.length} مفضلة + ${compact.k.length} سورة ختمة + ${compact.p.length} قوائم 📦`;
    }

    v4.qrCurrentUrl = url;
    document.getElementById('qrCaption').textContent = caption;
    document.getElementById('qrUrlPreview').textContent = url;

    const canvas = document.getElementById('qrCanvas');
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        const count = qr.getModuleCount();
        const pad = 12;
        const cell = (canvas.width - pad * 2) / count;
        ctx.fillStyle = '#070d19';
        for (let r = 0; r < count; r++) {
          for (let c = 0; c < count; c++) {
            if (qr.isDark(r, c)) {
              ctx.fillRect(pad + c * cell, pad + r * cell, Math.ceil(cell), Math.ceil(cell));
            }
          }
        }
        return;
      } catch {}
    }
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px Cairo, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('انسخ الرابط بالأسفل للمشاركة', 110, 110);
  }

  function openQrModal(mode = 'current') {
    setMenuOpen(false);
    v4.qrMode = mode;
    document.querySelectorAll('#qrModeChips .chip').forEach(c => c.classList.toggle('active', c.dataset.qrmode === mode));
    renderQrModal();
    document.getElementById('qrSyncModal').classList.add('open');
  }

  document.getElementById('openQrSyncBtn').onclick = () => openQrModal('favs');
  document.getElementById('playerQrBtn').onclick = () => openQrModal('current');
  document.getElementById('qrModeChips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-qrmode]');
    if (!chip) return;
    v4.qrMode = chip.dataset.qrmode;
    document.querySelectorAll('#qrModeChips .chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    renderQrModal();
  });
  document.getElementById('qrCopyUrlBtn').onclick = async () => {
    try { await navigator.clipboard.writeText(v4.qrCurrentUrl); showToast('تم نسخ الرابط 📋'); } catch {}
  };
  document.getElementById('qrDownloadBtn').onclick = () => {
    const a = document.createElement('a');
    a.href = document.getElementById('qrCanvas').toDataURL('image/png');
    a.download = 'younis-radio-qr.png';
    a.click();
    showToast('تم حفظ صورة كود QR');
  };

  // ==================== 8. Custom Playlists ====================
  window.v4GetPlaylistsCount = () => v4.playlists.length;

  window.v4GetActivePlaylistStations = function v4GetActivePlaylistStations() {
    const pl = v4.playlists.find(p => p.id === v4.activePlaylistId) || v4.playlists[0];
    if (!pl) return [];
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    return pl.stationIds.map(id => allMap.get(id)).filter(Boolean);
  };

  window.v4RenderPlaylistsBar = function v4RenderPlaylistsBar() {
    const chips = document.getElementById('playlistsChips');
    const delBtn = document.getElementById('deletePlaylistBtn');
    if (!chips) return;
    chips.innerHTML = '';
    v4.playlists.forEach(pl => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (pl.id === v4.activePlaylistId ? ' active' : '');
      btn.textContent = `${pl.name} (${pl.stationIds.length})`;
      btn.onclick = () => {
        v4.activePlaylistId = pl.id;
        renderStations();
      };
      chips.appendChild(btn);
    });
    if (delBtn) delBtn.style.display = v4.playlists.length > 1 ? 'inline-flex' : 'none';
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(chips);
  };

  window.v4OpenPlaylistPicker = function v4OpenPlaylistPicker(station) {
    document.getElementById('playlistPickerStationName').textContent = station.name;
    const listEl = document.getElementById('playlistCheckboxesList');
    listEl.innerHTML = '';
    v4.playlists.forEach(pl => {
      const has = pl.stationIds.includes(station.id);
      const lbl = document.createElement('label');
      lbl.className = 'toggle-label';
      lbl.style.padding = '10px 12px';
      lbl.innerHTML = `<input type="checkbox" ${has ? 'checked' : ''} /><span>${escapeHtml(pl.name)} (${pl.stationIds.length})</span>`;
      lbl.querySelector('input').onchange = (e) => {
        if (e.target.checked) {
          if (!pl.stationIds.includes(station.id)) pl.stationIds.unshift(station.id);
        } else {
          pl.stationIds = pl.stationIds.filter(id => id !== station.id);
        }
        saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
        if (state.activeCategory === 'PLAYLISTS') renderStations();
      };
      listEl.appendChild(lbl);
    });
    document.getElementById('playlistPickerModal').classList.add('open');
  };

  document.getElementById('createPlaylistBtn').onclick = () => {
    const inp = document.getElementById('newPlaylistNameInput');
    const name = inp.value.trim();
    if (!name) { showToast('أدخل اسم القائمة الجديدة'); return; }
    const newPl = { id: 'pl-' + Date.now(), name: '📂 ' + name, stationIds: [] };
    v4.playlists.push(newPl);
    v4.activePlaylistId = newPl.id;
    saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
    inp.value = '';
    renderNavAndTabs();
    renderStations();
    showToast(`تم إنشاء قائمة "${name}" ✅`);
  };

  document.getElementById('deletePlaylistBtn').onclick = () => {
    if (v4.playlists.length <= 1) return;
    v4.playlists = v4.playlists.filter(p => p.id !== v4.activePlaylistId);
    v4.activePlaylistId = v4.playlists[0].id;
    saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
    renderNavAndTabs();
    renderStations();
    showToast('تم حذف القائمة');
  };

  // ==================== 9. Arabic RSS Podcasts (v4.3 Bulletproof Multi-Engine + iTunes Search) ====================
  function getAllPodcasts() {
    return [...v4.customPodcasts, ...CURATED_PODCASTS];
  }
  window.v111GetCustomPodcasts = () => (v4.customPodcasts || []);
  window.v111DeleteCustomPodcast = (podId) => {
    v4.customPodcasts = (v4.customPodcasts || []).filter(p => p.id !== podId);
    saveJSON(V4_KEYS.CUSTOM_PODCASTS, v4.customPodcasts);
    if (v4.activePodcastId === podId) v4.activePodcastId = CURATED_PODCASTS[0].id;
    if (window.v4RenderPodcastsView) window.v4RenderPodcastsView();
    showToast('🗑️ تم حذف البودكاست من قائمتك');
  };
  window.v111PlayRssPodcastObj = (podObj) => {
    v4.activePodcastId = podObj.id;
    fetchPodcastEpisodes(podObj, false);
  };

  async function fetchWithTimeout(url, timeoutMs = 6500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { signal: controller.signal });
      clearTimeout(timer);
      return res;
    } catch (err) {
      clearTimeout(timer);
      throw err;
    }
  }

  function parseRssXmlEpisodes(xmlText, pod) {
    if (!xmlText || !xmlText.includes('<item')) return [];
    const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
    const items = Array.from(doc.querySelectorAll('item')).slice(0, 25);
    return items.map((item, idx) => {
      const enc = item.querySelector('enclosure');
      let audioUrl = enc ? (enc.getAttribute('url') || '') : '';
      if (!audioUrl) {
        const media = item.getElementsByTagName('media:content')[0];
        if (media) audioUrl = media.getAttribute('url') || '';
      }
      const title = (item.querySelector('title')?.textContent || 'حلقة').trim();
      const rawDate = (item.querySelector('pubDate')?.textContent || '').trim();
      const pubDate = rawDate ? rawDate.slice(0, 16) : '';
      const durNode = item.getElementsByTagName('itunes:duration')[0];
      const dur = durNode ? durNode.textContent.trim() : '';
      return { id: `${pod.id}-xml-${idx}`, title, audioUrl: audioUrl.trim(), pubDate, duration: dur, podcastName: pod.name };
    }).filter(e => e.audioUrl && e.audioUrl.startsWith('http'));
  }

  async function resolveFreshRssViaItunes(query) {
    if (!query) return null;
    try {
      const res = await fetchWithTimeout(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=3&term=${encodeURIComponent(query)}`, 5500);
      if (!res.ok) return null;
      const json = await res.json();
      const hit = (json.results || []).find(r => r.feedUrl);
      return hit ? hit.feedUrl : null;
    } catch { return null; }
  }

  async function fetchRssAcrossEngines(rssUrl, pod) {
    // Strategy 1: Direct RSS XML fetch (Transistor / Anchor / Simplecast often allow direct CORS!)
    try {
      const res = await fetchWithTimeout(rssUrl, 5500);
      if (res.ok) {
        const txt = await res.text();
        const eps = parseRssXmlEpisodes(txt, pod);
        if (eps.length) return eps;
      }
    } catch {}

    // Strategy 2: rss2json API
    try {
      const res = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const json = await res.json();
        if (json.status === 'ok' && Array.isArray(json.items)) {
          const eps = json.items
            .filter(it => it.enclosure && it.enclosure.link)
            .slice(0, 25)
            .map((it, idx) => ({
              id: `${pod.id}-r2j-${idx}`,
              title: (it.title || 'حلقة بدون عنوان').trim(),
              audioUrl: it.enclosure.link,
              pubDate: (it.pubDate || '').slice(0, 10),
              podcastName: pod.name
            }));
          if (eps.length) return eps;
        }
      }
    } catch {}

    // Strategy 3: AllOrigins JSON wrapper (more reliable CORS than /raw)
    try {
      const res = await fetchWithTimeout(`https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const json = await res.json();
        const eps = parseRssXmlEpisodes(json.contents || '', pod);
        if (eps.length) return eps;
      }
    } catch {}

    // Strategy 4: corsproxy.io
    try {
      const res = await fetchWithTimeout(`https://corsproxy.io/?${encodeURIComponent(rssUrl)}`, 6500);
      if (res.ok) {
        const txt = await res.text();
        const eps = parseRssXmlEpisodes(txt, pod);
        if (eps.length) return eps;
      }
    } catch {}

    return [];
  }

  let podcastRequestToken = 0;

  async function fetchPodcastEpisodes(pod, forceRefresh = false) {
    if (pod.isDirectCatalog && Array.isArray(pod.episodes)) {
      v4.podcastEpisodesCache[pod.id] = pod.episodes;
      v4.podcastLoading = false;
      renderPodcastEpisodesList();
      return pod.episodes;
    }

    if (!forceRefresh && v4.podcastEpisodesCache[pod.id] && v4.podcastEpisodesCache[pod.id].length) {
      v4.podcastLoading = false;
      renderPodcastEpisodesList();
      return v4.podcastEpisodesCache[pod.id];
    }

    const myToken = ++podcastRequestToken;
    v4.podcastLoading = true;
    renderPodcastEpisodesList();

    let episodes = [];
    try {
      episodes = await fetchRssAcrossEngines(pod.rss, pod);
      // If RSS URL changed on host, auto-discover fresh feedUrl from Apple iTunes!
      if (!episodes.length && pod.itunesQuery) {
        const freshUrl = await resolveFreshRssViaItunes(pod.itunesQuery);
        if (freshUrl && freshUrl !== pod.rss) {
          pod.rss = freshUrl;
          episodes = await fetchRssAcrossEngines(freshUrl, pod);
        }
      }
    } catch {} finally {
      if (myToken === podcastRequestToken) {
        v4.podcastLoading = false;
        v4.podcastEpisodesCache[pod.id] = episodes;
        renderPodcastEpisodesList();
      }
    }
    return episodes;
  }

  function playPodcastEpisode(ep) {
    v4.currentEpisode = ep;
    state.currentStation = { id: ep.id, name: ep.title, group: 'البودكاست العربي', url: ep.audioUrl };
    state.currentSurah = {
      station: { id: ep.id, name: ep.podcastName, surahs: { list: [1], server: '' } },
      surahNum: 1,
      isPodcast: true
    };
    const savedSec = state.surahPositions[ep.id] || 0;

    surahProgressStrip.classList.add('visible');
    surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
    surahDurationEl.textContent = '00:00';
    playerName.textContent = `${ep.podcastName} — ${ep.title}`;
    document.getElementById('playerArt').textContent = '🎧';
    setPlayerStatus('loading', 'جاري تحميل حلقة البودكاست...', false);
    playPauseBtn.textContent = '⏸';
    updateMediaSession(ep.title, ep.podcastName);
    playStreamUrl(ep.audioUrl, savedSec);
    renderPodcastEpisodesList();
  }

  function renderPodcastEpisodesList() {
    if (state.activeCategory !== 'PODCASTS') return;
    const pod = getAllPodcasts().find(p => p.id === v4.activePodcastId) || getAllPodcasts()[0];
    if (!pod) return;

    if (v4.podcastLoading) {
      sectionMeta.textContent = 'جاري جلب الحلقات...';
      stationsContainer.innerHTML = `<div class="stations-grid">${Array.from({ length: 6 }, () => '<div class="skeleton-card"></div>').join('')}</div>`;
      return;
    }

    const eps = v4.podcastEpisodesCache[pod.id] || [];
    const qNorm = normalizeArabic(state.searchQuery);
    const filtered = qNorm ? eps.filter(e => normalizeArabic(e.title).includes(qNorm)) : eps;
    sectionMeta.textContent = `${filtered.length} حلقة`;

    if (!filtered.length) {
      stationsContainer.innerHTML = `
        <div class="empty-state" style="display:flex; flex-direction:column; align-items:center; gap:10px;">
          <div>تعذر جلب حلقات <strong>${escapeHtml(pod.name)}</strong> من خادم RSS حالياً (قد يكون محجوباً على الشبكة).</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap; justify-content:center;">
            <button class="btn btn-sm btn-primary" id="retryPodcastBtn">🔄 إعادة المحاولة</button>
            <button class="btn btn-sm btn-gold" id="switchDirectCatalogBtn">▶ تشغيل باقة التلاوات المختارة فوراً</button>
          </div>
        </div>`;
      const retryBtn = document.getElementById('retryPodcastBtn');
      if (retryBtn) retryBtn.onclick = () => fetchPodcastEpisodes(pod, true);
      const swBtn = document.getElementById('switchDirectCatalogBtn');
      if (swBtn) swBtn.onclick = () => {
        v4.activePodcastId = 'pod-seerah-direct';
        window.v4RenderPodcastsView();
      };
      return;
    }

    const wrap = document.createElement('div');
    wrap.className = 'episode-list';
    filtered.forEach(ep => {
      const isPlayingEp = v4.currentEpisode && v4.currentEpisode.id === ep.id && state.isPlaying;
      const card = document.createElement('div');
      card.className = 'episode-card' + (isPlayingEp ? ' playing' : '');
      card.innerHTML = `
        <div class="episode-info">
          <div class="episode-title">🎧 ${escapeHtml(ep.title)}</div>
          <div class="episode-meta">${escapeHtml(ep.podcastName)} ${ep.pubDate ? '• ' + escapeHtml(ep.pubDate) : ''} ${ep.duration ? '• ' + escapeHtml(ep.duration) : ''}</div>
        </div>
        <button class="btn btn-sm ${isPlayingEp ? 'btn-primary' : ''}">${isPlayingEp ? '⏸ إيقاف' : '▶ استماع'}</button>
      `;
      card.querySelector('button').onclick = () => {
        if (isPlayingEp) pauseAudio();
        else playPodcastEpisode(ep);
      };
      wrap.appendChild(card);
    });
    stationsContainer.innerHTML = '';
    stationsContainer.appendChild(wrap);
  }

  window.v4RenderPodcastsView = function v4RenderPodcastsView() {
    const chips = document.getElementById('podcastChips');
    if (!chips) return;
    const pods = getAllPodcasts();
    chips.innerHTML = '';
    pods.forEach(p => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (p.id === v4.activePodcastId ? ' active' : '');
      btn.textContent = `🎙️ ${p.name}`;
      btn.onclick = () => {
        v4.activePodcastId = p.id;
        window.v4RenderPodcastsView();
      };
      chips.appendChild(btn);
    });
    if (window.v91CenterActiveTab) window.v91CenterActiveTab(chips);
    const activePod = pods.find(p => p.id === v4.activePodcastId) || pods[0];
    if (activePod) fetchPodcastEpisodes(activePod);
  };

  async function searchItunesPodcasts() {
    const inp = document.getElementById('customRssInput');
    const resBox = document.getElementById('podcastSearchResults');
    const q = inp.value.trim();
    if (!q) { showToast('اكتب اسم البودكاست للبحث عنه'); return; }
    if (q.startsWith('http')) { document.getElementById('addCustomRssBtn').click(); return; }

    resBox.style.display = 'flex';
    resBox.innerHTML = '<span style="font-size:12.5px; color:var(--text-secondary);">⏳ جاري البحث في دليل Apple Podcasts...</span>';
    try {
      const res = await fetchWithTimeout(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=8&term=${encodeURIComponent(q)}`, 6500);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const hits = (json.results || []).filter(r => r.feedUrl);
      if (!hits.length) {
        resBox.innerHTML = '<span style="font-size:12.5px; color:var(--text-secondary);">لم يتم العثور على نتائج مطابقة — جرّب كلمة أخرى.</span>';
        return;
      }
      resBox.innerHTML = '';
      hits.forEach(hit => {
        const chip = document.createElement('button');
        chip.className = 'chip';
        chip.textContent = `+ 🎙️ ${hit.collectionName}`;
        chip.onclick = () => {
          const newPod = { id: 'pod-it-' + hit.collectionId, name: hit.collectionName, category: hit.primaryGenreName || 'بودكاست', rss: hit.feedUrl };
          if (!v4.customPodcasts.some(p => p.rss === newPod.rss)) {
            v4.customPodcasts.unshift(newPod);
            saveJSON(V4_KEYS.CUSTOM_PODCASTS, v4.customPodcasts);
          }
          v4.activePodcastId = newPod.id;
          resBox.style.display = 'none';
          inp.value = '';
          window.v4RenderPodcastsView();
          showToast(`تمت إضافة "${newPod.name}" — جاري تحميل الحلقات 🎧`);
        };
        resBox.appendChild(chip);
      });
    } catch {
      resBox.innerHTML = '<span style="font-size:12.5px; color:var(--danger);">تعذر البحث حالياً، تأكد من الاتصال بالإنترنت.</span>';
    }
  }

  document.getElementById('searchItunesPodBtn').onclick = searchItunesPodcasts;
  document.getElementById('customRssInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchItunesPodcasts();
  });

  document.getElementById('addCustomRssBtn').onclick = () => {
    const inp = document.getElementById('customRssInput');
    const rss = inp.value.trim();
    if (!rss || !rss.startsWith('http')) {
      searchItunesPodcasts();
      return;
    }
    const newPod = { id: 'pod-custom-' + Date.now(), name: 'بودكاست مضاف', category: 'مخصص', rss };
    v4.customPodcasts.unshift(newPod);
    v4.activePodcastId = newPod.id;
    saveJSON(V4_KEYS.CUSTOM_PODCASTS, v4.customPodcasts);
    inp.value = '';
    window.v4RenderPodcastsView();
    showToast('تمت إضافة رابط البودكاست — جاري جلب الحلقات 🎧');
  };

  // ==================== 10. Stream Quality Indicator & Radio Alarm ====================
  window.v4UpdateStreamQuality = function v4UpdateStreamQuality(mode) {
    const badge = document.getElementById('streamQualityBadge');
    if (!badge || !state.currentStation) return;
    badge.style.display = 'inline-flex';
    const url = (state.currentStation.url || '').toLowerCase();
    const fmt = url.includes('.m3u8') ? 'HLS' : (url.includes('.aac') ? 'AAC' : 'MP3');
    const br = state.currentStation.bitrate ? `${state.currentStation.bitrate}k` : 'HD';

    badge.classList.remove('good', 'warn');
    if (mode === 'buffering') {
      badge.classList.add('warn');
      badge.textContent = `⏳ ${fmt}`;
    } else {
      badge.classList.add('good');
      badge.textContent = `● ${fmt} ${br}`;
    }
  };

  function updateAlarmPillUI() {
    const pill = document.getElementById('alarmActivePill');
    if (!pill) return;
    if (v4.alarm.enabled && v4.alarm.time) {
      pill.textContent = `⏰ ${v4.alarm.time}`;
      pill.classList.add('visible');
    } else {
      pill.classList.remove('visible');
    }
  }

  function openAlarmModal() {
    setMenuOpen(false);
    const sel = document.getElementById('alarmStationSelect');
    const candidates = getAllLocalStations().slice(0, 40);
    sel.innerHTML = candidates.map(s => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join('');
    sel.value = v4.alarm.stationId || 'cairo';
    document.getElementById('alarmTimeInput').value = v4.alarm.time || '06:00';
    document.getElementById('alarmEnabledToggle').checked = !!v4.alarm.enabled;
    document.getElementById('alarmModal').classList.add('open');
  }

  document.getElementById('openAlarmBtn').onclick = openAlarmModal;
  document.getElementById('alarmActivePill').onclick = openAlarmModal;
  document.getElementById('saveAlarmBtn').onclick = () => {
    v4.alarm.time = document.getElementById('alarmTimeInput').value || '06:00';
    v4.alarm.stationId = document.getElementById('alarmStationSelect').value || 'cairo';
    v4.alarm.enabled = document.getElementById('alarmEnabledToggle').checked;
    v4.alarm.lastFiredDay = '';
    saveJSON(V4_KEYS.ALARM, v4.alarm);
    updateAlarmPillUI();
    closeModal('alarmModal');
    showToast(v4.alarm.enabled ? `⏰ تم ضبط منبّه الإذاعة على ${v4.alarm.time}` : 'تم إيقاف منبّه الإذاعة');
  };

  window.v4CheckRadioAlarm = function v4CheckRadioAlarm() {
    if (!v4.alarm.enabled || !v4.alarm.time) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const tKey = todayKey();
    if (hhmm === v4.alarm.time && v4.alarm.lastFiredDay !== tKey) {
      v4.alarm.lastFiredDay = tKey;
      saveJSON(V4_KEYS.ALARM, v4.alarm);
      const st = findStationById(v4.alarm.stationId) || findStationById('cairo');
      if (st) {
        audio.volume = 0.05;
        playStation(st);
        setTimeout(() => fadeAudioTo(state.targetVolume, 6000), 400);
        showToast(`⏰ صباح الخير! يعمل الآن منبّه الإذاعة: ${st.name}`);
      }
    }
  };

  // ==================== Startup Query Params (?importFavs=... & ?tool=azkar|qibla) ====================
  window.v4HandleStartupParams = function v4HandleStartupParams(params) {
    const impFavs = params.get('importFavs');
    if (impFavs) {
      const incoming = impFavs.split(',').map(x => x.trim()).filter(Boolean);
      const validIds = new Set(getAllLocalStations().map(s => s.id));
      let added = 0;
      incoming.forEach(id => {
        if (validIds.has(id) && !state.favorites.includes(id)) {
          state.favorites.push(id);
          added++;
        }
      });
      if (added > 0) {
        saveJSON(STORAGE_KEYS.FAVS, state.favorites);
        renderNavAndTabs();
        renderStations();
        showToast(`📱 تم استيراد ${added} قناة إلى مفضلتك عبر كود QR ⭐`);
      }
    }
    const impFull = params.get('importFull');
    if (impFull) {
      try {
        const pad = impFull.replace(/-/g, '+').replace(/_/g, '/');
        const jsonStr = decodeURIComponent(escape(atob(pad)));
        const data = JSON.parse(jsonStr);
        const validIds = new Set(getAllLocalStations().map(s => s.id));
        if (Array.isArray(data.f)) {
          data.f.forEach(id => { if (validIds.has(id) && !state.favorites.includes(id)) state.favorites.push(id); });
          saveJSON(STORAGE_KEYS.FAVS, state.favorites);
        }
        if (Array.isArray(data.k)) {
          data.k.forEach(n => { if (n >= 1 && n <= 114) v4.khatmahDone.add(Number(n)); });
          saveJSON(V4_KEYS.KHATMAH, [...v4.khatmahDone]);
        }
        if (Array.isArray(data.p)) {
          data.p.forEach(([nm, ids]) => {
            if (!nm || !Array.isArray(ids)) return;
            const existing = v4.playlists.find(x => x.name === nm);
            const cleanIds = ids.filter(id => validIds.has(id));
            if (existing) {
              cleanIds.forEach(id => { if (!existing.stationIds.includes(id)) existing.stationIds.push(id); });
            } else {
              v4.playlists.push({ id: 'pl-qr-' + Date.now() + '-' + Math.random().toString(36).slice(2, 5), name: nm, stationIds: cleanIds });
            }
          });
          saveJSON(V4_KEYS.PLAYLISTS, v4.playlists);
        }
        updateKhatmahUI();
        renderNavAndTabs();
        renderStations();
        showToast('📦 تمت مزامنة المفضلة والختمة والقوائم بالكامل عبر كود QR ✨');
      } catch {}
    }
    const tool = params.get('tool');
    if (tool === 'azkar') setTimeout(() => document.getElementById('openAzkarBtn').click(), 250);
    if (tool === 'qibla') setTimeout(() => document.getElementById('openQiblaBtn').click(), 250);
  };

  window.v4InitBeforeRender = function v4InitBeforeRender() {
    updateAlarmPillUI();
    updateKhatmahUI();
  };

  // Boot is triggered cleanly once ALL v4..v8 modules finish loading (in v8-upgrade.js)
})();
;

/* ===== MODULE: dynamic-island.js ===== */
// يونس راديو — الجزيرة الجانبية المختفية + نظام "ذِكرٌ وثواب" الدوري (v8.0)

(function initDynamicIslandV42() {
  const DI_KEYS = {
    CFG: 'younis_v42_island_cfg',
    INBOX: 'younis_v42_island_inbox',
    SPIRITUAL_STATS: 'younis_v42_spiritual_stats'
  };

  const DOCK_ORDER = ['left', 'right', 'top'];
  const DOCK_LABELS = { left: '📌 يسار', right: '📌 يمين', top: '📌 أعلى' };

  const cfg = loadJSON(DI_KEYS.CFG, {
    enabled: true,
    autoTuck: true,
    dock: 'left',
    ghostOpacity: 28,
    osNotif: false,
    spiritualEnabled: true,
    spiritualIntervalMin: 5,
    spQuran: true,
    spDua: true,
    spZikr: true
  });

  let inbox = loadJSON(DI_KEYS.INBOX, []);
  let spStats = loadJSON(DI_KEYS.SPIRITUAL_STATS, { day: todayKey(), readToday: 0 });
  let unreadCount = 0;
  let stealthTimer = null;
  let alertTimer = null;
  let spiritualHideTimer = null;
  let spiritualLoopTimer = null;
  let isExpanded = false;
  let currentSpiritualItem = null;
  let lastSpiritualIdx = -1;

  const islandEl = document.getElementById('dynamicIsland');
  const miniEqEl = document.getElementById('diMiniEq');
  const compactTitleEl = document.getElementById('diCompactTitle');
  const unreadBadgeEl = document.getElementById('diUnreadBadge');
  const alertIconEl = document.getElementById('diAlertIcon');
  const alertTagEl = document.getElementById('diAlertTag');
  const alertMsgEl = document.getElementById('diAlertMsg');
  const expArtEl = document.getElementById('diExpArt');
  const expNameEl = document.getElementById('diExpName');
  const expSubEl = document.getElementById('diExpSub');
  const playBtnEl = document.getElementById('diPlayBtn');
  const muteBtnEl = document.getElementById('diMuteBtn');
  const dockCycleBtn = document.getElementById('diDockCycleBtn');

  if (!islandEl) return;

  function saveCfg() {
    saveJSON(DI_KEYS.CFG, cfg);
  }

  function ensureSpDay() {
    const t = todayKey();
    if (spStats.day !== t) {
      spStats = { day: t, readToday: 0 };
      saveJSON(DI_KEYS.SPIRITUAL_STATS, spStats);
    }
  }

  function updateSpiritualStatsUI() {
    ensureSpDay();
    const pill = document.getElementById('diSpiritualReadCountPill');
    if (pill) pill.textContent = `قُرئ اليوم: ${spStats.readToday}`;
  }

  function applyIslandAppearance() {
    document.body.classList.toggle('island-active', !!cfg.enabled);
    islandEl.classList.toggle('hidden-mode', !cfg.enabled);
    islandEl.classList.remove('dock-top', 'dock-right', 'dock-left');
    islandEl.classList.add('dock-' + (cfg.dock || 'left'));
    islandEl.classList.toggle('auto-tuck', !!cfg.autoTuck);
    islandEl.style.setProperty('--island-ghost-opacity', String((cfg.ghostOpacity || 28) / 100));

    if (dockCycleBtn) dockCycleBtn.textContent = DOCK_LABELS[cfg.dock] || '📌 يسار';

    // Sync settings modal inputs
    const setCheck = (id, v) => { const el = document.getElementById(id); if (el) el.checked = !!v; };
    const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = String(v); };

    setCheck('diEnabledToggle', cfg.enabled);
    setCheck('diAutoTuckToggle', cfg.autoTuck);
    setVal('diDockSelect', cfg.dock || 'left');
    setVal('diOpacitySlider', cfg.ghostOpacity || 28);
    const opV = document.getElementById('diOpacityVal');
    if (opV) opV.textContent = (cfg.ghostOpacity || 28) + '%';

    setCheck('diSpEnabledToggle', cfg.spiritualEnabled);
    setVal('diSpIntervalSelect', cfg.spiritualIntervalMin || 5);
    setCheck('diSpCatQuran', cfg.spQuran);
    setCheck('diSpCatDua', cfg.spDua);
    setCheck('diSpCatZikr', cfg.spZikr);
    updateSpiritualStatsUI();
  }

  function isIslandBusy() {
    return isExpanded || islandEl.classList.contains('is-alert') || islandEl.classList.contains('is-spiritual');
  }

  function scheduleStealth(delayMs = 3000) {
    clearTimeout(stealthTimer);
    if (isIslandBusy()) return;
    stealthTimer = setTimeout(() => {
      if (!isIslandBusy() && !islandEl.matches(':hover')) {
        islandEl.classList.add('is-stealth');
      }
    }, delayMs);
  }

  function wakeIsland() {
    clearTimeout(stealthTimer);
    islandEl.classList.remove('is-stealth');
  }

  function setExpanded(open) {
    isExpanded = !!open;
    islandEl.classList.toggle('is-expanded', isExpanded);
    if (isExpanded) {
      islandEl.classList.remove('is-alert', 'is-spiritual');
      clearTimeout(alertTimer);
      clearTimeout(spiritualHideTimer);
      wakeIsland();
      unreadCount = 0;
      updateUnreadBadge();
      window.v41SyncIsland();
    } else {
      scheduleStealth(2200);
    }
  }

  function updateUnreadBadge() {
    if (!unreadBadgeEl) return;
    unreadBadgeEl.textContent = unreadCount > 9 ? '9+' : String(unreadCount);
    unreadBadgeEl.classList.toggle('has-unread', unreadCount > 0);
  }

  function classifyMessage(msg, meta) {
    if (meta && meta.icon && meta.tag) return meta;
    const s = String(msg || '');
    if (s.includes('أذان') || s.includes('صلاة') || s.includes('🕌')) return { icon: '🕌', tag: 'مواقيت الصلاة' };
    if (s.includes('منبّه') || s.includes('⏰')) return { icon: '⏰', tag: 'منبّه الإذاعة' };
    if (s.includes('تذكير') || s.includes('رسالة') || s.includes('📩')) return { icon: '📩', tag: 'رسالة / تذكير' };
    if (s.includes('المفضلة') || s.includes('⭐')) return { icon: '⭐', tag: 'المفضلة' };
    if (s.includes('بدون إنترنت') || s.includes('💾')) return { icon: '💾', tag: 'الذاكرة المحلية' };
    if (s.includes('القناة') || s.includes('⏭') || s.includes('⏮') || s.includes('⚡')) return { icon: '📻', tag: 'تبديل القناة' };
    if (s.includes('الصوت') || s.includes('🔇') || s.includes('🔊')) return { icon: '🔊', tag: 'الصوت' };
    return { icon: '🔔', tag: 'يونس راديو' };
  }

  function formatNowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function renderInboxList() {
    const listEl = document.getElementById('diInboxList');
    if (!listEl) return;
    if (!inbox.length) {
      listEl.innerHTML = '<div class="empty-state" style="padding:16px;">لا توجد إشعارات مسجلة بعد.</div>';
      return;
    }
    listEl.innerHTML = inbox.map(it => `
      <div class="di-inbox-item">
        <div>
          <strong style="color:var(--accent);">${escapeHtml(it.icon)} ${escapeHtml(it.tag)}</strong>
          <div style="margin-top:2px;">${escapeHtml(it.msg)}</div>
        </div>
        <span class="di-inbox-time">${escapeHtml(it.time)}</span>
      </div>
    `).join('');
  }

  function sendNativeOsNotif(tag, msg) {
    if (!cfg.osNotif || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
    const important = tag.includes('الصلاة') || tag.includes('منبّه') || tag.includes('رسالة') || tag.includes('آية') || tag.includes('دعاء') || tag.includes('ذِكر');
    if (document.hidden || important) {
      try {
        new Notification(`يونس راديو — ${tag}`, {
          body: msg,
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png'
        });
      } catch {}
    }
  }

  // ==================== Periodic Spiritual Reminders Engine (ذِكرٌ وثواب) ====================
  function getEligibleSpiritualItems() {
    const base = (typeof SPIRITUAL_REMINDERS !== 'undefined' && Array.isArray(SPIRITUAL_REMINDERS))
      ? SPIRITUAL_REMINDERS.filter(item => {
          if (item.type === 'quran') return cfg.spQuran;
          if (item.type === 'dua') return cfg.spDua;
          if (item.type === 'zikr') return cfg.spZikr;
          return true;
        })
      : [];
    const personalDuas = (typeof window.v7GetIslandPersonalDuas === 'function')
      ? window.v7GetIslandPersonalDuas()
      : [];
    return [...personalDuas, ...base];
  }

  function pickNextSpiritualItem() {
    const pool = getEligibleSpiritualItems();
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    let idx = Math.floor(Math.random() * pool.length);
    if (idx === lastSpiritualIdx) idx = (idx + 1) % pool.length;
    lastSpiritualIdx = idx;
    return pool[idx];
  }

  function hideSpiritualCard() {
    clearTimeout(spiritualHideTimer);
    islandEl.classList.remove('is-spiritual');
    scheduleStealth(1800);
  }

  function scheduleSpiritualAutoHide(ms = 11000) {
    clearTimeout(spiritualHideTimer);
    spiritualHideTimer = setTimeout(() => {
      if (!islandEl.matches(':hover')) {
        hideSpiritualCard();
      }
    }, ms);
  }

  function showSpiritualReminder(forceEvenIfHidden = false) {
    if (!cfg.enabled && !forceEvenIfHidden) return;
    if (isExpanded && !forceEvenIfHidden) return;

    const item = pickNextSpiritualItem();
    if (!item) return;
    currentSpiritualItem = item;

    document.getElementById('diSpBadge').textContent = `${item.icon} ${item.tag}`;
    document.getElementById('diSpRef').textContent = item.ref || '';
    document.getElementById('diSpText').textContent = item.text;

    clearTimeout(alertTimer);
    clearTimeout(stealthTimer);
    islandEl.classList.remove('is-stealth', 'is-expanded', 'is-alert');
    isExpanded = false;
    islandEl.classList.add('is-spiritual');

    // Also log silently in inbox & forward to PiP/OS notifications
    inbox.unshift({ icon: item.icon, tag: item.tag, msg: item.text, time: formatNowTime() });
    inbox = inbox.slice(0, 30);
    saveJSON(DI_KEYS.INBOX, inbox);
    renderInboxList();

    if (window.v4PipShowAlert) {
      window.v4PipShowAlert(item.icon, item.tag, item.text);
    }
    sendNativeOsNotif(item.tag, item.text);

    scheduleSpiritualAutoHide(11000);
  }

  function restartSpiritualScheduler() {
    clearInterval(spiritualLoopTimer);
    if (!cfg.spiritualEnabled) return;
    const intervalMs = Math.max(1, Number(cfg.spiritualIntervalMin || 5)) * 60 * 1000;
    spiritualLoopTimer = setInterval(() => {
      if (cfg.spiritualEnabled) showSpiritualReminder(false);
    }, intervalMs);
  }

  // ==================== Primary Notification Hook ====================
  window.v41IslandNotify = function v41IslandNotify(msg, meta = null) {
    const info = classifyMessage(msg, meta);
    const cleanMsg = String(msg || '');

    if (info.tag !== 'الصوت') {
      inbox.unshift({ icon: info.icon, tag: info.tag, msg: cleanMsg, time: formatNowTime() });
      inbox = inbox.slice(0, 30);
      saveJSON(DI_KEYS.INBOX, inbox);
      if (!isExpanded) {
        unreadCount++;
        updateUnreadBadge();
      }
      renderInboxList();
    }

    if (window.v4PipShowAlert) {
      window.v4PipShowAlert(info.icon, info.tag, cleanMsg);
    }
    sendNativeOsNotif(info.tag, cleanMsg);

    if (!cfg.enabled) return false;

    alertIconEl.textContent = info.icon;
    alertTagEl.textContent = info.tag;
    alertMsgEl.textContent = cleanMsg;

    clearTimeout(spiritualHideTimer);
    islandEl.classList.remove('is-stealth', 'is-expanded', 'is-spiritual');
    isExpanded = false;
    islandEl.classList.add('is-alert');

    clearTimeout(alertTimer);
    alertTimer = setTimeout(() => {
      islandEl.classList.remove('is-alert');
      scheduleStealth(1800);
    }, 3400);

    return true;
  };

  window.v41SyncIsland = function v41SyncIsland() {
    const st = state.currentStation;
    const title = st ? playerName.textContent : 'يونس راديو';
    const sub = playerStatus.textContent || 'جاهز للتشغيل';
    const meta = getStationVisualMeta(st);

    if (compactTitleEl) compactTitleEl.textContent = title;
    if (miniEqEl) miniEqEl.classList.toggle('live', !!state.isPlaying);
    if (expArtEl) expArtEl.textContent = state.currentSurah ? '📖' : meta.emoji;
    if (expNameEl) expNameEl.textContent = title;
    if (expSubEl) expSubEl.textContent = sub;
    if (playBtnEl) playBtnEl.textContent = state.isPlaying ? '⏸' : '▶';
    if (muteBtnEl) muteBtnEl.textContent = audio.muted ? '🔇' : '🔊';
  };

  // ==================== Drag-to-Snap + Swipe-to-Tuck (v9.2 Instant Finger Dismiss!) ====================
  let dragStartX = 0, dragStartY = 0, didDrag = false, swipeDismissMode = false;

  islandEl.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, a, select')) return;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    didDrag = false;
    swipeDismissMode = isExpanded || islandEl.classList.contains('is-alert') || islandEl.classList.contains('is-spiritual');
    if (swipeDismissMode) {
      islandEl.classList.add('v92-swiping');
    } else {
      wakeIsland();
    }
  });

  islandEl.addEventListener('pointermove', (e) => {
    if (!swipeDismissMode || (!dragStartX && !dragStartY)) return;
    const dx = e.clientX - dragStartX;
    const dy = e.clientY - dragStartY;
    if (Math.abs(dx) > 10 || dy < -10) {
      const tx = Math.max(-180, Math.min(180, dx));
      const ty = dy < 0 ? Math.max(-90, dy) : 0;
      islandEl.style.setProperty('transform', `translate(${tx}px, ${ty}px)`, 'important');
      islandEl.style.opacity = String(Math.max(0.35, 1 - Math.hypot(tx, ty) / 190));
    }
  });

  const finishIslandPointer = (e) => {
    if (!dragStartX && !dragStartY) return;
    const dx = (e.clientX || dragStartX) - dragStartX;
    const dy = (e.clientY || dragStartY) - dragStartY;
    dragStartX = 0; dragStartY = 0;

    if (swipeDismissMode) {
      swipeDismissMode = false;
      islandEl.classList.remove('v92-swiping');
      islandEl.style.removeProperty('transform');
      islandEl.style.removeProperty('opacity');
      if (Math.abs(dx) > 45 || dy < -42) {
        didDrag = true;
        clearTimeout(alertTimer);
        clearTimeout(spiritualHideTimer);
        islandEl.classList.remove('is-alert', 'is-spiritual');
        setExpanded(false);
        clearTimeout(stealthTimer);
        if (cfg.autoStealth) islandEl.classList.add('is-stealth');
      }
      return;
    }

    if (Math.hypot(dx, dy) > 45) {
      didDrag = true;
      const vw = window.innerWidth;
      if (e.clientY < 95) cfg.dock = 'top';
      else if (e.clientX > vw / 2) cfg.dock = 'right';
      else cfg.dock = 'left';
      saveCfg();
      applyIslandAppearance();
      scheduleStealth(2200);
    }
  };
  islandEl.addEventListener('pointerup', finishIslandPointer);
  islandEl.addEventListener('pointercancel', finishIslandPointer);

  document.getElementById('diCompactTrigger').onclick = () => {
    if (didDrag) { didDrag = false; return; }
    setExpanded(true);
  };
  document.getElementById('diAlertView').onclick = () => {
    clearTimeout(alertTimer);
    islandEl.classList.remove('is-alert');
    setExpanded(true);
  };

  islandEl.addEventListener('mouseenter', () => {
    if (window._v111SuppressIslandHoverUntil && Date.now() < window._v111SuppressIslandHoverUntil) return;
    wakeIsland();
    if (islandEl.classList.contains('is-spiritual')) {
      clearTimeout(spiritualHideTimer);
    }
  });
  islandEl.addEventListener('mouseleave', () => {
    if (islandEl.classList.contains('is-spiritual')) {
      scheduleSpiritualAutoHide(5000);
    } else if (!isExpanded) {
      scheduleStealth(1600);
    }
  });

  document.addEventListener('click', (e) => {
    if (isExpanded && !islandEl.contains(e.target)) {
      setExpanded(false);
    }
  });

  // Spiritual Card Action Buttons (v11.1: INSTANT dismiss without re-opening island!)
  window._v111SuppressIslandHoverUntil = 0;
  document.getElementById('diSpReadBtn').onclick = (e) => {
    e.stopPropagation();
    ensureSpDay();
    spStats.readToday++;
    saveJSON(DI_KEYS.SPIRITUAL_STATS, spStats);
    updateSpiritualStatsUI();
    if (navigator.vibrate) navigator.vibrate(15);
    window._v111SuppressIslandHoverUntil = Date.now() + 1800;
    hideSpiritualCard();
    if (typeof setExpanded === 'function') setExpanded(false);
    islandEl.classList.remove('is-expanded', 'is-alert', 'is-spiritual');
    islandEl.classList.add('is-stealth');
  };

  document.getElementById('diSpNextBtn').onclick = (e) => {
    e.stopPropagation();
    showSpiritualReminder(true);
  };

  document.getElementById('diSpCopyBtn').onclick = async (e) => {
    e.stopPropagation();
    if (!currentSpiritualItem) return;
    const copyTxt = `${currentSpiritualItem.text}${currentSpiritualItem.ref ? ' [' + currentSpiritualItem.ref + ']' : ''}`;
    try {
      await navigator.clipboard.writeText(copyTxt);
      hideSpiritualCard();
      window.v41IslandNotify('تم النسخ — شاركها لتنال الأجر والثواب 📋', { icon: '📋', tag: 'صدقة جارية' });
    } catch {}
  };

  document.getElementById('diSpCloseBtn').onclick = (e) => {
    e.stopPropagation();
    window._v111SuppressIslandHoverUntil = Date.now() + 1800;
    hideSpiritualCard();
    islandEl.classList.remove('is-expanded', 'is-alert', 'is-spiritual');
    islandEl.classList.add('is-stealth');
  };

  // Expanded Island Controls + Prominent Topbar Tasbih Button
  document.getElementById('diCollapseBtn').onclick = (e) => { e.stopPropagation(); setExpanded(false); };
  document.getElementById('diPlayBtn').onclick = (e) => { e.stopPropagation(); togglePlayPause(); };
  document.getElementById('diPrevBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(-1); };
  document.getElementById('diNextBtn').onclick = (e) => { e.stopPropagation(); playAdjacent(1); };
  document.getElementById('diMuteBtn').onclick = (e) => { e.stopPropagation(); muteBtn.click(); window.v41SyncIsland(); };

  document.getElementById('diQuickTasbihBtn').onclick = (e) => {
    e.stopPropagation();
    setExpanded(false);
    document.getElementById('openTasbihBtn').click();
  };
  document.getElementById('diQuickZikrBtn').onclick = (e) => {
    e.stopPropagation();
    setExpanded(false);
    showSpiritualReminder(true);
  };
  const diPipBtn = document.getElementById('diPipIslandBtn');
  if (diPipBtn) {
    diPipBtn.onclick = (e) => {
      e.stopPropagation();
      setExpanded(false);
      if (window.v4OpenFloatingPip) window.v4OpenFloatingPip();
    };
  }

  const topTasbihBtn = document.getElementById('topTasbihBtn');
  if (topTasbihBtn) {
    topTasbihBtn.onclick = () => document.getElementById('openTasbihBtn').click();
  }

  dockCycleBtn.onclick = (e) => {
    e.stopPropagation();
    const idx = DOCK_ORDER.indexOf(cfg.dock || 'left');
    cfg.dock = DOCK_ORDER[(idx + 1) % DOCK_ORDER.length];
    saveCfg();
    applyIslandAppearance();
  };

  function openIslandModal() {
    setExpanded(false);
    setMenuOpen(false);
    unreadCount = 0;
    updateUnreadBadge();
    applyIslandAppearance();
    renderInboxList();
    updateOsNotifBtnUI();
    document.getElementById('islandModal').classList.add('open');
  }

  document.getElementById('diOpenSettingsBtn').onclick = (e) => { e.stopPropagation(); openIslandModal(); };
  document.getElementById('openIslandModalBtn').onclick = openIslandModal;

  // Settings Modal Bindings
  document.getElementById('diEnabledToggle').onchange = (e) => {
    cfg.enabled = e.target.checked;
    saveCfg();
    applyIslandAppearance();
    if (cfg.enabled) scheduleStealth(2000);
  };
  document.getElementById('diAutoTuckToggle').onchange = (e) => {
    cfg.autoTuck = e.target.checked;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1400);
  };
  document.getElementById('diDockSelect').onchange = (e) => {
    cfg.dock = e.target.value;
    saveCfg();
    applyIslandAppearance();
    scheduleStealth(1600);
  };
  document.getElementById('diOpacitySlider').oninput = (e) => {
    cfg.ghostOpacity = Number(e.target.value);
    saveCfg();
    applyIslandAppearance();
  };

  // Spiritual Reminders Settings Bindings
  document.getElementById('diSpEnabledToggle').onchange = (e) => {
    cfg.spiritualEnabled = e.target.checked;
    saveCfg();
    restartSpiritualScheduler();
  };
  document.getElementById('diSpIntervalSelect').onchange = (e) => {
    cfg.spiritualIntervalMin = Number(e.target.value);
    saveCfg();
    restartSpiritualScheduler();
    window.v41IslandNotify(`سيظهر ذِكر أو آية تلقائياً كل ${cfg.spiritualIntervalMin} دقائق ✨`, { icon: '✨', tag: 'ذِكرٌ وثواب' });
  };
  document.getElementById('diSpCatQuran').onchange = (e) => { cfg.spQuran = e.target.checked; saveCfg(); };
  document.getElementById('diSpCatDua').onchange = (e) => { cfg.spDua = e.target.checked; saveCfg(); };
  document.getElementById('diSpCatZikr').onchange = (e) => { cfg.spZikr = e.target.checked; saveCfg(); };
  document.getElementById('diShowSpiritualNowBtn').onclick = () => {
    closeModal('islandModal');
    showSpiritualReminder(true);
  };

  document.getElementById('diLaunchPipStealthBtn').onclick = () => {
    closeModal('islandModal');
    if (window.v4OpenFloatingPip) window.v4OpenFloatingPip();
  };

  function updateOsNotifBtnUI() {
    const btn = document.getElementById('diEnableOsNotifBtn');
    if (!btn) return;
    if (typeof Notification === 'undefined') {
      btn.textContent = '🔕 غير مدعوم بالمتصفح';
      return;
    }
    const granted = Notification.permission === 'granted' && cfg.osNotif;
    btn.textContent = granted ? '✅ إشعارات النظام مفعّلة' : '🔔 تفعيل إشعارات النظام';
  }

  document.getElementById('diEnableOsNotifBtn').onclick = async () => {
    if (typeof Notification === 'undefined') {
      showToast('متصفحك لا يدعم إشعارات النظام');
      return;
    }
    if (Notification.permission === 'granted') {
      cfg.osNotif = !cfg.osNotif;
      saveCfg();
      updateOsNotifBtnUI();
      showToast(cfg.osNotif ? 'تم تفعيل إشعارات النظام 🔔' : 'تم إيقاف إشعارات النظام');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        cfg.osNotif = true;
        saveCfg();
        updateOsNotifBtnUI();
        window.v41IslandNotify('تم تفعيل إشعارات النظام — ستصلك الآيات والأذكار وتنبيهات الأذان حتى بالخلفية', { icon: '🔔', tag: 'إشعارات النظام' });
      } else {
        showToast('لم يتم منح إذن الإشعارات من المتصفح');
      }
    } catch {
      showToast('تعذر تفعيل إشعارات النظام');
    }
  };

  // Custom Reminders
  document.getElementById('diSendReminderBtn').onclick = () => {
    const inp = document.getElementById('diReminderTextInput');
    const delayMin = Number(document.getElementById('diReminderDelaySelect').value || 0);
    const txt = inp.value.trim();
    if (!txt) {
      window.v41IslandNotify('اكتب نص الرسالة أو التذكير أولاً', { icon: '📩', tag: 'تذكير' });
      return;
    }
    inp.value = '';
    if (delayMin <= 0) {
      closeModal('islandModal');
      window.v41IslandNotify(txt, { icon: '📩', tag: 'رسالة واردة' });
    } else {
      window.v41IslandNotify(`تم جدولة تذكير "${txt}" بعد ${delayMin} دقيقة`, { icon: '⏱️', tag: 'تذكير مجدول' });
      setTimeout(() => {
        if (typeof playGentleChime === 'function') playGentleChime();
        window.v41IslandNotify(txt, { icon: '📩', tag: 'تذكير الآن' });
      }, delayMin * 60 * 1000);
    }
  };

  document.getElementById('diClearInboxBtn').onclick = () => {
    inbox = [];
    unreadCount = 0;
    saveJSON(DI_KEYS.INBOX, inbox);
    updateUnreadBadge();
    renderInboxList();
  };

  if ('BroadcastChannel' in window) {
    try {
      const ch = new BroadcastChannel('younis-radio-island');
      ch.onmessage = (ev) => {
        if (ev.data && ev.data.msg) {
          window.v41IslandNotify(ev.data.msg, { icon: ev.data.icon || '📩', tag: ev.data.tag || 'رسالة واردة' });
        }
      };
    } catch {}
  }

  // Init Edge Island & Spiritual Reminders Scheduler
  applyIslandAppearance();
  window.v41SyncIsland();
  renderInboxList();
  scheduleStealth(2600);
  restartSpiritualScheduler();

  // Gentle welcome verse/zikr 15 seconds after opening so user sees the blessing card right away
  if (cfg.spiritualEnabled) {
    setTimeout(() => {
      if (cfg.spiritualEnabled && !isExpanded && !islandEl.classList.contains('is-alert')) {
        showSpiritualReminder(false);
      }
    }, 15000);
  }


  // ==================== v4.4 Unified Device Detection & 1-Click Permissions Center ====================
  function updatePermissionBadges() {
    const nBadge = document.getElementById('permNotifBadge');
    const gBadge = document.getElementById('permGpsBadge');
    if (nBadge) {
      if (typeof Notification === 'undefined') nBadge.textContent = '🔔 الإشعارات: غير مدعوم';
      else if (Notification.permission === 'granted') nBadge.textContent = '🔔 الإشعارات: مفعّلة ✅';
      else if (Notification.permission === 'denied') nBadge.textContent = '🔔 الإشعارات: مرفوضة';
      else nBadge.textContent = '🔔 الإشعارات: بانتظار التفعيل';
    }
    if (gBadge) {
      gBadge.textContent = state.prayerCfg.gpsCoords ? '📍 الموقع: مفعّل ✅' : '📍 الموقع: اختياري';
    }
  }

  function detectAndHighlightDevice() {
    const ua = navigator.userAgent || '';
    const hint = document.getElementById('detectedDeviceHint');
    const winCard = document.getElementById('windowsInstallCard');
    const andCard = document.getElementById('androidDirectInstallCard');
    const iosCard = document.getElementById('iosInstallCard');
    if (!hint) return;

    if (/Windows/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: كمبيوتر Windows — يمكنك تثبيت جزيرة ويندوز فوق كل البرامج';
      if (winCard) winCard.style.borderColor = 'var(--accent)';
    } else if (/Android/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: هاتف Android — يمكنك تثبيت التطبيق مباشرة على الشاشة الرئيسية';
      if (andCard) andCard.style.borderColor = 'var(--accent)';
    } else if (/iPhone|iPad|iPod/i.test(ua)) {
      hint.textContent = 'تم اكتشاف جهازك: iPhone / iPad — أضفه للشاشة الرئيسية من Safari';
      if (iosCard) iosCard.style.borderColor = 'var(--accent)';
    }
    updatePermissionBadges();
  }

  const grantAllBtn = document.getElementById('grantAllPermsBtn');
  if (grantAllBtn) {
    grantAllBtn.onclick = async () => {
      if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
        try {
          const p = await Notification.requestPermission();
          if (p === 'granted') {
            cfg.osNotif = true;
            saveCfg();
            updateOsNotifBtnUI();
          }
        } catch {}
      } else if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        cfg.osNotif = true;
        saveCfg();
        updateOsNotifBtnUI();
      }
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            state.prayerCfg.gpsCoords = {
              lat: Number(pos.coords.latitude.toFixed(4)),
              lng: Number(pos.coords.longitude.toFixed(4))
            };
            state.prayerCfg.cityVal = 'GPS';
            const grp = document.getElementById('gpsOptGroup');
            const sel = document.getElementById('citySelect');
            if (grp) grp.style.display = '';
            if (sel) sel.value = 'GPS';
            saveJSON(STORAGE_KEYS.PRAYER_CFG, state.prayerCfg);
            loadPrayerTimes();
            updatePermissionBadges();
          },
          () => updatePermissionBadges()
        );
      }
      if (typeof requestWakeLock === 'function') requestWakeLock(true);
      updatePermissionBadges();
      window.v41IslandNotify('تم تفعيل الصلاحيات بنجاح — استمتع بكامل مزايا يونس راديو ✨', { icon: '🔐', tag: 'الصلاحيات' });
    };
  }

  window.addEventListener('beforeinstallprompt', () => {
    const deskBtn = document.getElementById('installDesktopPwaBtn');
    if (deskBtn) {
      deskBtn.style.display = 'inline-flex';
      deskBtn.onclick = () => document.getElementById('installPwaBtn').click();
    }
  });

  detectAndHighlightDevice();


  // ==================== v4.6 Bidirectional Bridge (Volume + Tasbih + Instant WebView2 Sync!) ====================
  let desktopBridgeOnline = false;

  function buildBridgePayload() {
    const st = state.currentStation;
    const meta = getStationVisualMeta(st);
    return {
      name: st ? playerName.textContent : 'اختر قناة لبدء الاستماع',
      status: playerStatus.textContent || 'جاهز للتشغيل',
      isPlaying: !!state.isPlaying,
      muted: !!audio.muted,
      volume: Math.round((state.targetVolume ?? 0.8) * 100),
      emoji: state.currentSurah ? '📖' : (meta ? meta.emoji : '📻'),
      tasbih: state.tasbih ? (state.tasbih.todayTotal || 0) : 0,
      tasbihCount: state.tasbih ? (state.tasbih.count || 0) : 0,
      tasbihTarget: state.tasbih ? (state.tasbih.target ?? 33) : 33,
      tasbihPhrase: state.tasbih ? (state.tasbih.phrase || 'سبحان الله') : 'سبحان الله',
      version: APP_VERSION
    };
  }

  function pushWebViewStateNow() {
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({ type: 'state', payload: buildBridgePayload() });
      } catch {}
    }
  }

  function executeRemoteCommand(cmd, value = null) {
    if (cmd === 'toggle') {
      togglePlayPause();
    } else if (cmd === 'next') {
      playAdjacent(1);
    } else if (cmd === 'prev') {
      playAdjacent(-1);
    } else if (cmd === 'mute') {
      muteBtn.click();
    } else if (cmd === 'setVolume' && value !== null && value !== undefined) {
      applyVolume(Number(value), false);
    } else if (cmd === 'volUp') {
      applyVolume(Number(volumeSlider.value) + 10, false);
    } else if (cmd === 'volDown') {
      applyVolume(Number(volumeSlider.value) - 10, false);
    } else if (cmd === 'tasbih') {
      const btn = document.getElementById('tasbihTapBtn');
      if (btn) btn.click();
    } else if (cmd === 'tasbihReset') {
      state.tasbih.count = 0;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
    } else if (cmd === 'tasbihPhrase' && value) {
      state.tasbih.phrase = String(value);
      state.tasbih.count = 0;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
    } else if (cmd === 'zikr') {
      showSpiritualReminder(true);
    }
    pushWebViewStateNow();
  }

  window.younisHostCommand = executeRemoteCommand;
  window.younisGetLiveState = buildBridgePayload;

  const _origSyncIsland = window.v41SyncIsland;
  window.v41SyncIsland = function v46WrappedSync() {
    if (typeof _origSyncIsland === 'function') _origSyncIsland();
    pushWebViewStateNow();
  };

  if (window.chrome && window.chrome.webview) {
    // Running inside YounisRadioDesktop.exe: use the built-in OS-wide Edge Island & hide redundant web download buttons
    document.body.classList.remove('island-active');
    if (islandEl) islandEl.classList.add('hidden-mode');
    document.querySelectorAll('a[href*="Younis-Island-Windows.zip"], #diLaunchPipStealthBtn').forEach(el => {
      el.style.display = 'none';
    });

    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) {
        executeRemoteCommand(ev.data.cmd, ev.data.value);
      }
    });

    // Also push live volume immediately whenever user drags volume inside the main app
    if (typeof volumeSlider !== 'undefined' && volumeSlider) {
      volumeSlider.addEventListener('input', pushWebViewStateNow);
    }
    setInterval(pushWebViewStateNow, 750);
    setTimeout(pushWebViewStateNow, 300);
  } else {
    async function pollLocalhostBridge() {
      const badge = document.getElementById('bridgeSyncBadge');
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 900);
        const res = await fetch('http://127.0.0.1:47321/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(buildBridgePayload()),
          signal: ctrl.signal
        });
        clearTimeout(t);
        if (res.ok) {
          const data = await res.json();
          if (!desktopBridgeOnline) {
            desktopBridgeOnline = true;
            if (badge) badge.textContent = '🏝️ جزيرة ويندوز: متصلة ومتزامنة 🟢';
          }
          if (Array.isArray(data.commands)) {
            data.commands.forEach(c => {
              if (typeof c === 'string') executeRemoteCommand(c);
              else if (c && c.cmd) executeRemoteCommand(c.cmd, c.value);
            });
          }
          setTimeout(pollLocalhostBridge, 650);
          return;
        }
      } catch {}
      desktopBridgeOnline = false;
      if (badge) badge.textContent = '🏝️ جزيرة ويندوز: غير مشغّلة';
      setTimeout(pollLocalhostBridge, 5000);
    }
    setTimeout(pollLocalhostBridge, 1200);
  }

  const deskPwaBtn = document.getElementById('installDesktopPwaBtn');
  if (deskPwaBtn) {
    deskPwaBtn.onclick = () => {
      if (state.deferredInstallPrompt) {
        document.getElementById('installPwaBtn').click();
      } else {
        showToast('من شريط العنوان في Chrome / Edge / Brave اضغط أيقونة التثبيت أو القائمة ← Apps ← Install as app 📲');
      }
    };
  }
})();
;

/* ===== MODULE: v5-upgrade.js ===== */
// يونس راديو — وحدة التطويرات v5.0 (التسجيل السريع، المفضلة السريعة بالجزيرة، المطر والنوم، جسر سطح المكتب والأندرويد الشامل)

(function initV5Upgrades() {
  const AMB_CYCLE = ['off', 'rain', 'ocean', 'warm'];
  const AMB_LABELS = { off: '🌧️ خلفية', rain: '🌧️ مطر', ocean: '🌊 بحر', warm: '🔥 دافئ' };
  const SLEEP_STEPS = [0, 15, 30, 45, 60];

  const v5 = {
    isRecording: false,
    recStartMs: 0,
    recTimerId: null,
    recAbortCtrl: null,
    recMediaRecorder: null,
    recChunks: [],
    recStationName: '',
    pausedBySystem: false,
    lastPrayerAlertSeq: 0
  };

  function getRecDurationText() {
    if (!v5.isRecording) return '';
    const sec = Math.max(0, Math.floor((Date.now() - v5.recStartMs) / 1000));
    return formatTimeMMSS(sec);
  }

  function updateRecordButtonsUI() {
    const dur = getRecDurationText();
    const pBtn = document.getElementById('playerRecBtn');
    const diBtn = document.getElementById('diQuickRecBtn');
    if (pBtn) {
      pBtn.classList.toggle('rec-active-btn', v5.isRecording);
      pBtn.textContent = v5.isRecording ? `⏹ ${dur}` : '🔴';
      pBtn.title = v5.isRecording ? 'إيقاف التسجيل وحفظ المقطع الصوتي' : 'تسجيل مقطع من التلاوة أو الإذاعة';
    }
    if (diBtn) {
      diBtn.classList.toggle('rec-active-btn', v5.isRecording);
      diBtn.textContent = v5.isRecording ? `⏹ ${dur}` : '🔴 تسجيل';
    }
    ['npRecBtn', 'zenRecBtn'].forEach(id => {
      const b = document.getElementById(id);
      if (b) {
        b.classList.toggle('rec-active-btn', v5.isRecording);
        b.textContent = v5.isRecording ? `⏹ ${dur}` : '🔴 تسجيل';
        b.title = v5.isRecording ? 'إيقاف التسجيل وحفظ المقطع الصوتي' : 'تسجيل مقطع من التلاوة أو الإذاعة';
      }
    });
  }

  function saveRecordedBlob(chunks, mimeType, ext) {
    if (!chunks || !chunks.length) {
      showToast('لم يتم التقاط بيانات صوتية كافية للحفظ');
      return;
    }
    const blob = new Blob(chunks, { type: mimeType || 'audio/mpeg' });
    if (blob.size < 1024) {
      showToast('التسجيل قصير جداً أو البث يمنع الحفظ المباشر');
      return;
    }
    const safeName = (v5.recStationName || 'younis-radio').replace(/[\\/:*?"<>|]+/g, '').slice(0, 36).trim() || 'younis-radio';
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${safeName}-${stamp}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 15000);
    showToast(`💾 تم حفظ التسجيل بنجاح (${(blob.size / 1024).toFixed(0)} KB)`, { icon: '🎙️', tag: 'التسجيل' });
  }

  function stopRecording(saveFile = true) {
    if (!v5.isRecording) return;
    v5.isRecording = false;
    clearInterval(v5.recTimerId);
    v5.recTimerId = null;

    if (v5.recMediaRecorder && v5.recMediaRecorder.state !== 'inactive') {
      try { v5.recMediaRecorder.stop(); } catch {}
      v5.recMediaRecorder = null;
      updateRecordButtonsUI();
      pushFullV5State();
      return;
    }

    if (v5.recAbortCtrl) {
      try { v5.recAbortCtrl.abort(); } catch {}
      v5.recAbortCtrl = null;
    }
    if (saveFile && v5.recChunks.length) {
      saveRecordedBlob(v5.recChunks, 'audio/mpeg', 'mp3');
    }
    v5.recChunks = [];
    updateRecordButtonsUI();
    pushFullV5State();
  }

  async function startRecording() {
    if (!state.currentStation || !state.isPlaying) {
      showToast('شغّل أي قناة أو سورة أولاً لبدء التسجيل 🔴');
      return;
    }
    const srcUrl = audio.currentSrc || state.currentStation.url || '';
    v5.recStationName = playerName.textContent || state.currentStation.name || 'younis-radio';
    v5.recChunks = [];
    v5.isRecording = true;
    v5.recStartMs = Date.now();
    updateRecordButtonsUI();
    v5.recTimerId = setInterval(() => {
      updateRecordButtonsUI();
      pushFullV5State();
    }, 1000);
    pushFullV5State();
    showToast('🔴 بدأ التسجيل — اضغط مرة أخرى للإيقاف والحفظ', { icon: '🔴', tag: 'التسجيل' });

    if (srcUrl && !srcUrl.toLowerCase().includes('.m3u8')) {
      try {
        const ctrl = new AbortController();
        v5.recAbortCtrl = ctrl;
        const res = await fetch(srcUrl, { signal: ctrl.signal });
        if (res.ok && res.body) {
          const reader = res.body.getReader();
          let totalBytes = 0;
          const MAX_BYTES = 28 * 1024 * 1024;
          while (v5.isRecording) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value) {
              v5.recChunks.push(value);
              totalBytes += value.byteLength;
              if (totalBytes >= MAX_BYTES) {
                stopRecording(true);
                return;
              }
            }
          }
          return;
        }
      } catch {
        if (!v5.isRecording) return;
      }
    }

    try {
      const stream = typeof audio.captureStream === 'function'
        ? audio.captureStream()
        : (typeof audio.mozCaptureStream === 'function' ? audio.mozCaptureStream() : null);
      if (stream && typeof MediaRecorder !== 'undefined') {
        const mime = MediaRecorder.isTypeSupported('audio/webm;codecs=opus') ? 'audio/webm;codecs=opus' : 'audio/webm';
        const mr = new MediaRecorder(stream, { mimeType: mime });
        v5.recMediaRecorder = mr;
        const localChunks = [];
        mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) localChunks.push(ev.data); };
        mr.onstop = () => saveRecordedBlob(localChunks, mime, 'webm');
        mr.start(1000);
        return;
      }
    } catch {}

    v5.isRecording = false;
    clearInterval(v5.recTimerId);
    updateRecordButtonsUI();
    pushFullV5State();
    showToast('هذه المحطة تمنع التسجيل المباشر من خادمها — جرّب محطة أخرى أو سورة قرآنية');
  }

  window.v5ToggleRecording = function v5ToggleRecording() {
    if (v5.isRecording) stopRecording(true);
    else startRecording();
  };

  function renderWebIslandFavs() {
    const drawer = document.getElementById('diFavsDrawer');
    if (!drawer) return;
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = state.favorites.map(id => allMap.get(id)).filter(Boolean).slice(0, 12);
    if (!favs.length) {
      drawer.innerHTML = '<div style="font-size:11.5px; color:#94a3b8; text-align:center; padding:6px;">أضف قنوات للمفضلة ⭐ للوصول السريع هنا</div>';
      return;
    }
    drawer.innerHTML = '';
    favs.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const isCur = state.currentStation && state.currentStation.id === st.id;
      btn.className = 'di-fav-item' + (isCur ? ' active' : '');
      const meta = getStationVisualMeta(st);
      btn.textContent = `${meta.emoji} ${st.name}`;
      btn.onclick = (e) => {
        e.stopPropagation();
        state.activeQueue = favs;
        playStation(st);
        drawer.classList.remove('open');
      };
      drawer.appendChild(btn);
    });
  }

  function updateWebIslandFocusUI() {
    const ambBtn = document.getElementById('diQuickAmbientBtn');
    const slpBtn = document.getElementById('diQuickSleepBtn');
    const mode = (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off';
    if (ambBtn) {
      ambBtn.textContent = AMB_LABELS[mode] || '🌧️ خلفية';
      ambBtn.classList.toggle('active', mode !== 'off');
    }
    const sleepActive = !!(state.sleepEndTime && state.sleepEndTime > Date.now());
    if (slpBtn) {
      if (sleepActive) {
        const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
        slpBtn.textContent = `⏱️ ${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`;
        slpBtn.classList.add('active');
      } else {
        slpBtn.textContent = '⏱️ نوم';
        slpBtn.classList.remove('active');
      }
    }
  }

  function cycleAmbientMode(specificMode = null) {
    if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
    const next = specificMode && AMB_CYCLE.includes(specificMode)
      ? specificMode
      : AMB_CYCLE[(AMB_CYCLE.indexOf(ambientEngine.mode || 'off') + 1) % AMB_CYCLE.length];
    startAmbientSound(next);
    updateWebIslandFocusUI();
    pushFullV5State();
  }

  function cycleSleepTimerQuick() {
    const cur = Number(sleepTimerSelect.value || 0);
    const next = SLEEP_STEPS[(SLEEP_STEPS.indexOf(cur) + 1) % SLEEP_STEPS.length];
    sleepTimerSelect.value = String(next);
    setSleepTimer(next);
    updateWebIslandFocusUI();
    pushFullV5State();
  }

  const favTrigger = document.getElementById('diFavToggleTrigger');
  if (favTrigger) {
    favTrigger.onclick = (e) => {
      e.stopPropagation();
      const drawer = document.getElementById('diFavsDrawer');
      if (!drawer) return;
      renderWebIslandFavs();
      drawer.classList.toggle('open');
    };
  }

  const ambQuickBtn = document.getElementById('diQuickAmbientBtn');
  if (ambQuickBtn) ambQuickBtn.onclick = (e) => { e.stopPropagation(); cycleAmbientMode(); };

  const sleepQuickBtn = document.getElementById('diQuickSleepBtn');
  if (sleepQuickBtn) sleepQuickBtn.onclick = (e) => { e.stopPropagation(); cycleSleepTimerQuick(); };

  const recQuickBtn = document.getElementById('diQuickRecBtn');
  if (recQuickBtn) recQuickBtn.onclick = (e) => { e.stopPropagation(); window.v5ToggleRecording(); };

  const playerRecBtn = document.getElementById('playerRecBtn');
  if (playerRecBtn) playerRecBtn.onclick = () => window.v5ToggleRecording();
  ['npRecBtn', 'zenRecBtn'].forEach(id => {
    const b = document.getElementById(id);
    if (b) b.onclick = () => window.v5ToggleRecording();
  });

  function buildV5Payload() {
    const st = state.currentStation;
    const meta = getStationVisualMeta(st);
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favList = state.favorites
      .map(id => allMap.get(id))
      .filter(Boolean)
      .slice(0, 14)
      .map(s => ({ id: s.id, name: s.name, emoji: getStationVisualMeta(s).emoji }));

    let sleepRem = '';
    if (state.sleepEndTime && state.sleepEndTime > Date.now()) {
      const rem = Math.max(0, Math.ceil((state.sleepEndTime - Date.now()) / 1000));
      sleepRem = `${Math.floor(rem / 60)}:${String(rem % 60).padStart(2, '0')}`;
    }

    return {
      name: st ? playerName.textContent : 'اختر قناة لبدء الاستماع',
      status: playerStatus.textContent || 'جاهز للتشغيل',
      isPlaying: !!state.isPlaying,
      muted: !!audio.muted,
      volume: Math.round((state.targetVolume ?? 0.8) * 100),
      emoji: state.currentSurah ? '📖' : (meta ? meta.emoji : '📻'),
      tasbih: state.tasbih ? (state.tasbih.todayTotal || 0) : 0,
      tasbihCount: state.tasbih ? (state.tasbih.count || 0) : 0,
      tasbihTarget: state.tasbih ? (state.tasbih.target ?? 33) : 33,
      tasbihPhrase: state.tasbih ? (state.tasbih.phrase || 'سبحان الله') : 'سبحان الله',
      nextPrayerName: state.nextPrayerInfo ? state.nextPrayerInfo.arName : '',
      nextPrayerShort: state.nextPrayerInfo ? state.nextPrayerInfo.shortText : '',
      nextPrayerFull: state.nextPrayerInfo ? state.nextPrayerInfo.fullText : '',
      favoritesList: favList,
      ambientMode: (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off',
      sleepRemaining: sleepRem,
      isRecording: !!v5.isRecording,
      recordDuration: getRecDurationText(),
      version: APP_VERSION
    };
  }

  function pushFullV5State() {
    if (document.hidden && !state.isPlaying) return;
    updateWebIslandFocusUI();
    const hasWebView = !!(window.chrome && window.chrome.webview);
    const hasAndroid = !!(window.AndroidBridge && typeof window.AndroidBridge.onStateUpdate === 'function');
    if (!hasWebView && !hasAndroid) return;
    const payload = buildV5Payload();
    if (hasWebView) {
      try { window.chrome.webview.postMessage({ type: 'state', payload }); } catch {}
    }
    if (hasAndroid) {
      try { window.AndroidBridge.onStateUpdate(JSON.stringify(payload)); } catch {}
    }
  }

  window.v5NotifyPrayerEvent = function v5NotifyPrayerEvent(kind, prayerName, message) {
    if (window.AndroidBridge && typeof window.AndroidBridge.notifyIslandEvent === 'function') {
      try { window.AndroidBridge.notifyIslandEvent('prayer', prayerName || 'تذكير الصلاة', message || '', ''); } catch {}
    }
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({
          type: 'prayerAlert',
          payload: { kind, prayerName, message, seq: ++v5.lastPrayerAlertSeq }
        });
      } catch {}
    }
  };

  function handleV5Command(cmd, value = null) {
    if (cmd === 'playStationById' && value) {
      const target = findStationById(String(value));
      if (target) {
        playStation(target);
        pushFullV5State();
      }
      return true;
    }
    if (cmd === 'setAmbient') {
      cycleAmbientMode(value ? String(value) : null);
      return true;
    }
    if (cmd === 'cycleSleep') {
      cycleSleepTimerQuick();
      return true;
    }
    if (cmd === 'toggleRecord') {
      window.v5ToggleRecording();
      return true;
    }
    if (cmd === 'duckForSystem') {
      if (state.isPlaying && !audio.muted) {
        v5.duckedBySystem = true;
        fadeAudioTo(Math.max(0.12, state.targetVolume * 0.25), 200);
      }
      return true;
    }
    if (cmd === 'unduckFromSystem') {
      if (v5.duckedBySystem) {
        v5.duckedBySystem = false;
        if (state.isPlaying && !audio.muted) fadeAudioTo(state.targetVolume, 350);
      }
      return true;
    }
    if (cmd === 'pauseForSystem') {
      if (state.isPlaying && !state.userPausedManually) {
        v5.pausedBySystem = true;
        pauseAudio(value ? String(value) : 'متوقف مؤقتاً (مكالمة أو فيديو خارجي)', false);
        pushFullV5State();
      }
      return true;
    }
    if (cmd === 'resumeFromSystem') {
      if (v5.duckedBySystem) {
        v5.duckedBySystem = false;
        if (state.isPlaying && !audio.muted) fadeAudioTo(state.targetVolume, 350);
      }
      if (v5.pausedBySystem && !state.userPausedManually && state.currentStation) {
        v5.pausedBySystem = false;
        setTimeout(() => {
          if (state.userPausedManually || !state.currentStation) return;
          if (window.v92FreshRecoverPlayback) {
            window.v92FreshRecoverPlayback('🔄 عاد البث تلقائياً بعد انتهاء المكالمة / الفيديو');
          } else if (!state.isPlaying) {
            togglePlayPause();
          }
          pushFullV5State();
        }, 900);
      }
      return true;
    }
    return false;
  }

  const prevExec = window.younisHostCommand;
  window.younisHostCommand = function v5UnifiedCommand(cmd, value = null) {
    if (!handleV5Command(cmd, value) && typeof prevExec === 'function') {
      prevExec(cmd, value);
    }
    pushFullV5State();
  };
  window.younisGetLiveState = buildV5Payload;

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) {
        handleV5Command(ev.data.cmd, ev.data.value);
      }
    });
  }

  setInterval(pushFullV5State, 1000);
  setTimeout(pushFullV5State, 500);
})();

// ==================== v8.0 Cloud Sync Stations + Khatmah Streak + Spotlight Search API + Android APK Bridge ====================
(function initV51Extensions() {
  const V51_KEYS = {
    STREAK: 'younis_v51_streak',
    CLOUD_CACHE: 'younis_v51_cloud_stations'
  };

  const CLOUD_ENDPOINTS = [
    'https://raw.githubusercontent.com/ebrahim2/Younis-Radio-Desktop/main/stations-live.json',
    'https://raw.githubusercontent.com/ebrahim2/Younis-Radio-Web/main/stations-live.json'
  ];

  let streakData = loadJSON(V51_KEYS.STREAK, { goalDays: 30, streakDays: 0, lastActiveDay: '', todayDone: 0 });

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function renderStreakUI() {
    const t = todayKey();
    if (streakData.lastActiveDay && streakData.lastActiveDay !== t && streakData.lastActiveDay !== getYesterdayKey()) {
      streakData.streakDays = 0;
    }
    if (streakData.lastActiveDay !== t) {
      streakData.todayDone = 0;
    }
    const perDay = Math.max(1, Math.ceil(114 / Number(streakData.goalDays || 30)));
    const wirdEl = document.getElementById('khatmahWirdTxt');
    const pillEl = document.getElementById('khatmahStreakPill');
    const selEl = document.getElementById('khatmahGoalDaysSelect');
    if (wirdEl) wirdEl.textContent = `🎯 ورد اليوم المقترح: ${streakData.todayDone} / ${perDay} سور`;
    if (pillEl) pillEl.textContent = `🔥 ${streakData.streakDays} يوم متواصل`;
    if (selEl) selEl.value = String(streakData.goalDays || 30);
  }

  function recordDailyWirdProgress() {
    const t = todayKey();
    if (streakData.lastActiveDay !== t) {
      if (streakData.lastActiveDay === getYesterdayKey()) streakData.streakDays++;
      else streakData.streakDays = Math.max(1, streakData.streakDays || 1);
      streakData.lastActiveDay = t;
      streakData.todayDone = 1;
    } else {
      streakData.todayDone = (streakData.todayDone || 0) + 1;
    }
    saveJSON(V51_KEYS.STREAK, streakData);
    renderStreakUI();
  }

  const goalSel = document.getElementById('khatmahGoalDaysSelect');
  if (goalSel) {
    goalSel.onchange = (e) => {
      streakData.goalDays = Number(e.target.value || 30);
      saveJSON(V51_KEYS.STREAK, streakData);
      renderStreakUI();
    };
  }

  const origMarkDone = window.v4MarkSurahCompleted;
  if (typeof origMarkDone === 'function') {
    window.v4MarkSurahCompleted = function v51WrappedMark(surahNum, silent) {
      origMarkDone(surahNum, silent);
      recordDailyWirdProgress();
    };
  }

  // Cloud Sync Stations: silently updates broken URLs or adds newly published stations from GitHub without reinstalling!
  function applyCloudStationsData(data) {
    if (!data || typeof data !== 'object') return 0;
    let changed = 0;
    if (data.liveTvOverrides && typeof data.liveTvOverrides === 'object') {
      window.v8LiveTvOverrides = data.liveTvOverrides;
    }
    if (data.urlFixes && typeof data.urlFixes === 'object') {
      Object.entries(data.urlFixes).forEach(([id, newUrl]) => {
        if (typeof newUrl === 'string' && newUrl.startsWith('https://') && state.urlOverrides[id] !== newUrl) {
          state.urlOverrides[id] = newUrl;
          changed++;
        }
      });
      if (changed > 0) saveJSON(STORAGE_KEYS.URL_OVERRIDES, state.urlOverrides);
    }
    if (Array.isArray(data.extraStations)) {
      const existingIds = new Set(BUILTIN_STATIONS.map(s => s.id));
      data.extraStations.forEach(st => {
        if (st && st.id && st.name && st.url && !existingIds.has(st.id)) {
          BUILTIN_STATIONS.push(st);
          existingIds.add(st.id);
          changed++;
        }
      });
    }
    if (changed > 0) {
      renderNavAndTabs();
      renderStations();
    }
    return changed;
  }

  async function syncCloudStations() {
    const cached = loadJSON(V51_KEYS.CLOUD_CACHE, null);
    if (cached) applyCloudStationsData(cached);

    for (const url of CLOUD_ENDPOINTS) {
      try {
        const ctrl = new AbortController();
        const t = setTimeout(() => ctrl.abort(), 5000);
        const res = await fetch(`${url}?t=${Date.now()}`, { signal: ctrl.signal });
        clearTimeout(t);
        if (res.ok) {
          const json = await res.json();
          saveJSON(V51_KEYS.CLOUD_CACHE, json);
          const count = applyCloudStationsData(json);
          if (count > 0) {
            showToast(`☁️ تم تحديث ${count} محطة عن بُعد تلقائياً`, { icon: '☁️', tag: 'تحديث المحطات' });
          }
          break;
        }
      } catch {}
    }
  }

  // Spotlight Quick Search API for Windows Desktop (Ctrl + Alt + K) & Android
  function getAllSearchableCatalog() {
    const list = getAllLocalStations().slice(0, 220).map(s => ({
      id: s.id,
      name: s.name,
      norm: normalizeArabic(s.name + ' ' + (s.group || '')),
      group: s.group || '',
      emoji: getStationVisualMeta(s).emoji,
      hasSurahs: !!s.surahs
    }));
    return list;
  }

  // Push catalog once to WebView2 host for instant 0ms Spotlight filtering
  function pushCatalogToHost() {
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({
          type: 'catalog',
          payload: {
            stations: getAllSearchableCatalog(),
            streakDays: streakData.streakDays || 0
          }
        });
      } catch {}
    }
  }

  // Handle Spotlight play commands & Surah direct play (e.g. "سورة الكهف")
  function handleV51HostMsg(cmd, value) {
    if (cmd === 'playQuery' && value) {
      const q = normalizeArabic(String(value));
      // Check if user searched for a Surah name!
      const surahIdx = SURAH_NAMES.findIndex(sn => normalizeArabic(sn) === q || normalizeArabic('سورة ' + sn) === q);
      if (surahIdx >= 0) {
        const reciter = (state.currentStation && state.currentStation.surahs)
          ? state.currentStation
          : (findStationById('maher') || getAllLocalStations().find(s => s.surahs));
        if (reciter) {
          playSurah(reciter, surahIdx + 1);
          return true;
        }
      }
      const match = getAllLocalStations().find(s => normalizeArabic(s.name).includes(q));
      if (match) {
        playStation(match);
        return true;
      }
    }
    if (cmd === 'requestCatalog') {
      pushCatalogToHost();
      return true;
    }
    return false;
  }

  if (window.chrome && window.chrome.webview) {
    window.chrome.webview.addEventListener('message', (ev) => {
      if (ev.data && ev.data.cmd) handleV51HostMsg(ev.data.cmd, ev.data.value);
    });
    setTimeout(pushCatalogToHost, 1200);
    setTimeout(pushCatalogToHost, 4000);
  }

  // Android Native APK Enhancements (hide Windows download links, expose Floating Bubble button!)
  if (window.AndroidBridge) {
    document.querySelectorAll('a[href*="Younis-Island-Windows.zip"], #windowsInstallCard, #diLaunchPipStealthBtn').forEach(el => {
      el.style.display = 'none';
    });
    const bubbleBtn = document.getElementById('androidFloatingBubbleBtn');
    if (bubbleBtn) {
      bubbleBtn.style.display = 'inline-flex';
      bubbleBtn.onclick = () => {
        try { window.AndroidBridge.toggleFloatingBubble(); } catch {}
      };
    }
  }

  renderStreakUI();
  setTimeout(syncCloudStations, 2500);
})();
;

/* ===== MODULE: v6-spiritual.js ===== */
// يونس راديو v8.0 — وحدة "يومي الإيماني" (خطة اليوم المرنة، رسالة اليوم، أسماء الله الحسنى 99، تحديات الاستمرارية، المناسبات الإسلامية)

(function initV6SpiritualModule() {
  const V6_KEY = 'younis_v6_myday_state';

  const ASMA_ALLAH_99 = [
    ["الله", "الاسم الأعظم الجامع لمعاني الألوهية والكمال."],
    ["الرحمن", "ذو الرحمة الواسعة التي شملت جميع الخلائق."],
    ["الرحيم", "المُنعِم على المؤمنين برحمةٍ خاصةٍ في الدنيا والآخرة."],
    ["الملك", "المالك المطلق للكون المتصرف فيه بما يشاء."],
    ["القدوس", "المنزّه عن كل نقصٍ وعيب، الموصوف بكل كمال."],
    ["السلام", "السالم من كل نقص، وواهب الأمان والطمأنينة."],
    ["المؤمن", "المصدّق لرسله، ومؤمّن عباده من الخوف."],
    ["المهيمن", "الرقيب الحافظ الشاهد على كل شيء."],
    ["العزيز", "القوي الغالب الذي لا يُقهَر ولا يُغالَب."],
    ["الجبار", "جابر قلوب المنكسرين، والعالي القاهر فوق خلقه."],
    ["المتكبر", "المتعالي عن صفات الخلق والنقائص."],
    ["الخالق", "المُبدِع للكون من العدم على غير مثالٍ سابق."],
    ["البارئ", "الموجد للخلائق المميّز بعضها عن بعض بقدرته."],
    ["المصور", "الذي أعطى كل مخلوقٍ صورته وهيئته بحكمة."],
    ["الغفار", "كثير المغفرة والستر لذنوب عباده التائبين."],
    ["القهار", "الذي خضعت لعظمته وجبروته جميع الكائنات."],
    ["الوهاب", "كثير العطاء والهبات بغير عوضٍ ولا منّة."],
    ["الرزاق", "المتكفّل بأرزاق الخلائق جميعاً بلا انقطاع."],
    ["الفتاح", "الذي يفتح أبواب الرزق والرحمة والفرج لعباده."],
    ["العليم", "المحيط علمُه بكل ظاهرٍ وخفيّ وما كان وما سيكون."],
    ["القابض", "الذي يقبض الأرزاق والأرواح بحكمته وعدله."],
    ["الباسط", "الذي يوسّع الرزق والرحمة ويشرح الصدور."],
    ["الخافض", "الذي يخفض الظالمين والمتكبرين بعدله."],
    ["الرافع", "الذي يرفع قدر أوليائه وأهل الطاعة والعلم."],
    ["المعز", "الذي يهب العزة والرفعة لمن يشاء بطاعته."],
    ["المذل", "الذي يذل من طغى وتجبّر وعصى أمره."],
    ["السميع", "الذي يسمع كل صوتٍ وهمسٍ ونجوى في الكون."],
    ["البصير", "الذي يبصر كل شيءٍ مهما دقّ وخفي."],
    ["الحكم", "الحاكم العدل الذي لا رادّ لقضائه."],
    ["العدل", "المنزّه عن الظلم، الواضع لكل شيءٍ في موضعه."],
    ["اللطيف", "البرّ بعباده الذي يوصل إليهم الخير من حيث لا يحتسبون."],
    ["الخبير", "العالم ببواطن الأمور وخفايا النفوس."],
    ["الحليم", "الذي لا يعاجل عباده بالعقوبة ويمنحهم فرصة التوبة."],
    ["العظيم", "ذو العظمة والجلال في ذاته وصفاته وأفعاله."],
    ["الغفور", "الذي يمحو الذنوب ويستر العيوب برحمته."],
    ["الشكور", "الذي يضاعف الأجر على القليل من العمل الصالح."],
    ["العلي", "ذو العلو المطلق فوق عرشه وبقدره وقهره."],
    ["الكبير", "الأكبر من كل شيءٍ في عظمته وكبريائه."],
    ["الحفيظ", "الحافظ للكون ولعباده وأعمالهم من الضياع."],
    ["المقيت", "المتكفّل بأقوات الخلائق والمقتدر على كل شيء."],
    ["الحسيب", "الكافي لعباده، والمحاسب لهم على أعمالهم."],
    ["الجليل", "المتصف بصفات الجلال والكمال والعظمة."],
    ["الكريم", "كثير الخير والجود الذي يعطي قبل السؤال وبعده."],
    ["الرقيب", "المطّلع على الخواطر والأعمال الذي لا يغفل طرفة عين."],
    ["المجيب", "الذي يجيب دعوة الداعي إذا دعاه ويفرّج كربه."],
    ["الواسع", "الذي وسعت رحمته وعلمه وغناه كل شيء."],
    ["الحكيم", "الذي يُحكِم كل أمرٍ ويضعه في موضعه الأتمّ."],
    ["الودود", "المحبّ لعباده الصالحين، المحبوب في قلوبهم."],
    ["المجيد", "ذو المجد والشرف والكرم الواسع."],
    ["الباعث", "الذي يبعث الخلق للحساب ويحيي القلوب بالإيمان."],
    ["الشهيد", "الحاضر المطّلع الذي لا يغيب عنه شيء."],
    ["الحق", "الثابت وجوده، وقوله ووعده ولقاؤه حق."],
    ["الوكيل", "الكفيل بأمور المتوكلين عليه والمدبّر لشؤونهم."],
    ["القوي", "ذو القوة التامة التي لا يعتريها ضعف."],
    ["المتين", "الشديد القوة الذي لا يلحقه تعبٌ ولا مشقة."],
    ["الولي", "الناصر والمحبّ والمتولي لأمور عباده المؤمنين."],
    ["الحميد", "المستحقّ للحمد والثناء في السراء والضراء."],
    ["المحصي", "الذي أحصى كل شيءٍ عدداً بعلمه الشامل."],
    ["المبدئ", "الذي بدأ خلق الأشياء من غير أصلٍ سابق."],
    ["المعيد", "الذي يعيد الخلق بعد الموت للحساب والجزاء."],
    ["المحيي", "واهب الحياة للأجساد والأرض والقلوب."],
    ["المميت", "الذي يقدّر الموت على الأحياء بحكمته."],
    ["الحي", "ذو الحياة الدائمة الأبدية التي لا تزول."],
    ["القيوم", "القائم بنفسه والمقيم لكل ما في السماوات والأرض."],
    ["الواجد", "الغني الذي لا يفتقر إلى شيء ولا يعوزه شيء."],
    ["الماجد", "ذو الشرف التام والعطاء الجزيل."],
    ["الواحد", "المنفرد بالوحدانية في ذاته وصفاته وأفعاله."],
    ["الصمد", "السيد المقصود في جميع الحوائج، الغني عن كل أحد."],
    ["القادر", "الذي لا يعجزه شيء في الأرض ولا في السماء."],
    ["المقتدر", "تامّ القدرة النافذ أمرُه في كل مخلوق."],
    ["المقدم", "الذي يقدّم ما يشاء من الأمور والأشخاص بحكمته."],
    ["المؤخر", "الذي يؤخّر ما يشاء لحكمةٍ بالغةٍ يعلمها."],
    ["الأول", "الذي ليس قبله شيء."],
    ["الآخر", "الباقي الذي ليس بعده شيء."],
    ["الظاهر", "العالي فوق كل شيء، الظاهر بآياته ودلائل قدرته."],
    ["الباطن", "القريب العالم بالخفايا الذي لا تدركه الأبصار."],
    ["الوالي", "المالك المدبّر لجميع شؤون الكون."],
    ["المتعالي", "المنزّه بعلوّه عن كل ما لا يليق بجلاله."],
    ["البر", "العطوف المحسن الذي يعمّ برّه وإحسانه عباده."],
    ["التواب", "الذي يوفّق عباده للتوبة ويقبلها منهم مهما عظمت ذنوبهم."],
    ["المنتقم", "الذي يأخذ بحق المظلومين من الطغاة والظالمين."],
    ["العفو", "الذي يمحو السيئات ويتجاوز عن الزلات."],
    ["الرؤوف", "شديد الرحمة والشفقة واللطف بعباده."],
    ["مالك الملك", "صاحب الملك التام يؤتي الملك من يشاء."],
    ["ذو الجلال والإكرام", "المستحق للتعظيم والإجلال، والمكرم لأوليائه."],
    ["المقسط", "العادل في حكمه والمنصف للمظلومين."],
    ["الجامع", "الذي يجمع الناس ليومٍ لا ريب فيه ويجمع القلوب."],
    ["الغني", "المستغني بذاته عن جميع خلقه وكلهم فقراء إليه."],
    ["المغني", "الذي يُغني من يشاء من عباده بفضله وكرمه."],
    ["المانع", "الذي يمنع الأذى والضرر عمن يشاء، ويعطي ويمنع بحكمة."],
    ["الضار", "الذي لا يصيب العبد ضرٌّ إلا بإذنه وتقديره وحكمته."],
    ["النافع", "الذي بيده وحده النفع والخير والبركة."],
    ["النور", "نور السماوات والأرض، الهادي لقلوب عباده."],
    ["الهادي", "الذي يرشد عباده إلى الصراط المستقيم."],
    ["البديع", "المبدع للكون بأجمل صورة من غير مثالٍ سابق."],
    ["الباقي", "الدائم الوجود الذي لا يفنى ولا يتغير."],
    ["الوارث", "الباقي بعد فناء الخلق، وإليه يرجع كل شيء."],
    ["الرشيد", "المرشد للحق، الحكيم في كل أفعاله وتدبيره."],
    ["الصبور", "الذي لا يعاجل العصاة بالعقوبة ويحلم على عباده."]
  ];

  const DAILY_MESSAGES = [
    { verse: "فَاذْكُرُونِي أَذْكُرْكُمْ", ref: "سورة البقرة • الآية 152", practice: "خصّص 3 دقائق الآن للذكر بقلب حاضر، ولو بين أعمالك اليومية." },
    { verse: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ", ref: "سورة الرعد • الآية 28", practice: "عند أول شعور بالتوتر اليوم، توقف وقل: لا حول ولا قوة إلا بالله 10 مرات." },
    { verse: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا", ref: "سورة الشرح • الآية 5", practice: "تذكّر فرجاً سابقاً رزقك الله به، واحمده عليه بلسانك وقلبك." },
    { verse: "وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ", ref: "سورة الطلاق • الآية 3", practice: "فوّض أمراً يقلقك اليوم إلى الله، وخذ بالأسباب بهدوء دون قلق." },
    { verse: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ", ref: "سورة إبراهيم • الآية 7", practice: "عدّد 3 نعم في حياتك اليوم واشكر الله عليها بصوت مسموع." },
    { verse: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ", ref: "سورة الضحى • الآية 5", practice: "ادعُ الله اليوم بحاجةٍ في قلبك وأنت موقن بالإجابة والرضا." },
    { verse: "وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ", ref: "سورة البقرة • الآية 186", practice: "ارفع يديك بين الأذان والإقامة اليوم وناجِ ربك بدعوة صادقة." },
    { verse: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي", ref: "سورة طه • الآية 25-26", practice: "ابدأ أهم مهمة في يومك بهذا الدعاء وبسملةٍ هادئة." },
    { verse: "وَقُولُوا لِلنَّاسِ حُسْنًا", ref: "سورة البقرة • الآية 83", practice: "أدخل السرور اليوم بكلمة طيبة على شخصٍ في بيتك أو عملك." },
    { verse: "فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ", ref: "سورة الزلزلة • الآية 7", practice: "لا تستصغر خيراً اليوم؛ ابتسامة، أو صدقة بسيطة، أو إماطة أذى." },
    { verse: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا", ref: "سورة البقرة • الآية 286", practice: "ارفق بنفسك اليوم ولا تلمها فوق طاقتها؛ خطوة صغيرة مستمرة تكفي." },
    { verse: "وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ", ref: "سورة الحديد • الآية 4", practice: "استشعر معية الله لك في خلواتك وجلواتك وراقب قلبك اليوم." },
    { verse: "اسْتَغْفِرُوا رَبَّكُمْ إِنَّهُ كَانَ غَفَّارًا", ref: "سورة نوح • الآية 10", practice: "اجعل الاستغفار رفيقك أثناء المشي أو القيادة اليوم ولو 50 مرة." },
    { verse: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ", ref: "سورة هود • الآية 88", practice: "انسب كل نجاح أو إنجاز اليوم إلى توفيق الله وفضله." },
    { verse: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ", ref: "سورة البقرة • الآية 153", practice: "اكظم غيظك في موقفٍ واحد على الأقل اليوم ابتغاء مرضاة الله." },
    { verse: "وَقُل رَّبِّ زِدْنِي عِلْمًا", ref: "سورة طه • الآية 114", practice: "اقرأ تفسير آية واحدة اليوم داخل يونس راديو وتأمل معناها." },
    { verse: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", ref: "سورة آل عمران • الآية 173", practice: "ردّدها عند سماع أي خبرٍ يقلقك واستبدل القلق بالسكينة." },
    { verse: "وَاصْبِرْ لِحُكْمِ رَبِّكَ فَإِنَّكَ بِأَعْيُنِنَا", ref: "سورة الطور • الآية 48", practice: "أنت في رعاية الله دائماً؛ صلِّ ركعتين خفيفتين شكرًا واطمئناناً." },
    { verse: "إِنَّ الْحَسَنَاتِ يُذْهِبْنَ السَّيِّئَاتِ", ref: "سورة هود • الآية 114", practice: "أتبِع أي تقصير اليوم بعملٍ صالح فوري (تسبيح أو صدقة أو برّ)." },
    { verse: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً", ref: "سورة البقرة • الآية 201", practice: "احفظ هذا الدعاء الجامع وكرره في سجودك اليوم." },
    { verse: "وَالْكَاظِمِينَ الْغَيْظَ وَالْعَافِينَ عَنِ النَّاسِ", ref: "سورة آل عمران • الآية 134", practice: "سامح اليوم شخصاً في قلبك قبل أن تنام ليرتاح صدرك." },
    { verse: "إِنَّ اللَّهَ وَمَلَائِكَتَهُ يُصَلُّونَ عَلَى النَّبِيِّ", ref: "سورة الأحزاب • الآية 56", practice: "صلِّ على النبي ﷺ الآن 10 مرات بنية تفريج الهم ومغفرة الذنب." },
    { verse: "وَأُفَوِّضُ أَمْرِي إِلَى اللَّهِ", ref: "سورة غافر • الآية 44", practice: "قلها بصدق عند بداية يومك واترك التدبير لمدبّر الأكوان." },
    { verse: "وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ", ref: "سورة البقرة • الآية 216", practice: "ارضَ عمّا تأخّر من أمانيك؛ فلعل في التأخير لطفاً خفياً." },
    { verse: "وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا", ref: "سورة العنكبوت • الآية 69", practice: "ابدأ اليوم تحدياً بسيطاً لمدة 7 أيام في عبادة تحبها." },
    { verse: "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ", ref: "سورة نوح • الآية 28", practice: "تواصل مع والديك اليوم أو ادعُ لهما بالرحمة والمغفرة." },
    { verse: "وَأَقِمِ الصَّلَاةَ لِذِكْرِي", ref: "سورة طه • الآية 14", practice: "أدِّ الصلاة القادمة في أول وقتها بطمأنينة وخشوع." },
    { verse: "وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا", ref: "سورة الطلاق • الآية 2", practice: "تحرَّ الصدق والإخلاص في عملك اليوم؛ فالتقوى مفتاح كل مخرج." },
    { verse: "لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا", ref: "سورة التوبة • الآية 40", practice: "ابعث رسالة تشجيع أو طمأنة لصديقٍ أو قريب يحتاجها اليوم." },
    { verse: "إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ", ref: "سورة يس • الآية 82", practice: "لا تستبعد أمنية على الله؛ ادعُ بما تظنه صعباً فإنه على الله يسير." },
    { verse: "وَبَشِّرِ الصَّابِرِينَ", ref: "سورة البقرة • الآية 155", practice: "اقرأ اليوم صفحتين من القرآن أو استمع لسورة كاملة بتدبّر." }
  ];

  // Verified Umm al-Qura Islamic Occasions (2026-2028)
  const ISLAMIC_OCCASIONS = [
    { id: 'isra-1448', name: 'الإسراء والمعراج', icon: '🕌', date: '2027-01-05', hijri: '1448 هـ', arDate: '5 يناير 2027' },
    { id: 'shaban-1448', name: 'ليلة النصف من شعبان', icon: '📅', date: '2027-01-23', hijri: '1448 هـ', arDate: '23 يناير 2027' },
    { id: 'ramadan-1448', name: 'بداية شهر رمضان', icon: '🏮', date: '2027-02-08', hijri: '1448 هـ', arDate: '8 فبراير 2027', isRamadan: true },
    { id: 'qadr-1448', name: 'ليلة القدر (تحرّي ليلة 27)', icon: '✨', date: '2027-03-06', hijri: '1448 هـ', arDate: '6 مارس 2027' },
    { id: 'fitr-1448', name: 'عيد الفطر المبارك', icon: '🌙', date: '2027-03-09', hijri: '1448 هـ', arDate: '9 مارس 2027' },
    { id: 'arafah-1448', name: 'يوم عرفة', icon: '⛰️', date: '2027-05-15', hijri: '1448 هـ', arDate: '15 مايو 2027' },
    { id: 'adha-1448', name: 'عيد الأضحى المبارك', icon: '🐑', date: '2027-05-16', hijri: '1448 هـ', arDate: '16 مايو 2027' },
    { id: 'newyear-1449', name: 'رأس السنة الهجرية', icon: '🌟', date: '2027-06-06', hijri: '1449 هـ', arDate: '6 يونيو 2027' },
    { id: 'ashura-1449', name: 'يوم عاشوراء', icon: '🤲', date: '2027-06-15', hijri: '1449 هـ', arDate: '15 يونيو 2027' },
    { id: 'isra-1449', name: 'الإسراء والمعراج', icon: '🕌', date: '2027-12-26', hijri: '1449 هـ', arDate: '26 ديسمبر 2027' },
    { id: 'ramadan-1449', name: 'بداية شهر رمضان', icon: '🏮', date: '2028-01-28', hijri: '1449 هـ', arDate: '28 يناير 2028', isRamadan: true },
    { id: 'fitr-1449', name: 'عيد الفطر المبارك', icon: '🌙', date: '2028-02-27', hijri: '1449 هـ', arDate: '27 فبراير 2028' }
  ];

  const PLAN_PRESETS = {
    15: { label: 'خطة 15 دقيقة', quranPages: 1, tasbihGoal: 50, azkarGoal: 10 },
    30: { label: 'خطة 30 دقيقة', quranPages: 2, tasbihGoal: 100, azkarGoal: 20 },
    60: { label: 'خطة ساعة', quranPages: 4, tasbihGoal: 200, azkarGoal: 30 }
  };

  const PRAYER_KEYS = [
    { key: 'fajr', label: 'الفجر' },
    { key: 'dhuhr', label: 'الظهر' },
    { key: 'asr', label: 'العصر' },
    { key: 'maghrib', label: 'المغرب' },
    { key: 'isha', label: 'العشاء' }
  ];

  const v6 = loadJSON(V6_KEY, {
    userName: '',
    planMin: 30,
    day: todayKey(),
    prayers: { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false },
    quranDoneToday: 0,
    azkarDoneToday: false,
    reflectedToday: false,
    tasks: [],
    challenges: [] // { id, habit, totalDays, doneDays: ['YYYY-MM-DD', ...] }
  });

  function ensureToday() {
    const t = todayKey();
    if (v6.day !== t) {
      v6.day = t;
      v6.prayers = { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
      v6.quranDoneToday = 0;
      v6.azkarDoneToday = false;
      v6.reflectedToday = false;
      v6.tasks = (v6.tasks || []).filter(tk => !tk.done);
      saveV6();
    }
  }

  function saveV6() {
    saveJSON(V6_KEY, v6);
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    return Math.floor((now - start) / 86400000);
  }

  function daysUntil(isoDate) {
    const now = new Date();
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const [y, m, d] = isoDate.split('-').map(Number);
    const target = new Date(y, m - 1, d);
    return Math.round((target - todayMid) / 86400000);
  }

  function getUpcomingOccasions() {
    return ISLAMIC_OCCASIONS
      .map(o => ({ ...o, daysLeft: daysUntil(o.date) }))
      .filter(o => o.daysLeft >= 0)
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }

  function getRamadanDaysLeft() {
    const upcoming = getUpcomingOccasions().find(o => o.isRamadan);
    return upcoming ? upcoming.daysLeft : null;
  }

  function formatDatesHeader() {
    const now = new Date();
    let greg = '';
    let hijri = '';
    try {
      greg = new Intl.DateTimeFormat('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(now);
    } catch {
      greg = now.toLocaleDateString('ar');
    }
    const apiHijri = document.getElementById('prayerDateText')?.textContent?.trim();
    if (apiHijri) {
      hijri = apiHijri;
    } else {
      try {
        hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now);
      } catch {
        hijri = 'التقويم الهجري';
      }
    }
    return { greg, hijri };
  }

  function computePlanMetrics() {
    ensureToday();
    const preset = PLAN_PRESETS[v6.planMin] || PLAN_PRESETS[30];
    const prayersDone = Object.values(v6.prayers || {}).filter(Boolean).length;
    const tasbihDone = state.tasbih ? (state.tasbih.todayTotal || 0) : 0;
    const tasksTotal = (v6.tasks || []).length;
    const tasksDone = (v6.tasks || []).filter(t => t.done).length;

    const checks = [
      prayersDone >= 5,
      !!v6.azkarDoneToday,
      (v6.quranDoneToday || 0) >= preset.quranPages,
      tasbihDone >= preset.tasbihGoal,
      tasksTotal > 0 ? tasksDone === tasksTotal : false
    ];
    const completedSteps = checks.filter(Boolean).length;
    const planPct = Math.round((completedSteps / 5) * 100);
    const taskPct = tasksTotal > 0 ? Math.round((tasksDone / tasksTotal) * 100) : 0;
    const goodSeeds = prayersDone + (v6.azkarDoneToday ? 1 : 0) + (v6.quranDoneToday > 0 ? 1 : 0) + (v6.reflectedToday ? 1 : 0) + (tasbihDone >= 33 ? 1 : 0) + tasksDone;

    return { preset, prayersDone, tasbihDone, tasksTotal, tasksDone, completedSteps, planPct, taskPct, goodSeeds };
  }

  window.v6GetMyDayBadge = function v6GetMyDayBadge() {
    const m = computePlanMetrics();
    return `${m.planPct}%`;
  };

  function getGreetingByHour() {
    const hr = new Date().getHours();
    if (hr >= 5 && hr < 12) return { icon: '🌅', text: 'صباحك نور وبركة' };
    if (hr >= 12 && hr < 17) return { icon: '☀️', text: 'نهارك سعيد ومبارك' };
    if (hr >= 17 && hr < 21) return { icon: '🌇', text: 'مساؤك سكينة وطمأنينة' };
    return { icon: '🌙', text: 'ليلتك هادئة ومباركة' };
  }

  // Render 99 Names Modal
  function renderAsmaModalGrid(query = '') {
    const grid = document.getElementById('asmaGrid');
    if (!grid) return;
    const q = normalizeArabic(query);
    grid.innerHTML = '';
    ASMA_ALLAH_99.forEach(([name, desc], idx) => {
      if (q && !normalizeArabic(name).includes(q) && !normalizeArabic(desc).includes(q)) return;
      const cell = document.createElement('div');
      cell.className = 'asma-cell';
      cell.innerHTML = `
        <div class="asma-cell-top">
          <span class="asma-cell-name">${escapeHtml(name)}</span>
          <span class="asma-cell-idx">#${idx + 1}</span>
        </div>
        <div class="asma-cell-desc">${escapeHtml(desc)}</div>
      `;
      cell.onclick = async () => {
        const txt = `✨ من أسماء الله الحسنى: (${name}) — ${desc}`;
        try { await navigator.clipboard.writeText(txt); } catch {}
        showToast(`تم نسخ "${name}" 📋`, { icon: '✨', tag: 'أسماء الله الحسنى' });
      };
      grid.appendChild(cell);
    });
  }

  const asmaSearchEl = document.getElementById('asmaSearchInput');
  if (asmaSearchEl) {
    asmaSearchEl.oninput = (e) => renderAsmaModalGrid(e.target.value);
  }

  function openAsmaModal() {
    if (asmaSearchEl) asmaSearchEl.value = '';
    renderAsmaModalGrid('');
    document.getElementById('asmaModal').classList.add('open');
  }

  // Main Renderer for "يومي الإيماني"
  window.v6RenderMyDayView = function v6RenderMyDayView() {
    ensureToday();
    const panel = document.getElementById('myDayPanel');
    if (!panel) return;

    const m = computePlanMetrics();
    const greet = getGreetingByHour();
    const dates = formatDatesHeader();
    const ramadanDays = getRamadanDaysLeft();
    const doy = getDayOfYear();
    const todayMsg = DAILY_MESSAGES[doy % DAILY_MESSAGES.length];
    const asmaIdx = doy % ASMA_ALLAH_99.length;
    const [asmaName, asmaDesc] = ASMA_ALLAH_99[asmaIdx];
    const upcoming = getUpcomingOccasions();
    const featuredOcc = upcoming[0] || null;
    const otherOccs = upcoming.slice(1, 7);
    const todayListenMins = Math.floor((state.stats.todaySec || 0) / 60);
    const tKey = todayKey();
    const displayName = v6.userName ? `أهلاً بيك يا ${escapeHtml(v6.userName)}` : 'أهلاً بيك في يومك الإيماني';

    sectionMeta.textContent = `إنجاز اليوم: ${m.planPct}%`;

    panel.innerHTML = `
      <!-- 1. Welcome & Ramadan Countdown Card -->
      <div class="myday-card myday-hero">
        <div class="myday-hero-top">
          <div>
            <div class="myday-greeting-sub">${greet.icon} ${greet.text}</div>
            <div class="myday-greeting-name">
              <span>${displayName}</span>
              <button type="button" class="myday-edit-name-btn" id="v6EditNameBtn" title="تخصيص اسمك">✏️ اسمي</button>
            </div>
          </div>
          <div class="myday-hero-pills">
            <span class="myday-glass-pill">🌱 بذرة الخير <strong>+${m.goodSeeds}</strong></span>
            ${ramadanDays !== null ? `<span class="myday-glass-pill">🌙 باقي على رمضان <strong>${ramadanDays} يوماً</strong></span>` : ''}
          </div>
        </div>
        <div class="myday-hero-dates">
          <span>📅 ${escapeHtml(dates.greg)}</span>
          <span>🕌 ${escapeHtml(dates.hijri)}</span>
        </div>
      </div>

      <!-- 2. Today's Flexible Worship & Tasks Plan -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🧭 خطة اليوم</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">خطة مرنة تجمع أهم ما يهمك اليوم، ويمكنك تعديل وقتها أو تجاوز أي خطوة.</div>
          </div>
          <span class="myday-pct-badge">${m.planPct}%</span>
        </div>

        <div class="plan-dur-seg" id="v6PlanDurSeg">
          <button type="button" class="plan-dur-btn ${v6.planMin === 15 ? 'active' : ''}" data-dur="15">15 دقيقة</button>
          <button type="button" class="plan-dur-btn ${v6.planMin === 30 ? 'active' : ''}" data-dur="30">30 دقيقة</button>
          <button type="button" class="plan-dur-btn ${v6.planMin === 60 ? 'active' : ''}" data-dur="60">ساعة</button>
        </div>

        <div style="display:flex; justify-content:space-between; font-size:12px; color:var(--text-secondary); font-weight:700;">
          <span>${m.preset.label} • تقدير مرن للوقت</span>
          <span>${m.completedSteps} من 5</span>
        </div>
        <div class="audit-progress-bar">
          <div class="audit-progress-fill" style="width:${m.planPct}%;"></div>
        </div>

        <div class="plan-rows">
          <!-- Row 1: Five Daily Prayers -->
          <div class="plan-row ${m.prayersDone >= 5 ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">🕌</div>
                <div>
                  <div class="plan-row-title">متابعة الصلوات الخمس</div>
                  <div class="plan-row-sub">سجّلت ${m.prayersDone} من 5 صلوات اليوم</div>
                </div>
              </div>
            </div>
            <div class="prayer-checks-row" id="v6PrayersRow">
              ${PRAYER_KEYS.map(p => `
                <button type="button" class="pcheck-btn ${v6.prayers[p.key] ? 'checked' : ''}" data-pkey="${p.key}">
                  ${v6.prayers[p.key] ? '✓ ' : ''}${p.label}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Row 2: Azkar -->
          <div class="plan-row ${v6.azkarDoneToday ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">🌅</div>
                <div>
                  <div class="plan-row-title">أذكار الصباح والمساء</div>
                  <div class="plan-row-sub">${v6.azkarDoneToday ? 'أتممت ورد الأذكار اليوم — تقبّل الله ✓' : 'اقرأ أو استمع لأذكارك اليومية'}</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm" id="v6OpenAzkarBtn">ابدأ</button>
                <button type="button" class="btn btn-sm ${v6.azkarDoneToday ? 'btn-primary' : ''}" id="v6ToggleAzkarDoneBtn">${v6.azkarDoneToday ? '✓ تم' : 'تحديد كمكتمل'}</button>
              </div>
            </div>
          </div>

          <!-- Row 3: Daily Quran Wird -->
          <div class="plan-row ${v6.quranDoneToday >= m.preset.quranPages ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">📖</div>
                <div>
                  <div class="plan-row-title">ورد القرآن اليومي</div>
                  <div class="plan-row-sub">هدفك اليومي: ${m.preset.quranPages} صفحات • سجّلت ${v6.quranDoneToday} من ${m.preset.quranPages}</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm btn-gold" id="v6OpenQuranWirdBtn">افتح المصحف</button>
                <button type="button" class="btn btn-sm btn-primary" id="v6AddQuranPageBtn">+1 صفحة</button>
              </div>
            </div>
          </div>

          <!-- Row 4: Daily Tasbih Goal -->
          <div class="plan-row ${m.tasbihDone >= m.preset.tasbihGoal ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">📿</div>
                <div>
                  <div class="plan-row-title">هدف الذكر اليومي</div>
                  <div class="plan-row-sub">${m.tasbihDone} من ${m.preset.tasbihGoal} تسبيحة (متزامن مع المسبحة)</div>
                </div>
              </div>
              <div class="plan-row-actions">
                <button type="button" class="btn btn-sm btn-primary" id="v6QuickTasbihPlusBtn">+10</button>
                <button type="button" class="btn btn-sm" id="v6OpenTasbihFromPlanBtn">المسبحة</button>
              </div>
            </div>
          </div>

          <!-- Row 5: Today's Personal Tasks -->
          <div class="plan-row ${m.tasksTotal > 0 && m.tasksDone === m.tasksTotal ? 'done' : ''}">
            <div class="plan-row-top">
              <div class="plan-row-info">
                <div class="plan-row-ico">✅</div>
                <div>
                  <div class="plan-row-title">أهم مهام اليوم</div>
                  <div class="plan-row-sub">${m.tasksTotal ? `أنجزت ${m.tasksDone} من ${m.tasksTotal} مهام` : 'لا توجد مهام مسجلة لليوم؛ أضف ما يناسبك'}</div>
                </div>
              </div>
            </div>
            <div class="tasks-mini-list" id="v6TasksList">
              ${(v6.tasks || []).map(tk => `
                <div class="task-mini-item ${tk.done ? 'done' : ''}">
                  <label style="display:flex; align-items:center; gap:8px; cursor:pointer; flex:1;">
                    <input type="checkbox" class="v6-task-cb" data-tid="${escapeHtml(tk.id)}" ${tk.done ? 'checked' : ''} style="accent-color:var(--accent); width:16px; height:16px;" />
                    <span>${escapeHtml(tk.text)}</span>
                  </label>
                  <button type="button" class="btn btn-sm btn-danger v6-task-del" data-tid="${escapeHtml(tk.id)}" style="padding:2px 7px;">✕</button>
                </div>
              `).join('')}
            </div>
            <div class="task-add-row">
              <input type="text" id="v6NewTaskInput" placeholder="أضف مهمة ليومك (مثلاً: إنهاء مراجعة ملف...)" />
              <button type="button" class="btn btn-sm btn-primary" id="v6AddTaskBtn">+ إضافة</button>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. Message of the Day & Name of Allah (2-Column Grid) -->
      <div class="myday-two-col">
        <!-- Message of the Day -->
        <div class="myday-card">
          <div class="myday-card-head">
            <span class="myday-card-title">✨ رسالة اليوم</span>
            <span class="pill">آية قرآنية</span>
          </div>
          <div class="daily-verse-txt">﴿ ${escapeHtml(todayMsg.verse)} ﴾</div>
          <div class="daily-verse-ref">${escapeHtml(todayMsg.ref)}</div>
          <div class="daily-practice-box">
            <strong style="color:var(--accent);">تطبيق عملي مقترح:</strong> ${escapeHtml(todayMsg.practice)}
          </div>
          <div class="myday-btn-pair">
            <button type="button" class="btn ${v6.reflectedToday ? 'btn-gold' : 'btn-primary'}" id="v6ReflectBtn">
              ${v6.reflectedToday ? '✓ تأملت فيها اليوم' : '💚 تأملت فيها اليوم'}
            </button>
            <button type="button" class="btn" id="v6CopyMsgBtn">📋 نسخ الرسالة</button>
          </div>
        </div>

        <!-- Daily Name of Allah -->
        <div class="myday-card">
          <div class="myday-card-head">
            <span class="myday-card-title">🌙 من أسماء الله الحسنى</span>
            <span class="pill">الاسم ${asmaIdx + 1} من 99</span>
          </div>
          <div class="asma-big-name">${escapeHtml(asmaName)}</div>
          <div class="asma-meaning">${escapeHtml(asmaDesc)}</div>
          <div style="font-size:11.5px; color:var(--text-muted); text-align:center;">يتجدد الاسم كل يوم بالترتيب لتأمل معانيه في حياتك.</div>
          <div class="myday-btn-pair">
            <button type="button" class="btn btn-primary" id="v6OpenAllAsmaBtn">✨ كل الأسماء الحسنى</button>
            <button type="button" class="btn" id="v6CopyAsmaBtn">📋 نسخ</button>
          </div>
        </div>
      </div>

      <!-- 4. Consistency Challenges (Gentle, No Guilt) -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🔥 تحديات الاستمرارية</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">اختر عبادة تحب المواظبة عليها، وسجّل إنجازك اليومي دون ضغط أو لوم عند الانقطاع.</div>
          </div>
          <span class="pill">خطوة صغيرة كل يوم</span>
        </div>

        <div class="challenge-builder">
          <select id="v6ChallengeHabitSel">
            <option value="ورد القرآن اليومي">📖 ورد القرآن اليومي</option>
            <option value="أذكار الصباح والمساء">🌅 أذكار الصباح والمساء</option>
            <option value="التسبيح 100 مرة يومياً">📿 التسبيح 100 مرة يومياً</option>
            <option value="صلاة الضحى">☀️ صلاة الضحى</option>
            <option value="قيام الليل بركعتين">🌙 قيام الليل بركعتين</option>
            <option value="الاستماع للقرآن 15 دقيقة">📻 الاستماع للقرآن 15 دقيقة</option>
          </select>
          <select id="v6ChallengeDaysSel">
            <option value="7">7 أيام</option>
            <option value="14">14 يوماً</option>
            <option value="30">30 يوماً</option>
          </select>
          <button type="button" class="btn btn-primary" id="v6StartChallengeBtn">ابدأ التحدي</button>
        </div>

        <div id="v6ChallengesList" style="display:flex; flex-direction:column; gap:10px;">
          ${!(v6.challenges && v6.challenges.length)
            ? '<div style="text-align:center; padding:12px; font-size:13px; color:var(--text-secondary);">لم تبدأ أي تحدٍّ بعد. اختر عبادة وابدأ بخطوة بسيطة.</div>'
            : v6.challenges.map(ch => {
                const doneToday = (ch.doneDays || []).includes(tKey);
                const count = (ch.doneDays || []).length;
                const doneAll = count >= ch.totalDays;
                const dots = Array.from({ length: Math.min(ch.totalDays, 30) }, (_, i) =>
                  `<span class="ch-dot ${i < count ? 'done' : ''}">${i < count ? '✓' : i + 1}</span>`
                ).join('');
                return `
                  <div class="challenge-item">
                    <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                      <div>
                        <strong>${escapeHtml(ch.habit)}</strong>
                        <span style="font-size:12px; color:var(--text-secondary); margin-right:6px;">(${count} / ${ch.totalDays} أيام)</span>
                      </div>
                      <div style="display:flex; gap:6px;">
                        <button type="button" class="btn btn-sm ${doneToday || doneAll ? 'btn-gold' : 'btn-primary'} v6-ch-log" data-cid="${escapeHtml(ch.id)}">
                          ${doneAll ? '🎉 اكتمل!' : (doneToday ? '✓ أُنجز اليوم' : '✓ سجّل اليوم')}
                        </button>
                        <button type="button" class="btn btn-sm btn-danger v6-ch-del" data-cid="${escapeHtml(ch.id)}">✕</button>
                      </div>
                    </div>
                    <div class="challenge-dots">${dots}</div>
                  </div>
                `;
              }).join('')
          }
        </div>
      </div>

      <!-- 5. Upcoming Islamic Occasions -->
      <div class="myday-card">
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🌙 المناسبات الإسلامية القادمة</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">لحظات إيمانية نستعد لها معاً</div>
          </div>
          <span class="pill">1448–1449 هـ</span>
        </div>

        ${featuredOcc ? `
          <div class="occasion-featured">
            <div style="display:flex; flex-direction:column; gap:5px;">
              <span class="pill" style="width:fit-content; color:var(--accent); border-color:var(--border-active);">✦ المناسبة القادمة</span>
              <div style="font-size:21px; font-weight:800;">${featuredOcc.icon} ${escapeHtml(featuredOcc.name)}</div>
              <div style="font-size:13px; color:var(--text-secondary);">${escapeHtml(featuredOcc.arDate)} • ${escapeHtml(featuredOcc.hijri)}</div>
            </div>
            <div class="occasion-days-box">
              <div class="occasion-days-num">${featuredOcc.daysLeft}</div>
              <div class="occasion-days-lbl">${featuredOcc.daysLeft === 0 ? 'اليوم!' : 'يوماً متبقياً'}</div>
            </div>
          </div>
        ` : ''}

        <div class="occasions-grid">
          ${otherOccs.map(o => `
            <div class="occasion-tile">
              <div class="occasion-tile-top">
                <span class="occasion-tile-name">${escapeHtml(o.name)}</span>
                <span class="occasion-tile-ico">${o.icon}</span>
              </div>
              <div class="occasion-tile-foot">
                <span class="occasion-tile-rem">باقي ${o.daysLeft} يوماً</span>
                <span class="occasion-tile-date">${escapeHtml(o.arDate)}</span>
              </div>
            </div>
          `).join('')}
        </div>
        <div style="font-size:11.5px; color:var(--text-muted);">ملاحظة: المواعيد تقديرية وفق تقويم أم القرى، وقد تختلف يوماً بحسب رؤية الهلال والإعلان الرسمي في بلدك.</div>
      </div>

      <!-- 6. Daily Achievement Summary -->
      <div class="myday-card">
        <div class="myday-card-head">
          <span class="myday-card-title">📊 مؤشر الإنجاز اليومي</span>
          <span class="pill">🎧 استماع اليوم: ${todayListenMins} د</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px;">
              <span>العبادات وخطة اليوم</span>
              <span style="color:var(--accent);">${m.planPct}%</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${m.planPct}%;"></div></div>
          </div>
          <div>
            <div style="display:flex; justify-content:space-between; font-size:13px; font-weight:700; margin-bottom:5px;">
              <span>المهام اليومية</span>
              <span style="color:var(--gold);">${m.taskPct}%</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${m.taskPct}%; background:linear-gradient(90deg, var(--gold), var(--accent));"></div></div>
          </div>
        </div>
      </div>
    `;

    // Bind interactive events inside My Day Panel
    const editNameBtn = document.getElementById('v6EditNameBtn');
    if (editNameBtn) {
      editNameBtn.onclick = () => {
        const res = prompt('اكتب اسمك ليظهر في الترحيب اليومي:', v6.userName || '');
        if (res !== null) {
          v6.userName = res.trim().slice(0, 30);
          saveV6();
          window.v6RenderMyDayView();
        }
      };
    }

    document.querySelectorAll('#v6PlanDurSeg [data-dur]').forEach(btn => {
      btn.onclick = () => {
        v6.planMin = Number(btn.dataset.dur);
        saveV6();
        window.v6RenderMyDayView();
      };
    });

    document.querySelectorAll('#v6PrayersRow [data-pkey]').forEach(btn => {
      btn.onclick = () => {
        const k = btn.dataset.pkey;
        v6.prayers[k] = !v6.prayers[k];
        saveV6();
        renderNavAndTabs();
        window.v6RenderMyDayView();
      };
    });

    document.getElementById('v6OpenAzkarBtn').onclick = () => document.getElementById('openAzkarBtn').click();
    document.getElementById('v6ToggleAzkarDoneBtn').onclick = () => {
      v6.azkarDoneToday = !v6.azkarDoneToday;
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
    };

    document.getElementById('v6OpenQuranWirdBtn').onclick = () => {
      switchCategory('MUSHAF');
    };
    document.getElementById('v6AddQuranPageBtn').onclick = () => {
      v6.quranDoneToday = (v6.quranDoneToday || 0) + 1;
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
      showToast('تقبّل الله وردك القرآني 📖✨');
    };

    document.getElementById('v6QuickTasbihPlusBtn').onclick = () => {
      state.tasbih.todayTotal = (state.tasbih.todayTotal || 0) + 10;
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
      renderTasbihUI();
      renderNavAndTabs();
      window.v6RenderMyDayView();
      showToast('تم إضافة +10 تسبيحات 📿');
    };
    document.getElementById('v6OpenTasbihFromPlanBtn').onclick = () => document.getElementById('openTasbihBtn').click();

    const addTaskFn = () => {
      const inp = document.getElementById('v6NewTaskInput');
      const txt = inp ? inp.value.trim() : '';
      if (!txt) return;
      v6.tasks = v6.tasks || [];
      v6.tasks.push({ id: 'tk-' + Date.now(), text: txt, done: false });
      saveV6();
      renderNavAndTabs();
      window.v6RenderMyDayView();
    };
    document.getElementById('v6AddTaskBtn').onclick = addTaskFn;
    document.getElementById('v6NewTaskInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTaskFn(); });

    document.querySelectorAll('.v6-task-cb').forEach(cb => {
      cb.onchange = () => {
        const target = (v6.tasks || []).find(t => t.id === cb.dataset.tid);
        if (target) {
          target.done = cb.checked;
          saveV6();
          renderNavAndTabs();
          window.v6RenderMyDayView();
        }
      };
    });
    document.querySelectorAll('.v6-task-del').forEach(btn => {
      btn.onclick = () => {
        v6.tasks = (v6.tasks || []).filter(t => t.id !== btn.dataset.tid);
        saveV6();
        renderNavAndTabs();
        window.v6RenderMyDayView();
      };
    });

    document.getElementById('v6ReflectBtn').onclick = () => {
      v6.reflectedToday = !v6.reflectedToday;
      saveV6();
      window.v6RenderMyDayView();
      if (v6.reflectedToday) showToast('بارك الله في تدبّرك اليوم ✨');
    };
    document.getElementById('v6CopyMsgBtn').onclick = async () => {
      const txt = `﴿ ${todayMsg.verse} ﴾ [${todayMsg.ref}]\n💡 تطبيق عملي: ${todayMsg.practice}\n— يونس راديو`;
      try { await navigator.clipboard.writeText(txt); } catch {}
      showToast('تم نسخ رسالة اليوم 📋');
    };

    document.getElementById('v6OpenAllAsmaBtn').onclick = openAsmaModal;
    document.getElementById('v6CopyAsmaBtn').onclick = async () => {
      const txt = `✨ من أسماء الله الحسنى: (${asmaName}) — ${asmaDesc}`;
      try { await navigator.clipboard.writeText(txt); } catch {}
      showToast(`تم نسخ "${asmaName}" 📋`);
    };

    document.getElementById('v6StartChallengeBtn').onclick = () => {
      const habit = document.getElementById('v6ChallengeHabitSel').value;
      const totalDays = Number(document.getElementById('v6ChallengeDaysSel').value || 7);
      v6.challenges = v6.challenges || [];
      v6.challenges.unshift({ id: 'ch-' + Date.now(), habit, totalDays, doneDays: [] });
      saveV6();
      window.v6RenderMyDayView();
      showToast(`تم بدء تحدي "${habit}" لمدة ${totalDays} أيام — بالتوفيق 🔥`);
    };

    document.querySelectorAll('.v6-ch-log').forEach(btn => {
      btn.onclick = () => {
        const ch = (v6.challenges || []).find(c => c.id === btn.dataset.cid);
        if (!ch) return;
        ch.doneDays = ch.doneDays || [];
        if (ch.doneDays.includes(tKey)) {
          ch.doneDays = ch.doneDays.filter(d => d !== tKey);
        } else if (ch.doneDays.length < ch.totalDays) {
          ch.doneDays.push(tKey);
          showToast(`أحسنت! تم تسجيل إنجاز اليوم في "${ch.habit}" 🌟`);
        }
        saveV6();
        window.v6RenderMyDayView();
      };
    });

    document.querySelectorAll('.v6-ch-del').forEach(btn => {
      btn.onclick = () => {
        v6.challenges = (v6.challenges || []).filter(c => c.id !== btn.dataset.cid);
        saveV6();
        window.v6RenderMyDayView();
      };
    });
  };

  const topMyDayBtn = document.getElementById('topMyDayBtn');
  if (topMyDayBtn) {
    topMyDayBtn.onclick = () => switchCategory('MY_DAY');
  }
})();
;

/* ===== MODULE: v9-library-data.js ===== */
// يونس راديو v9.0 — المكتبة الإسلامية الشاملة وموسوعة الرقائق من كلام السلف

window.V9_RAQAIQ_QUOTES = [{"id": "rq01", "cat": "الوقت والعمر", "author": "الحسن البصري رحمه الله", "text": "يا ابن آدم، إنما أنت أيام، كلما ذهب يوم ذهب بعضك.", "src": "الزهد لابن المبارك"}, {"id": "rq02", "cat": "الوقت والعمر", "author": "الحسن البصري رحمه الله", "text": "أدركتُ أقواماً كانوا على أوقاتهم أشدَّ منكم حرصاً على دراهمكم ودنانيركم.", "src": "حلية الأولياء لأبي نعيم"}, {"id": "rq03", "cat": "الوقت والعمر", "author": "عمر بن عبد العزيز رحمه الله", "text": "إن الليل والنهار يعملان فيك، فاعمل فيهما.", "src": "سير أعلام النبلاء"}, {"id": "rq04", "cat": "الوقت والعمر", "author": "الإمام الشافعي رحمه الله", "text": "الوقت كالسيف فإن لم تقطعه قطعك، ونفسك إن لم تشغلها بالحق شغلتك بالباطل.", "src": "الجواب الكافي لابن القيم"}, {"id": "rq05", "cat": "الوقت والعمر", "author": "عبد الله بن مسعود رضي الله عنه", "text": "ما ندمتُ على شيء ندمي على يومٍ غربت شمسه، نقص فيه أجلي، ولم يزدد فيه عملي.", "src": "قيمة الزمن عند العلماء"}, {"id": "rq06", "cat": "الوقت والعمر", "author": "ابن القيم رحمه الله", "text": "إضاعة الوقت أشدّ من الموت؛ لأن إضاعة الوقت تقطعك عن الله والدار الآخرة، والموت يقطعك عن الدنيا وأهلها.", "src": "الفوائد لابن القيم"}, {"id": "rq07", "cat": "الوقت والعمر", "author": "ابن الجوزي رحمه الله", "text": "ينبغي للإنسان أن يعرف شرف زمانه وقدر وقته، فلا يضيّع منه لحظة في غير قربة.", "src": "صيد الخاطر"}, {"id": "rq08", "cat": "الوقت والعمر", "author": "أبو بكر الصديق رضي الله عنه", "text": "إن لله عملاً بالليل لا يقبله بالنهار، وعملاً بالنهار لا يقبله بالليل.", "src": "مصنف ابن أبي شيبة"}, {"id": "rq09", "cat": "الوقت والعمر", "author": "حماد بن سلمة رحمه الله", "text": "ما أتينا سليمان التيمي في ساعة يُطاع الله عز وجل فيها إلا وجدناه مطيعاً؛ إن كان في ساعة صلاة وجدناه مصلياً، وإن لم تكن ساعة صلاة وجدناه إما متوضئاً أو عائداً مريضاً أو مشيّعاً لجنازة أو قاعداً في المسجد.", "src": "سير أعلام النبلاء"}, {"id": "rq10", "cat": "الوقت والعمر", "author": "الحسن البصري رحمه الله", "text": "ابن آدم، أنت تموت وحدك، وتدخل القبر وحدك، وتُبعث وحدك، وتُحاسب وحدك؛ أنت ابن آدم المعنيّ وإياك يُراد.", "src": "حلية الأولياء"}, {"id": "rq11", "cat": "الوقت والعمر", "author": "معاذ بن جبل رضي الله عنه", "text": "يا ابن آدم، أنت محتاج إلى نصيبك من الدنيا، وأنت إلى نصيبك من الآخرة أحوج؛ فإن بدأت بنصيبك من الآخرة مرّ بنصيبك من الدنيا فانتظمه انتظاماً.", "src": "حلية الأولياء"}, {"id": "rq12", "cat": "الوقت والعمر", "author": "عامر بن عبد قيس رحمه الله", "text": "قيل له: قف نكلّمك، فقال: أمسك الشمس! (أي أوقف دوران الزمن حتى أفرغ لك).", "src": "حلية الأولياء"}, {"id": "rq13", "cat": "الوقت والعمر", "author": "يحيى بن معاذ رحمه الله", "text": "الليل طويل فلا تقصّره بمنامك، والإسلام نقي فلا تدنّسه بآثامك.", "src": "صفة الصفوة"}, {"id": "rq14", "cat": "الوقت والعمر", "author": "ابن القيم رحمه الله", "text": "السنة شجرة، والشهور فروعها، والأيام أغصانها، والساعات أوراقها، والأنفاس ثمرها؛ فمن كانت أنفاسه في طاعة فثمرة شجرته طيبة.", "src": "الفوائد لابن القيم"}, {"id": "rq15", "cat": "الإخلاص والنية", "author": "عبد الله بن المبارك رحمه الله", "text": "ربّ عملٍ صغيرٍ تعظّمه النية، وربّ عملٍ كبيرٍ تصغّره النية.", "src": "جامع العلوم والحكم"}, {"id": "rq16", "cat": "الإخلاص والنية", "author": "سفيان الثوري رحمه الله", "text": "ما عالجتُ شيئاً أشدّ عليَّ من نيتي؛ إنها تتقلّب عليّ.", "src": "تذكرة السامع والمتكلم"}, {"id": "rq17", "cat": "الإخلاص والنية", "author": "مطرف بن عبد الله رحمه الله", "text": "صلاح القلب بصلاح العمل، وصلاح العمل بصلاح النية.", "src": "حلية الأولياء"}, {"id": "rq18", "cat": "الإخلاص والنية", "author": "الفضيل بن عياض رحمه الله", "text": "ترك العمل لأجل الناس رياء، والعمل لأجل الناس شرك، والإخلاص أن يعافيك الله منهما.", "src": "شعب الإيمان للبيهقي"}, {"id": "rq19", "cat": "الإخلاص والنية", "author": "الجنيد رحمه الله", "text": "الإخلاص سرٌّ بين الله وبين العبد، لا يعلمه ملك فيكتبه، ولا شيطان فيفسده، ولا هوى فيميله.", "src": "مدارج السالكين"}, {"id": "rq20", "cat": "الإخلاص والنية", "author": "يحيى بن أبي كثير رحمه الله", "text": "تعلّموا النية؛ فإنها أبلغ من العمل.", "src": "حلية الأولياء"}, {"id": "rq21", "cat": "الإخلاص والنية", "author": "أيوب السختياني رحمه الله", "text": "ما صدق عبدٌ قطّ إلا سرّه ألا يُشعر بمكانه.", "src": "حلية الأولياء"}, {"id": "rq22", "cat": "الإخلاص والنية", "author": "بشر الحافي رحمه الله", "text": "لا تجد حلاوة العبادة حتى تجعل بينك وبين الشهوات حائطاً من حديد.", "src": "سير أعلام النبلاء"}, {"id": "rq23", "cat": "الإخلاص والنية", "author": "سعيد بن جبير رحمه الله", "text": "الخشية أن تخشى الله حتى تحول خشيته بينك وبين معصيته، فتلك الخشية؛ والذكر طاعة الله، فمن أطاع الله فقد ذكره.", "src": "حلية الأولياء"}, {"id": "rq24", "cat": "الإخلاص والنية", "author": "ابن القيم رحمه الله", "text": "العمل بغير إخلاص ولا اقتداء كالمسافر يملأ جرابه رملاً يثقله ولا ينفعه.", "src": "الفوائد لابن القيم"}, {"id": "rq25", "cat": "الإخلاص والنية", "author": "أبو سليمان الداراني رحمه الله", "text": "طوبى لمن صحّت له خطوة واحدة لا يريد بها إلا وجه الله تعالى.", "src": "حلية الأولياء"}, {"id": "rq26", "cat": "الإخلاص والنية", "author": "إبراهيم النخعي رحمه الله", "text": "إذا رأيت الرجل يتهاون في التكبيرة الأولى فاغسل يدك منه.", "src": "سير أعلام النبلاء"}, {"id": "rq27", "cat": "الإخلاص والنية", "author": "داود الطائي رحمه الله", "text": "إنما الليل والنهار مراحل ينزلها الناس مرحلة مرحلة حتى ينتهي ذلك بهم إلى آخر سفرهم؛ فإن استطعت أن تقدّم في كل مرحلة زاداً لما بين يديها فافعل.", "src": "حلية الأولياء"}, {"id": "rq28", "cat": "التوبة والإنابة", "author": "الفضيل بن عياض رحمه الله", "text": "بقدر ما يصغر الذنب عندك يعظم عند الله، وبقدر ما يعظم عندك يصغر عند الله.", "src": "سير أعلام النبلاء"}, {"id": "rq29", "cat": "التوبة والإنابة", "author": "يحيى بن معاذ رحمه الله", "text": "القلوب كالقدور تغلي بما فيها، وألسنتها مغارفها، فانظر إلى الرجل حين يتكلم فإن لسانه يغترف لك مما في قلبه.", "src": "حلية الأولياء"}, {"id": "rq30", "cat": "التوبة والإنابة", "author": "وهب بن منبه رحمه الله", "text": "احفظوا عني ثلاثاً: إياكم وهوىً متّبعاً، وقرينَ سوء، وإعجابَ المرء بنفسه.", "src": "سير أعلام النبلاء"}, {"id": "rq31", "cat": "التوبة والإنابة", "author": "علي بن أبي طالب رضي الله عنه", "text": "العجب ممن يهلك ومعه النجاة! قيل: وما هي؟ قال: الاستغفار.", "src": "إحياء علوم الدين"}, {"id": "rq32", "cat": "التوبة والإنابة", "author": "عبد الله بن عباس رضي الله عنهما", "text": "إن للحسنة ضياءً في الوجه، ونوراً في القلب، وسعةً في الرزق، وقوةً في البدن، ومحبةً في قلوب الخلق؛ وإن للسيئة سواداً في الوجه، وظلمةً في القلب، ووهناً في البدن، ونقصاً في الرزق.", "src": "الجواب الكافي"}, {"id": "rq33", "cat": "التوبة والإنابة", "author": "ابن القيم رحمه الله", "text": "إن العبد ليأتي يوم القيامة بسيئات أمثال الجبال، فيجد لسانه قد هدمها من كثرة ذكر الله تعالى وما اتصل به.", "src": "الداء والدواء"}, {"id": "rq34", "cat": "التوبة والإنابة", "author": "الحسن البصري رحمه الله", "text": "أكثروا من الاستغفار في بيوتكم وعلى موائدكم وفي طرقكم وفي أسواقكم وفي مجالسكم أينما كنتم؛ فإنكم ما تدرون متى تنزل المغفرة.", "src": "جامع العلوم والحكم"}, {"id": "rq35", "cat": "التوبة والإنابة", "author": "قتادة رحمه الله", "text": "إن هذا القرآن يدلّكم على دائكم ودوائكم؛ فأما داؤكم فالذنوب، وأما دواؤكم فالاستغفار.", "src": "شعب الإيمان"}, {"id": "rq36", "cat": "التوبة والإنابة", "author": "أبو الدرداء رضي الله عنه", "text": "طوبى لمن وجد في صحيفته استغفاراً كثيراً.", "src": "مصنف ابن أبي شيبة"}, {"id": "rq37", "cat": "التوبة والإنابة", "author": "ابن تيمية رحمه الله", "text": "العارف لا يرى له على أحد حقاً، ولا يشهد له على غيره فضلاً؛ ولذلك لا يعاتب ولا يطالب ولا يضارب.", "src": "مدارج السالكين"}, {"id": "rq38", "cat": "التوبة والإنابة", "author": "سفيان بن عيينة رحمه الله", "text": "من كانت معصيته في الشهوة فارجُ له التوبة، فإن آدم عليه السلام عصى مشتهياً فغُفر له؛ وإذا كانت معصيته في كِبر فاخشَ عليه اللعنة، فإن إبليس عصى مستكبراً فلُعن.", "src": "حلية الأولياء"}, {"id": "rq39", "cat": "التوبة والإنابة", "author": "سهل التستري رحمه الله", "text": "من كملت توبته لم يبالِ كيف أصبح وكيف أمسى.", "src": "الرسالة القشيرية"}, {"id": "rq40", "cat": "التوبة والإنابة", "author": "ابن الجوزي رحمه الله", "text": "يا من كلما طال عمره زاد ذنبه، يا من كلما ابيضّ شعره اسودّ بالآثام قلبه؛ أما آن لك أن تستحيي من ربك؟", "src": "المدهش لابن الجوزي"}, {"id": "rq41", "cat": "الزهد والرضا", "author": "الحسن البصري رحمه الله", "text": "فضح الموتُ الدنيا فلم يترك فيها لذي لبٍّ فرحاً.", "src": "الزهد لابن أبي الدنيا"}, {"id": "rq42", "cat": "الزهد والرضا", "author": "الحسن البصري رحمه الله", "text": "إذا رأيت الرجل ينافسك في الدنيا فنافسه في الآخرة.", "src": "حلية الأولياء"}, {"id": "rq43", "cat": "الزهد والرضا", "author": "أبو حازم سلمة بن دينار رحمه الله", "text": "انظر إلى الذي تحب أن يكون معك في الآخرة فقدّمه اليوم، وانظر إلى الذي تكره أن يكون معك فاتركه اليوم.", "src": "صفة الصفوة"}, {"id": "rq44", "cat": "الزهد والرضا", "author": "عون بن عبد الله رحمه الله", "text": "الدنيا والآخرة في قلب ابن آدم ككفّتي الميزان؛ ترجح إحداهما بالأخرى.", "src": "حلية الأولياء"}, {"id": "rq45", "cat": "الزهد والرضا", "author": "إبراهيم بن أدهم رحمه الله", "text": "لو علم الملوك وأبناء الملوك ما نحن فيه من النعيم والسرور لجالدونا عليه بالسيوف.", "src": "حلية الأولياء"}, {"id": "rq46", "cat": "الزهد والرضا", "author": "عمر بن الخطاب رضي الله عنه", "text": "الرضا باب الله الأعظم، ومستراح العابدين، وجنة الدنيا.", "src": "مدارج السالكين"}, {"id": "rq47", "cat": "الزهد والرضا", "author": "سعد بن أبي وقاص رضي الله عنه", "text": "يا بني، إذا طلبت الغنى فاطلبه بالقناعة؛ فإنها مال لا ينفد.", "src": "عيون الأخبار"}, {"id": "rq48", "cat": "الزهد والرضا", "author": "سفيان الثوري رحمه الله", "text": "ليس الزهد بأكل الغليظ ولا بلبس الخشن، إنما الزهد قِصَر الأمل وارتقاب الموت.", "src": "حلية الأولياء"}, {"id": "rq49", "cat": "الزهد والرضا", "author": "الإمام أحمد بن حنبل رحمه الله", "text": "الزهد في الدنيا قِصَر الأمل، والورع ترك ما يريبك.", "src": "الزهد للإمام أحمد"}, {"id": "rq50", "cat": "الزهد والرضا", "author": "عثمان بن عفان رضي الله عنه", "text": "همّ الدنيا ظلمة في القلب، وهمّ الآخرة نور في القلب.", "src": "الزهد لأبي داود"}, {"id": "rq51", "cat": "الزهد والرضا", "author": "أبو ذر الغفاري رضي الله عنه", "text": "ذو الدرهمين أشدّ حساباً من ذي الدرهم الواحد.", "src": "الزهد للإمام أحمد"}, {"id": "rq52", "cat": "الزهد والرضا", "author": "ابن القيم رحمه الله", "text": "الزهد ترك ما لا ينفع في الآخرة، والورع ترك ما يُخشى ضرره في الآخرة.", "src": "الفوائد لابن القيم"}, {"id": "rq53", "cat": "الزهد والرضا", "author": "أبو سليمان الداراني رحمه الله", "text": "كل ما شغلك عن الله من أهل ومال وولد فهو عليك مشؤوم.", "src": "حلية الأولياء"}, {"id": "rq54", "cat": "الزهد والرضا", "author": "سلمان الفارسي رضي الله عنه", "text": "إنما مثل المؤمن في الدنيا كمثل مريض معه طبيبه، يعلم ما يضره وما ينفعه؛ فإذا اشتهى ما يضره منعه وقال: لا تقربه فإنك إن أكلته أهلكك.", "src": "الزهد للإمام أحمد"}, {"id": "rq55", "cat": "الخوف والرجاء", "author": "ابن تيمية رحمه الله", "text": "إن في الدنيا جنةً من لم يدخلها لا يدخل جنة الآخرة: وهي معرفة الله ومحبته والأنس بذكره.", "src": "الوابل الصيب"}, {"id": "rq56", "cat": "الخوف والرجاء", "author": "مالك بن دينار رحمه الله", "text": "خرج أهل الدنيا من الدنيا ولم يذوقوا أطيب ما فيها، قيل: وما أطيب ما فيها؟ قال: معرفة الله تعالى.", "src": "حلية الأولياء"}, {"id": "rq57", "cat": "الخوف والرجاء", "author": "ابن القيم رحمه الله", "text": "لا يزال العبد يعاني الطاعة ويألفها ويحبها ويؤثرها حتى يرسل الله سبحانه برحمته عليه الملائكة تؤزه إليها أزّاً.", "src": "الداء والدواء"}, {"id": "rq58", "cat": "الخوف والرجاء", "author": "أبو بكر الصديق رضي الله عنه", "text": "لو كانت إحدى قدميّ في الجنة والأخرى خارجها ما أمنت مكر الله.", "src": "إحياء علوم الدين"}, {"id": "rq59", "cat": "الخوف والرجاء", "author": "عمر بن الخطاب رضي الله عنه", "text": "لو نادى منادٍ من السماء: أيها الناس، إنكم داخلون الجنة كلكم أجمعون إلا رجلاً واحداً، لخفت أن أكون هو؛ ولو نادى منادٍ: أيها الناس، إنكم داخلون النار إلا رجلاً واحداً، لرجوت أن أكون هو.", "src": "حلية الأولياء"}, {"id": "rq60", "cat": "الخوف والرجاء", "author": "ابن القيم رحمه الله", "text": "القلب في سيره إلى الله عز وجل بمنزلة الطائر؛ فالمحبة رأسه، والخوف والرجاء جناحاه.", "src": "مدارج السالكين"}, {"id": "rq61", "cat": "الخوف والرجاء", "author": "يحيى بن معاذ رحمه الله", "text": "مسكين ابن آدم! لو خاف النار كما يخاف الفقر دخل الجنة.", "src": "صفة الصفوة"}, {"id": "rq62", "cat": "الخوف والرجاء", "author": "الحسن البصري رحمه الله", "text": "المؤمن جمع إحساناً وشفقة، والمنافق جمع إساءة وأمناً.", "src": "تفسير ابن كثير"}, {"id": "rq63", "cat": "الخوف والرجاء", "author": "الإمام الشافعي رحمه الله", "text": "ينبغي للعبد أن يكون في صحته خائفاً راجياً، فإذا نزل به الموت غلّب حسن الظن بالله تعالى.", "src": "سير أعلام النبلاء"}, {"id": "rq64", "cat": "الخوف والرجاء", "author": "ذو النون المصري رحمه الله", "text": "علامة المحب لله عز وجل متابعة حبيب الله ﷺ في أخلاقه وأفعاله وأوامره وسننه.", "src": "حلية الأولياء"}, {"id": "rq65", "cat": "الخوف والرجاء", "author": "ابن رجب الحنبلي رحمه الله", "text": "خاتمة السوء تكون بسبب دسيسة باطنة للعبد لا يطّلع عليها الناس.", "src": "جامع العلوم والحكم"}, {"id": "rq66", "cat": "الخوف والرجاء", "author": "أبو عثمان النيسابوري رحمه الله", "text": "من علامات السعادة أن تطيع وتخاف ألا تُقبل، ومن علامات الشقاء أن تعصي وترجو أن تنجو.", "src": "مدارج السالكين"}, {"id": "rq67", "cat": "العلم والعمل", "author": "ابن القيم رحمه الله", "text": "لو نفع العلم بلا عمل لما ذمّ الله أحبار أهل الكتاب، ولو نفع العمل بلا إخلاص لما ذمّ المنافقين.", "src": "الفوائد لابن القيم"}, {"id": "rq68", "cat": "العلم والعمل", "author": "الحسن البصري رحمه الله", "text": "كان الرجل يطلب العلم فلا يلبث أن يُرى ذلك في تخشّعه وهديه ولسانه وبصره.", "src": "سنن الدارمي"}, {"id": "rq69", "cat": "العلم والعمل", "author": "عبد الله بن مسعود رضي الله عنه", "text": "ليس العلم بكثرة الرواية، ولكن العلم الخشية.", "src": "حلية الأولياء"}, {"id": "rq70", "cat": "العلم والعمل", "author": "الإمام مالك رحمه الله", "text": "إن العلم نور، ونور الله لا يُهدى لعاصٍ.", "src": "سير أعلام النبلاء"}, {"id": "rq71", "cat": "العلم والعمل", "author": "سفيان الثوري رحمه الله", "text": "إذا علمتَ فاعمل، وإذا لم تعمل فلا تتعلّم.", "src": "اقتضاء العلم العمل"}, {"id": "rq72", "cat": "العلم والعمل", "author": "أبو الدرداء رضي الله عنه", "text": "لا تكون عالماً حتى تكون متعلماً، ولا تكون بالعلم عالماً حتى تكون به عاملاً.", "src": "سنن الدارمي"}, {"id": "rq73", "cat": "العلم والعمل", "author": "ابن المبارك رحمه الله", "text": "أول العلم النية، ثم الاستماع، ثم الفهم، ثم الحفظ، ثم العمل، ثم النشر.", "src": "جامع بيان العلم"}, {"id": "rq74", "cat": "العلم والعمل", "author": "الشافعي رحمه الله", "text": "ليس العلم ما حُفظ، العلم ما نفع.", "src": "المدخل للبيهقي"}, {"id": "rq75", "cat": "العلم والعمل", "author": "معروف الكرخي رحمه الله", "text": "إذا أراد الله بعبد خيراً فتح له باب العمل وأغلق عنه باب الجدل، وإذا أراد بعبد شرّاً فتح له باب الجدل وأغلق عنه باب العمل.", "src": "حلية الأولياء"}, {"id": "rq76", "cat": "العلم والعمل", "author": "علي بن أبي طالب رضي الله عنه", "text": "هتف العلم بالعمل؛ فإن أجابه وإلا ارتحل.", "src": "اقتضاء العلم العمل"}, {"id": "rq77", "cat": "العلم والعمل", "author": "الزهري رحمه الله", "text": "ما عُبد الله بمثل الفقه، ولا أُوتي عبد شيئاً أفضل من الفقه في الدين.", "src": "حلية الأولياء"}, {"id": "rq78", "cat": "العلم والعمل", "author": "ابن تيمية رحمه الله", "text": "القلوب الصادقة والأدعية الصالحة هي العسكر الذي لا يُغلب.", "src": "مجموع الفتاوى"}, {"id": "rq79", "cat": "القرآن وتدبّره", "author": "عثمان بن عفان رضي الله عنه", "text": "لو طهرت قلوبكم ما شبعت من كلام ربكم، وإني لأكره أن يأتي عليّ يوم لا أنظر في المصحف.", "src": "البداية والنهاية"}, {"id": "rq80", "cat": "القرآن وتدبّره", "author": "عبد الله بن مسعود رضي الله عنه", "text": "إذا أردتم العلم فانثروا القرآن؛ فإن فيه علم الأولين والآخرين.", "src": "مصنف ابن أبي شيبة"}, {"id": "rq81", "cat": "القرآن وتدبّره", "author": "الحسن البصري رحمه الله", "text": "إن من كان قبلكم رأوا القرآن رسائل من ربهم، فكانوا يتدبّرونها بالليل ويتفقّدونها في النهار.", "src": "التبيان للنووي"}, {"id": "rq82", "cat": "القرآن وتدبّره", "author": "ابن القيم رحمه الله", "text": "فليس شيء أنفع للعبد في معاشه ومعاده وأقرب إلى نجاته من تدبّر القرآن، وإطالة التأمل فيه، وجمع الفكر على معاني آياته.", "src": "مدارج السالكين"}, {"id": "rq83", "cat": "القرآن وتدبّره", "author": "خباب بن الأرت رضي الله عنه", "text": "تقرّب إلى الله ما استطعت، واعلم أنك لن تتقرب إليه بشيء هو أحب إليه من كلامه.", "src": "المستدرك للحاكم"}, {"id": "rq84", "cat": "القرآن وتدبّره", "author": "الآجري رحمه الله", "text": "المؤمن العاقل إذا تلا القرآن استعرض القرآن فكان كالمرآة يرى بها ما حسن من فعله وما قبح منه.", "src": "أخلاق أهل القرآن"}, {"id": "rq85", "cat": "القرآن وتدبّره", "author": "أبو عبد الرحمن السلمي رحمه الله", "text": "حدّثنا الذين كانوا يقرئوننا القرآن أنهم كانوا يستقرئون من النبي ﷺ، فكانوا إذا تعلّموا عشر آيات لم يخلّفوها حتى يعملوا بما فيها من العمل.", "src": "تفسير الطبري"}, {"id": "rq86", "cat": "القرآن وتدبّره", "author": "ابن تيمية رحمه الله", "text": "ما رأيت شيئاً يغذّي العقل والروح ويحفظ الجسم ويضمن السعادة أكثر من إدامة النظر في كتاب الله تعالى.", "src": "مجموع الفتاوى"}, {"id": "rq87", "cat": "القرآن وتدبّره", "author": "إبراهيم الخواص رحمه الله", "text": "دواء القلب خمسة أشياء: قراءة القرآن بالتدبّر، وخلاء البطن، وقيام الليل، والتضرّع عند السحر، ومجالسة الصالحين.", "src": "التبيان للنووي"}, {"id": "rq88", "cat": "القرآن وتدبّره", "author": "سعيد بن جبير رحمه الله", "text": "من قرأ القرآن ثم لم يفسّره كان كالأعمى أو كالأعرابي.", "src": "تفسير الطبري"}, {"id": "rq89", "cat": "الصبر والابتلاء", "author": "عمر بن الخطاب رضي الله عنه", "text": "وجدنا خير عيشنا بالصبر.", "src": "صحيح البخاري (معلقاً)"}, {"id": "rq90", "cat": "الصبر والابتلاء", "author": "علي بن أبي طالب رضي الله عنه", "text": "ألا إن الصبر من الإيمان بمنزلة الرأس من الجسد، فإذا قُطع الرأس بار الجسد؛ ثم رفع صوته فقال: ألا إنه لا إيمان لمن لا صبر له.", "src": "شعب الإيمان"}, {"id": "rq91", "cat": "الصبر والابتلاء", "author": "ابن القيم رحمه الله", "text": "لولا محن الدنيا ومصائبها لأصاب العبد من أدواء الكبر والعجب والفرعنة وقسوة القلب ما هو سبب هلاكه عاجلاً وآجلاً.", "src": "زاد المعاد"}, {"id": "rq92", "cat": "الصبر والابتلاء", "author": "عمر بن عبد العزيز رحمه الله", "text": "ما أنعم الله على عبد نعمة فانتزعها منه فعاضه مكانها الصبر إلا كان ما عوّضه خيراً مما انتزعه.", "src": "عدة الصابرين"}, {"id": "rq93", "cat": "الصبر والابتلاء", "author": "الفضيل بن عياض رحمه الله", "text": "من عرف الناس استراح، ومن رضي بقضاء الله لم يتمنّ غير ما اختاره الله له.", "src": "حلية الأولياء"}, {"id": "rq94", "cat": "الصبر والابتلاء", "author": "ابن تيمية رحمه الله", "text": "المصيبة التي تُقبل بك على الله خير لك من النعمة التي تُنسيك ذكر الله.", "src": "جامع المسائل"}, {"id": "rq95", "cat": "الصبر والابتلاء", "author": "الحسن البصري رحمه الله", "text": "ما من جرعة أحبّ إلى الله من جرعة غيظ كظمها عبد، أو جرعة مصيبة صبر عليها.", "src": "عدة الصابرين"}, {"id": "rq96", "cat": "الصبر والابتلاء", "author": "سعيد بن جبير رحمه الله", "text": "الصبر اعتراف العبد لله بما أصاب فيه، واحتسابه عند الله ورجاء ثوابه؛ وقد يجزع الرجل وهو متجلّد لا يُرى منه إلا الصبر.", "src": "تفسير الطبري"}, {"id": "rq97", "cat": "الصبر والابتلاء", "author": "الإمام الشافعي رحمه الله", "text": "دع الأيام تفعل ما تشاءُ وطب نفساً إذا حكم القضاءُ — ولا تجزع لحادثة الليالي فما لحوادث الدنيا بقاءُ.", "src": "ديوان الشافعي"}, {"id": "rq98", "cat": "الصبر والابتلاء", "author": "ميمون بن مهران رحمه الله", "text": "ما نال عبد شيئاً من جسيم الخير — نبيٌّ ولا غيره — إلا بالصبر.", "src": "حلية الأولياء"}, {"id": "rq99", "cat": "برّ الوالدين وحسن الخلق", "author": "عبد الله بن عباس رضي الله عنهما", "text": "إني لا أعلم عملاً أقرب إلى الله عز وجل من برّ الوالدة.", "src": "الأدب المفرد للبخاري"}, {"id": "rq100", "cat": "برّ الوالدين وحسن الخلق", "author": "محمد بن المنكدر رحمه الله", "text": "بات أخي عمر يصلّي وبتُّ أغمز رجل أمي، وما أحب أن ليلتي بليلته.", "src": "بر الوالدين لابن الجوزي"}, {"id": "rq101", "cat": "برّ الوالدين وحسن الخلق", "author": "الحسن البصري رحمه الله", "text": "حسن الخلق: بسط الوجه، وبذل المعروف، وكفّ الأذى.", "src": "جامع العلوم والحكم"}, {"id": "rq102", "cat": "برّ الوالدين وحسن الخلق", "author": "ابن المبارك رحمه الله", "text": "نحن إلى قليل من الأدب أحوج منا إلى كثير من العلم.", "src": "مدارج السالكين"}, {"id": "rq103", "cat": "برّ الوالدين وحسن الخلق", "author": "عمر بن الخطاب رضي الله عنه", "text": "لا تظنّ بكلمة خرجت من أخيك المؤمن شرّاً وأنت تجد لها في الخير محملاً.", "src": "التمهيد لابن عبد البر"}, {"id": "rq104", "cat": "برّ الوالدين وحسن الخلق", "author": "ابن القيم رحمه الله", "text": "الدين كله خُلق؛ فمن زاد عليك في الخُلق زاد عليك في الدين.", "src": "مدارج السالكين"}, {"id": "rq105", "cat": "برّ الوالدين وحسن الخلق", "author": "أبو الدرداء رضي الله عنه", "text": "إني لأدعو لسبعين من إخواني في سجودي، أسمّيهم بأسمائهم.", "src": "حلية الأولياء"}, {"id": "rq106", "cat": "برّ الوالدين وحسن الخلق", "author": "الفضيل بن عياض رحمه الله", "text": "لأن يصحبني فاجر حسن الخُلق أحبّ إليّ من أن يصحبني عابد سيّئ الخُلق.", "src": "حلية الأولياء"}, {"id": "rq107", "cat": "برّ الوالدين وحسن الخلق", "author": "جعفر الصادق رحمه الله", "text": "إذا بلغك عن أخيك الشيء تنكره فالتمس له عذراً واحداً إلى سبعين عذراً، فإن أصبته وإلا قل: لعل له عذراً لا أعرفه.", "src": "شعب الإيمان"}, {"id": "rq108", "cat": "برّ الوالدين وحسن الخلق", "author": "حيوة بن شريح رحمه الله", "text": "كان يجلس في حلقته يعلّم الناس، فتقول له أمه: قم يا حيوة فألقِ الشعير للدجاج، فيقوم ويترك التعليم طاعةً لأمه.", "src": "سير أعلام النبلاء"}, {"id": "rq109", "cat": "قيام الليل والمناجاة", "author": "الحسن البصري رحمه الله", "text": "إن الرجل ليذنب الذنب فيُحرم به قيام الليل.", "src": "حلية الأولياء"}, {"id": "rq110", "cat": "قيام الليل والمناجاة", "author": "أبو سليمان الداراني رحمه الله", "text": "أهل الليل في ليلهم ألذّ من أهل اللهو في لهوهم؛ ولولا الليل ما أحببت البقاء في الدنيا.", "src": "حلية الأولياء"}, {"id": "rq111", "cat": "قيام الليل والمناجاة", "author": "الفضيل بن عياض رحمه الله", "text": "إذا لم تقدر على قيام الليل وصيام النهار فاعلم أنك محروم مكبّل، كبّلتك خطيئتك.", "src": "سير أعلام النبلاء"}, {"id": "rq112", "cat": "قيام الليل والمناجاة", "author": "ثابت البناني رحمه الله", "text": "كابدتُ الصلاة عشرين سنة، وتنعّمتُ بها عشرين سنة.", "src": "حلية الأولياء"}, {"id": "rq113", "cat": "قيام الليل والمناجاة", "author": "عمر بن الخطاب رضي الله عنه", "text": "من عرضت له فاحشة فتركها مخافة الله عز وجل، أبدله الله مكانها عبادة يجد حلاوتها في قلبه.", "src": "الجواب الكافي"}, {"id": "rq114", "cat": "قيام الليل والمناجاة", "author": "ابن القيم رحمه الله", "text": "من أراد صفاء قلبه فليؤثر الله على شهوته.", "src": "الفوائد لابن القيم"}, {"id": "rq115", "cat": "قيام الليل والمناجاة", "author": "مطرف بن عبد الله رحمه الله", "text": "لأن أبيت نائماً وأصبح نادماً أحبّ إليّ من أن أبيت قائماً وأصبح معجباً.", "src": "حلية الأولياء"}, {"id": "rq116", "cat": "قيام الليل والمناجاة", "author": "سفيان الثوري رحمه الله", "text": "حُرمت قيام الليل خمسة أشهر بذنب أذنبته؛ قيل: وما ذاك الذنب؟ قال: رأيت رجلاً يبكي فقلت في نفسي: هذا مراءٍ!", "src": "إحياء علوم الدين"}, {"id": "rq117", "cat": "قيام الليل والمناجاة", "author": "وهيب بن الورد رحمه الله", "text": "إذا استطعت ألا يسبقك إلى الله أحد فافعل.", "src": "حلية الأولياء"}, {"id": "rq118", "cat": "قيام الليل والمناجاة", "author": "ابن الجوزي رحمه الله", "text": "تالله ما عدا عليك العدوّ إلا بعد أن تولّى عنك الوليّ؛ فلا تظنّ أن الشيطان غلب، ولكن الحافظ أعرض.", "src": "صيد الخاطر"}, {"id": "rq119", "cat": "قيام الليل والمناجاة", "author": "أبو بكر الوراق رحمه الله", "text": "استعن على سيرك إلى الله بترك من شغلك عن الله عز وجل؛ وليس بشاغل يشغلك عن الله كنفسك التي بين جنبيك.", "src": "مدارج السالكين"}, {"id": "rq120", "cat": "قيام الليل والمناجاة", "author": "الحسن البصري رحمه الله", "text": "تفكّر ساعة خير من قيام ليلة (أي تفكّر يورث عملاً وخشية).", "src": "الزهد لابن المبارك"}];

window.V9_BUILTIN_HADITHS = [{"id": "nw-01", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 1, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عمر بن الخطاب رضي الله عنه", "text": "إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه."}, {"id": "nw-02", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 2, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "عمر بن الخطاب رضي الله عنه", "text": "حديث جبريل الطويل في الإسلام والإيمان والإحسان: الإحسان أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك."}, {"id": "nw-03", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 3, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عبد الله بن عمر رضي الله عنهما", "text": "بني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمداً رسول الله، وإقام الصلاة، وإيتاء الزكاة، وحج البيت، وصوم رمضان."}, {"id": "nw-04", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 4, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عبد الله بن مسعود رضي الله عنه", "text": "إن أحدكم يُجمع خلقه في بطن أمه أربعين يوماً نطفة، ثم يكون علقة مثل ذلك، ثم يكون مضغة مثل ذلك، ثم يُرسل إليه الملك فينفخ فيه الروح، ويُؤمر بأربع كلمات: بكتب رزقه وأجله وعمله وشقي أو سعيد."}, {"id": "nw-05", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 5, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أم المؤمنين عائشة رضي الله عنها", "text": "من أحدث في أمرنا هذا ما ليس منه فهو ردٌّ."}, {"id": "nw-06", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 6, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "النعمان بن بشير رضي الله عنهما", "text": "إن الحلال بيّن وإن الحرام بيّن، وبينهما أمور مشتبهات لا يعلمهن كثير من الناس، فمن اتقى الشبهات فقد استبرأ لدينه وعرضه... ألا وإن في الجسد مضغة إذا صلحت صلح الجسد كله، وإذا فسدت فسد الجسد كله، ألا وهي القلب."}, {"id": "nw-07", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 7, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "تميم الداري رضي الله عنه", "text": "الدين النصيحة. قلنا: لمن؟ قال: لله، ولكتابه، ولرسوله، ولأئمة المسلمين وعامتهم."}, {"id": "nw-08", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 8, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عبد الله بن عمر رضي الله عنهما", "text": "أُمرت أن أقاتل الناس حتى يشهدوا أن لا إله إلا الله وأن محمداً رسول الله، ويقيموا الصلاة، ويؤتوا الزكاة؛ فإذا فعلوا ذلك عصموا مني دماءهم وأموالهم إلا بحق الإسلام، وحسابهم على الله تعالى."}, {"id": "nw-09", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 9, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "ما نهيتكم عنه فاجتنبوه، وما أمرتكم به فأتوا منه ما استطعتم؛ فإنما أهلك الذين من قبلكم كثرة مسائلهم واختلافهم على أنبيائهم."}, {"id": "nw-10", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 10, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "إن الله تعالى طيب لا يقبل إلا طيباً، وإن الله أمر المؤمنين بما أمر به المرسلين فقال تعالى: ﴿يا أيها الرسل كلوا من الطيبات واعملوا صالحاً﴾."}, {"id": "nw-11", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 11, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "الحسن بن علي رضي الله عنهما", "text": "دع ما يريبك إلى ما لا يريبك."}, {"id": "nw-12", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 12, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "أبو هريرة رضي الله عنه", "text": "من حسن إسلام المرء تركه ما لا يعنيه."}, {"id": "nw-13", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 13, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أنس بن مالك رضي الله عنه", "text": "لا يؤمن أحدكم حتى يحب لأخيه ما يحب لنفسه."}, {"id": "nw-14", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 14, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عبد الله بن مسعود رضي الله عنه", "text": "لا يحل دم امرئ مسلم يشهد أن لا إله إلا الله وأني رسول الله إلا بإحدى ثلاث: الثيّب الزاني، والنفس بالنفس، والتارك لدينه المفارق للجماعة."}, {"id": "nw-15", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 15, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "من كان يؤمن بالله واليوم الآخر فليقل خيراً أو ليصمت، ومن كان يؤمن بالله واليوم الآخر فليكرم جاره، ومن كان يؤمن بالله واليوم الآخر فليكرم ضيفه."}, {"id": "nw-16", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 16, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "أن رجلاً قال للنبي ﷺ: أوصني. قال: لا تغضب، فردد مراراً، قال: لا تغضب."}, {"id": "nw-17", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 17, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "شداد بن أوس رضي الله عنه", "text": "إن الله كتب الإحسان على كل شيء؛ فإذا قتلتم فأحسنوا القتلة، وإذا ذبحتم فأحسنوا الذبحة، وليحدّ أحدكم شفرته وليرح ذبيحته."}, {"id": "nw-18", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 18, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "أبو ذر ومعاذ رضي الله عنهما", "text": "اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن."}, {"id": "nw-19", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 19, "grade": "حديث حسن صحيح", "gradeKey": "hasan", "narrator": "عبد الله بن عباس رضي الله عنهما", "text": "يا غلام إني أعلّمك كلمات: احفظ الله يحفظك، احفظ الله تجده تجاهك، إذا سألت فاسأل الله، وإذا استعنت فاستعن بالله، واعلم أن الأمة لو اجتمعت على أن ينفعوك بشيء لم ينفعوك إلا بشيء قد كتبه الله لك."}, {"id": "nw-20", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 20, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "أبو مسعود البدري رضي الله عنه", "text": "إن مما أدرك الناس من كلام النبوة الأولى: إذا لم تستحِ فاصنع ما شئت."}, {"id": "nw-21", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 21, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "سفيان بن عبد الله الثقفي رضي الله عنه", "text": "قلت: يا رسول الله قل لي في الإسلام قولاً لا أسأل عنه أحداً غيرك. قال: قل آمنت بالله ثم استقم."}, {"id": "nw-22", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 22, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "جابر بن عبد الله رضي الله عنهما", "text": "أرأيت إذا صليت المكتوبات، وصمت رمضان، وأحللت الحلال، وحرمت الحرام، ولم أزد على ذلك شيئاً، أأدخل الجنة؟ قال: نعم."}, {"id": "nw-23", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 23, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو مالك الأشعري رضي الله عنه", "text": "الطهور شطر الإيمان، والحمد لله تملأ الميزان، وسبحان الله والحمد لله تملآن ما بين السماوات والأرض، والصلاة نور، والصدقة برهان، والصبر ضياء، والقرآن حجة لك أو عليك."}, {"id": "nw-24", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 24, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو ذر الغفاري رضي الله عنه", "text": "يا عبادي إني حرمت الظلم على نفسي وجعلته بينكم محرماً فلا تظالموا، يا عبادي كلكم ضال إلا من هديته فاستهدوني أهدكم، يا عبادي كلكم جائع إلا من أطعمته فاستطعموني أطعمكم."}, {"id": "nw-25", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 25, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو ذر الغفاري رضي الله عنه", "text": "أوليس قد جعل الله لكم ما تصدقون؟ إن بكل تسبيحة صدقة، وكل تكبيرة صدقة، وكل تحميدة صدقة، وكل تهليلة صدقة، وأمر بالمعروف صدقة، ونهي عن منكر صدقة."}, {"id": "nw-26", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 26, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "كل سلامى من الناس عليه صدقة كل يوم تطلع فيه الشمس: تعدل بين اثنين صدقة، وتعين الرجل في دابته فتحمله عليها أو ترفع له عليها متاعه صدقة، والكلمة الطيبة صدقة، وبكل خطوة تمشيها إلى الصلاة صدقة، وتميط الأذى عن الطريق صدقة."}, {"id": "nw-27", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 27, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "النواس بن سمعان رضي الله عنه", "text": "البر حسن الخلق، والإثم ما حاك في نفسك وكرهت أن يطلع عليه الناس."}, {"id": "nw-28", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 28, "grade": "حديث حسن صحيح", "gradeKey": "sahih", "narrator": "العرباض بن سارية رضي الله عنه", "text": "أوصيكم بتقوى الله والسمع والطاعة وإن تأمّر عليكم عبد، فإنه من يعش منكم فسيرى اختلافاً كثيراً، فعليكم بسنتي وسنة الخلفاء الراشدين المهديين عضّوا عليها بالنواجذ."}, {"id": "nw-29", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 29, "grade": "حديث حسن صحيح", "gradeKey": "sahih", "narrator": "معاذ بن جبل رضي الله عنه", "text": "ألا أخبرك برأس الأمر وعموده وذروة سنامه؟ قلت: بلى يا رسول الله. قال: رأس الأمر الإسلام، وعموده الصلاة، وذروة سنامه الجهاد... ألا أخبرك بملاك ذلك كله؟ كفّ عليك هذا (وأشار إلى لسانه)."}, {"id": "nw-30", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 30, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "أبو ثعلبة الخشني رضي الله عنه", "text": "إن الله تعالى فرض فرائض فلا تضيّعوها، وحدّ حدوداً فلا تعتدوها، وحرّم أشياء فلا تنتهكوها، وسكت عن أشياء رحمةً بكم غير نسيان فلا تبحثوا عنها."}, {"id": "nw-31", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 31, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "سهل بن سعد الساعدي رضي الله عنه", "text": "ازهد في الدنيا يحبك الله، وازهد فيما عند الناس يحبك الناس."}, {"id": "nw-32", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 32, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "أبو سعيد الخدري رضي الله عنه", "text": "لا ضرر ولا ضرار."}, {"id": "nw-33", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 33, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "عبد الله بن عباس رضي الله عنهما", "text": "لو يُعطى الناس بدعواهم لادّعى رجال أموال قوم ودماءهم، لكن البينة على المدّعي واليمين على من أنكر."}, {"id": "nw-34", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 34, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو سعيد الخدري رضي الله عنه", "text": "من رأى منكم منكراً فليغيّره بيده، فإن لم يستطع فبلسانه، فإن لم يستطع فبقلبه، وذلك أضعف الإيمان."}, {"id": "nw-35", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 35, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "لا تحاسدوا، ولا تناجشوا، ولا تباغضوا، ولا تدابروا، ولا يبع بعضكم على بيع بعض، وكونوا عباد الله إخواناً؛ المسلم أخو المسلم لا يظلمه ولا يخذله ولا يكذبه ولا يحقره. التقوى هاهنا — ويشير إلى صدره ثلاث مرات."}, {"id": "nw-36", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 36, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "من نفّس عن مؤمن كربة من كرب الدنيا نفّس الله عنه كربة من كرب يوم القيامة، ومن يسّر على معسر يسّر الله عليه في الدنيا والآخرة، ومن ستر مسلماً ستره الله في الدنيا والآخرة، والله في عون العبد ما كان العبد في عون أخيه."}, {"id": "nw-37", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 37, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عبد الله بن عباس رضي الله عنهما", "text": "إن الله كتب الحسنات والسيئات ثم بيّن ذلك: فمن همّ بحسنة فلم يعملها كتبها الله عنده حسنة كاملة، وإن همّ بها فعملها كتبها الله عنده عشر حسنات إلى سبعمائة ضعف إلى أضعاف كثيرة."}, {"id": "nw-38", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 38, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "إن الله تعالى قال: من عادى لي ولياً فقد آذنته بالحرب، وما تقرب إليّ عبدي بشيء أحبّ إليّ مما افترضت عليه، وما يزال عبدي يتقرب إليّ بالنوافل حتى أحبه."}, {"id": "nw-39", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 39, "grade": "حديث حسن", "gradeKey": "hasan", "narrator": "عبد الله بن عباس رضي الله عنهما", "text": "إن الله تجاوز لي عن أمتي الخطأ والنسيان وما استُكرهوا عليه."}, {"id": "nw-40", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 40, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "عبد الله بن عمر رضي الله عنهما", "text": "كن في الدنيا كأنك غريب أو عابر سبيل."}, {"id": "nw-41", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 41, "grade": "حديث حسن صحيح", "gradeKey": "sahih", "narrator": "عبد الله بن عمرو رضي الله عنهما", "text": "لا يؤمن أحدكم حتى يكون هواه تبعاً لما جئت به."}, {"id": "nw-42", "book": "nawawi", "bookAr": "الأربعون النووية", "num": 42, "grade": "حديث حسن صحيح", "gradeKey": "sahih", "narrator": "أنس بن مالك رضي الله عنه", "text": "قال الله تعالى: يا ابن آدم إنك ما دعوتني ورجوتني غفرت لك على ما كان فيك ولا أبالي، يا ابن آدم لو بلغت ذنوبك عنان السماء ثم استغفرتني غفرت لك ولا أبالي."}, {"id": "qd-01", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 1, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "يقول الله تعالى: أنا عند ظن عبدي بي، وأنا معه إذا ذكرني، فإن ذكرني في نفسه ذكرته في نفسي، وإن ذكرني في ملإ ذكرته في ملإ خير منهم، وإن تقرب إلي شبراً تقربت إليه ذراعاً."}, {"id": "qd-02", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 2, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "لما قضى الله الخلق كتب في كتابه فهو عنده فوق العرش: إن رحمتي غلبت غضبي."}, {"id": "qd-03", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 3, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "كل عمل ابن آدم له إلا الصيام فإنه لي وأنا أجزي به."}, {"id": "qd-04", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 4, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "أعددت لعبادي الصالحين ما لا عين رأت، ولا أذن سمعت، ولا خطر على قلب بشر."}, {"id": "qd-05", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 5, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "ينزل ربنا تبارك وتعالى كل ليلة إلى السماء الدنيا حين يبقى ثلث الليل الآخر يقول: من يدعوني فأستجيب له، من يسألني فأعطيه، من يستغفرني فأغفر له."}, {"id": "qd-06", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 6, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "قسمت الصلاة بيني وبين عبدي نصفين ولعبدي ما سأل؛ فإذا قال العبد: ﴿الحمد لله رب العالمين﴾ قال الله تعالى: حمدني عبدي..."}, {"id": "qd-07", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 7, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "يقول الله تعالى: ما لعبدي المؤمن عندي جزاء إذا قبضت صفيّه من أهل الدنيا ثم احتسبه إلا الجنة."}, {"id": "qd-08", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 8, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "إن الله عز وجل يقول يوم القيامة: يا ابن آدم مرضت فلم تعدني... أما علمت أن عبدي فلاناً مرض فلم تعده، أما إنك لو عدته لوجدتني عنده."}, {"id": "qd-09", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 9, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "قال الله تبارك وتعالى: أنا أغنى الشركاء عن الشرك، من عمل عملاً أشرك فيه معي غيري تركته وشركه."}, {"id": "qd-10", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 10, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو سعيد الخدري رضي الله عنه", "text": "إن الله يقول لأهل الجنة: يا أهل الجنة! فيقولون: لبيك ربنا وسعديك... فيقول: أحلّ عليكم رضواني فلا أسخط عليكم بعده أبداً."}, {"id": "qd-11", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 11, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "قال الله تعالى: أنفق يا ابن آدم أُنفق عليك."}, {"id": "qd-12", "book": "qudsi", "bookAr": "الأحاديث القدسية", "num": 12, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "يقول الله تعالى: إذا أراد عبدي أن يعمل سيئة فلا تكتبوها عليه حتى يعملها، فإن عملها فاكتبوها بمثلها، وإن تركها من أجلي فاكتبوها له حسنة."}, {"id": "ry-01", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 1, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم."}, {"id": "ry-02", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 2, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "صهيب الرومي رضي الله عنه", "text": "عجباً لأمر المؤمن إن أمره كله خير، وليس ذاك لأحد إلا للمؤمن؛ إن أصابته سراء شكر فكان خيراً له، وإن أصابته ضراء صبر فكان خيراً له."}, {"id": "ry-03", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 3, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو موسى الأشعري رضي الله عنه", "text": "مثل الذي يذكر ربه والذي لا يذكر ربه مثل الحي والميت."}, {"id": "ry-04", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 4, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "من سلك طريقاً يلتمس فيه علماً سهّل الله له به طريقاً إلى الجنة."}, {"id": "ry-05", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 5, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "عائشة رضي الله عنها", "text": "أحبّ الأعمال إلى الله تعالى أدومها وإن قلّ."}, {"id": "ry-06", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 6, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "إذا مات ابن آدم انقطع عمله إلا من ثلاث: صدقة جارية، أو علم يُنتفع به، أو ولد صالح يدعو له."}, {"id": "ry-07", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 7, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أبو هريرة رضي الله عنه", "text": "سبعة يظلهم الله في ظله يوم لا ظل إلا ظله: إمام عادل، وشاب نشأ في عبادة الله، ورجل قلبه معلق بالمساجد، ورجلان تحابا في الله اجتمعا عليه وتفرقا عليه..."}, {"id": "ry-08", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 8, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو الدرداء رضي الله عنه", "text": "ما من عبد مسلم يدعو لأخيه بظهر الغيب إلا قال الملك: ولك بمثل."}, {"id": "ry-09", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 9, "grade": "متفق عليه", "gradeKey": "muttafaq", "narrator": "أنس بن مالك رضي الله عنه", "text": "يسّروا ولا تعسّروا، وبشّروا ولا تنفّروا."}, {"id": "ry-10", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 10, "grade": "صحيح البخاري", "gradeKey": "sahih", "narrator": "عثمان بن عفان رضي الله عنه", "text": "خيركم من تعلّم القرآن وعلّمه."}, {"id": "ry-11", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 11, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو أمامة الباهلي رضي الله عنه", "text": "اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعاً لأصحابه."}, {"id": "ry-12", "book": "riyad_offline", "bookAr": "مختارات رياض الصالحين", "num": 12, "grade": "صحيح مسلم", "gradeKey": "sahih", "narrator": "أبو هريرة رضي الله عنه", "text": "ما نقصت صدقة من مال، وما زاد الله عبداً بعفوٍ إلا عزّاً، وما تواضع أحد لله إلا رفعه الله."}, {"id": "mt-01", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 1, "grade": "عقيدة وتوحيد", "gradeKey": "muttafaq", "narrator": "الأصول الثلاثة", "text": "اعلم رحمك الله أنه يجب علينا تعلم أربع مسائل: الأولى: العلم وهو معرفة الله ومعرفة نبيه ومعرفة دين الإسلام بالأدلة. الثانية: العمل به. الثالثة: الدعوة إليه. الرابعة: الصبر على الأذى فيه."}, {"id": "mt-02", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 2, "grade": "عقيدة وتوحيد", "gradeKey": "muttafaq", "narrator": "الأصول الثلاثة", "text": "الأصول الثلاثة التي يجب على الإنسان معرفتها: معرفة العبد ربه، ودينه، ونبيه محمداً ﷺ. فإذا قيل لك: من ربك؟ فقل: ربي الله الذي ربّاني وربّى جميع العالمين بنعمته."}, {"id": "mt-03", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 3, "grade": "عقيدة وتوحيد", "gradeKey": "sahih", "narrator": "القواعد الأربع", "text": "اعلم أرشدك الله لطاعته أن الحنيفية ملة إبراهيم أن تعبد الله وحده مخلصاً له الدين؛ فإذا عرفت أن الله خلقك لعبادته فاعلم أن العبادة لا تسمى عبادة إلا مع التوحيد، كما أن الصلاة لا تسمى صلاة إلا مع الطهارة."}, {"id": "mt-04", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 4, "grade": "فقه العبادات", "gradeKey": "sahih", "narrator": "شروط الصلاة وأركانها", "text": "أركان الصلاة أربعة عشر: القيام مع القدرة، وتكبيرة الإحرام، وقراءة الفاتحة، والركوع، والاعتدال بعد الركوع، والسجود على الأعضاء السبعة، والرفع منه، والجلسة بين السجدتين، والطمأنينة في جميع الأفعال، والترتيب، والتشهد الأخير، والجلوس له، والصلاة على النبي ﷺ، والتسليمتان."}, {"id": "mt-05", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 5, "grade": "السيرة النبوية", "gradeKey": "sahih", "narrator": "مختصر السيرة العطرة", "text": "وُلد نبينا محمد ﷺ بمكة عام الفيل (571م)، وبُعث بالرسالة وعمره أربعون سنة، فدعا إلى التوحيد بمكة ثلاث عشرة سنة، ثم هاجر إلى المدينة المنورة وعاش فيها عشر سنين أتمّ الله بها الدين، وتُوفي ﷺ في ربيع الأول سنة 11 هـ عن ثلاث وستين سنة."}, {"id": "mt-06", "book": "mutun", "bookAr": "متون ورسائل نافعة", "num": 6, "grade": "آداب وأخلاق", "gradeKey": "hasan", "narrator": "جامع الآداب الإسلامية", "text": "مفاتيح البركة في يوم المسلم: البسملة عند كل أمر ذي بال، وإفشاء السلام، وحفظ اللسان، وبرّ الوالدين، وصلة الرحم، وقراءة ورد يومي من القرآن الكريم بتدبّر وعمل."}];

window.V9_ONLINE_HADITH_BOOKS = [{"id": "bukhari", "name": "صحيح البخاري (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-bukhari.min.json", "defaultGrade": "صحيح البخاري", "gradeKey": "sahih"}, {"id": "muslim", "name": "صحيح مسلم (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-muslim.min.json", "defaultGrade": "صحيح مسلم", "gradeKey": "sahih"}, {"id": "riyad", "name": "رياض الصالحين (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/riyad_assalihin.json", "mirrors": ["https://cdn.jsdelivr.net/gh/AhmedBaset/hadith-json@main/db/by_book/other_books/riyad_assalihin.json", "https://raw.githubusercontent.com/AhmedBaset/hadith-json/main/db/by_book/other_books/riyad_assalihin.json"], "defaultGrade": "رياض الصالحين", "gradeKey": "muttafaq"}, {"id": "abudawud", "name": "سنن أبي داود (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-abudawud.min.json", "defaultGrade": "سنن أبي داود", "gradeKey": "hasan"}, {"id": "tirmidhi", "name": "جامع الترمذي (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-tirmidhi.min.json", "defaultGrade": "جامع الترمذي", "gradeKey": "hasan"}, {"id": "nasai", "name": "سنن النسائي (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-nasai.min.json", "defaultGrade": "سنن النسائي", "gradeKey": "sahih"}, {"id": "ibnmajah", "name": "سنن ابن ماجه (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-ibnmajah.min.json", "defaultGrade": "سنن ابن ماجه", "gradeKey": "hasan"}, {"id": "malik", "name": "موطأ مالك (كاملاً)", "url": "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/ara-malik.min.json", "defaultGrade": "موطأ مالك", "gradeKey": "sahih"}];
;

/* ===== MODULE: v7-ultimate.js ===== */
// يونس راديو v8.0 — المصحف الشريف الكامل، استوديو الـ 17 ثيم (مصري/عربي/روحاني)، بث الحرمين، العبادة، الرقائق، السنة النبوية، والإحصائيات الحرارية

(function initV7UltimateModule() {
  const V7_KEY = 'younis_v7_state';
  const MUSHAF_CACHE = 'younis-mushaf-v7';
  const HADITH_CACHE = 'younis-hadith-v7';

  // Complete 114 Surahs Metadata: [ayahCount, type('مكية'|'مدنية'), startJuz]
  const SURAH_META = [
    [7,'مكية',1],[286,'مدنية',1],[200,'مدنية',3],[176,'مدنية',4],[120,'مدنية',6],[165,'مكية',7],[206,'مكية',8],[75,'مدنية',9],[129,'مدنية',10],[109,'مكية',11],
    [123,'مكية',11],[111,'مكية',12],[43,'مدنية',13],[52,'مكية',13],[99,'مكية',14],[128,'مكية',14],[111,'مكية',15],[110,'مكية',15],[98,'مكية',16],[135,'مكية',16],
    [112,'مكية',17],[78,'مدنية',17],[118,'مكية',18],[64,'مدنية',18],[77,'مكية',18],[227,'مكية',19],[93,'مكية',19],[88,'مكية',20],[69,'مكية',20],[60,'مكية',21],
    [34,'مكية',21],[30,'مكية',21],[73,'مدنية',21],[54,'مكية',22],[45,'مكية',22],[83,'مكية',22],[182,'مكية',23],[88,'مكية',23],[75,'مكية',23],[85,'مكية',24],
    [54,'مكية',24],[53,'مكية',25],[89,'مكية',25],[59,'مكية',25],[37,'مكية',25],[35,'مكية',26],[38,'مدنية',26],[29,'مدنية',26],[18,'مدنية',26],[45,'مكية',26],
    [60,'مكية',26],[49,'مكية',27],[62,'مكية',27],[55,'مكية',27],[78,'مدنية',27],[96,'مكية',27],[29,'مدنية',27],[22,'مدنية',28],[24,'مدنية',28],[13,'مدنية',28],
    [14,'مدنية',28],[11,'مدنية',28],[11,'مدنية',28],[18,'مدنية',28],[12,'مدنية',28],[12,'مدنية',28],[30,'مكية',29],[52,'مكية',29],[52,'مكية',29],[44,'مكية',29],
    [28,'مكية',29],[28,'مكية',29],[20,'مكية',29],[56,'مكية',29],[40,'مكية',29],[31,'مدنية',29],[50,'مكية',29],[40,'مكية',30],[46,'مكية',30],[42,'مكية',30],
    [29,'مكية',30],[19,'مكية',30],[36,'مكية',30],[25,'مكية',30],[22,'مكية',30],[17,'مكية',30],[19,'مكية',30],[26,'مكية',30],[30,'مكية',30],[20,'مكية',30],
    [15,'مكية',30],[21,'مكية',30],[11,'مكية',30],[8,'مكية',30],[8,'مكية',30],[19,'مكية',30],[5,'مكية',30],[8,'مدنية',30],[8,'مدنية',30],[11,'مكية',30],
    [11,'مكية',30],[8,'مكية',30],[3,'مكية',30],[9,'مكية',30],[5,'مكية',30],[4,'مكية',30],[7,'مكية',30],[3,'مكية',30],[6,'مكية',30],[3,'مدنية',30],
    [5,'مكية',30],[4,'مكية',30],[5,'مكية',30],[6,'مكية',30]
  ];

  // 17 Rich Themes (Spiritual, Egyptian, Arab, Nature & Reading)
  const THEME_CATALOG = [
    { group: '🕌 ثيمات روحانية وزجاجية', items: [
      { id: 'nabawi', name: 'زجاجي نبوي', sub: 'المسجد النبوي', swatch: 'linear-gradient(135deg,#0d9488,#06181a)' },
      { id: 'makkah', name: 'هيبة الحرم', sub: 'كسوة الكعبة وذهب', swatch: 'linear-gradient(135deg,#eab308,#14110b)' },
      { id: 'rawdah', name: 'روضة المدينة', sub: 'زمردي هادئ', swatch: 'linear-gradient(135deg,#10b981,#041a13)' },
      { id: 'ramadan', name: 'ليالي رمضان', sub: 'فانوس دافئ', swatch: 'linear-gradient(135deg,#f59e0b,#1c1208)' }
    ]},
    { group: '🇪🇬 ثيمات مصرية أصيلة', items: [
      { id: 'cairo-gold', name: 'قاهرة المعز', sub: 'ليالي الفاطمية', swatch: 'linear-gradient(135deg,#f59e0b,#172554)' },
      { id: 'azhar-marble', name: 'الجامع الأزهر', sub: 'رخام عاجي وعنّابي', swatch: 'linear-gradient(135deg,#8b2635,#f6f1e8)' },
      { id: 'alex-sea', name: 'نسيم الإسكندرية', sub: 'أزرق المتوسط', swatch: 'linear-gradient(135deg,#0ea5e9,#061b2c)' },
      { id: 'nile-dusk', name: 'أصالة النيل', sub: 'غروب الصعيد', swatch: 'linear-gradient(135deg,#ea580c,#1f120b)' }
    ]},
    { group: '🌍 ثيمات عربية وخليجية وشامية', items: [
      { id: 'asir-mist', name: 'ضباب عسير وأبها', sub: 'جبال خضراء وقطّ', swatch: 'linear-gradient(135deg,#22c55e,#0f291e)' },
      { id: 'diriyah-najd', name: 'تراث الدرعية', sub: 'رمال نجدية وذهب', swatch: 'linear-gradient(135deg,#c88a36,#21180f)' },
      { id: 'andalus-zellige', name: 'زليج الأندلس', sub: 'فسيفساء فاسية', swatch: 'linear-gradient(135deg,#3b82f6,#0a1936)' },
      { id: 'sham-jasmine', name: 'ياسمين الشام', sub: 'ورد دمشقي وأرز', swatch: 'linear-gradient(135deg,#ec4899,#220f1c)' }
    ]},
    { group: '🌐 ثيمات إسلامية عالمية (تراث الأمم)', items: [
      { id: 'ottoman-iznik', name: 'إزنيق العثماني', sub: 'أزرق إزنيق وقرمزي', swatch: 'linear-gradient(135deg,#06b6d4,#881337)' },
      { id: 'samarkand-lapis', name: 'لازورد سمرقند', sub: 'قباب لازوردية وفيروز', swatch: 'linear-gradient(135deg,#2dd4bf,#1e3a8a)' },
      { id: 'mughal-jade', name: 'يشم المغول', sub: 'رخام عاجي ويشم هندي', swatch: 'linear-gradient(135deg,#047857,#f3f7f4)' },
      { id: 'malay-teak', name: 'خشب الملايو', sub: 'خشب دافئ واستوائي', swatch: 'linear-gradient(135deg,#65a30d,#1c1610)' },
      { id: 'shinqit-terra', name: 'طين شنقيط', sub: 'صحراء وتراث أفريقي', swatch: 'linear-gradient(135deg,#d97706,#2b170e)' }
    ]},
    { group: '🎨 الطبيعة والقراءة وتوفير البطارية', items: [
      { id: 'fajr-mist', name: 'نسيم الفجر', sub: 'سماوي فجري', swatch: 'linear-gradient(135deg,#38bdf8,#1e293b)' },
      { id: 'parchment', name: 'ورق المصحف', sub: 'مريح للقراءة', swatch: 'linear-gradient(135deg,#8c5a2b,#f5efe2)' },
      { id: 'oled', name: 'أسود OLED', sub: 'توفير البطارية', swatch: 'linear-gradient(135deg,#10b981,#000000)' },
      { id: 'dark', name: 'داكن كلاسيك', sub: 'أزرق ليلي', swatch: 'linear-gradient(135deg,#10b981,#070d19)' },
      { id: 'light', name: 'ضياء النهار', sub: 'نهاري ناصع', swatch: 'linear-gradient(135deg,#059669,#eef3f9)' }
    ]}
  ];

  const RAQAIQ_QUOTES = window.V9_RAQAIQ_QUOTES || [];
  const BUILTIN_HADITHS = window.V9_BUILTIN_HADITHS || [];
  const ONLINE_HADITH_BOOKS = window.V9_ONLINE_HADITH_BOOKS || [];

  const RAWATIB_LIST = [
    { key: 'fajr_pre', label: 'قبل الفجر (2)', rakah: 2 },
    { key: 'dhuhr_pre', label: 'قبل الظهر (4)', rakah: 4 },
    { key: 'dhuhr_post', label: 'بعد الظهر (2)', rakah: 2 },
    { key: 'maghrib_post', label: 'بعد المغرب (2)', rakah: 2 },
    { key: 'isha_post', label: 'بعد العشاء (2)', rakah: 2 }
  ];

  // Haramain & Islamic Live TV Channels (v9.1 Hardened HLS + Verified Mobile YouTube + User-Editable URLs)
  const HARAMAIN_CHANNELS = {
    makkah: {
      id: 'makkah',
      cat: 'الحرمين الشريفين',
      name: 'قناة القرآن الكريم',
      sub: 'المسجد الحرام • مكة المكرمة',
      icon: '🕋',
      hls: 'https://win.holol.com/live/quran/playlist.m3u8',
      ytChannelId: 'IsJTAdC3-Jw',
      ytEmbed: 'https://www.youtube.com/embed/IsJTAdC3-Jw?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/IsJTAdC3-Jw',
      audioUrl: 'https://stream.radiojar.com/0tpy1h0kxtzuv'
    },
    madinah: {
      id: 'madinah',
      cat: 'الحرمين الشريفين',
      name: 'قناة السنة النبوية',
      sub: 'المسجد النبوي • المدينة المنورة',
      icon: '🕌',
      hls: 'https://win.holol.com/live/sunnah/playlist.m3u8',
      ytChannelId: 'IvsWLohtYoQ',
      ytEmbed: 'https://www.youtube.com/embed/IvsWLohtYoQ?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/IvsWLohtYoQ',
      audioUrl: 'https://backup.qurango.net/radio/salma'
    },
    aljazeera_tv: {
      id: 'aljazeera_tv',
      cat: 'أخبار مباشرة',
      name: 'قناة الجزيرة الإخبارية',
      sub: 'بث مباشر 24 ساعة (يوتيوب رسمي)',
      icon: '📰',
      hls: '',
      ytChannelId: 'FelGGahCbS8',
      ytEmbed: 'https://www.youtube.com/embed/FelGGahCbS8?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/FelGGahCbS8',
      audioUrl: 'https://live-hls-audio-web-aja.getaj.net/VOICE-AJA/index.m3u8'
    },
    alarabiya_tv: {
      id: 'alarabiya_tv',
      cat: 'أخبار مباشرة',
      name: 'قناة العربية',
      sub: 'بث مباشر 24 ساعة (يوتيوب رسمي)',
      icon: '🌐',
      hls: '',
      ytChannelId: 'n7eQejkXbnM',
      ytEmbed: 'https://www.youtube.com/embed/n7eQejkXbnM?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/n7eQejkXbnM',
      audioUrl: 'https://fm.alarabiya.net/fm/alarabiya_fm_128k.mp3'
    },
    alhadath_tv: {
      id: 'alhadath_tv',
      cat: 'أخبار مباشرة',
      name: 'قناة الحدث الإخبارية',
      sub: 'بث مباشر 24 ساعة (يوتيوب رسمي)',
      icon: '🔴',
      hls: '',
      ytChannelId: 'au8t81S0tag',
      ytEmbed: 'https://www.youtube.com/embed/au8t81S0tag?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/au8t81S0tag',
      audioUrl: 'https://fm.alarabiya.net/fm/alarabiya_fm_128k.mp3'
    },
    skynews_tv: {
      id: 'skynews_tv',
      cat: 'أخبار مباشرة',
      name: 'سكاي نيوز عربية',
      sub: 'بث مباشر 24 ساعة (يوتيوب رسمي)',
      icon: '📡',
      hls: '',
      ytChannelId: 'ppgTP8xQQsM',
      ytEmbed: 'https://www.youtube.com/embed/ppgTP8xQQsM?playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/live/ppgTP8xQQsM',
      audioUrl: 'https://radio.skynewsarabia.com/stream/radio/skynewsarabia'
    },
    zad_tv: {
      id: 'zad_tv',
      cat: 'علم شرعي ودروس',
      name: 'قناة زاد العلمية',
      sub: 'دروس علمية منظمة وبرامج شرعية',
      icon: '🎓',
      hls: '',
      ytChannelId: 'UCBoe29aQT-zMECFbO7H7sEg',
      ytEmbed: 'https://www.youtube.com/embed/live_stream?channel=UCBoe29aQT-zMECFbO7H7sEg&playsinline=1&rel=0&modestbranding=1',
      ytWatch: 'https://www.youtube.com/channel/UCBoe29aQT-zMECFbO7H7sEg/live',
      audioUrl: 'https://backup.qurango.net/radio/tafseer'
    },
    almajd_quran: {
      id: 'almajd_quran',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للقرآن الكريم',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '📖',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للقرآن+الكريم+بث+مباشر',
      audioUrl: 'https://stream.radiojar.com/8s5u5tpdtwzuv'
    },
    almajd_hadith: {
      id: 'almajd_hadith',
      cat: 'قرآن وحديث 24 ساعة',
      name: 'المجد للحديث النبوي',
      sub: 'بث صوتي مستقر + قابل لإضافة رابط فيديو',
      icon: '📜',
      hls: '',
      ytChannelId: '',
      ytEmbed: '',
      ytWatch: 'https://www.youtube.com/results?search_query=قناة+المجد+للحديث+النبوي+بث+مباشر',
      audioUrl: 'https://backup.qurango.net/radio/riyad'
    }
  };

  function buildYoutubeEmbedFromInput(raw) {
    const s = (raw || '').trim();
    if (!s) return '';
    if (s.includes('/embed/')) return s;
    const vidMatch = s.match(/(?:[?&]v=|youtu\.be\/|\/live\/|\/shorts\/)([a-zA-Z0-9_-]{11})/i);
    if (vidMatch) return `https://www.youtube.com/embed/${vidMatch[1]}?playsinline=1&rel=0&modestbranding=1`;
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return `https://www.youtube.com/embed/${s}?playsinline=1&rel=0&modestbranding=1`;
    const chMatch = s.match(/(UC[a-zA-Z0-9_-]{20,})/);
    if (chMatch) return `https://www.youtube.com/embed/live_stream?channel=${chMatch[1]}&playsinline=1&rel=0&modestbranding=1`;
    return s;
  }

  function getResolvedLiveChannel(id) {
    const base = HARAMAIN_CHANNELS[id] || HARAMAIN_CHANNELS.makkah;
    const cloudOv = (window.v8LiveTvOverrides && window.v8LiveTvOverrides[id]) || {};
    const localMap = loadJSON('younis_v91_livetv_custom', {});
    const localOv = localMap[id] || {};
    const merged = { ...base, ...cloudOv, ...localOv };
    if (merged.ytEmbed && !merged.ytEmbed.includes('/embed/')) {
      merged.ytEmbed = buildYoutubeEmbedFromInput(merged.ytEmbed);
    }
    return merged;
  }

  // Persistent v7 State (v9.0 604-Page Mushaf & Comprehensive Library)
  const v7 = loadJSON(V7_KEY, {
    autoTheme: false,
    day: todayKey(),
    lastReadSurah: 1,
    lastReadPage: 1,
    mushafViewMode: 'pages',
    mushafFontSize: 25,
    hifzMode: false,
    warmPaper: true,
    calmReading: false,
    mushafReciterId: 'maher',
    mushafCachedSurahs: [],
    mushafOfflineFull: false,
    worshipSubTab: 'awrad',
    librarySubTab: 'raqaiq',
    savedLibraryIds: [],
    rawatib: { fajr_pre: false, dhuhr_pre: false, dhuhr_post: false, maghrib_post: false, isha_post: false },
    qadaFastRemaining: 0,
    qadaFastDone: 0,
    voluntaryFastCount: 0,
    qadaPrayersRemaining: 0,
    personalDuas: [
      { id: 'd-def-1', text: 'اللهم بارك لي في أهلي ومالي ووقتي وارزقني الإخلاص في القول والعمل.', cat: 'عام', inIsland: true }
    ],
    fridaySalawat: 0,
    activityLog: {},
    downloadedBooks: []
  });
  v7.hifzMode = false; // Always open Mushaf in pure Reading Mode
  if (!v7.lastReadPage || v7.lastReadPage < 1 || v7.lastReadPage > 604) v7.lastReadPage = 1;
  if (!v7.mushafViewMode) v7.mushafViewMode = 'pages';
  if (!Array.isArray(v7.savedLibraryIds)) v7.savedLibraryIds = [];
  if (!v7.mushafBgTheme) v7.mushafBgTheme = v7.warmPaper ? 'cream' : 'night';
  if (!v7.mushafBrightness) v7.mushafBrightness = 100;

  // Transient UI state
  const ui = {
    mushafOpenSurah: null,
    mushafCurrentPage: v7.lastReadPage || 1,
    mushafToolsOpen: false,
    mushafJuzFilter: 'ALL',
    mushafSearch: '',
    mushafVerseHits: null,
    mushafVerseSearching: false,
    mushafAyahsCache: {},
    mushafPagesCache: {},
    mushafTafsirCache: {},
    mushafSelectedAyah: null,
    haramainActive: 'makkah',
    haramainMode: 'hls', // hls | youtube | audio
    haramainHls: null,
    haramainRec: null,
    haramainRecType: 'video',
    haramainRecChunks: [],
    haramainRecBlobUrl: null,
    raqaiqCat: 'الكل',
    raqaiqSearch: '',
    hadithBook: 'ALL',
    hadithGrade: 'ALL',
    hadithSearch: '',
    hadithLoadedBooks: {}, // bookId -> array of parsed hadiths
    hadithDownloading: null,
    mosquesList: null,
    mosquesLoading: false
  };

  function ensureV7Day() {
    const t = todayKey();
    if (v7.day !== t) {
      v7.day = t;
      v7.rawatib = { fajr_pre: false, dhuhr_pre: false, dhuhr_post: false, maghrib_post: false, isha_post: false };
      v7.fridaySalawat = 0;
      saveV7();
    }
  }

  function saveV7() {
    updateTodayHeatmapScore();
    saveJSON(V7_KEY, v7);
  }

  function getRawatibRakahs() {
    ensureV7Day();
    return RAWATIB_LIST.reduce((acc, r) => acc + (v7.rawatib[r.key] ? r.rakah : 0), 0);
  }

  function getAzkarCounts(tabKey) {
    const list = (typeof AZKAR_DATA !== 'undefined' && AZKAR_DATA[tabKey]) ? AZKAR_DATA[tabKey] : [];
    const prog = loadJSON('younis_v4_azkar_prog', { day: todayKey(), remaining: {} });
    const isToday = prog.day === todayKey();
    let done = 0;
    list.forEach(z => {
      const rem = isToday && prog.remaining && prog.remaining[z.id] !== undefined ? prog.remaining[z.id] : z.count;
      if (rem <= 0) done++;
    });
    return { done, total: list.length };
  }

  function getMyDayPrayersDone() {
    const v6d = loadJSON('younis_v6_myday_state', null);
    if (!v6d || v6d.day !== todayKey() || !v6d.prayers) return 0;
    return Object.values(v6d.prayers).filter(Boolean).length;
  }

  function computeTotalPoints() {
    const prayers = getMyDayPrayersDone();
    const rawatib = getRawatibRakahs();
    const azM = getAzkarCounts('morning').done;
    const azE = getAzkarCounts('evening').done;
    const azS = getAzkarCounts('sleep').done;
    const azW = getAzkarCounts('wakeup').done;
    const tasbih = state.tasbih ? (state.tasbih.todayTotal || 0) : 0;
    const khatmah = loadJSON('younis_v4_khatmah', []).length;
    const listenMins = Math.floor((state.stats.totalSec || 0) / 60);
    const histSum = Object.values(v7.activityLog || {}).reduce((a, b) => a + b, 0);
    return (prayers * 10) + (rawatib * 3) + (azM + azE + azS + azW) * 2 + Math.floor(tasbih / 10) + (khatmah * 15) + listenMins + (v7.voluntaryFastCount * 20) + (histSum * 2);
  }

  function updateTodayHeatmapScore() {
    const t = todayKey();
    const prayers = getMyDayPrayersDone();
    const rawatib = getRawatibRakahs() > 0 ? 2 : 0;
    const az = (getAzkarCounts('morning').done > 0 ? 2 : 0) + (getAzkarCounts('evening').done > 0 ? 2 : 0);
    const tasb = (state.tasbih && state.tasbih.todayTotal >= 33) ? 2 : 0;
    const listen = (state.stats && state.stats.todaySec >= 300) ? 2 : 0;
    const score = Math.min(15, prayers + rawatib + az + tasb + listen);
    v7.activityLog = v7.activityLog || {};
    v7.activityLog[t] = Math.max(v7.activityLog[t] || 0, score);
  }

  window.v7GetWorshipBadge = function v7GetWorshipBadge() {
    return `${getMyDayPrayersDone()}/5`;
  };

  window.v7GetIslandPersonalDuas = function v7GetIslandPersonalDuas() {
    return (v7.personalDuas || [])
      .filter(d => d.inIsland && d.text)
      .map(d => ({ type: 'dua', icon: '💌', tag: 'دعائي الخاص', ref: d.cat || 'أدعيتي', text: d.text }));
  };

  // ==================== 1. Theme Studio (17 Themes + Auto Time-of-Day) ====================
  function getThemeMeta(id) {
    for (const grp of THEME_CATALOG) {
      const hit = grp.items.find(x => x.id === id);
      if (hit) return hit;
    }
    return THEME_CATALOG[0].items[0];
  }

  function applyAutoTimeThemeIfEnabled() {
    if (!v7.autoTheme) return;
    const now = new Date();
    const curMin = now.getHours() * 60 + now.getMinutes();
    const toMin = (hhmm) => {
      if (!hhmm || !hhmm.includes(':')) return null;
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    };
    const pt = (typeof state !== 'undefined' && state.prayerTimings) ? state.prayerTimings : null;
    const fajrM = pt ? toMin(pt.Fajr) : 300;
    const asrM = pt ? toMin(pt.Asr) : 930;
    const maghribM = pt ? toMin(pt.Maghrib) : 1095;

    let chosen = 'nabawi';
    if (curMin >= fajrM && curMin < fajrM + 150) chosen = 'fajr-mist';
    else if (curMin >= fajrM + 150 && curMin < asrM) chosen = 'azhar-marble';
    else if (curMin >= asrM && curMin < maghribM) chosen = 'nile-dusk';
    else chosen = 'nabawi';
    setTheme(chosen);
  }
  window.v9ApplyAutoPrayerTheme = applyAutoTimeThemeIfEnabled;

  function renderThemeStudioModal() {
    const cur = document.documentElement.getAttribute('data-theme') || 'nabawi';
    const meta = getThemeMeta(cur);
    const lbl = document.getElementById('v7CurrentThemeLabel');
    if (lbl) lbl.textContent = meta.name;
    const autoCb = document.getElementById('v7AutoThemeToggle');
    if (autoCb) autoCb.checked = !!v7.autoTheme;

    const wrap = document.getElementById('themeStudioGridWrap');
    if (!wrap) return;
    wrap.innerHTML = THEME_CATALOG.map(grp => `
      <div class="theme-cat-title">${escapeHtml(grp.group)}</div>
      <div class="theme-swatches-grid">
        ${grp.items.map(it => `
          <button type="button" class="theme-swatch-card ${it.id === cur ? 'active' : ''}" data-theme-pick="${it.id}">
            <span class="theme-swatch-dot" style="background:${it.swatch};"></span>
            <div style="min-width:0;">
              <div class="theme-swatch-name">${escapeHtml(it.name)}</div>
              <div class="theme-swatch-sub">${escapeHtml(it.sub)}</div>
            </div>
          </button>
        `).join('')}
      </div>
    `).join('');

    wrap.querySelectorAll('[data-theme-pick]').forEach(btn => {
      btn.onclick = () => {
        v7.autoTheme = false;
        saveV7();
        setTheme(btn.dataset.themePick);
        renderThemeStudioModal();
        showToast(`🎨 تم تطبيق مظهر "${getThemeMeta(btn.dataset.themePick).name}"`);
      };
    });
  }

  const openThemeBtn = document.getElementById('openThemeStudioBtn');
  if (openThemeBtn) {
    openThemeBtn.onclick = () => {
      renderThemeStudioModal();
      document.getElementById('themeStudioModal').classList.add('open');
    };
  }
  const autoThemeCb = document.getElementById('v7AutoThemeToggle');
  if (autoThemeCb) {
    autoThemeCb.onchange = (e) => {
      v7.autoTheme = e.target.checked;
      saveV7();
      if (v7.autoTheme) {
        applyAutoTimeThemeIfEnabled();
        renderThemeStudioModal();
        showToast('⏰ تم تفعيل التبديل التلقائي للثيم حسب وقت اليوم');
      }
    };
  }

  // ==================== 2. Full 604-Page Madinah Mushaf + Surah Index + Verse Search (v9.0) ====================
  const SURAH_START_PAGES = [
    1,2,50,77,106,128,151,177,187,208,221,235,249,255,262,267,282,293,305,312,
    322,332,342,350,359,367,377,385,396,404,411,415,418,428,434,440,446,453,458,467,
    477,483,489,496,499,502,507,511,515,518,520,523,526,528,531,534,537,542,545,549,
    551,553,554,556,558,560,562,564,566,568,570,572,574,575,577,578,580,582,583,585,
    586,587,587,589,590,591,591,592,593,594,595,595,596,596,597,597,598,598,599,599,
    600,600,601,601,601,602,602,602,603,603,603,604,604,604
  ];

  const MUSHAF_FULL_URL = 'https://api.alquran.cloud/v1/quran/quran-uthmani';
  let mushafFullHydrating = null;

  async function hydrateFullOfflineMushafIfCached() {
    if (ui.mushafFullHydrated) return true;
    if (mushafFullHydrating) return mushafFullHydrating;
    if (!('caches' in window)) return false;

    mushafFullHydrating = (async () => {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        const match = await cache.match(MUSHAF_FULL_URL);
        if (!match) return false;
        const json = await match.json();
        const surahs = (json.data && json.data.surahs) || [];
        const pagesMap = {};
        for (const s of surahs) {
          ui.mushafAyahsCache[s.number] = s.ayahs;
          (s.ayahs || []).forEach(a => {
            const pg = a.page || 1;
            if (!pagesMap[pg]) pagesMap[pg] = [];
            pagesMap[pg].push({ ...a, surah: { number: s.number, name: s.name } });
          });
        }
        for (let pg = 1; pg <= 604; pg++) {
          if (pagesMap[pg]) ui.mushafPagesCache[pg] = pagesMap[pg];
        }
        ui.mushafFullHydrated = true;
        return true;
      } catch {
        return false;
      } finally {
        mushafFullHydrating = null;
      }
    })();
    return mushafFullHydrating;
  }

  async function fetchMushafPage(pageNum) {
    const p = Math.max(1, Math.min(604, Number(pageNum) || 1));
    if (ui.mushafPagesCache[p]) return ui.mushafPagesCache[p];

    // Check fast single-file offline Mushaf first
    if (v7.mushafOfflineFull && !ui.mushafFullHydrated) {
      await hydrateFullOfflineMushafIfCached();
      if (ui.mushafPagesCache[p]) return ui.mushafPagesCache[p];
    }

    const apiUrl = `https://api.alquran.cloud/v1/page/${p}/quran-uthmani`;
    if ('caches' in window) {
      try {
        const cache = await caches.open(MUSHAF_CACHE);
        const match = await cache.match(apiUrl);
        if (match) {
          const json = await match.json();
          ui.mushafPagesCache[p] = (json.data && json.data.ayahs) || [];
          return ui.mushafPagesCache[p];
        }
      } catch {}
    }

    const ctrl = new AbortController();
    const tid = setTimeout(() => ctrl.abort(), 9000);
    try {
      const res = await fetch(apiUrl, { signal: ctrl.signal });
      clearTimeout(tid);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      if ('caches' in window) {
        try {
          const cache = await caches.open(MUSHAF_CACHE);
          cache.put(apiUrl, res.clone());
        } catch {}
      }
      const json = await res.json();
      ui.mushafPagesCache[p] = (json.data && json.data.ayahs) || [];
      return ui.mushafPagesCache[p];
    } catch (err) {
      clearTimeout(tid);
      throw err;
    }
  }

  function prefetchAdjacentMushafPages(p) {
    [p + 1, p - 1].forEach(np => {
      if (np >= 1 && np <= 604 && !ui.mushafPagesCache[np]) {
        fetchMushafPage(np).catch(() => {});
      }
    });
  }

  async function downloadFullMushafOffline() {
    if (!('caches' in window)) {
      showToast('المتصفح لا يدعم التخزين بدون إنترنت');
      return;
    }
    showToast('⏳ جاري حفظ المصحف الشريف كاملاً (604 صفحة) بملف واحد سريع...');
    try {
      const res = await fetch(MUSHAF_FULL_URL);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const cache = await caches.open(MUSHAF_CACHE);
      await cache.put(MUSHAF_FULL_URL, res.clone());

      const json = await res.json();
      const surahs = (json.data && json.data.surahs) || [];
      const pagesMap = {};
      for (const s of surahs) {
        ui.mushafAyahsCache[s.number] = s.ayahs;
        (s.ayahs || []).forEach(a => {
          const pg = a.page || 1;
          if (!pagesMap[pg]) pagesMap[pg] = [];
          pagesMap[pg].push({ ...a, surah: { number: s.number, name: s.name } });
        });
      }
      for (let pg = 1; pg <= 604; pg++) {
        if (pagesMap[pg]) ui.mushafPagesCache[pg] = pagesMap[pg];
      }
      ui.mushafFullHydrated = true;
      v7.mushafCachedSurahs = Array.from({ length: 114 }, (_, i) => i + 1);
      v7.mushafOfflineFull = true;
      saveV7();
      window.v7RenderMushafView(true);
      showToast('✅ تم حفظ المصحف كاملاً (604 صفحة) بدون نت في ثوانٍ 📖');
    } catch {
      showToast('تعذر تنزيل المصحف حالياً، تأكد من الاتصال بالإنترنت');
    }
  }

  function renderMushafAyahsHtml(ayahs) {
    const bismillahPrefix = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ';
    let html = '';
    ayahs.forEach((a) => {
      const sNum = (a.surah && a.surah.number) || ui.mushafOpenSurah || 1;
      const sName = SURAH_NAMES[sNum - 1] || '';
      const aNum = a.numberInSurah;
      let txt = a.text || '';

      if (aNum === 1) {
        html += `<div class="mushaf-surah-ornament">سُورَةُ ${escapeHtml(sName)}</div>`;
        if (sNum !== 1 && sNum !== 9) {
          html += '<div class="quran-bismillah">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>';
          if (txt.startsWith(bismillahPrefix)) txt = txt.slice(bismillahPrefix.length);
        }
      }
      html += `<span class="ayah-clickable" data-msurah="${sNum}" data-msname="${escapeHtml(sName)}" data-mayah="${aNum}" data-mtxt="${escapeHtml(txt)}">${escapeHtml(txt)}<span class="ayah-num">${aNum}</span></span> `;
    });
    return html;
  }

  async function openMushafPage(pageNum) {
    const p = Math.max(1, Math.min(604, Number(pageNum) || 1));
    v7.mushafViewMode = 'pages';
    v7.hifzMode = false;
    ui.mushafCurrentPage = p;
    ui.mushafSelectedAyah = null;
    v7.lastReadPage = p;
    saveV7();

    // CRITICAL v9.3 FIX: pass skipAutoFetch=true to break the infinite recursion loop!
    window.v7RenderMushafView(true);
    window.scrollTo({ top: 0, behavior: 'auto' });

    const pageEl = document.getElementById('mushafPageCanvas');
    if (!pageEl) return;

    if (ui.mushafPagesCache[p]) {
      const ayahs = ui.mushafPagesCache[p];
      const first = ayahs[0];
      if (first && first.surah && first.surah.number) {
        v7.lastReadSurah = first.surah.number;
        saveV7();
        const sName = SURAH_NAMES[first.surah.number - 1] || '';
        const metaStrip = document.getElementById('mushafPageMetaStrip');
        if (metaStrip) metaStrip.innerHTML = `<span>📖 سورة ${escapeHtml(sName)}</span><span>الجزء ${first.juz || 1} • صفحة ${p} / 604</span>`;
      }
      pageEl.innerHTML = renderMushafAyahsHtml(ayahs) + `<div class="mushaf-page-footer-num">— صفحة ${p} من 604 —</div>`;
      prefetchAdjacentMushafPages(p);
      return;
    }

    pageEl.innerHTML = '<div style="text-align:center; padding:34px; font-family:Cairo,sans-serif;">⏳ جاري فتح صفحة المصحف...</div>';

    try {
      const ayahs = await fetchMushafPage(p);
      // Race-condition guard if user flipped to another page before fetch resolved
      if (ui.mushafCurrentPage !== p) return;
      const curCanvas = document.getElementById('mushafPageCanvas');
      if (!curCanvas) return;

      const first = ayahs[0];
      if (first && first.surah && first.surah.number) {
        v7.lastReadSurah = first.surah.number;
        saveV7();
        const sName = SURAH_NAMES[first.surah.number - 1] || '';
        const metaStrip = document.getElementById('mushafPageMetaStrip');
        if (metaStrip) metaStrip.innerHTML = `<span>📖 سورة ${escapeHtml(sName)}</span><span>الجزء ${first.juz || 1} • صفحة ${p} / 604</span>`;
      }
      curCanvas.innerHTML = renderMushafAyahsHtml(ayahs) + `<div class="mushaf-page-footer-num">— صفحة ${p} من 604 —</div>`;
      prefetchAdjacentMushafPages(p);
    } catch {
      if (ui.mushafCurrentPage !== p) return;
      const curCanvas = document.getElementById('mushafPageCanvas');
      if (curCanvas) {
        curCanvas.innerHTML = '<div style="text-align:center; padding:32px; color:var(--danger); font-family:Cairo,sans-serif;">تعذر تحميل الصفحة — تأكد من الاتصال بالإنترنت أو حمّل المصحف للاستخدام بدون نت.<br/><button type="button" class="btn btn-sm btn-primary" style="margin-top:10px;" onclick="window.v8OpenLastMushaf && window.v8OpenLastMushaf()">🔄 إعادة المحاولة</button></div>';
      }
    }
  }

  function openMushafSurah(surahNum) {
    const startPg = SURAH_START_PAGES[(surahNum || 1) - 1] || 1;
    v7.lastReadSurah = surahNum;
    saveV7();
    openMushafPage(startPg);
  }

  async function searchQuranVerses(query) {
    const q = (query || '').trim();
    if (q.length < 2) {
      ui.mushafVerseHits = null;
      window.v7RenderMushafView();
      return;
    }
    ui.mushafVerseSearching = true;
    window.v7RenderMushafView();
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-simple-clean`);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const json = await res.json();
      const matches = (json.data && json.data.matches) || [];
      ui.mushafVerseHits = matches.slice(0, 30).map(m => ({
        surahNum: m.surah.number,
        surahName: SURAH_NAMES[m.surah.number - 1] || m.surah.name,
        ayahNum: m.numberInSurah,
        text: m.text,
        page: SURAH_START_PAGES[m.surah.number - 1] || 1
      }));
    } catch {
      ui.mushafVerseHits = [];
    } finally {
      ui.mushafVerseSearching = false;
      window.v7RenderMushafView();
    }
  }

  window.v7RenderMushafView = function v7RenderMushafView(skipAutoFetch = false) {
    const panel = document.getElementById('mushafPanel');
    if (!panel) return;
    const khatmahSet = new Set(loadJSON('younis_v4_khatmah', []));
    const reciters = getAllLocalStations().filter(s => s.surahs).slice(0, 25);

    if (v7.mushafViewMode === 'pages') {
      const p = ui.mushafCurrentPage || v7.lastReadPage || 1;
      const curSurahNum = v7.lastReadSurah || 1;
      const curSurahName = SURAH_NAMES[curSurahNum - 1] || 'الفاتحة';
      const isRainOn = (typeof ambientEngine !== 'undefined' && ambientEngine.mode === 'rain');
      const pctMushaf = Math.max(1, Math.min(100, Math.round((p / 604) * 100)));
      const bgCls = `mushaf-bg-${v7.mushafBgTheme || 'cream'}`;
      const brightVal = Math.max(60, Math.min(100, Number(v7.mushafBrightness || 100)));
      sectionMeta.textContent = `صفحة ${p} من 604`;

      panel.innerHTML = `
        <div class="v7-card" style="padding:14px 16px; gap:10px;">
          <div class="mushaf-top-progress" title="تقدّم القراءة في المصحف (${pctMushaf}%)">
            <div class="mushaf-top-progress-fill" style="width:${pctMushaf}%;"></div>
          </div>

          <div class="mushaf-compact-bar">
            <div style="display:flex; align-items:center; gap:7px;">
              <button type="button" class="btn btn-sm" id="mushafToIndexBtn">📑 الفهرس</button>
              <span style="font-size:14px; font-weight:800;">📖 سورة ${escapeHtml(curSurahName)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px;">
              <button type="button" class="btn btn-sm btn-primary" id="mushafListenBtn">▶ استماع</button>
              <button type="button" class="btn btn-sm ${ui.mushafFullscreen ? 'btn-primary' : ''}" id="mushafFullScreenBtn" title="وضع ملء الشاشة للتركيز الكامل">⛶ ملء الشاشة</button>
              <button type="button" class="btn btn-sm ${ui.mushafToolsOpen ? 'btn-gold' : ''}" id="mushafToggleToolsBtn">⚙️</button>
            </div>
          </div>

          <div class="mushaf-tools-drawer ${ui.mushafToolsOpen ? 'open' : ''}" id="mushafToolsDrawer">
            <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center;">
              <select id="mushafReciterSel" style="flex:1; min-width:150px; padding:6px 9px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px; font-weight:700;">
                ${reciters.map(r => `<option value="${escapeHtml(r.id)}" ${r.id === v7.mushafReciterId ? 'selected' : ''}>🎙️ ${escapeHtml(r.name)}</option>`).join('')}
              </select>
              <div style="display:flex; align-items:center; gap:5px;">
                <span style="font-size:12px; font-weight:700;">صفحة:</span>
                <input type="number" id="mushafJumpPageInp" min="1" max="604" value="${p}" style="width:72px; padding:5px 8px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:13px; text-align:center;" />
                <button type="button" class="btn btn-sm btn-primary" id="mushafJumpPageBtn">انتقال</button>
              </div>
            </div>

            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'cream' ? 'btn-gold' : ''}" data-mbg="cream">📜 كريمي دافئ</button>
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'night' ? 'btn-primary' : ''}" data-mbg="night">🌙 ليلي مريح</button>
              <button type="button" class="btn btn-sm ${v7.mushafBgTheme === 'white' ? 'btn-blue' : ''}" data-mbg="white">⬜ أبيض صافي</button>
              <button type="button" class="btn btn-sm" id="mushafFontMinus">A−</button>
              <button type="button" class="btn btn-sm" id="mushafFontPlus">A+</button>
            </div>

            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${ui.mushafAutoScrollId ? 'btn-primary' : ''}" id="mushafAutoScrollBtn">⏬ تمرير تلقائي</button>
              <button type="button" class="btn btn-sm ${isRainOn ? 'btn-blue' : ''}" id="mushafRainBtn">🌧️ مطر</button>
              <button type="button" class="btn btn-sm ${v7.hifzMode ? 'btn-gold' : ''}" id="mushafHifzBtn">🧠 اختبار حفظ</button>
              <button type="button" class="btn btn-sm btn-gold" id="mushafBookmarkPageBtn">🔖 حفظ الفاصل</button>
            </div>

            <div style="display:flex; align-items:center; gap:8px; font-size:12px; color:var(--text-secondary);">
              <span>🔆 سطوع القراءة:</span>
              <input type="range" id="mushafBrightSlider" min="60" max="100" value="${brightVal}" style="flex:1; accent-color:var(--accent);" />
              <span id="mushafBrightPct">${brightVal}%</span>
            </div>
            <div style="font-size:11.5px; color:var(--text-muted);">💡 اسحب أو المس يسار/يمين الصفحة للتقليب • اضغط مطوّلاً على أي آية للتفسير الميسّر</div>
          </div>

          <div class="mushaf-page-meta-strip" id="mushafPageMetaStrip">
            <span>📖 سورة ${escapeHtml(curSurahName)}</span>
            <span>صفحة ${p} / 604 (${pctMushaf}%)</span>
          </div>

          <div class="tafsir-drawer" id="mushafTafsirDrawer">
            <div class="tafsir-head">
              <span class="tafsir-title" id="mushafTafsirTitle">التفسير الميسّر</span>
              <button type="button" class="btn btn-sm" id="mushafCloseTafsirBtn">✕</button>
            </div>
            <div class="tafsir-body" id="mushafTafsirBody"></div>
            <div class="tafsir-actions">
              <button type="button" class="btn btn-sm" id="mushafCopyAyahBtn">📋 نسخ الآية</button>
              <button type="button" class="btn btn-sm btn-primary" id="mushafPngAyahBtn">📤 مشاركة الآية</button>
            </div>
          </div>

          <div class="mushaf-page-canvas ${bgCls} ${v7.hifzMode ? 'hifz-mode' : ''}" id="mushafPageCanvas" style="font-size:${v7.mushafFontSize}px;${brightVal < 100 ? ` filter:brightness(${brightVal}%);` : ``}"></div>

          <div class="mushaf-page-nav-bar" style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding-top:4px;">
            <button type="button" class="btn btn-sm" id="mushafPrevPageBtn" ${p <= 1 ? 'disabled' : ''}>⏮ السابقة</button>
            <span style="font-size:11.5px; color:var(--text-muted); font-weight:700;">المس الأطراف أو اسحب للتقليب • ص ${p}/604</span>
            <button type="button" class="btn btn-sm btn-primary" id="mushafNextPageBtn" ${p >= 604 ? 'disabled' : ''}>التالية ⏭</button>
          </div>
        </div>
      `;

      document.body.classList.toggle('mushaf-true-fullscreen', !!ui.mushafFullscreen);
      if (!ui.mushafFullscreen) document.body.classList.remove('mushaf-fs-hud-hidden');
      if (typeof requestWakeLock === 'function') requestWakeLock(true);

      const stopMushafAutoScroll = () => {
        if (ui.mushafAutoScrollId) {
          clearInterval(ui.mushafAutoScrollId);
          ui.mushafAutoScrollId = null;
        }
      };

      const setMushafFullscreen = (on) => {
        ui.mushafFullscreen = !!on;
        document.body.classList.toggle('mushaf-true-fullscreen', ui.mushafFullscreen);
        document.body.classList.toggle('mushaf-fs-hud-hidden', ui.mushafFullscreen);
        if (ui.mushafFullscreen) {
          if (document.documentElement.requestFullscreen) {
            try { document.documentElement.requestFullscreen().catch(() => {}); } catch {}
          }
          showToast('📖 وضع الورقة الصافية — اسحب للأسفل أو المس منتصف الصفحة لإظهار العلامات والأدوات');
        } else {
          if (document.fullscreenElement && document.exitFullscreen) {
            try { document.exitFullscreen().catch(() => {}); } catch {}
          }
        }
      };
      window.v92ExitMushafFullscreenIfActive = () => {
        if (ui.mushafFullscreen) {
          stopMushafAutoScroll();
          setMushafFullscreen(false);
          return true;
        }
        return false;
      };

      const fsExitFab = document.getElementById('mushafFsExitFab');
      if (fsExitFab) fsExitFab.onclick = () => { stopMushafAutoScroll(); setMushafFullscreen(false); };

      document.getElementById('mushafFullScreenBtn').onclick = () => setMushafFullscreen(!ui.mushafFullscreen);
      document.getElementById('mushafToIndexBtn').onclick = () => {
        stopMushafAutoScroll();
        setMushafFullscreen(false);
        v7.mushafViewMode = 'index';
        v7.hifzMode = false;
        saveV7();
        window.v7RenderMushafView();
      };
      document.getElementById('mushafToggleToolsBtn').onclick = () => {
        ui.mushafToolsOpen = !ui.mushafToolsOpen;
        document.getElementById('mushafToolsDrawer').classList.toggle('open', ui.mushafToolsOpen);
        document.getElementById('mushafToggleToolsBtn').classList.toggle('btn-gold', ui.mushafToolsOpen);
      };
      document.getElementById('mushafReciterSel').onchange = (e) => { v7.mushafReciterId = e.target.value; saveV7(); };
      document.getElementById('mushafListenBtn').onclick = () => {
        const rec = findStationById(v7.mushafReciterId) || reciters[0];
        if (rec) playSurah(rec, v7.lastReadSurah || 1);
      };
      document.getElementById('mushafJumpPageBtn').onclick = () => {
        openMushafPage(Number(document.getElementById('mushafJumpPageInp').value || 1));
      };

      panel.querySelectorAll('[data-mbg]').forEach(btn => {
        btn.onclick = () => {
          v7.mushafBgTheme = btn.dataset.mbg;
          v7.warmPaper = (v7.mushafBgTheme === 'cream');
          saveV7();
          const cv = document.getElementById('mushafPageCanvas');
          cv.classList.remove('mushaf-bg-cream', 'mushaf-bg-night', 'mushaf-bg-white');
          cv.classList.add('mushaf-bg-' + v7.mushafBgTheme);
          panel.querySelectorAll('[data-mbg]').forEach(b => b.classList.remove('btn-gold', 'btn-primary', 'btn-blue'));
          btn.classList.add(v7.mushafBgTheme === 'cream' ? 'btn-gold' : (v7.mushafBgTheme === 'night' ? 'btn-primary' : 'btn-blue'));
        };
      });

      const brSlider = document.getElementById('mushafBrightSlider');
      if (brSlider) {
        brSlider.oninput = (e) => {
          v7.mushafBrightness = Number(e.target.value);
          saveV7();
          document.getElementById('mushafPageCanvas').style.filter = v7.mushafBrightness < 100 ? `brightness(${v7.mushafBrightness}%)` : 'none';
          document.getElementById('mushafBrightPct').textContent = v7.mushafBrightness + '%';
        };
      }

      document.getElementById('mushafAutoScrollBtn').onclick = () => {
        if (ui.mushafAutoScrollId) {
          stopMushafAutoScroll();
          document.getElementById('mushafAutoScrollBtn').classList.remove('btn-primary');
          showToast('تم إيقاف التمرير التلقائي');
        } else {
          ui.mushafAutoScrollId = setInterval(() => {
            window.scrollBy({ top: 1, behavior: 'auto' });
          }, 45);
          document.getElementById('mushafAutoScrollBtn').classList.add('btn-primary');
          showToast('⏬ تم تشغيل التمرير البطيء للقراءة المريحة');
        }
      };

      document.getElementById('mushafRainBtn').onclick = () => {
        if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
        const next = ambientEngine.mode === 'rain' ? 'off' : 'rain';
        startAmbientSound(next);
        document.getElementById('mushafRainBtn').classList.toggle('btn-blue', next === 'rain');
        showToast(next === 'rain' ? '🌧️ تم تشغيل صوت المطر الهادئ للقراءة' : 'تم إيقاف صوت الخلفية');
      };
      document.getElementById('mushafHifzBtn').onclick = () => {
        v7.hifzMode = !v7.hifzMode;
        document.getElementById('mushafPageCanvas').classList.toggle('hifz-mode', v7.hifzMode);
        document.getElementById('mushafHifzBtn').classList.toggle('btn-gold', v7.hifzMode);
        showToast(v7.hifzMode ? '🧠 وضع اختبار الحفظ: اضغط على أي آية لكشفها' : 'تم العودة لوضع القراءة الصافية');
      };
      document.getElementById('mushafBookmarkPageBtn').onclick = () => {
        v7.lastReadPage = p;
        saveV7();
        showToast(`🔖 تم حفظ فاصل المصحف عند صفحة ${p}`);
      };
      document.getElementById('mushafFontMinus').onclick = () => {
        v7.mushafFontSize = Math.max(18, v7.mushafFontSize - 2);
        saveV7();
        document.getElementById('mushafPageCanvas').style.fontSize = v7.mushafFontSize + 'px';
      };
      document.getElementById('mushafFontPlus').onclick = () => {
        v7.mushafFontSize = Math.min(42, v7.mushafFontSize + 2);
        saveV7();
        document.getElementById('mushafPageCanvas').style.fontSize = v7.mushafFontSize + 'px';
      };

      const flipToPage = (targetPg, dir) => {
        stopMushafAutoScroll();
        ui.mushafFlipDir = dir;
        openMushafPage(targetPg);
      };
      document.getElementById('mushafPrevPageBtn').onclick = () => { if (p > 1) flipToPage(p - 1, 'prev'); };
      document.getElementById('mushafNextPageBtn').onclick = () => { if (p < 604) flipToPage(p + 1, 'next'); };

      const openAyahTafsir = async (span) => {
        const sNum = Number(span.dataset.msurah);
        const sName = span.dataset.msname || SURAH_NAMES[sNum - 1] || '';
        const aNum = Number(span.dataset.mayah);
        const aTxt = span.dataset.mtxt;
        ui.mushafSelectedAyah = { sName, aNum, aTxt };
        const dr = document.getElementById('mushafTafsirDrawer');
        document.getElementById('mushafTafsirTitle').textContent = `📖 التفسير الميسّر — سورة ${sName} (آية ${aNum})`;
        document.getElementById('mushafTafsirBody').textContent = '⏳ جاري تحميل التفسير الميسّر...';
        dr.classList.add('open');
        dr.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        try {
          if (!ui.mushafTafsirCache[sNum]) {
            const res = await fetch(`https://api.alquran.cloud/v1/surah/${sNum}/ar.muyassar`);
            const js = await res.json();
            ui.mushafTafsirCache[sNum] = (js.data.ayahs || []).map(x => x.text);
          }
          document.getElementById('mushafTafsirBody').textContent = ui.mushafTafsirCache[sNum][aNum - 1] || 'غير متوفر حالياً.';
        } catch {
          document.getElementById('mushafTafsirBody').textContent = 'تعذر تحميل التفسير حالياً.';
        }
      };

      const pageCanvas = document.getElementById('mushafPageCanvas');
      if (ui.mushafFlipDir) {
        pageCanvas.classList.add(ui.mushafFlipDir === 'next' ? 'flip-next' : 'flip-prev');
        ui.mushafFlipDir = null;
      }

      let sx = 0, sy = 0, longPressTimer = null, didLongPress = false, didSwipe = false;
      pageCanvas.addEventListener('pointerdown', (e) => {
        sx = e.clientX;
        sy = e.clientY;
        didLongPress = false;
        didSwipe = false;
        const span = e.target.closest('.ayah-clickable');
        if (span) {
          longPressTimer = setTimeout(() => {
            didLongPress = true;
            openAyahTafsir(span);
          }, 520);
        }
      });
      pageCanvas.addEventListener('pointermove', (e) => {
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 14) {
          clearTimeout(longPressTimer);
        }
      });
      pageCanvas.addEventListener('pointerup', (e) => {
        clearTimeout(longPressTimer);
        if (!sx) return;
        const dx = e.clientX - sx;
        const dy = e.clientY - sy;
        sx = 0; sy = 0;
        if (didLongPress) return;
        const nowFlip = Date.now();
        const lastFlip = parseInt(pageCanvas.dataset.v115LastFlip || '0', 10);

        // Relaxed swipe threshold (105px + 1.85x horizontal dominance + 240ms cooldown)
        if (Math.abs(dx) > 105 && Math.abs(dx) > Math.abs(dy) * 1.85 && (nowFlip - lastFlip > 240)) {
          didSwipe = true;
          pageCanvas.dataset.v115LastFlip = String(nowFlip);
          if (dx > 0 && p < 604) flipToPage(p + 1, 'next');
          else if (dx < 0 && p > 1) flipToPage(p - 1, 'prev');
        }
      });
      pageCanvas.addEventListener('pointercancel', () => clearTimeout(longPressTimer));

      pageCanvas.onclick = (e) => {
        if (didLongPress || didSwipe) { didLongPress = false; didSwipe = false; return; }
        const span = e.target.closest('.ayah-clickable');
        if (v7.hifzMode && span && !span.classList.contains('revealed')) {
          span.classList.add('revealed');
          return;
        }
        const rect = pageCanvas.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / Math.max(1, rect.width);
        const nowClk = Date.now();
        const lastClk = parseInt(pageCanvas.dataset.v115LastFlip || '0', 10);
        if (relX < 0.15 && (nowClk - lastClk > 240)) {
          pageCanvas.dataset.v115LastFlip = String(nowClk);
          if (p < 604) flipToPage(p + 1, 'next');
        } else if (relX > 0.85 && (nowClk - lastClk > 240)) {
          pageCanvas.dataset.v115LastFlip = String(nowClk);
          if (p > 1) flipToPage(p - 1, 'prev');
        } else if (span && !v7.hifzMode && !ui.mushafFullscreen) {
          // Single-tap on an ayah outside fullscreen also offers instant Tafsir convenience if desired
        } else if (ui.mushafFullscreen) {
          document.body.classList.toggle('mushaf-fs-hud-hidden');
        }
      };

      document.getElementById('mushafCloseTafsirBtn').onclick = () => document.getElementById('mushafTafsirDrawer').classList.remove('open');
      document.getElementById('mushafCopyAyahBtn').onclick = async () => {
        if (!ui.mushafSelectedAyah) return;
        const { sName: sn, aNum, aTxt } = ui.mushafSelectedAyah;
        try { await navigator.clipboard.writeText(`﴿ ${aTxt} ﴾ [سورة ${sn}: ${aNum}]`); } catch {}
        showToast('تم نسخ الآية الكريمة 📋');
      };
      document.getElementById('mushafPngAyahBtn').onclick = () => {
        if (!ui.mushafSelectedAyah) return;
        const { sName: sn, aNum, aTxt } = ui.mushafSelectedAyah;
        if (window.v8OpenShareSheet) {
          window.v8OpenShareSheet({
            header: `﴿ سورة ${sn} • الآية ${aNum} ﴾`,
            body: aTxt,
            footer: '📖 المصحف الشريف — يونس راديو',
            plainText: `﴿ ${aTxt} ﴾\n[سورة ${sn}: ${aNum}] — يونس راديو`,
            filename: `ayah-${sn}-${aNum}.png`
          });
        }
      };

      if (ui.mushafPagesCache[p]) {
        const ayahs = ui.mushafPagesCache[p];
        const first = ayahs[0];
        if (first && first.surah && first.surah.number) {
          const sName = SURAH_NAMES[first.surah.number - 1] || '';
          const metaStrip = document.getElementById('mushafPageMetaStrip');
          if (metaStrip) metaStrip.innerHTML = `<span>📖 سورة ${escapeHtml(sName)}</span><span>الجزء ${first.juz || 1} • صفحة ${p} / 604</span>`;
        }
        pageCanvas.innerHTML = renderMushafAyahsHtml(ayahs) + `<div class="mushaf-page-footer-num">— صفحة ${p} من 604 —</div>`;
        prefetchAdjacentMushafPages(p);
      } else if (!skipAutoFetch) {
        openMushafPage(p);
      }
      return;
    }

    const lastPg = v7.lastReadPage || 1;
    const lastNum = v7.lastReadSurah || 1;
    const lastName = SURAH_NAMES[lastNum - 1] || 'الفاتحة';
    const qNorm = normalizeArabic(ui.mushafSearch);
    const filtered = SURAH_NAMES.map((name, idx) => {
      const num = idx + 1;
      const [ayahCount, sType, sJuz] = SURAH_META[idx] || [0, 'مكية', 1];
      const startPg = SURAH_START_PAGES[idx] || 1;
      return { num, name, ayahCount, sType, sJuz, startPg };
    }).filter(s => {
      if (ui.mushafJuzFilter !== 'ALL' && s.sJuz !== Number(ui.mushafJuzFilter)) return false;
      if (qNorm && !normalizeArabic(s.name).includes(qNorm) && !String(s.num).includes(qNorm)) return false;
      return true;
    });

    sectionMeta.textContent = `${khatmahSet.size} / 114 سورة • صفحة ${lastPg}/604`;

    panel.innerHTML = `
      <div class="mushaf-continue-card">
        <div>
          <div style="font-size:12px; color:var(--accent); font-weight:800;">🔖 فاصل المصحف التلقائي</div>
          <div style="font-size:18px; font-weight:800; margin-top:2px;">صفحة ${lastPg} • سورة ${escapeHtml(lastName)}</div>
          <div style="font-size:12px; color:var(--text-secondary);">${v7.mushafOfflineFull ? '✅ المصحف كامل (604 صفحة) محفوظ بدون نت' : 'يمكنك تنزيل المصحف كاملاً للقراءة بدون نت'}</div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="mushafContinueBtn">📖 متابعة القراءة (ص ${lastPg})</button>
          <button type="button" class="btn btn-gold" id="mushafDownloadAllBtn">⬇️ حفظ المصحف بدون نت</button>
        </div>
      </div>

      <div class="v7-card">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input type="text" id="mushafIndexSearch" value="${escapeHtml(ui.mushafSearch)}" placeholder="ابحث باسم السورة، رقم الصفحة (1-604)، أو بكلمة من آية..." style="flex:1; min-width:190px; padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />
          <button type="button" class="btn btn-sm btn-blue" id="mushafSearchVerseBtn">🔍 بحث في الآيات</button>
          <select id="mushafJuzSelect" style="padding:9px 11px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13px; font-weight:700;">
            <option value="ALL">كل الأجزاء (1–30)</option>
            ${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}" ${String(ui.mushafJuzFilter) === String(i + 1) ? 'selected' : ''}>الجزء ${i + 1}</option>`).join('')}
          </select>
        </div>

        ${ui.mushafVerseSearching ? '<div style="text-align:center; padding:14px;">⏳ جاري البحث في آيات القرآن الكريم...</div>' : ''}
        ${Array.isArray(ui.mushafVerseHits) ? `
          <div style="display:flex; flex-direction:column; gap:8px; padding:8px; border-radius:14px; background:var(--bg-input); border:1px solid var(--border-active);">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <strong style="font-size:13px; color:var(--accent);">نتائج البحث في الآيات (${ui.mushafVerseHits.length}):</strong>
              <button type="button" class="btn btn-sm" id="mushafClearHitsBtn">✕</button>
            </div>
            ${ui.mushafVerseHits.length === 0
              ? '<div style="font-size:12.5px; color:var(--text-secondary);">لم يتم العثور على آيات مطابقة.</div>'
              : ui.mushafVerseHits.map(h => `
                  <div class="audit-item" style="cursor:pointer;" data-jump-pg="${h.page}" data-jump-surah="${h.surahNum}">
                    <div class="audit-item-info">
                      <div class="audit-item-name" style="font-family:Amiri,serif; font-size:17px; white-space:normal;">﴿ ${escapeHtml(h.text)} ﴾</div>
                      <div class="audit-item-meta">سورة ${escapeHtml(h.surahName)} • آية ${h.ayahNum} • صفحة ${h.page}</div>
                    </div>
                    <span class="btn btn-sm btn-primary">فتح ◀</span>
                  </div>
                `).join('')
            }
          </div>
        ` : ''}

        <div class="mushaf-surah-list" id="mushafSurahListBox">
          ${filtered.map(s => `
            <div class="mushaf-surah-tile ${khatmahSet.has(s.num) ? 'read-done' : ''}" data-open-surah="${s.num}">
              <div style="display:flex; align-items:center; gap:10px; min-width:0;">
                <span class="mushaf-num-badge">${s.num}</span>
                <div style="min-width:0;">
                  <div style="font-weight:800; font-size:14.5px;">سورة ${escapeHtml(s.name)}</div>
                  <div style="font-size:11.5px; color:var(--text-secondary);">${s.sType} • ${s.ayahCount} آية • ص ${s.startPg}</div>
                </div>
              </div>
              <span style="font-size:13px; font-weight:800; color:var(--accent);">${khatmahSet.has(s.num) ? '✅' : 'ص ' + s.startPg}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('mushafContinueBtn').onclick = () => openMushafPage(lastPg);
    document.getElementById('mushafDownloadAllBtn').onclick = downloadFullMushafOffline;
    document.getElementById('mushafIndexSearch').oninput = (e) => {
      ui.mushafSearch = e.target.value;
      const listBox = document.getElementById('mushafSurahListBox');
      if (!listBox) return;
      const q = ui.mushafSearch.trim().toLowerCase();
      const kSet = new Set(loadJSON('younis_v4_khatmah', []));
      const allS = SURAH_NAMES.map((name, i) => ({
        num: i + 1, name,
        startPg: SURAH_START_PAGES[i] || 1,
        ayahCount: (typeof SURAH_AYAH_COUNTS !== 'undefined' && SURAH_AYAH_COUNTS[i]) || 0,
        sType: (typeof MADANI_SURAHS !== 'undefined' && MADANI_SURAHS.has(i + 1)) ? 'مدنية' : 'مكية'
      })).filter(s => !q || s.name.includes(q) || String(s.num) === q || String(s.startPg) === q);
      listBox.innerHTML = allS.map(s => `
        <div class="mushaf-surah-tile ${kSet.has(s.num) ? 'read-done' : ''}" data-open-surah="${s.num}">
          <div style="display:flex; align-items:center; gap:10px; min-width:0;">
            <span class="mushaf-num-badge">${s.num}</span>
            <div style="min-width:0;">
              <div style="font-weight:800; font-size:14.5px;">سورة ${escapeHtml(s.name)}</div>
              <div style="font-size:11.5px; color:var(--text-secondary);">${s.sType} • ${s.ayahCount} آية • ص ${s.startPg}</div>
            </div>
          </div>
          <span style="font-size:13px; font-weight:800; color:var(--accent);">${kSet.has(s.num) ? '✅' : 'ص ' + s.startPg}</span>
        </div>
      `).join('') || '<div style="text-align:center; padding:18px; color:var(--text-secondary);">لا توجد سورة مطابقة — اضغط "🔍 بحث في الآيات" للبحث داخل نص القرآن</div>';
      listBox.querySelectorAll('[data-open-surah]').forEach(el => {
        el.onclick = () => openMushafSurah(Number(el.dataset.openSurah));
      });
    };
    document.getElementById('mushafIndexSearch').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const numVal = Number(ui.mushafSearch.trim());
        if (numVal >= 1 && numVal <= 604) openMushafPage(numVal);
        else searchQuranVerses(ui.mushafSearch);
      }
    });
    document.getElementById('mushafSearchVerseBtn').onclick = () => searchQuranVerses(ui.mushafSearch);
    const clrHits = document.getElementById('mushafClearHitsBtn');
    if (clrHits) clrHits.onclick = () => { ui.mushafVerseHits = null; window.v7RenderMushafView(); };
    panel.querySelectorAll('[data-jump-pg]').forEach(el => {
      el.onclick = () => {
        v7.lastReadSurah = Number(el.dataset.jumpSurah) || 1;
        openMushafPage(Number(el.dataset.jumpPg) || 1);
      };
    });
    document.getElementById('mushafJuzSelect').onchange = (e) => { ui.mushafJuzFilter = e.target.value; window.v7RenderMushafView(); };
    panel.querySelectorAll('[data-open-surah]').forEach(el => {
      el.onclick = () => openMushafSurah(Number(el.dataset.openSurah));
    });
  };

  // ==================== 3. Worship Hub («🕌 العبادة» + بث الحرمين + الزكاة + القضاء + أدعيتي + المساجد) ====================
  function stopHaramainVideo() {
    if (ui.haramainHls) {
      try { ui.haramainHls.destroy(); } catch {}
      ui.haramainHls = null;
    }
    const vid = document.getElementById('haramainVideoEl');
    if (vid) { try { vid.pause(); vid.src = ''; } catch {} }
  }

  function syncHaramainModeButtons() {
    document.querySelectorAll('[data-hmode]').forEach(btn => {
      const m = btn.dataset.hmode;
      btn.classList.toggle('btn-primary', m === ui.haramainMode && m !== 'audio');
      btn.classList.toggle('btn-gold', m === ui.haramainMode && m === 'audio');
    });
  }

  function startHaramainPlayer() {
    stopHaramainVideo();
    clearTimeout(ui.haramainFallbackTimer);
    const ch = getResolvedLiveChannel(ui.haramainActive);
    const stage = document.getElementById('haramainVideoStage');
    const stLabel = document.getElementById('haramainStatusTxt');
    const ytExtLink = document.getElementById('haramainOpenYtLink');
    if (ytExtLink && ch.ytWatch) ytExtLink.href = ch.ytWatch;
    if (!stage) return;

    // Pick best available mode cleanly (never show a broken black iframe!)
    if (ui.haramainMode === 'hls' && !ch.hls) {
      ui.haramainMode = ch.ytEmbed ? 'youtube' : 'audio';
    } else if (ui.haramainMode === 'youtube' && !ch.ytEmbed) {
      ui.haramainMode = ch.hls ? 'hls' : 'audio';
    }
    syncHaramainModeButtons();

    if (ui.haramainMode === 'audio') {
      playStation({ id: 'haram-' + ch.id, name: ch.name + ' (صوت مباشر)', url: ch.audioUrl, group: 'إذاعات القرآن الكريم' });
      stage.innerHTML = `<div style="text-align:center; padding:24px; color:var(--text-primary);"><div style="font-size:44px;">${ch.icon}</div><div style="font-weight:800; font-size:16px; margin-top:8px;">${escapeHtml(ch.name)}</div><div style="font-size:12.5px; color:var(--text-secondary); margin-top:5px;">يعمل الآن بث صوتي مستقر بدون تقطيع 🔊<br/>يمكنك إضافة رابط فيديو HLS أو يوتيوب من زر «⚙️ تعديل الرابط» بالأسفل</div></div>`;
      if (stLabel) stLabel.textContent = `🔊 بث صوتي مستقر — ${ch.name}`;
      return;
    }

    if (ui.haramainMode === 'youtube') {
      if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
      if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
      stage.innerHTML = `<iframe src="${ch.ytEmbed}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen playsinline referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
      if (stLabel) stLabel.textContent = `▶️ يوتيوب مباشر — ${ch.name} (اضغط ▶ داخل الفيديو إذا لم يبدأ تلقائياً)`;
      return;
    }

    // Hardened HLS Live Video with 30s buffer, auto-recovery & 12s mobile patience
    if (state.isPlaying) pauseAudio('توقف تلقائياً لتشغيل البث المرئي', false);
    if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(false);
    stage.innerHTML = `<video id="haramainVideoEl" controls playsinline autoplay style="width:100%; height:100%;"></video>`;
    const vid = document.getElementById('haramainVideoEl');
    if (stLabel) stLabel.textContent = `⏳ جاري الاتصال بالبث المباشر (${ch.name})...`;

    let started = false;
    const fallbackSmart = () => {
      if (started) return;
      started = true;
      clearTimeout(ui.haramainFallbackTimer);
      ui.haramainMode = ch.ytEmbed ? 'youtube' : 'audio';
      syncHaramainModeButtons();
      startHaramainPlayer();
    };

    ui.haramainFallbackTimer = setTimeout(() => {
      if (!started) fallbackSmart();
    }, 12000);

    if (window.Hls && Hls.isSupported() && window.v91CreateHls) {
      ui.haramainHls = window.v91CreateHls(
        vid,
        ch.hls,
        () => {
          started = true;
          clearTimeout(ui.haramainFallbackTimer);
          vid.play().catch(() => {});
          if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال ومستقر (HLS) — ${ch.name}`;
        },
        () => fallbackSmart()
      );
    } else if (vid.canPlayType('application/vnd.apple.mpegurl')) {
      vid.src = ch.hls;
      vid.addEventListener('loadedmetadata', () => {
        started = true;
        clearTimeout(ui.haramainFallbackTimer);
        if (stLabel) stLabel.textContent = `🟢 بث مباشر شغال — ${ch.name}`;
      }, { once: true });
      vid.play().catch(fallbackSmart);
    } else {
      fallbackSmart();
    }
  }

  function toggleHaramainRecord() {
    const btn = document.getElementById('haramainRecBtn');
    const vid = document.getElementById('haramainVideoEl');
    if (ui.haramainRec && ui.haramainRec.state !== 'inactive') {
      ui.haramainRec.stop();
      if (btn) btn.textContent = '🔴 ابدأ التسجيل';
      return;
    }
    if (!vid || typeof vid.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
      showToast('التسجيل المباشر يعمل مع وضع بث HLS على Chrome/Edge (جرّب زر التسجيل الصوتي السريع 🔴)');
      return;
    }
    try {
      const stream = vid.captureStream();
      const tracks = ui.haramainRecType === 'audio' ? stream.getAudioTracks() : stream.getTracks();
      const recStream = new MediaStream(tracks);
      const mime = ui.haramainRecType === 'audio' ? 'audio/webm' : 'video/webm';
      const mr = new MediaRecorder(recStream, { mimeType: MediaRecorder.isTypeSupported(mime) ? mime : '' });
      ui.haramainRec = mr;
      ui.haramainRecChunks = [];
      mr.ondataavailable = (ev) => { if (ev.data && ev.data.size > 0) ui.haramainRecChunks.push(ev.data); };
      mr.onstop = () => {
        const blob = new Blob(ui.haramainRecChunks, { type: mime });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `haramain-${ui.haramainActive}-${Date.now()}.webm`;
        a.click();
        showToast('💾 تم حفظ تسجيل بث الحرمين بنجاح');
      };
      mr.start(1000);
      if (btn) btn.textContent = '⏹ إيقاف وحفظ التسجيل';
      showToast('🔴 بدأ تسجيل البث — اضغط مرة أخرى للحفظ');
    } catch {
      showToast('تعذر التقاط البث من هذا الخادم حالياً');
    }
  }

  async function loadNearbyMosques(radiusM = 2500, forceRefresh = false) {
    let lat = 18.2164, lng = 42.5053;
    if (state.prayerCfg.cityVal === 'GPS' && state.prayerCfg.gpsCoords) {
      lat = state.prayerCfg.gpsCoords.lat; lng = state.prayerCfg.gpsCoords.lng;
    } else if (typeof CITY_COORDS !== 'undefined' && CITY_COORDS[state.prayerCfg.cityVal]) {
      lat = CITY_COORDS[state.prayerCfg.cityVal].lat; lng = CITY_COORDS[state.prayerCfg.cityVal].lng;
    }

    const cacheKey = `younis_mosques_v92_${lat.toFixed(2)}_${lng.toFixed(2)}_${radiusM}`;
    if (!forceRefresh) {
      const cached = loadJSON(cacheKey, null);
      if (cached && cached.list && cached.list.length && (Date.now() - cached.ts) < 14 * 86400000) {
        ui.mosquesList = cached.list;
        ui.mosquesRadius = radiusM;
        ui.mosquesFromCache = true;
        ui.mosquesLoading = false;
        window.v7RenderWorshipView();
        return;
      }
    }

    ui.mosquesLoading = true;
    ui.mosquesFromCache = false;
    ui.mosquesRadius = radiusM;
    window.v7RenderWorshipView();

    const q = `[out:json][timeout:6];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${radiusM},${lat},${lng});out center 18;`;
    const mirrors = [
      'https://overpass.kumi.systems/api/interpreter?data=' + encodeURIComponent(q),
      'https://overpass-api.de/api/interpreter?data=' + encodeURIComponent(q),
      'https://lz4.overpass-api.de/api/interpreter?data=' + encodeURIComponent(q)
    ];

    const fetchWithTimeout = (url) => new Promise((resolve, reject) => {
      const ctrl = new AbortController();
      const tid = setTimeout(() => { ctrl.abort(); reject(new Error('timeout')); }, 6500);
      fetch(url, { signal: ctrl.signal })
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(json => { clearTimeout(tid); resolve(json); })
        .catch(err => { clearTimeout(tid); reject(err); });
    });

    try {
      const json = await Promise.any(mirrors.map(fetchWithTimeout));
      const R = 6371000;
      const toRad = d => d * Math.PI / 180;
      const list = (json.elements || []).map(el => {
        const elLat = el.lat || (el.center && el.center.lat);
        const elLng = el.lon || (el.center && el.center.lon);
        const name = (el.tags && (el.tags['name:ar'] || el.tags.name)) || 'مسجد قريب';
        const dLat = toRad(elLat - lat), dLon = toRad(elLng - lng);
        const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat)) * Math.cos(toRad(elLat)) * Math.sin(dLon / 2) ** 2;
        const distM = Math.round(2 * R * Math.asin(Math.sqrt(a)));
        return { name, lat: elLat, lng: elLng, distM };
      }).filter(m => m.lat && m.lng).sort((a, b) => a.distM - b.distM).slice(0, 12);

      ui.mosquesList = list;
      if (list.length) saveJSON(cacheKey, { ts: Date.now(), list });
    } catch {
      ui.mosquesList = [];
    } finally {
      ui.mosquesLoading = false;
      window.v7RenderWorshipView();
    }
  }

  window.v7RenderWorshipView = function v7RenderWorshipView() {
    ensureV7Day();
    const panel = document.getElementById('worshipPanel');
    if (!panel) return;
    if (v7.worshipSubTab !== 'haramain') stopHaramainVideo();

    const pills = [
      { id: 'awrad', label: '📋 الأوراد' },
      { id: 'haramain', label: '📺 البث المباشر' },
      { id: 'fasting', label: '🌙 الصيام' },
      { id: 'zakat', label: '💰 الزكاة' },
      { id: 'duas', label: '💌 أدعيتي' },
      { id: 'mosques', label: '📍 المساجد' },
      { id: 'qibla_shortcut', label: '🧭 القبلة' }
    ];

    let bodyHtml = '';
    if (v7.worshipSubTab === 'awrad') {
      const prayersDone = getMyDayPrayersDone();
      const rawatibDone = getRawatibRakahs();
      const azM = getAzkarCounts('morning');
      const azE = getAzkarCounts('evening');
      const azS = getAzkarCounts('sleep');
      const azW = getAzkarCounts('wakeup');
      sectionMeta.textContent = `الصلوات ${prayersDone}/5 • الرواتب ${rawatibDone}/12`;

      bodyHtml = `
        <div class="worship-stack">
          <div class="worship-prog-card" id="wCardPrayers">
            <div class="worship-prog-head">
              <div><div style="font-size:15.5px; font-weight:800;">🕌 الصلوات الخمس</div><div style="font-size:12px; color:var(--text-secondary);">المنجز: ${prayersDone} من 5 (اضغط لمتابعتها في يومي)</div></div>
              <span class="worship-ratio-badge">${prayersDone}/5</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${Math.round((prayersDone/5)*100)}%;"></div></div>
          </div>

          <div class="worship-prog-card" style="cursor:default;">
            <div class="worship-prog-head">
              <div><div style="font-size:15.5px; font-weight:800;">✨ السنن الرواتب (12 ركعة)</div><div style="font-size:12px; color:var(--text-secondary);">بنى الله له بيتاً في الجنة • المنجز: ${rawatibDone} من 12 ركعة</div></div>
              <span class="worship-ratio-badge">${rawatibDone}/12</span>
            </div>
            <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${Math.round((rawatibDone/12)*100)}%;"></div></div>
            <div class="prayer-checks-row" id="v7RawatibRow">
              ${RAWATIB_LIST.map(r => `
                <button type="button" class="pcheck-btn ${v7.rawatib[r.key] ? 'checked' : ''}" data-rkey="${r.key}">
                  ${v7.rawatib[r.key] ? '✓ ' : ''}${r.label}
                </button>
              `).join('')}
            </div>
          </div>

          ${[
            { key: 'morning', ico: '🌅', title: 'أذكار الصباح', c: azM },
            { key: 'evening', ico: '🌇', title: 'أذكار المساء', c: azE },
            { key: 'sleep', ico: '🌙', title: 'أذكار النوم', c: azS },
            { key: 'wakeup', ico: '☀️', title: 'أذكار الاستيقاظ', c: azW }
          ].map(z => `
            <div class="worship-prog-card" data-open-azkar="${z.key}">
              <div class="worship-prog-head">
                <div><div style="font-size:15.5px; font-weight:800;">${z.ico} ${z.title}</div><div style="font-size:12px; color:var(--text-secondary);">المكتمل: ${z.c.done} من ${z.c.total}</div></div>
                <span class="worship-ratio-badge">${z.c.done}/${z.c.total}</span>
              </div>
              <div class="audit-progress-bar"><div class="audit-progress-fill" style="width:${z.c.total ? Math.round((z.c.done/z.c.total)*100) : 0}%;"></div></div>
            </div>
          `).join('')}
        </div>
      `;
    } else if (v7.worshipSubTab === 'haramain') {
      const activeCh = getResolvedLiveChannel(ui.haramainActive);
      sectionMeta.textContent = 'الحرمين الشريفين والقنوات الإسلامية المباشرة (7 قنوات)';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📺 البث المباشر — الحرمين والقنوات الإسلامية</div>
              <div style="font-size:12px; color:var(--text-secondary);">تبديل تلقائي ذكي إذا توقف رابط • اضغط على أي قناة للتشغيل الفوري</div>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'hls' ? 'btn-primary' : ''}" data-hmode="hls">📺 مباشر</button>
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'youtube' ? 'btn-primary' : ''}" data-hmode="youtube">▶️ يوتيوب</button>
              <button type="button" class="btn btn-sm ${ui.haramainMode === 'audio' ? 'btn-gold' : ''}" data-hmode="audio">🔊 صوت فقط</button>
            </div>
          </div>

          <div class="live-tv-grid">
            ${Object.values(HARAMAIN_CHANNELS).map(ch => `
              <div class="live-tv-card ${ui.haramainActive === ch.id ? 'active' : ''}" data-hch="${ch.id}">
                <div style="min-width:0;">
                  <div class="live-tv-cat-badge">${escapeHtml(ch.cat)}</div>
                  <div style="font-weight:800; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.name)}</div>
                  <div style="font-size:11.5px; color:var(--text-secondary); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(ch.sub)}</div>
                </div>
                <span style="font-size:26px; flex-shrink:0;">${ch.icon}</span>
              </div>
            `).join('')}
          </div>

          <div style="font-size:12.5px; font-weight:700; color:var(--accent);" id="haramainStatusTxt">اختر القناة للتشغيل المباشر</div>
          <div class="haramain-video-stage" id="haramainVideoStage"></div>

          <div style="display:flex; gap:7px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="haramainStartBtn">🔄 تشغيل / إعادة اتصال</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainStopBtn">⏹ إيقاف</button>
              <button type="button" class="btn btn-sm" id="haramainEditUrlBtn">⚙️ تعديل الرابط</button>
              <a class="btn btn-sm btn-blue" id="haramainOpenYtLink" href="${escapeHtml(activeCh.ytWatch || 'https://www.youtube.com')}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
            </div>
            <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'video' ? 'btn-gold' : ''}" id="hRecTypeVid">فيديو</button>
              <button type="button" class="btn btn-sm ${ui.haramainRecType === 'audio' ? 'btn-gold' : ''}" id="hRecTypeAud">صوت</button>
              <button type="button" class="btn btn-sm btn-danger" id="haramainRecBtn">🔴 تسجيل</button>
            </div>
          </div>

          <div class="livetv-editor-box" id="haramainUrlEditorBox">
            <strong style="font-size:13px; color:var(--accent);">⚙️ تعديل روابط بث قناة: ${escapeHtml(activeCh.name)}</strong>
            <input type="url" id="haramainCustomHlsInp" dir="ltr" value="${escapeHtml(activeCh.hls || '')}" placeholder="رابط بث مباشر HLS (.m3u8)..." style="padding:8px 10px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px;" />
            <input type="text" id="haramainCustomYtInp" dir="ltr" value="${escapeHtml(activeCh.ytEmbed || activeCh.ytChannelId || '')}" placeholder="رابط بث يوتيوب مباشر أو معرّف القناة (UC...)..." style="padding:8px 10px; border-radius:9px; border:1px solid var(--border); background:var(--bg-card); font-size:12.5px;" />
            <div style="display:flex; gap:7px; justify-content:flex-end;">
              <button type="button" class="btn btn-sm btn-danger" id="haramainResetUrlBtn">↺ افتراضي</button>
              <button type="button" class="btn btn-sm btn-primary" id="haramainSaveUrlBtn">💾 حفظ وتشغيل</button>
            </div>
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'fasting') {
      sectionMeta.textContent = 'متابعة الصيام والقضاء';
      bodyHtml = `
        <div class="myday-two-col">
          <div class="v7-card">
            <div class="myday-card-title">🌙 قضاء صيام رمضان</div>
            <div style="font-size:13px; color:var(--text-secondary);">سجّل الأيام المتبقية عليك من رمضان وتابع ما قضيته بهدوء.</div>
            <div style="display:flex; align-items:center; justify-content:space-around; padding:10px 0;">
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--gold);">${v7.qadaFastRemaining}</div><div style="font-size:12px;">متبقي عليك</div></div>
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--accent);">${v7.qadaFastDone}</div><div style="font-size:12px;">تم قضاؤه ✓</div></div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm" id="qadaFastAddBtn">+ إضافة يوم قضاء</button>
              <button type="button" class="btn btn-sm btn-primary" id="qadaFastDoneBtn">✓ قضيت يوماً اليوم</button>
            </div>
          </div>

          <div class="v7-card">
            <div class="myday-card-title">✨ صيام التطوع وقضاء الصلوات</div>
            <div style="font-size:13px; color:var(--text-secondary);">الإثنين والخميس • الأيام البيض (13، 14، 15) • عرفة وعاشوراء.</div>
            <div style="display:flex; align-items:center; justify-content:space-around; padding:10px 0;">
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--accent);">${v7.voluntaryFastCount}</div><div style="font-size:12px;">أيام التطوع</div></div>
              <div style="text-align:center;"><div style="font-size:32px; font-weight:800; color:var(--blue);">${v7.qadaPrayersRemaining}</div><div style="font-size:12px;">صلوات فائتة</div></div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="volFastPlusBtn">+ صمت تطوعاً</button>
              <button type="button" class="btn btn-sm" id="qadaPrayerPlusBtn">+ صلاة فائتة</button>
              <button type="button" class="btn btn-sm btn-gold" id="qadaPrayerDoneBtn">✓ قضيت صلاة</button>
            </div>
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'zakat') {
      sectionMeta.textContent = 'حاسبة الزكاة الشرعية (2.5%)';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">💰 حاسبة الزكاة الميسّرة</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">احسب زكاة المال والذهب (نصاب الذهب = 85 جراماً عيار 24، ونسبة الزكاة 2.5%).</div>
          <div class="myday-two-col">
            <div class="form-group"><label>النقد والمدخرات البنكية</label><input type="number" id="zkCash" min="0" value="0" /></div>
            <div class="form-group"><label>سعر جرام الذهب عيار 24 اليوم (بعملتك)</label><input type="number" id="zkGoldPrice" min="1" value="350" /></div>
            <div class="form-group"><label>ذهب عيار 24 (بالجرام)</label><input type="number" id="zkG24" min="0" value="0" /></div>
            <div class="form-group"><label>ذهب عيار 21 (بالجرام)</label><input type="number" id="zkG21" min="0" value="0" /></div>
          </div>
          <button type="button" class="btn btn-primary" id="zkCalcBtn">🧮 احسب الزكاة المستحقة</button>
          <div id="zkResultBox" class="daily-practice-box" style="display:none; font-size:14px;"></div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'duas') {
      sectionMeta.textContent = `${(v7.personalDuas || []).length} دعاء خاص`;
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">💌 دفتر أدعيتي الخاصة (مرتبط بالجزيرة العائمة!)</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">اكتب أدعيتك لأهلك وأولادك ورزقك، وفعّل خيار <strong>«🏝️ عرض في الجزيرة»</strong> لتظهر لك بهدوء أثناء عملك.</div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="v7NewDuaInput" placeholder="اكتب دعاءك هنا..." style="flex:1; min-width:200px; padding:9px 12px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px;" />
            <label class="toggle-label"><input type="checkbox" id="v7NewDuaIsland" checked /><span>🏝️ عرض في الجزيرة</span></label>
            <button type="button" class="btn btn-primary" id="v7AddDuaBtn">+ حفظ الدعاء</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:9px;">
            ${(v7.personalDuas || []).map(d => `
              <div class="quote-card">
                <div class="quote-text" style="font-size:18px;">${escapeHtml(d.text)}</div>
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-sm ${d.inIsland ? 'btn-primary' : ''} v7-dua-island" data-did="${escapeHtml(d.id)}">
                    ${d.inIsland ? '🏝️ يظهر في الجزيرة ✓' : '🏝️ تفعيل في الجزيرة'}
                  </button>
                  <button type="button" class="btn btn-sm btn-danger v7-dua-del" data-did="${escapeHtml(d.id)}">🗑️ حذف</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    } else if (v7.worshipSubTab === 'mosques') {
      sectionMeta.textContent = 'أقرب المساجد حولك';
      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📍 المساجد القريبة منك</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">عرض أقرب المساجد حسب موقعك مع فتح الاتجاهات مباشرة على خرائط جوجل.</div>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <a class="btn btn-sm btn-primary" href="https://www.google.com/maps/search/?api=1&query=%D9%85%D8%B3%D8%AC%D8%AF" target="_blank" rel="noopener" style="text-decoration:none;">🗺️ خرائط جوجل فوراً</a>
              <button type="button" class="btn btn-sm btn-blue" id="v7FindMosquesBtn">⚡ بحث سريع (2.5 كم)</button>
              <button type="button" class="btn btn-sm" id="v7FindMosquesWideBtn">🔭 توسيع (5 كم)</button>
            </div>
          </div>
          ${ui.mosquesLoading
            ? '<div style="text-align:center; padding:24px;">⏳ جاري البحث عن أقرب المساجد...</div>'
            : (ui.mosquesList && ui.mosquesList.length
                ? ui.mosquesList.map(m => `
                    <div class="audit-item">
                      <div class="audit-item-info">
                        <div class="audit-item-name">🕌 ${escapeHtml(m.name)}</div>
                        <div class="audit-item-meta">يبعد تقريباً ${m.distM >= 1000 ? (m.distM / 1000).toFixed(1) + ' كم' : m.distM + ' متر'}</div>
                      </div>
                      <a class="btn btn-sm btn-primary" href="https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lng}" target="_blank" rel="noopener" style="text-decoration:none;">🧭 اتجاه</a>
                    </div>
                  `).join('')
                : '<div style="text-align:center; padding:18px; color:var(--text-secondary);">اضغط «بحث حول موقعي» لعرض المساجد القريبة (يمكنك أيضاً تفعيل GPS من شريط المواقيت لدقة أعلى).</div>'
              )
          }
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="v7-sub-pills" id="worshipSubPills">
        ${pills.map(p => `<button type="button" class="v7-pill-btn ${v7.worshipSubTab === p.id ? 'active' : ''}" data-wtab="${p.id}">${p.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    if (window.v91CenterActiveTab) window.v91CenterActiveTab('worshipSubPills');
    panel.querySelectorAll('#worshipSubPills [data-wtab]').forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.wtab === 'qibla_shortcut') {
          document.getElementById('openQiblaBtn').click();
          return;
        }
        v7.worshipSubTab = btn.dataset.wtab;
        saveV7();
        window.v7RenderWorshipView();
        if (v7.worshipSubTab === 'haramain') setTimeout(startHaramainPlayer, 120);
        if (v7.worshipSubTab === 'mosques' && ui.mosquesList === null) loadNearbyMosques();
      };
    });

    if (v7.worshipSubTab === 'awrad') {
      document.getElementById('wCardPrayers').onclick = () => switchCategory('MY_DAY');
      panel.querySelectorAll('#v7RawatibRow [data-rkey]').forEach(btn => {
        btn.onclick = (e) => {
          e.stopPropagation();
          v7.rawatib[btn.dataset.rkey] = !v7.rawatib[btn.dataset.rkey];
          saveV7();
          window.v7RenderWorshipView();
        };
      });
      panel.querySelectorAll('[data-open-azkar]').forEach(card => {
        card.onclick = () => {
          document.getElementById('openAzkarBtn').click();
          const chip = document.querySelector(`#azkarTabChips [data-azkar-tab="${card.dataset.openAzkar}"]`);
          if (chip) chip.click();
        };
      });
    } else if (v7.worshipSubTab === 'haramain') {
      panel.querySelectorAll('[data-hch]').forEach(el => {
        el.onclick = () => {
          ui.haramainActive = el.dataset.hch;
          const nextCh = getResolvedLiveChannel(ui.haramainActive);
          if (ui.haramainMode !== 'audio') ui.haramainMode = nextCh.hls ? 'hls' : 'youtube';
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 80);
        };
      });
      panel.querySelectorAll('[data-hmode]').forEach(el => {
        el.onclick = () => { ui.haramainMode = el.dataset.hmode; window.v7RenderWorshipView(); setTimeout(startHaramainPlayer, 80); };
      });
      document.getElementById('haramainStartBtn').onclick = startHaramainPlayer;
      document.getElementById('haramainStopBtn').onclick = () => { stopHaramainVideo(); showToast('تم إيقاف البث المرئي'); };
      document.getElementById('hRecTypeVid').onclick = () => { ui.haramainRecType = 'video'; window.v7RenderWorshipView(); };
      document.getElementById('hRecTypeAud').onclick = () => { ui.haramainRecType = 'audio'; window.v7RenderWorshipView(); };
      document.getElementById('haramainRecBtn').onclick = toggleHaramainRecord;
      const editBtn = document.getElementById('haramainEditUrlBtn');
      const editBox = document.getElementById('haramainUrlEditorBox');
      if (editBtn && editBox) editBtn.onclick = () => editBox.classList.toggle('open');
      const saveUrlBtn = document.getElementById('haramainSaveUrlBtn');
      if (saveUrlBtn) {
        saveUrlBtn.onclick = () => {
          const hlsVal = (document.getElementById('haramainCustomHlsInp').value || '').trim();
          const ytRaw = (document.getElementById('haramainCustomYtInp').value || '').trim();
          const map = loadJSON('younis_v91_livetv_custom', {});
          map[ui.haramainActive] = { hls: hlsVal, ytEmbed: buildYoutubeEmbedFromInput(ytRaw) };
          saveJSON('younis_v91_livetv_custom', map);
          if (hlsVal) ui.haramainMode = 'hls';
          else if (ytRaw) ui.haramainMode = 'youtube';
          showToast('✅ تم حفظ رابط البث المخصص للقناة');
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 100);
        };
      }
      const resetUrlBtn = document.getElementById('haramainResetUrlBtn');
      if (resetUrlBtn) {
        resetUrlBtn.onclick = () => {
          const map = loadJSON('younis_v91_livetv_custom', {});
          delete map[ui.haramainActive];
          saveJSON('younis_v91_livetv_custom', map);
          showToast('↺ تمت استعادة الرابط الافتراضي');
          window.v7RenderWorshipView();
          setTimeout(startHaramainPlayer, 100);
        };
      }
    } else if (v7.worshipSubTab === 'fasting') {
      document.getElementById('qadaFastAddBtn').onclick = () => { v7.qadaFastRemaining++; saveV7(); window.v7RenderWorshipView(); };
      document.getElementById('qadaFastDoneBtn').onclick = () => {
        if (v7.qadaFastRemaining > 0) v7.qadaFastRemaining--;
        v7.qadaFastDone++;
        saveV7();
        window.v7RenderWorshipView();
        showToast('تقبّل الله صيامك 🌙');
      };
      document.getElementById('volFastPlusBtn').onclick = () => { v7.voluntaryFastCount++; saveV7(); window.v7RenderWorshipView(); showToast('تقبّل الله صيام التطوع ✨'); };
      document.getElementById('qadaPrayerPlusBtn').onclick = () => { v7.qadaPrayersRemaining++; saveV7(); window.v7RenderWorshipView(); };
      document.getElementById('qadaPrayerDoneBtn').onclick = () => { if (v7.qadaPrayersRemaining > 0) v7.qadaPrayersRemaining--; saveV7(); window.v7RenderWorshipView(); };
    } else if (v7.worshipSubTab === 'zakat') {
      document.getElementById('zkCalcBtn').onclick = () => {
        const cash = Number(document.getElementById('zkCash').value || 0);
        const gp24 = Number(document.getElementById('zkGoldPrice').value || 350);
        const g24 = Number(document.getElementById('zkG24').value || 0);
        const g21 = Number(document.getElementById('zkG21').value || 0);
        const goldVal = (g24 * gp24) + (g21 * gp24 * (21 / 24));
        const total = cash + goldVal;
        const nisab = 85 * gp24;
        const box = document.getElementById('zkResultBox');
        box.style.display = 'block';
        if (total >= nisab) {
          const zakat = (total * 0.025).toFixed(2);
          box.innerHTML = `<strong style="color:var(--accent);">✅ بلغ المال النصاب (${nisab.toLocaleString()})</strong><br/>إجمالي الوعاء الزكوي: <strong>${total.toLocaleString()}</strong><br/>الزكاة الواجبة (2.5%): <strong style="font-size:18px; color:var(--gold);">${Number(zakat).toLocaleString()}</strong>`;
        } else {
          box.innerHTML = `إجمالي المدخرات: <strong>${total.toLocaleString()}</strong> — لم يبلغ النصاب بعد (النصاب الحالي: ${nisab.toLocaleString()}).`;
        }
      };
    } else if (v7.worshipSubTab === 'duas') {
      document.getElementById('v7AddDuaBtn').onclick = () => {
        const inp = document.getElementById('v7NewDuaInput');
        const txt = inp ? inp.value.trim() : '';
        if (!txt) return;
        const inIs = document.getElementById('v7NewDuaIsland').checked;
        v7.personalDuas.unshift({ id: 'd-' + Date.now(), text: txt, cat: 'أدعيتي', inIsland: inIs });
        saveV7();
        window.v7RenderWorshipView();
        showToast(inIs ? 'تم حفظ الدعاء وربطه بالجزيرة العائمة 🏝️' : 'تم حفظ الدعاء في دفترك 💌');
      };
      panel.querySelectorAll('.v7-dua-island').forEach(btn => {
        btn.onclick = () => {
          const t = v7.personalDuas.find(x => x.id === btn.dataset.did);
          if (t) { t.inIsland = !t.inIsland; saveV7(); window.v7RenderWorshipView(); }
        };
      });
      panel.querySelectorAll('.v7-dua-del').forEach(btn => {
        btn.onclick = () => {
          v7.personalDuas = v7.personalDuas.filter(x => x.id !== btn.dataset.did);
          saveV7();
          window.v7RenderWorshipView();
        };
      });
    } else if (v7.worshipSubTab === 'mosques') {
      document.getElementById('v7FindMosquesBtn').onclick = () => loadNearbyMosques(2500, true);
      const wideBtn = document.getElementById('v7FindMosquesWideBtn');
      if (wideBtn) wideBtn.onclick = () => loadNearbyMosques(5000, true);
    }
  };

  // ==================== 4. Comprehensive Islamic Library & Salaf Encyclopedia (v9.0) ====================
  ui.raqaiqLimit = 25;
  ui.hadithLimit = 25;

  function toggleLibraryFavorite(itemId) {
    v7.savedLibraryIds = v7.savedLibraryIds || [];
    const idx = v7.savedLibraryIds.indexOf(itemId);
    if (idx >= 0) {
      v7.savedLibraryIds.splice(idx, 1);
      showToast('تمت الإزالة من فوائدي المحفوظة');
    } else {
      v7.savedLibraryIds.unshift(itemId);
      showToast('⭐ تم الحفظ في فوائدي المحفوظة');
    }
    saveV7();
    window.v7RenderLibraryView();
  }

  function parseHadithBookJson(json, bookMeta) {
    const raw = (json && Array.isArray(json.hadiths)) ? json.hadiths : (Array.isArray(json) ? json : []);
    const chapterMap = {};
    if (json && Array.isArray(json.chapters)) {
      json.chapters.forEach(ch => {
        if (ch && ch.id != null) chapterMap[String(ch.id)] = (ch.arabic || ch.english || '').trim();
      });
    }
    const baseName = bookMeta.name.replace(' (كاملاً)', '');
    return raw
      .map((h, idx) => {
        const txt = (h && (h.text || h.arabic || h.arab || '')).toString().trim();
        const num = (h && (h.hadithnumber || h.idInBook || h.number || h.id)) || (idx + 1);
        const chap = (h && h.chapterId != null && chapterMap[String(h.chapterId)]) ? chapterMap[String(h.chapterId)] : '';
        return {
          id: `${bookMeta.id}-${num}`,
          book: bookMeta.id,
          bookAr: baseName,
          num,
          grade: bookMeta.defaultGrade,
          gradeKey: bookMeta.gradeKey,
          narrator: chap ? `${baseName} • ${chap}` : baseName,
          text: txt
        };
      })
      .filter(h => h.text && h.text.length > 8);
  }

  async function downloadHadithBook(bookMeta) {
    if (!('caches' in window)) { showToast('المتصفح لا يدعم الحفظ بدون إنترنت'); return; }
    ui.hadithDownloading = bookMeta.id;
    window.v7RenderLibraryView();
    try {
      const cache = await caches.open(HADITH_CACHE);
      let res = await cache.match(bookMeta.url);
      if (!res) {
        const mirrors = Array.isArray(bookMeta.mirrors) && bookMeta.mirrors.length
          ? bookMeta.mirrors
          : [
              bookMeta.url,
              bookMeta.url.replace('@1/', '@latest/'),
              bookMeta.url.replace('.min.json', '.json'),
              bookMeta.url.replace('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/', 'https://raw.githubusercontent.com/fawazahmed0/hadith-api/1/')
            ];
        for (const mUrl of mirrors) {
          try {
            const ctrl = new AbortController();
            const tid = setTimeout(() => ctrl.abort(), 18000);
            const r = await fetch(mUrl, { signal: ctrl.signal });
            clearTimeout(tid);
            if (r && r.ok) {
              res = r;
              await cache.put(bookMeta.url, res.clone());
              break;
            }
          } catch {}
        }
        if (!res) throw new Error('All mirrors failed');
      }
      const json = await res.json();
      const parsed = parseHadithBookJson(json, bookMeta);
      if (!parsed.length) throw new Error('Empty book payload');
      ui.hadithLoadedBooks[bookMeta.id] = parsed;
      if (!v7.downloadedBooks.includes(bookMeta.id)) {
        v7.downloadedBooks.push(bookMeta.id);
        saveV7();
      }
      ui.hadithBook = bookMeta.id;
      ui.hadithLimit = 25;
      showToast(`✅ تم حفظ "${bookMeta.name}" (${parsed.length} حديث) بدون إنترنت`);
    } catch {
      showToast(`تعذر تنزيل "${bookMeta.name}" حالياً — تأكد من الاتصال بالإنترنت`);
    } finally {
      ui.hadithDownloading = null;
      window.v7RenderLibraryView();
    }
  }

  async function ensureBookLoadedFromCache(bookId) {
    const meta = ONLINE_HADITH_BOOKS.find(b => b.id === bookId);
    if (!meta || ui.hadithLoadedBooks[bookId]) return;
    if ('caches' in window) {
      const cache = await caches.open(HADITH_CACHE);
      const match = await cache.match(meta.url);
      if (match) {
        const json = await match.json();
        const parsed = parseHadithBookJson(json, meta);
        if (parsed.length) ui.hadithLoadedBooks[bookId] = parsed;
      }
    }
  }

  function getStageInfo(points) {
    if (points >= 1500) return { name: '🌟 نور الاستقامة', next: 3000, msg: 'ثبات رائع ومبارك — واصل على هذا النور!' };
    if (points >= 600) return { name: '🌳 شجرة الثبات', next: 1500, msg: 'أورادك أصبحت عادة راسخة في يومك.' };
    if (points >= 200) return { name: '🌿 غرس الطاعة', next: 600, msg: 'خطوات جميلة ومستمرة نحو الثبات.' };
    return { name: '🌱 بذرة الخير', next: 200, msg: 'كل خطوة صغيرة اليوم تزرع أثراً كبيراً.' };
  }

  window.v7RenderLibraryView = function v7RenderLibraryView() {
    const panel = document.getElementById('libraryPanel');
    if (!panel) return;
    const savedSet = new Set(v7.savedLibraryIds || []);

    const subPills = [
      { id: 'raqaiq', label: `💎 كلام السلف (${RAQAIQ_QUOTES.length})` },
      { id: 'sunnah', label: '📜 السنة والمتون' },
      { id: 'saved', label: `⭐ فوائدي (${savedSet.size})` },
      { id: 'stats', label: '📊 الإحصائيات' }
    ];

    let bodyHtml = '';

    if (v7.librarySubTab === 'raqaiq') {
      const cats = [
        'الكل', 'الوقت والعمر', 'الإخلاص والنية', 'التوبة والإنابة', 'الزهد والرضا',
        'الخوف والرجاء', 'العلم والعمل', 'القرآن وتدبّره', 'الصبر والابتلاء',
        'برّ الوالدين وحسن الخلق', 'قيام الليل والمناجاة'
      ];
      const qn = normalizeArabic(ui.raqaiqSearch);
      const list = RAQAIQ_QUOTES.filter(r => {
        if (ui.raqaiqCat !== 'الكل' && r.cat !== ui.raqaiqCat) return false;
        if (qn && !normalizeArabic(r.text + ' ' + r.author + ' ' + r.src).includes(qn)) return false;
        return true;
      });
      const shown = list.slice(0, ui.raqaiqLimit || 25);
      sectionMeta.textContent = `${list.length} أثر وموعظة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">💎 موسوعة الرقائق من كلام السلف (${RAQAIQ_QUOTES.length} أثراً)</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">آثار ومواعظ موثّقة من كلام الصحابة والتابعين والأئمة — مع الحفظ والمشاركة المباشرة.</div>
            </div>
            <button type="button" class="btn btn-sm btn-gold" id="v9RandomSalafBtn">🎲 أثر عشوائي</button>
          </div>

          <input type="text" id="v7RaqaiqSearch" value="${escapeHtml(ui.raqaiqSearch)}" placeholder="ابحث بكلمة أو باسم الإمام (عمر، الحسن البصري، ابن القيم، الشافعي...)..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />

          <div class="chip-row" style="margin-bottom:0;">
            ${cats.map(c => `<button type="button" class="chip ${ui.raqaiqCat === c ? 'active' : ''}" data-rcat="${c}">${c}</button>`).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${shown.map(r => {
              const isSaved = savedSet.has(r.id);
              return `
                <div class="quote-card">
                  <div class="quote-author-row">
                    <span class="quote-author">${escapeHtml(r.author)}</span>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="pill">${escapeHtml(r.cat)}</span>
                      <button type="button" class="btn btn-sm v9-lib-fav" data-favid="${r.id}" title="حفظ في فوائدي">${isSaved ? '⭐' : '☆'}</button>
                    </div>
                  </div>
                  <div class="quote-text">«${escapeHtml(r.text)}»</div>
                  <div class="quote-source">المصدر: ${escapeHtml(r.src)}</div>
                  <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm v7-rq-copy" data-rqid="${r.id}">📋 نسخ</button>
                    <button type="button" class="btn btn-sm btn-primary v7-rq-png" data-rqid="${r.id}">📤 مشاركة</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${shown.length < list.length ? `
            <button type="button" class="btn btn-primary" id="v9LoadMoreRaqaiqBtn">عرض المزيد (${shown.length} من ${list.length}) ⌄</button>
          ` : ''}
        </div>
      `;
    } else if (v7.librarySubTab === 'sunnah') {
      const allHadiths = [
        ...BUILTIN_HADITHS,
        ...Object.values(ui.hadithLoadedBooks).flat()
      ];
      const qn = normalizeArabic(ui.hadithSearch);
      const filtered = allHadiths.filter(h => {
        if (ui.hadithBook !== 'ALL' && h.book !== ui.hadithBook) return false;
        if (ui.hadithGrade !== 'ALL' && h.gradeKey !== ui.hadithGrade) return false;
        if (qn && !normalizeArabic(h.text + ' ' + h.narrator + ' ' + h.bookAr).includes(qn)) return false;
        return true;
      });
      const shown = filtered.slice(0, ui.hadithLimit || 25);

      sectionMeta.textContent = `${filtered.length} مادة • الكتب المحفوظة: ${4 + (v7.downloadedBooks || []).length}`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-head">
            <div>
              <div class="myday-card-title">📜 المكتبة الإسلامية الشاملة والسنة النبوية</div>
              <div style="font-size:12.5px; color:var(--text-secondary);">الأربعون النووية كاملة (42)، القدسية، مختارات رياض الصالحين، والمتون جاهزة بدون نت — ويمكنك تنزيل الكتب التسعة كاملة.</div>
            </div>
            <span class="pill">💾 محفوظ: ${4 + (v7.downloadedBooks || []).length} / 12</span>
          </div>

          <input type="text" id="v7HadithSearch" value="${escapeHtml(ui.hadithSearch)}" placeholder="ابحث بنص الحديث أو الراوي أو اسم الكتاب..." style="padding:9px 13px; border-radius:11px; border:1px solid var(--border); background:var(--bg-input); font-size:13.5px; outline:none;" />

          <div class="chip-row" style="margin-bottom:0;">
            ${[
              ['ALL', 'كل الدرجات'],
              ['muttafaq', '🟡 متفق عليه'],
              ['sahih', '🟢 صحيح'],
              ['hasan', '🔵 حسن']
            ].map(([k, l]) => `<button type="button" class="chip ${ui.hadithGrade === k ? 'active' : ''}" data-hgrade="${k}">${l}</button>`).join('')}
          </div>

          <div style="font-size:12px; font-weight:800; color:var(--text-secondary);">اختر الكتاب أو حمّله بالكامل للاستخدام بدون نت:</div>
          <div class="chip-row" style="margin-bottom:0;">
            <button type="button" class="chip ${ui.hadithBook === 'ALL' ? 'active' : ''}" data-hbook="ALL">كل الكتب المحفوظة (${allHadiths.length})</button>
            <button type="button" class="chip ${ui.hadithBook === 'nawawi' ? 'active' : ''}" data-hbook="nawawi">✅ الأربعون النووية (42)</button>
            <button type="button" class="chip ${ui.hadithBook === 'qudsi' ? 'active' : ''}" data-hbook="qudsi">✅ الأحاديث القدسية</button>
            <button type="button" class="chip ${ui.hadithBook === 'riyad_offline' ? 'active' : ''}" data-hbook="riyad_offline">✅ مختارات رياض الصالحين</button>
            <button type="button" class="chip ${ui.hadithBook === 'mutun' ? 'active' : ''}" data-hbook="mutun">✅ متون ورسائل نافعة</button>
            ${ONLINE_HADITH_BOOKS.map(b => {
              const saved = (v7.downloadedBooks || []).includes(b.id);
              const loading = ui.hadithDownloading === b.id;
              return `<button type="button" class="chip ${ui.hadithBook === b.id ? 'active' : ''}" data-hbook-dl="${b.id}">
                ${loading ? '⏳ ' : (saved ? '💾 ' : '⬇️ ')}${b.name}
              </button>`;
            }).join('')}
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${shown.map(h => {
              const isSaved = savedSet.has(h.id);
              return `
                <div class="quote-card">
                  <div class="quote-author-row">
                    <span class="quote-author">${escapeHtml(h.bookAr)} • #${h.num}</span>
                    <div style="display:flex; align-items:center; gap:6px;">
                      <span class="grade-dot grade-${h.gradeKey}">${escapeHtml(h.grade)}</span>
                      <button type="button" class="btn btn-sm v9-lib-fav" data-favid="${h.id}" title="حفظ في فوائدي">${isSaved ? '⭐' : '☆'}</button>
                    </div>
                  </div>
                  <div class="quote-text" style="font-size:18.5px;">«${escapeHtml(h.text)}»</div>
                  <div class="quote-source">الراوي / المصدر: ${escapeHtml(h.narrator)}</div>
                  <div style="display:flex; gap:7px; flex-wrap:wrap;">
                    <button type="button" class="btn btn-sm btn-primary v7-hd-share" data-hdid="${escapeHtml(h.id)}">📤 مشاركة</button>
                    <button type="button" class="btn btn-sm v7-hd-copy" data-hdtxt="${escapeHtml(h.text + ' — [' + h.bookAr + ']')}">📋 نسخ</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          ${shown.length < filtered.length ? `
            <button type="button" class="btn btn-primary" id="v9LoadMoreHadithBtn">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button>
          ` : ''}
        </div>
      `;
    } else if (v7.librarySubTab === 'saved') {
      const allHadiths = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
      const savedItems = [];
      (v7.savedLibraryIds || []).forEach(id => {
        const rq = RAQAIQ_QUOTES.find(x => x.id === id);
        if (rq) {
          savedItems.push({ id: rq.id, title: rq.author, badge: rq.cat, text: rq.text, sub: rq.src });
          return;
        }
        const hd = allHadiths.find(x => x.id === id);
        if (hd) {
          savedItems.push({ id: hd.id, title: `${hd.bookAr} • #${hd.num}`, badge: hd.grade, text: hd.text, sub: hd.narrator });
        }
      });
      sectionMeta.textContent = `${savedItems.length} فائدة محفوظة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="myday-card-title">⭐ فوائدي المحفوظة</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">كل ما أعجبك من الأحاديث النبوية وكلام السلف في مكان واحد للرجوع إليه أو مشاركته.</div>
          ${savedItems.length === 0
            ? '<div class="empty-state" style="padding:24px;">لم تحفظ أي حديث أو أثر بعد — اضغط على علامة النجمة ☆ بجانب أي بطاقة لحفظها هنا.</div>'
            : `<div style="display:flex; flex-direction:column; gap:10px;">
                ${savedItems.map(it => `
                  <div class="quote-card">
                    <div class="quote-author-row">
                      <span class="quote-author">${escapeHtml(it.title)}</span>
                      <div style="display:flex; align-items:center; gap:6px;">
                        <span class="pill">${escapeHtml(it.badge)}</span>
                        <button type="button" class="btn btn-sm btn-danger v9-lib-fav" data-favid="${it.id}" title="إزالة">✕</button>
                      </div>
                    </div>
                    <div class="quote-text" style="font-size:18.5px;">«${escapeHtml(it.text)}»</div>
                    <div class="quote-source">${escapeHtml(it.sub)}</div>
                    <div style="display:flex; gap:7px;">
                      <button type="button" class="btn btn-sm v7-hd-copy" data-hdtxt="${escapeHtml('«' + it.text + '» — ' + it.title)}">📋 نسخ</button>
                      <button type="button" class="btn btn-sm btn-primary v9-saved-share" data-sid="${it.id}">📤 مشاركة</button>
                    </div>
                  </div>
                `).join('')}
              </div>`
          }
        </div>
      `;
    } else if (v7.librarySubTab === 'stats') {
      updateTodayHeatmapScore();
      const pts = computeTotalPoints();
      const stage = getStageInfo(pts);
      const pctStage = Math.min(100, Math.round((pts / stage.next) * 100));
      const todayListen = Math.floor((state.stats.todaySec || 0) / 60);
      const totalListen = Math.floor((state.stats.totalSec || 0) / 60);
      const khatmahDone = loadJSON('younis_v4_khatmah', []).length;

      const cells = [];
      let activeDays30 = 0;
      let activeDays7 = 0;
      for (let i = 89; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const sc = (v7.activityLog && v7.activityLog[k]) || 0;
        if (sc > 0 && i < 30) activeDays30++;
        if (sc > 0 && i < 7) activeDays7++;
        const lv = sc >= 9 ? 'lv3' : (sc >= 4 ? 'lv2' : (sc > 0 ? 'lv1' : ''));
        cells.push(`<span class="hm-cell ${lv}" title="${k}: ${sc} نقاط نشاط"></span>`);
      }

      sectionMeta.textContent = `${stage.name} • ${pts} نقطة`;

      bodyHtml = `
        <div class="v7-card">
          <div class="stage-hero-box">
            <span class="pill" style="color:var(--accent); border-color:var(--border-active);">مرحلتك الحالية</span>
            <div style="font-size:21px; font-weight:800;">${stage.name}</div>
            <div class="stage-points-big">${pts} نقطة</div>
            <div style="font-size:12.5px; color:var(--text-secondary);">${stage.msg}</div>
            <div class="audit-progress-bar" style="max-width:340px; margin-top:4px;"><div class="audit-progress-fill" style="width:${pctStage}%;"></div></div>
          </div>

          <div class="stats-cards" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));">
            <div class="stat-card"><div class="stat-val">${activeDays7}/7</div><div class="stat-lbl">أيام الالتزام هذا الأسبوع</div></div>
            <div class="stat-card"><div class="stat-val">${activeDays30}/30</div><div class="stat-lbl">أيام الالتزام هذا الشهر</div></div>
            <div class="stat-card"><div class="stat-val">${khatmahDone}/114</div><div class="stat-lbl">سور الختمة المكتملة</div></div>
            <div class="stat-card"><div class="stat-val">${totalListen} د</div><div class="stat-lbl">إجمالي الاستماع (اليوم ${todayListen} د)</div></div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-top:4px;">
            <strong style="font-size:14.5px;">🟩 خريطة الالتزام الحرارية (آخر 90 يوماً)</strong>
            <span style="font-size:11.5px; color:var(--text-secondary);">كل مربع يمثل يوماً من عبادتك ووردك</span>
          </div>
          <div class="heatmap-grid">${cells.join('')}</div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div class="v7-sub-pills" id="librarySubPills">
        ${subPills.map(p => `<button type="button" class="v7-pill-btn ${v7.librarySubTab === p.id ? 'active' : ''}" data-ltab="${p.id}">${p.label}</button>`).join('')}
      </div>
      ${bodyHtml}
    `;

    if (window.v91CenterActiveTab) window.v91CenterActiveTab('librarySubPills');
    panel.querySelectorAll('#librarySubPills [data-ltab]').forEach(btn => {
      btn.onclick = () => { v7.librarySubTab = btn.dataset.ltab; saveV7(); window.v7RenderLibraryView(); };
    });
    panel.querySelectorAll('.v9-lib-fav').forEach(btn => {
      btn.onclick = () => toggleLibraryFavorite(btn.dataset.favid);
    });

    if (v7.librarySubTab === 'raqaiq') {
      document.getElementById('v7RaqaiqSearch').oninput = (e) => { ui.raqaiqSearch = e.target.value; ui.raqaiqLimit = 25; window.v7RenderLibraryView(); };
      const rndBtn = document.getElementById('v9RandomSalafBtn');
      if (rndBtn) {
        rndBtn.onclick = () => {
          const item = RAQAIQ_QUOTES[Math.floor(Math.random() * RAQAIQ_QUOTES.length)];
          if (item && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${item.author}`,
              body: `«${item.text}»`,
              footer: `موسوعة الرقائق (${item.src}) — يونس راديو`,
              plainText: `«${item.text}»\n— ${item.author} (${item.src})\n📻 يونس راديو`,
              filename: `raqaiq-${item.id}.png`
            });
          }
        };
      }
      const moreRq = document.getElementById('v9LoadMoreRaqaiqBtn');
      if (moreRq) moreRq.onclick = () => { ui.raqaiqLimit = (ui.raqaiqLimit || 25) + 25; window.v7RenderLibraryView(); };

      panel.querySelectorAll('[data-rcat]').forEach(btn => {
        btn.onclick = () => { ui.raqaiqCat = btn.dataset.rcat; ui.raqaiqLimit = 25; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('.v7-rq-copy').forEach(btn => {
        btn.onclick = async () => {
          const item = RAQAIQ_QUOTES.find(x => x.id === btn.dataset.rqid);
          if (!item) return;
          try { await navigator.clipboard.writeText(`«${item.text}»\n— ${item.author} (${item.src})`); } catch {}
          showToast('تم نسخ الأثر للمشاركة 📋');
        };
      });
      panel.querySelectorAll('.v7-rq-png').forEach(btn => {
        btn.onclick = () => {
          const item = RAQAIQ_QUOTES.find(x => x.id === btn.dataset.rqid);
          if (item && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${item.author}`,
              body: `«${item.text}»`,
              footer: `موسوعة الرقائق (${item.src}) — يونس راديو`,
              plainText: `«${item.text}»\n— ${item.author} (${item.src})\n📻 يونس راديو`,
              filename: `raqaiq-${item.id}.png`
            });
          }
        };
      });
    } else if (v7.librarySubTab === 'sunnah') {
      document.getElementById('v7HadithSearch').oninput = (e) => { ui.hadithSearch = e.target.value; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      const moreHd = document.getElementById('v9LoadMoreHadithBtn');
      if (moreHd) moreHd.onclick = () => { ui.hadithLimit = (ui.hadithLimit || 25) + 25; window.v7RenderLibraryView(); };

      panel.querySelectorAll('[data-hgrade]').forEach(btn => {
        btn.onclick = () => { ui.hadithGrade = btn.dataset.hgrade; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook]').forEach(btn => {
        btn.onclick = () => { ui.hadithBook = btn.dataset.hbook; ui.hadithLimit = 25; window.v7RenderLibraryView(); };
      });
      panel.querySelectorAll('[data-hbook-dl]').forEach(btn => {
        btn.onclick = async () => {
          const bId = btn.dataset.hbookDl;
          const meta = ONLINE_HADITH_BOOKS.find(x => x.id === bId);
          if (!meta) return;
          if ((v7.downloadedBooks || []).includes(bId)) {
            await ensureBookLoadedFromCache(bId);
            if (!ui.hadithLoadedBooks[bId] || ui.hadithLoadedBooks[bId].length === 0) {
              v7.downloadedBooks = (v7.downloadedBooks || []).filter(x => x !== bId);
              saveV7();
              downloadHadithBook(meta);
              return;
            }
            ui.hadithBook = bId;
            ui.hadithLimit = 25;
            window.v7RenderLibraryView();
          } else {
            downloadHadithBook(meta);
          }
        };
      });
      panel.querySelectorAll('.v7-hd-copy').forEach(btn => {
        btn.onclick = async () => {
          try { await navigator.clipboard.writeText(btn.dataset.hdtxt); } catch {}
          showToast('تم نسخ الحديث الشريف 📋');
        };
      });
      panel.querySelectorAll('.v7-hd-share').forEach(btn => {
        btn.onclick = () => {
          const allH = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
          const h = allH.find(x => x.id === btn.dataset.hdid);
          if (h && window.v8OpenShareSheet) {
            const isBookNarr = !h.narrator || h.narrator.includes(h.bookAr) || /كتاب|صحيح|رياض|الأربعون/.test(h.narrator);
            const cleanGrade = (h.grade && h.grade !== h.bookAr) ? h.grade : '';
            const footStr = isBookNarr ? `المصدر: ${h.narrator || h.bookAr}` : `الراوي: ${h.narrator} • ${h.bookAr}`;
            window.v8OpenShareSheet({
              header: `${h.bookAr} • حديث رقم ${h.num}`,
              grade: cleanGrade,
              body: h.text,
              footer: footStr,
              plainText: `«${h.text}»\n— ${footStr}${cleanGrade ? ' [' + cleanGrade + ']' : ''}\nيونس راديو`,
              filename: `hadith-${h.id}.png`
            });
          }
        };
      });
    } else if (v7.librarySubTab === 'saved') {
      panel.querySelectorAll('.v7-hd-copy').forEach(btn => {
        btn.onclick = async () => {
          try { await navigator.clipboard.writeText(btn.dataset.hdtxt); } catch {}
          showToast('تم النسخ 📋');
        };
      });
      panel.querySelectorAll('.v9-saved-share').forEach(btn => {
        btn.onclick = () => {
          const id = btn.dataset.sid;
          const rq = RAQAIQ_QUOTES.find(x => x.id === id);
          if (rq && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `💎 ${rq.author}`,
              body: `«${rq.text}»`,
              footer: `${rq.src} — يونس راديو`,
              plainText: `«${rq.text}»\n— ${rq.author} (${rq.src})\n📻 يونس راديو`,
              filename: `saved-${rq.id}.png`
            });
            return;
          }
          const allH = [...BUILTIN_HADITHS, ...Object.values(ui.hadithLoadedBooks).flat()];
          const h = allH.find(x => x.id === id);
          if (h && window.v8OpenShareSheet) {
            window.v8OpenShareSheet({
              header: `📜 ${h.bookAr} • #${h.num}`,
              body: `«${h.text}»`,
              footer: `${h.narrator} — يونس راديو`,
              plainText: `«${h.text}»\n— ${h.narrator} [${h.bookAr}]\n📻 يونس راديو`,
              filename: `saved-${h.id}.png`
            });
          }
        };
      });
    }
  };

  // ==================== 5. Smart Friday Card Injection inside "يومي" ====================
  const origV6Render = window.v6RenderMyDayView;
  if (typeof origV6Render === 'function') {
    window.v6RenderMyDayView = function v7EnhancedMyDay() {
      origV6Render();
      const panel = document.getElementById('myDayPanel');
      if (!panel) return;
      const now = new Date();
      const day = now.getDay(); // 4 = Thu, 5 = Fri
      const isFridayWindow = (day === 5) || (day === 4 && now.getHours() >= 17);
      if (!isFridayWindow) return;

      const card = document.createElement('div');
      card.className = 'friday-special-card';
      card.innerHTML = `
        <div class="myday-card-head">
          <div>
            <div class="myday-card-title">🕌 بطاقة يوم الجمعة المبارك</div>
            <div style="font-size:12.5px; color:var(--text-secondary);">سورة الكهف • الإكثار من الصلاة على النبي ﷺ • تحرّي ساعة الاستجابة قبل المغرب</div>
          </div>
          <span class="pill" style="color:var(--gold); border-color:rgba(251,191,36,0.5);">جمعة مباركة ✨</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
          <button type="button" class="btn btn-sm btn-primary" id="v7FriReadKahf">📖 قراءة سورة الكهف</button>
          <button type="button" class="btn btn-sm btn-gold" id="v7FriListenKahf">🎧 سماع الكهف</button>
          <button type="button" class="btn btn-sm" id="v7FriSalawatBtn">🤍 صلّيت على النبي ﷺ (${v7.fridaySalawat || 0})</button>
        </div>
      `;
      panel.insertBefore(card, panel.children[1] || null);
      document.getElementById('v7FriReadKahf').onclick = () => {
        switchCategory('MUSHAF');
        openMushafSurah(18);
      };
      document.getElementById('v7FriListenKahf').onclick = () => {
        const rec = findStationById(v7.mushafReciterId) || findStationById('maher') || getAllLocalStations().find(s => s.surahs);
        if (rec) playSurah(rec, 18);
      };
      document.getElementById('v7FriSalawatBtn').onclick = () => {
        v7.fridaySalawat = (v7.fridaySalawat || 0) + 1;
        saveV7();
        document.getElementById('v7FriSalawatBtn').textContent = `🤍 صلّيت على النبي ﷺ (${v7.fridaySalawat})`;
      };
    };
  }

  // Bind Topbar Mushaf Shortcut & Auto-Theme
  const topMushafBtn = document.getElementById('topMushafBtn');
  if (topMushafBtn) topMushafBtn.onclick = () => switchCategory('MUSHAF');

  // Auto-load any previously downloaded hadith books from Cache API silently
  (v7.downloadedBooks || []).forEach(bId => ensureBookLoadedFromCache(bId));
  applyAutoTimeThemeIfEnabled();
  updateTodayHeatmapScore();

  // v9.0 Exports for Calm Home Screen & Navigation (604-Page Mushaf Bookmark)
  window.v8GetLastMushafInfo = function v8GetLastMushafInfo() {
    const num = v7.lastReadSurah || 1;
    const page = v7.lastReadPage || 1;
    return { num, page, name: SURAH_NAMES[num - 1] || 'الفاتحة' };
  };
  window.v8OpenLastMushaf = function v8OpenLastMushaf() {
    v7.mushafViewMode = 'pages';
    v7.hifzMode = false;
    switchCategory('MUSHAF');
    openMushafPage(v7.lastReadPage || 1);
  };
  window.v8OpenLiveTvHub = function v8OpenLiveTvHub() {
    v7.worshipSubTab = 'haramain';
    saveV7();
    switchCategory('WORSHIP');
    setTimeout(startHaramainPlayer, 140);
  };
  window.v8GetDailyGem = function v8GetDailyGem() {
    const doy = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const pool = [...BUILTIN_HADITHS.map(h => ({
      tag: `📜 ${h.bookAr} (${h.grade})`,
      text: h.text,
      src: h.narrator,
      header: `📜 ${h.bookAr} • #${h.num}`,
      footer: `الراوي: ${h.narrator} — يونس راديو`
    })), ...RAQAIQ_QUOTES.map(r => ({
      tag: `💎 ${r.cat}`,
      text: r.text,
      src: `${r.author} • ${r.src}`,
      header: `💎 ${r.author}`,
      footer: `${r.src} — يونس راديو`
    }))];
    return pool[doy % pool.length];
  };
  window.v8ExitMushafCalmIfActive = function v8ExitMushafCalmIfActive() {
    if (v7.calmReading) {
      v7.calmReading = false;
      saveV7();
      document.body.classList.remove('mushaf-calm-reading');
      const btn = document.getElementById('mushafCalmBtn');
      if (btn) btn.classList.remove('btn-primary');
      return true;
    }
    return false;
  };
})();
;

/* ===== MODULE: v9-icons.js ===== */
// يونس راديو v9.0 — نظام الأيقونات المتغيرة حسب الثيم (Duotone / Heritage Outline / Modern Solid)

(function initV9ThemeIcons() {
  const THEME_ICON_STYLE = {
    nabawi: 'duotone',
    makkah: 'duotone',
    rawdah: 'duotone',
    ramadan: 'duotone',
    'samarkand-lapis': 'duotone',
    'ottoman-iznik': 'duotone',
    'azhar-marble': 'outline',
    parchment: 'outline',
    'mughal-jade': 'outline',
    'diriyah-najd': 'outline',
    'cairo-gold': 'outline',
    oled: 'solid',
    dark: 'solid',
    light: 'solid',
    'alex-sea': 'solid',
    'nile-dusk': 'solid',
    'asir-mist': 'solid',
    'sham-jasmine': 'solid',
    'fajr-mist': 'solid',
    'malay-teak': 'solid',
    'shinqit-terra': 'solid'
  };

  const ICON_DEFS = {
    home: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20v-9.5z" fill="currentColor" opacity="0.22"/><path d="M3 10.5L12 3l9 7.5M5.5 9.5V20h13V9.5M9.5 20v-6h5v6" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M12.64 2.25a1 1 0 0 0-1.28 0l-9 7.5A1 1 0 0 0 2 10.5V20a2 2 0 0 0 2 2h5a1 1 0 0 0 1-1v-5h4v5a1 1 0 0 0 1 1h5a2 2 0 0 0 2-2v-9.5a1 1 0 0 0-.36-.75l-9-7.5z" fill="currentColor"/>'
    },
    mushaf: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5v-16zm20 0A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2.5v-16z" fill="currentColor" opacity="0.22"/><path d="M12 3v16M2 5.5A2.5 2.5 0 0 1 4.5 3H12v16H4.5A2.5 2.5 0 0 0 2 21.5v-16zm20 0A2.5 2.5 0 0 0 19.5 3H12v16h7.5a2.5 2.5 0 0 1 2.5 2.5v-16z" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M12 4v15M2 6a2 2 0 0 1 2-2h8v15H4a2 2 0 0 0-2 2V6zm20 0a2 2 0 0 0-2-2h-8v15h8a2 2 0 0 1 2 2V6zM6 8h3M6 11.5h3M15 8h3M15 11.5h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M4.5 3A2.5 2.5 0 0 0 2 5.5v15A1.5 1.5 0 0 0 3.5 22c.4 0 .78-.16 1.06-.44A1.5 1.5 0 0 1 5.62 21H11V3H4.5zm8.5 0v18h5.38c.4 0 .78.16 1.06.44.28.28.66.44 1.06.44a1.5 1.5 0 0 0 1.5-1.5v-15A2.5 2.5 0 0 0 19.5 3H13z" fill="currentColor"/>'
    },
    radio: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="3" y="8" width="18" height="12" rx="3" fill="currentColor" opacity="0.22"/><rect x="3" y="8" width="18" height="12" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M7 8l10-4.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="8.5" cy="14" r="2.3" fill="currentColor"/><path d="M14 12h3.5M14 16h3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<rect x="3" y="8" width="18" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M7 8l9.5-4.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/><circle cx="8.5" cy="14" r="2.4" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M14 12h3.5M14 16h3.5" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M17.4 3.4a1 1 0 0 0-.8-.3l-10 4A3 3 0 0 0 3 10v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3H10.5l6.6-2.7a1 1 0 0 0 .3-.9zM8.5 16.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5zm9-4h-3.5a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2zm0 4h-3.5a1 1 0 1 1 0-2h3.5a1 1 0 1 1 0 2z" fill="currentColor"/>'
    },
    worship: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3c-3.2 2.4-5.5 5.2-5.5 8.5h11C17.5 8.2 15.2 5.4 12 3z" fill="currentColor" opacity="0.28"/><path d="M12 2v2M12 3c-3.2 2.4-5.5 5.2-5.5 8.5h11C17.5 8.2 15.2 5.4 12 3zM4 11.5v9h16v-9M9.5 20.5v-4.5a2.5 2.5 0 0 1 5 0v4.5" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<path d="M12 2v1.8M12 3.8c-3.2 2.2-5.2 4.8-5.2 7.7h10.4c0-2.9-2-5.5-5.2-7.7zM4.5 11.5v9h15v-9M9.5 20.5v-4a2.5 2.5 0 0 1 5 0v4M2.5 20.5h19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M12 2a1 1 0 0 1 .7.3C15.8 5 18 7.8 18 11v1h1.5a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H14v-5a2 2 0 1 0-4 0v5H4.5a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1H6v-1c0-3.2 2.2-6 5.3-8.7A1 1 0 0 1 12 2z" fill="currentColor"/>'
    },
    library: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="4" y="4" width="4" height="16" rx="1.2" fill="currentColor" opacity="0.28"/><rect x="10" y="4" width="4" height="16" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.85"/><path d="M4 4h4v16H4zM15.5 5l3.8 14.5-3.2.9L12.3 5.9z" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M4 4h4v16H4V4zm6 0h4v16h-4V4zm5.5 1l3.8 14.5-3.3.9L12.2 5.9 15.5 5z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
      solid: '<path d="M4 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4zm7 0a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1h-3zm5.2 1.3a1 1 0 0 0-.7 1.2l3.6 14.2a1 1 0 0 0 1.2.7l2.6-.7a1 1 0 0 0 .7-1.2L20 4.3a1 1 0 0 0-1.2-.7l-2.6.7z" fill="currentColor"/>'
    },
    livetv: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="3" y="5" width="18" height="13" rx="3" fill="currentColor" opacity="0.22"/><rect x="3" y="5" width="18" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="1.9"/><polygon points="10,9 15.5,11.5 10,14" fill="currentColor"/><path d="M8 21h8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<rect x="3" y="5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><polygon points="10,9 15.5,11.5 10,14" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/><path d="M8 21h8" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M5 4a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H5zm5.5 4.6l5.2 2.9a.7.7 0 0 1 0 1.2l-5.2 2.9a.7.7 0 0 1-1-.6V9.2a.7.7 0 0 1 1-.6zM8 20.5h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2z" fill="currentColor"/>'
    },
    tasbih: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="11" r="6.5" fill="currentColor" opacity="0.18"/><circle cx="12" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-dasharray="2.5 2.5"/><circle cx="12" cy="4.5" r="1.5" fill="currentColor"/><path d="M12 17.5v3.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<circle cx="12" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-dasharray="2 2.4"/><circle cx="12" cy="4.5" r="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 17.5v3.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
      solid: '<circle cx="12" cy="4.5" r="2" fill="currentColor"/><circle cx="17.5" cy="7.5" r="1.7" fill="currentColor"/><circle cx="17.5" cy="14.5" r="1.7" fill="currentColor"/><circle cx="12" cy="17.5" r="1.8" fill="currentColor"/><circle cx="6.5" cy="14.5" r="1.7" fill="currentColor"/><circle cx="6.5" cy="7.5" r="1.7" fill="currentColor"/><path d="M12 18.5v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
    },
    azkar: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7L12 3z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5L12 14.4 7.5 16.8l.9-5L4.8 8.3l5-.7L12 3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
      solid: '<path d="M12 2.6l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 2.6z" fill="currentColor"/>'
    },
    qibla: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.85"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="currentColor"/>',
      outline: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.75"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/>',
      solid: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.9 6.1l-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2z" fill="currentColor"/>'
    },
    myday: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="currentColor" opacity="0.25" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round"/>',
      outline: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>',
      solid: '<path d="M20.4 14.2a9 9 0 0 1-10.6-10.6 1 1 0 0 0-1.2-1.2A9.5 9.5 0 1 0 21.6 15.4a1 1 0 0 0-1.2-1.2z" fill="currentColor"/>'
    },
    search: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="11" cy="11" r="6.5" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.9"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      outline: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      solid: '<path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.2 4.2a1.2 1.2 0 0 0 1.7-1.7l-4.2-4.2A7.5 7.5 0 0 0 10.5 3zm0 2.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z" fill="currentColor"/>'
    },
    palette: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 10.8C21 6.4 17 3 12 3z" fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1.85"/><circle cx="7.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="11" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/>',
      outline: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 10.8C21 6.4 17 3 12 3z" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="7.5" cy="10.5" r="1.1" fill="currentColor"/><circle cx="11" cy="7.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/>',
      solid: '<path d="M12 2.5A9.5 9.5 0 0 0 2.5 12 9.5 9.5 0 0 0 12 21.5c1.3 0 2.3-1 2.3-2.3 0-.6-.2-1.1-.6-1.5-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6h2.6A4 4 0 0 0 21.5 11C21.5 6.2 17.2 2.5 12 2.5zM7.5 11.5a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm3.5-3.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6zm4.5 1a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z" fill="currentColor"/>'
    },
    settings: {
      viewBox: '0 0 24 24',
      duotone: '<circle cx="12" cy="12" r="3.2" fill="currentColor" opacity="0.28" stroke="currentColor" stroke-width="1.85"/><path d="M12 2.8v2.4M12 18.8v2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.9 19.1l1.7-1.7M17.4 6.6l1.7-1.7" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      outline: '<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 3v2.3M12 18.7V21M5 5l1.6 1.6M17.4 17.4L19 19M3 12h2.3M18.7 12H21M5 19l1.6-1.6M17.4 6.6L19 5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round"/>',
      solid: '<path d="M12 2a1.2 1.2 0 0 1 1.2 1.2v1.6a7.3 7.3 0 0 1 2.1.9l1.1-1.1a1.2 1.2 0 1 1 1.7 1.7L17 7.4a7.3 7.3 0 0 1 .9 2.1h1.6a1.2 1.2 0 1 1 0 2.4h-1.6a7.3 7.3 0 0 1-.9 2.1l1.1 1.1a1.2 1.2 0 1 1-1.7 1.7L15.3 15.7a7.3 7.3 0 0 1-2.1.9v1.6a1.2 1.2 0 1 1-2.4 0v-1.6a7.3 7.3 0 0 1-2.1-.9l-1.1 1.1a1.2 1.2 0 1 1-1.7-1.7L7 14a7.3 7.3 0 0 1-.9-2.1H4.5a1.2 1.2 0 1 1 0-2.4h1.6A7.3 7.3 0 0 1 7 7.4L5.9 6.3a1.2 1.2 0 1 1 1.7-1.7l1.1 1.1a7.3 7.3 0 0 1 2.1-.9V3.2A1.2 1.2 0 0 1 12 2zm0 6.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z" fill="currentColor"/>'
    },
    install: {
      viewBox: '0 0 24 24',
      duotone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="currentColor" opacity="0.2" stroke="currentColor" stroke-width="1.85"/><path d="M12 8v6.5m0 0l-2.5-2.5m2.5 2.5l2.5-2.5" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
      outline: '<rect x="6" y="2.5" width="12" height="19" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75"/><path d="M12 8v6.5m0 0l-2.5-2.5m2.5 2.5l2.5-2.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>',
      solid: '<path d="M8 2a2.5 2.5 0 0 0-2.5 2.5v15A2.5 2.5 0 0 0 8 22h8a2.5 2.5 0 0 0 2.5-2.5v-15A2.5 2.5 0 0 0 16 2H8zm4 5.5a1 1 0 0 1 1 1v4.6l1.3-1.3a1 1 0 1 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0l-3-3a1 1 0 1 1 1.4-1.4l1.3 1.3V8.5a1 1 0 0 1 1-1z" fill="currentColor"/>'
    },
    menu: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M4 7h16M4 12h12M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      outline: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      solid: '<path d="M4 6a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4zm0 4.8a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4zm0 4.8a1.2 1.2 0 0 0 0 2.4h16a1.2 1.2 0 1 0 0-2.4H4z" fill="currentColor"/>'
    },
    pin: {
      viewBox: '0 0 24 24',
      duotone: '<path d="M12 21s-6-5.3-6-10.2A6 6 0 0 1 18 10.8C18 15.7 12 21 12 21z" fill="currentColor" opacity="0.24" stroke="currentColor" stroke-width="1.85"/><circle cx="12" cy="10.5" r="2.1" fill="currentColor"/>',
      outline: '<path d="M12 21s-6-5.3-6-10.2A6 6 0 0 1 18 10.8C18 15.7 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.75"/><circle cx="12" cy="10.5" r="2" fill="none" stroke="currentColor" stroke-width="1.75"/>',
      solid: '<path d="M12 2.5a7.5 7.5 0 0 0-7.5 7.5c0 5.3 6.4 10.7 6.7 11a1.2 1.2 0 0 0 1.6 0c.3-.3 6.7-5.7 6.7-11A7.5 7.5 0 0 0 12 2.5zm0 10a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="currentColor"/>'
    }
  };

  window.v9GetIconStyle = function v9GetIconStyle() {
    const t = document.documentElement.getAttribute('data-theme') || 'nabawi';
    return THEME_ICON_STYLE[t] || 'duotone';
  };

  window.v9SvgIcon = function v9SvgIcon(name, size = 20, extraCls = '') {
    const def = ICON_DEFS[name] || ICON_DEFS.radio;
    const style = window.v9GetIconStyle();
    const inner = def[style] || def.duotone;
    return `<svg class="v9-ticon v9-ticon-${style} ${extraCls}" width="${size}" height="${size}" viewBox="${def.viewBox}" aria-hidden="true">${inner}</svg>`;
  };

  window.v9RefreshAllThemeIcons = function v9RefreshAllThemeIcons() {
    const style = window.v9GetIconStyle();
    document.documentElement.setAttribute('data-icon-style', style);

    const bnavMap = { HOME: 'home', MUSHAF: 'mushaf', ALL: 'radio', WORSHIP: 'worship', LIBRARY: 'library' };
    document.querySelectorAll('#mobileBottomNav .bnav-btn').forEach(btn => {
      const k = bnavMap[btn.dataset.bnav];
      const icoEl = btn.querySelector('.bnav-ico');
      if (k && icoEl) icoEl.innerHTML = window.v9SvgIcon(k, 21);
    });

    const topBindings = [
      ['menuToggleBtn', 'menu', 20],
      ['v8TopCityIcon', 'pin', 16],
      ['v8ToggleSearchBtn', 'search', 18],
      ['openThemeStudioBtn', 'palette', 18],
      ['togglePrayerBarBtn', 'settings', 18],
      ['topInstallBtn', 'install', 18]
    ];
    topBindings.forEach(([id, iconName, sz]) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = window.v9SvgIcon(iconName, sz);
    });

    if (typeof state !== 'undefined' && state.activeCategory === 'HOME' && typeof window.v8RenderHomeView === 'function') {
      window.v8RenderHomeView();
    }
  };

  if (typeof window.setTheme === 'function') {
    const origSetTheme = window.setTheme;
    window.setTheme = function v9WrappedSetTheme(theme) {
      origSetTheme(theme);
      window.v9RefreshAllThemeIcons();
    };
  }
})();
;

/* ===== MODULE: v91-pro.js ===== */
// يونس راديو v9.1 — أيقونات الميديا SVG، توسيط التبويبات تلقائياً، محرك شاشة السيارة والمكتب Pro، ومشغّل HLS المقوّى

(function initV91ProSuite() {
  // ==================== 1. Pure Crisp SVG Media Controls (ZERO Orange Emojis!) ====================
  const MEDIA_SVGS = {
    play: '<svg class="v91-micon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 4.8a1.2 1.2 0 0 1 1.8-1l11.2 7.2a1.2 1.2 0 0 1 0 2L9.3 20.2a1.2 1.2 0 0 1-1.8-1V4.8z"/></svg>',
    pause: '<svg class="v91-micon" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4.5" height="16" rx="1.6"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.6"/></svg>',
    prev: '<svg class="v91-micon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="4.5" y="5" width="2.8" height="14" rx="1.2"/><path d="M19 5.5a1 1 0 0 0-1.5-.85l-9.2 6.5a1 1 0 0 0 0 1.7l9.2 6.5A1 1 0 0 0 19 18.5v-13z"/></svg>',
    next: '<svg class="v91-micon" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="16.7" y="5" width="2.8" height="14" rx="1.2"/><path d="M5 5.5a1 1 0 0 1 1.5-.85l9.2 6.5a1 1 0 0 1 0 1.7l-9.2 6.5A1 1 0 0 1 5 18.5v-13z"/></svg>',
    vol: '<svg class="v91-micon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" opacity="0.22"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.8 5.5a9.5 9.5 0 0 1 0 13"/></svg>',
    mute: '<svg class="v91-micon" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" opacity="0.22"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>'
  };

  window.v91MediaSvg = function v91MediaSvg(name, size) {
    let svg = MEDIA_SVGS[name] || MEDIA_SVGS.play;
    if (size) {
      svg = svg.replace(/width="\d+" height="\d+"/, `width="${size}" height="${size}"`);
    }
    return svg;
  };

  // ==================== 2. Universal Scrollable Tab Centering (Fixes ALL 6 Bars!) ====================
  window.v91CenterActiveTab = function v91CenterActiveTab(containerOrId) {
    const container = typeof containerOrId === 'string'
      ? document.getElementById(containerOrId)
      : containerOrId;
    if (!container) return;
    requestAnimationFrame(() => {
      const active = container.querySelector('.active');
      if (!active) return;
      // v11.0 FIX: Pure horizontal-only centering (NEVER touches vertical page scroll!)
      try {
        const cRect = container.getBoundingClientRect();
        const aRect = active.getBoundingClientRect();
        if (cRect.width > 0 && aRect.width > 0) {
          const delta = (aRect.left + aRect.width / 2) - (cRect.left + cRect.width / 2);
          container.scrollLeft += delta;
        }
      } catch {}
    });
  };

  // ==================== 3. Hardened HLS.js Factory (Zero Stuttering + Auto-Recovery) ====================
  window.v91CreateHls = function v91CreateHls(mediaEl, url, onReady, onFatalGiveUp) {
    if (!window.Hls || !Hls.isSupported()) return null;
    const hls = new Hls({
      enableWorker: true,
      lowLatencyMode: false,
      maxBufferLength: 30,
      maxMaxBufferLength: 60,
      backBufferLength: 15,
      liveSyncDurationCount: 3,
      manifestLoadingMaxRetry: 4,
      manifestLoadingRetryDelay: 1200,
      levelLoadingMaxRetry: 4,
      fragLoadingMaxRetry: 6,
      fragLoadingRetryDelay: 1000
    });
    let netRetries = 0;
    let mediaRetries = 0;

    hls.loadSource(url);
    hls.attachMedia(mediaEl);
    hls.on(Hls.Events.MANIFEST_PARSED, () => {
      netRetries = 0;
      if (typeof onReady === 'function') onReady(hls);
    });
    hls.on(Hls.Events.ERROR, (_, data) => {
      if (!data.fatal) return;
      if (data.type === Hls.ErrorTypes.NETWORK_ERROR && netRetries < 3) {
        netRetries++;
        try { hls.startLoad(); } catch {}
        return;
      }
      if (data.type === Hls.ErrorTypes.MEDIA_ERROR && mediaRetries < 2) {
        mediaRetries++;
        try { hls.recoverMediaError(); } catch {}
        return;
      }
      if (typeof onFatalGiveUp === 'function') onFatalGiveUp(data);
    });
    return hls;
  };

  // ==================== 4. Sync All Media Play/Pause/Volume/Logo UI Across Mini, Sheet, Car & Desk ====================
  window.v91SyncProModes = function v91SyncProModes() {
    const playing = !!(typeof state !== 'undefined' && state.isPlaying);
    const muted = !!(typeof audio !== 'undefined' && audio && audio.muted);
    const vol = Math.round(((typeof state !== 'undefined' && state.targetVolume) ?? 0.8) * 100);

    // Mini Player Play/Pause + Logo Art
    const ppBtn = document.getElementById('playPauseBtn');
    if (ppBtn) ppBtn.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 20);
    const pArt = document.getElementById('playerArt');
    if (pArt && !pArt.querySelector('img')) {
      pArt.innerHTML = '<img src="./icons/icon-192.png" alt="يونس راديو" />';
    }

    // Expanded Sheet Play/Pause/Prev/Next + Logo Disc + Volume
    const npPlay = document.getElementById('npPlayBtn');
    if (npPlay) npPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 28);
    const npPrev = document.getElementById('npPrevBtn');
    if (npPrev) npPrev.innerHTML = window.v91MediaSvg('prev', 22);
    const npNext = document.getElementById('npNextBtn');
    if (npNext) npNext.innerHTML = window.v91MediaSvg('next', 22);
    const npDisc = document.getElementById('npDiscArt');
    if (npDisc && !npDisc.querySelector('img')) {
      npDisc.innerHTML = '<img src="./icons/icon-192.png" alt="يونس راديو" />';
    }
    const npVol = document.getElementById('npVolumeSlider');
    const npVolPct = document.getElementById('npVolPct');
    const npMute = document.getElementById('npMuteBtn');
    if (npVol) npVol.value = String(vol);
    if (npVolPct) npVolPct.textContent = vol + '%';
    if (npMute) npMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 18);

    // Car Mode Controls + Volume + Tasbih
    const carPlay = document.getElementById('carPlayBtn');
    if (carPlay) {
      carPlay.innerHTML = `${window.v91MediaSvg(playing ? 'pause' : 'play', 32)}<span>${playing ? 'إيقاف' : 'تشغيل'}</span>`;
    }
    const carPrev = document.getElementById('carPrevBtn');
    if (carPrev) carPrev.innerHTML = `${window.v91MediaSvg('prev', 24)}<span>السابقة</span>`;
    const carNext = document.getElementById('carNextBtn');
    if (carNext) carNext.innerHTML = `${window.v91MediaSvg('next', 24)}<span>التالية</span>`;
    const carVol = document.getElementById('carVolumeSlider');
    const carMute = document.getElementById('carMuteBtn');
    if (carVol) carVol.value = String(vol);
    if (carMute) carMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 20);
    const carTasbVal = document.getElementById('carTasbihVal');
    const carTasbPhr = document.getElementById('carTasbihPhrase');
    if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.count || 0);
    const carTasbToday = document.getElementById('carTasbihToday');
    if (carTasbToday && state.tasbih) carTasbToday.textContent = 'اليوم: ' + (state.tasbih.todayTotal || 0);
    if (carTasbPhr && state.tasbih) carTasbPhr.textContent = state.tasbih.phrase || 'سبحان الله';

    // Desk / Zen Mode Controls + Volume + Ambient Pills + Favorites
    const zenPlay = document.getElementById('zenPlayBtn');
    if (zenPlay) zenPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 22);
    const zenPrev = document.getElementById('zenPrevBtn');
    if (zenPrev) zenPrev.innerHTML = `${window.v91MediaSvg('prev', 17)}<span>السابقة</span>`;
    const zenNext = document.getElementById('zenNextBtn');
    if (zenNext) zenNext.innerHTML = `<span>التالية</span>${window.v91MediaSvg('next', 17)}`;
    const zenVol = document.getElementById('zenVolumeSlider');
    const zenMute = document.getElementById('zenMuteBtn');
    if (zenVol) zenVol.value = String(vol);
    if (zenMute) zenMute.innerHTML = window.v91MediaSvg(muted || vol === 0 ? 'mute' : 'vol', 18);

    // Dynamic Island Play/Pause SVG
    const diPlay = document.getElementById('diPlayBtn');
    if (diPlay) diPlay.innerHTML = window.v91MediaSvg(playing ? 'pause' : 'play', 18);

    // Sync Desk Mode Ambient Buttons
    const curAmb = (typeof ambientEngine !== 'undefined' && ambientEngine.mode) ? ambientEngine.mode : 'off';
    document.querySelectorAll('#zenAmbGrid [data-zamb]').forEach(b => {
      b.classList.toggle('btn-primary', b.dataset.zamb === curAmb);
    });

    // Render Desk Mode Quick Favorites Strip if Desk Mode is open
    const zenOverlay = document.getElementById('zenOverlay');
    if (zenOverlay && zenOverlay.classList.contains('open')) {
      renderZenFavsStrip();
    }
  };

  let lastZenFavSig = '';
  function renderZenFavsStrip() {
    const strip = document.getElementById('zenFavsStrip');
    if (!strip || typeof getAllLocalStations !== 'function') return;
    const sig = (state.favorites || []).join(',') + '|' + (state.currentStation ? state.currentStation.id : '');
    if (sig === lastZenFavSig && strip.childElementCount > 0) return;
    lastZenFavSig = sig;
    const allMap = new Map(getAllLocalStations().map(s => [s.id, s]));
    const favs = (state.favorites || []).map(id => allMap.get(id)).filter(Boolean).slice(0, 10);
    strip.innerHTML = '';
    favs.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const active = state.currentStation && state.currentStation.id === st.id;
      btn.className = 'zen-fav-pill' + (active ? ' active' : '');
      btn.textContent = st.name;
      btn.onclick = () => {
        state.activeQueue = favs;
        playStation(st);
      };
      strip.appendChild(btn);
    });
  }

  // ==================== 5. Car Mode Live Clock + Optional GPS Speedometer ====================
  let carSpeedWatchId = null;

  function stopCarGpsSpeed() {
    if (window.AndroidBridge && typeof window.AndroidBridge.stopNativeGpsSpeed === 'function') {
      try { window.AndroidBridge.stopNativeGpsSpeed(); } catch {}
    }
    window._v112NativeGpsOn = false;
    if (carSpeedWatchId !== null && navigator.geolocation) {
      try { navigator.geolocation.clearWatch(carSpeedWatchId); } catch {}
      carSpeedWatchId = null;
    }
    const pill = document.getElementById('carSpeedPill');
    if (pill) {
      pill.classList.remove('active');
      const sn = document.getElementById('v10CarSpeedNum'); const gb = document.getElementById('v10CarGpsBadge'); if (sn) sn.textContent = '0'; if (gb) gb.textContent = '• اضغط لتفعيل GPS';
    }
  }

  function toggleCarGpsSpeed() {
    if (carSpeedWatchId !== null || window._v112NativeGpsOn) {
      stopCarGpsSpeed();
      return;
    }
    const pill = document.getElementById('carSpeedPill');
    if (window.AndroidBridge && typeof window.AndroidBridge.startNativeGpsSpeed === 'function') {
      const ok = window.AndroidBridge.startNativeGpsSpeed();
      if (ok) {
        window._v112NativeGpsOn = true;
        if (pill) {
          pill.classList.add('active');
          const sn = document.getElementById('v10CarSpeedNum'); const gb = document.getElementById('v10CarGpsBadge');
          if (sn) sn.textContent = '0'; if (gb) gb.textContent = '• GPS نشط (جاري القراءة)';
        }
        return;
      }
    }
    if (!navigator.geolocation) {
      showToast('الجهاز لا يدعم قراءة السرعة عبر GPS');
      return;
    }
    if (pill) {
      pill.classList.add('active');
      const sn = document.getElementById('v10CarSpeedNum'); const gb = document.getElementById('v10CarGpsBadge'); if (sn) sn.textContent = '0'; if (gb) gb.textContent = '• جاري القراءة...';
    }
    carSpeedWatchId = navigator.geolocation.watchPosition(
      (pos) => {
        const mps = pos.coords && typeof pos.coords.speed === 'number' && pos.coords.speed >= 0 ? pos.coords.speed : 0;
        const kmh = Math.round(mps * 3.6);
        const sn = document.getElementById('v10CarSpeedNum'); const gb = document.getElementById('v10CarGpsBadge'); if (sn) sn.textContent = String(kmh); if (gb) gb.textContent = '• GPS نشط';
      },
      () => {
        stopCarGpsSpeed();
        showToast('تعذر قراءة السرعة — تأكد من تفعيل الموقع GPS');
      },
      { enableHighAccuracy: true, maximumAge: 1500 }
    );
  }

  // ==================== 6. Desk Mode Built-in Pomodoro Focus Timer + Quote Ticker ====================
  const pomo = {
    totalSec: 25 * 60,
    remSec: 25 * 60,
    running: false,
    timerId: null
  };

  function renderPomoUI() {
    const disp = document.getElementById('zenPomoDisplay');
    const bar = document.getElementById('zenPomoProgress');
    const btn = document.getElementById('zenPomoStartBtn');
    const m = String(Math.floor(pomo.remSec / 60)).padStart(2, '0');
    const s = String(pomo.remSec % 60).padStart(2, '0');
    if (disp) disp.textContent = `${m}:${s}`;
    if (bar) {
      const pct = pomo.totalSec > 0 ? Math.round(((pomo.totalSec - pomo.remSec) / pomo.totalSec) * 100) : 0;
      bar.style.width = pct + '%';
    }
    if (btn) btn.textContent = pomo.running ? '⏸ إيقاف مؤقت' : '▶ ابدأ التركيز';
  }

  function togglePomo() {
    if (pomo.running) {
      clearInterval(pomo.timerId);
      pomo.running = false;
      renderPomoUI();
      return;
    }
    if (pomo.remSec <= 0) pomo.remSec = pomo.totalSec;
    pomo.running = true;
    renderPomoUI();
    pomo.timerId = setInterval(() => {
      pomo.remSec--;
      if (pomo.remSec <= 0) {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.remSec = 0;
        renderPomoUI();
        if (typeof playGentleChime === 'function') playGentleChime();
        showToast('🎉 انتهت جلسة التركيز! خذ استراحة قصيرة واذكر الله ✨');
        return;
      }
      renderPomoUI();
    }, 1000);
  }

  function refreshZenQuote() {
    const qEl = document.getElementById('zenQuoteText');
    if (!qEl) return;
    const pool = (window.V9_RAQAIQ_QUOTES && window.V9_RAQAIQ_QUOTES.length)
      ? window.V9_RAQAIQ_QUOTES
      : [{ text: 'ألا بذكر الله تطمئن القلوب', author: 'سورة الرعد' }];
    const item = pool[Math.floor(Math.random() * pool.length)];
    qEl.textContent = `«${item.text}» — ${item.author}`;
  }

  // ==================== 7. Live 1-Second Clock Sync for Car & Desk Modes ====================
  function updateCockpitClocks() {
    const now = new Date();
    const hh = String(now.getHours() % 12 || 12).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    const ampm = now.getHours() >= 12 ? 'م' : 'ص';

    const zenOverlay = document.getElementById('zenOverlay');
    if (zenOverlay && zenOverlay.classList.contains('open')) {
      const zc = document.getElementById('zenClock');
      const zs = document.getElementById('zenSecBadge');
      if (zc) zc.textContent = `${hh}:${mm}`;
      if (zs) zs.textContent = `${ss} ${ampm}`;
      // Update Prayer Progress Bar (rough 4h window visualization)
      if (state.nextPrayerInfo && typeof state.nextPrayerInfo.remSec === 'number') {
        const pct = Math.max(4, Math.min(100, Math.round(100 - (state.nextPrayerInfo.remSec / 14400) * 100)));
        const pf = document.getElementById('zenPrayerFill');
        if (pf) pf.style.width = pct + '%';
      }
    }

    const carOverlay = document.getElementById('carOverlay');
    if (carOverlay && carOverlay.classList.contains('open')) {
      const cc = document.getElementById('carClock');
      if (cc) cc.textContent = `${hh}:${mm} ${ampm}`;
    }
  }

  // ==================== 8. Bind All v9.1 Pro Controls ====================
  function bindV91ProEvents() {
    // Now Playing Sheet Volume & Mute
    const npVol = document.getElementById('npVolumeSlider');
    if (npVol) npVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const npMute = document.getElementById('npMuteBtn');
    if (npMute) npMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };

    // Car Mode Volume, Mute, Speedometer, Tasbih Phrase Cycle
    const carVol = document.getElementById('carVolumeSlider');
    if (carVol) carVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const carVolDown = document.getElementById('carVolDownBtn');
    if (carVolDown) carVolDown.onclick = () => { applyVolume(Number(volumeSlider.value) - 10, false); window.v91SyncProModes(); };
    const carVolUp = document.getElementById('carVolUpBtn');
    if (carVolUp) carVolUp.onclick = () => { applyVolume(Number(volumeSlider.value) + 10, false); window.v91SyncProModes(); };
    const carMute = document.getElementById('carMuteBtn');
    if (carMute) carMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };
    const carSpd = document.getElementById('carSpeedPill');
    if (carSpd) carSpd.onclick = toggleCarGpsSpeed;
    const closeCar = document.getElementById('closeCarBtn');
    if (closeCar) closeCar.addEventListener('click', stopCarGpsSpeed);

    const carPhrCycle = document.getElementById('carTasbihCycleBtn');
    if (carPhrCycle) {
      const phrases = ['سبحان الله', 'الحمد لله', 'الله أكبر', 'لا إله إلا الله', 'أستغفر الله العظيم', 'اللهم صلّ على محمد'];
      carPhrCycle.onclick = (e) => {
        e.stopPropagation();
        const curIdx = phrases.indexOf(state.tasbih.phrase);
        state.tasbih.phrase = phrases[(curIdx + 1) % phrases.length];
        saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
        renderTasbihUI();
        window.v91SyncProModes();
      };
    }

    // Desk / Zen Mode Volume, Mute, Pomodoro, Ambient Grid & Quote Refresh
    const zenVol = document.getElementById('zenVolumeSlider');
    if (zenVol) zenVol.oninput = (e) => { applyVolume(Number(e.target.value), false); window.v91SyncProModes(); };
    const zenMute = document.getElementById('zenMuteBtn');
    if (zenMute) zenMute.onclick = () => { muteBtn.click(); window.v91SyncProModes(); };

    document.querySelectorAll('#zenPomoPresets [data-pmin]').forEach(btn => {
      btn.onclick = () => {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.totalSec = Number(btn.dataset.pmin) * 60;
        pomo.remSec = pomo.totalSec;
        document.querySelectorAll('#zenPomoPresets [data-pmin]').forEach(b => b.classList.remove('btn-primary'));
        btn.classList.add('btn-primary');
        renderPomoUI();
      };
    });
    const pomoStart = document.getElementById('zenPomoStartBtn');
    if (pomoStart) pomoStart.onclick = togglePomo;
    const pomoReset = document.getElementById('zenPomoResetBtn');
    if (pomoReset) {
      pomoReset.onclick = () => {
        clearInterval(pomo.timerId);
        pomo.running = false;
        pomo.remSec = pomo.totalSec;
        renderPomoUI();
      };
    }

    document.querySelectorAll('#zenAmbGrid [data-zamb]').forEach(btn => {
      btn.onclick = () => {
        if (typeof startAmbientSound === 'function') startAmbientSound(btn.dataset.zamb);
        window.v91SyncProModes();
      };
    });

    const zenRefreshQ = document.getElementById('zenRefreshQuoteBtn');
    if (zenRefreshQ) zenRefreshQ.onclick = refreshZenQuote;

    renderPomoUI();
    refreshZenQuote();
    window.v91SyncProModes();
    window.v95UpdateCockpitClocks = updateCockpitClocks;
    updateCockpitClocks();
    setInterval(updateCockpitClocks, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(bindV91ProEvents, 120), { once: true });
  } else {
    setTimeout(bindV91ProEvents, 120);
  }
})();
;

/* ===== MODULE: v92-tools.js ===== */
// يونس راديو v9.2 — صوت السبحة الفوري (خرز خشبي / كريستال)، المفكرة الشيك، التقويم الهجري والميلادي، شريط إيقاف الأذان، وحارس استقرار البث

(function initV92Suite() {
  // ==================== 0. Zero-Latency Offline Web Audio Tasbih Sound Engine ====================
  let tasbihAudioCtx = null;
  function getTasbihCtx() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!tasbihAudioCtx) tasbihAudioCtx = new AC();
    if (tasbihAudioCtx.state === 'suspended') {
      try { tasbihAudioCtx.resume(); } catch {}
    }
    return tasbihAudioCtx;
  }

  window.v92PlayTasbihSound = function v92PlayTasbihSound(isMilestone = false) {
    const mode = (state.tasbih && state.tasbih.soundMode) ? state.tasbih.soundMode : 'wood';
    if (mode === 'off') return;
    const ctx = getTasbihCtx();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      if (isMilestone) {
        // Uplifting gentle two-note harmonic chime upon completing target (33 / 100)
        [523.25, 659.25, 783.99].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.085);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.085);
          gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.085 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.085 + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.085);
          osc.stop(now + idx * 0.085 + 0.36);
        });
        return;
      }

      if (mode === 'crystal') {
        // Soft crystal bell tick
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1180, now);
        osc.frequency.exponentialRampToValueAtTime(760, now + 0.065);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.16, now + 0.006);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
      } else {
        // Realistic wooden prayer bead click ("wood" default): short resonant body + crisp attack
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(640, now);
        osc.frequency.exponentialRampToValueAtTime(210, now + 0.045);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.24, now + 0.004);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.06);

        // Subtle crisp bead-knock overtone
        const osc2 = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(1520, now);
        osc2.frequency.exponentialRampToValueAtTime(620, now + 0.022);
        g2.gain.setValueAtTime(0.11, now);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.026);
        osc2.connect(g2);
        g2.connect(ctx.destination);
        osc2.start(now);
        osc2.stop(now + 0.03);
      }
    } catch {}
  };

  function syncTasbihSoundButtons() {
    const mode = (state.tasbih && state.tasbih.soundMode) ? state.tasbih.soundMode : 'wood';
    document.querySelectorAll('#tasbihSoundRow [data-tsound]').forEach(btn => {
      btn.classList.toggle('btn-primary', btn.dataset.tsound === mode);
    });
  }

  // ==================== 1. Sleek Mini Notebook State & Offline Hijri/Gregorian Engine ====================
  const NOTES_KEY = 'younis_v92_notes';
  const TAG_META = {
    benefit: { label: '💡 فائدة', cls: 'tag-benefit' },
    task: { label: '✅ مهمة', cls: 'tag-task' },
    thought: { label: '🌿 خاطرة', cls: 'tag-thought' },
    reminder: { label: '📌 تذكير', cls: 'tag-reminder' }
  };

  let notes = loadJSON(NOTES_KEY, [
    {
      id: 'n-welcome-1',
      title: 'أهلاً بك في مفكرتك اليومية ✨',
      body: 'دوّن هنا فوائدك من القرآن والسنة، مهامك اليومية، أو خواطرك السريعة — ويمكنك ربط أي ملاحظة بتاريخ في التقويم.',
      tag: 'benefit',
      pinned: true,
      done: false,
      dateKey: '',
      createdAt: Date.now()
    }
  ]);

  let noteFilterTag = 'ALL';
  let noteSearch = '';
  let calYear = new Date().getFullYear();
  let calMonth = new Date().getMonth();
  let calSelectedISO = todayKey();

  function saveNotes() { saveJSON(NOTES_KEY, notes); }

  function getHijriParts(dateObj) {
    try {
      const fmtEn = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { day: 'numeric', month: 'numeric', year: 'numeric' });
      const parts = fmtEn.formatToParts(dateObj);
      const day = Number(parts.find(p => p.type === 'day')?.value || 1);
      const month = Number(parts.find(p => p.type === 'month')?.value || 1);
      const year = Number(parts.find(p => p.type === 'year')?.value || 1448);
      const monthName = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { month: 'long' }).format(dateObj);
      const fullAr = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dateObj);
      return { day, month, year, monthName, fullAr };
    } catch {
      return { day: dateObj.getDate(), month: 1, year: 1448, monthName: 'هجري', fullAr: '' };
    }
  }

  function getGregorianAr(dateObj) {
    try {
      return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(dateObj);
    } catch { return dateObj.toLocaleDateString(); }
  }

  function getIslamicOccasion(hMonth, hDay) {
    if (hMonth === 1 && hDay === 1) return '🌙 رأس السنة الهجرية';
    if (hMonth === 1 && hDay === 10) return '✨ يوم عاشوراء';
    if (hMonth === 9 && hDay === 1) return '🌙 غرة شهر رمضان المبارك';
    if (hMonth === 9 && hDay >= 21 && hDay % 2 === 1) return '✨ ليالي العشر الأواخر (تحرّي ليلة القدر)';
    if (hMonth === 10 && hDay === 1) return '🎉 عيد الفطر المبارك';
    if (hMonth === 12 && hDay === 9) return '🕋 يوم عرفة المبارك';
    if (hMonth === 12 && hDay === 10) return '🎉 عيد الأضحى المبارك';
    if (hDay === 13 || hDay === 14 || hDay === 15) return '🌕 من الأيام البيض (يُستحب صيامها)';
    return '';
  }

  function dateToISO(d) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  // ==================== 2. Sleek Mini Notebook Modal ====================
  window.v92OpenNotebook = function v92OpenNotebook(prefillDateISO = '') {
    const m = document.getElementById('v92NotebookModal');
    if (!m) return;
    m.classList.add('open');
    const dtInp = document.getElementById('v92NoteDateInp');
    if (dtInp && prefillDateISO) dtInp.value = prefillDateISO;
    renderNotebookList();
  };

  function renderNotebookList() {
    const wrap = document.getElementById('v92NotesListWrap');
    const countEl = document.getElementById('v92NotesCount');
    if (!wrap) return;
    const qn = normalizeArabic(noteSearch);
    const sorted = [...notes].sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.createdAt - a.createdAt));
    const filtered = sorted.filter(n => {
      if (noteFilterTag !== 'ALL' && n.tag !== noteFilterTag) return false;
      if (qn && !normalizeArabic((n.title || '') + ' ' + (n.body || '')).includes(qn)) return false;
      return true;
    });
    if (countEl) countEl.textContent = `${notes.length} ملاحظة`;

    if (!filtered.length) {
      wrap.innerHTML = '<div class="empty-state" style="padding:22px;">لا توجد ملاحظات مطابقة — اكتب أول خاطرة أو مهمة بالأعلى ✨</div>';
      return;
    }

    wrap.innerHTML = `<div class="v92-notes-grid">${filtered.map(n => {
      const tm = TAG_META[n.tag] || TAG_META.benefit;
      return `
        <div class="v92-note-card ${tm.cls} ${n.pinned ? 'is-pinned' : ''} ${n.done ? 'is-done' : ''}">
          <div class="v92-note-head">
            <span class="pill" style="font-size:11px;">${tm.label}</span>
            <div style="display:flex; gap:4px;">
              <button type="button" class="btn btn-sm v92-n-pin" data-nid="${n.id}" title="تثبيت بالأعلى">${n.pinned ? '📌' : '📍'}</button>
              <button type="button" class="btn btn-sm v92-n-done" data-nid="${n.id}" title="إنجاز">${n.done ? '↩️' : '✓'}</button>
              <button type="button" class="btn btn-sm v92-n-copy" data-nid="${n.id}" title="نسخ">📋</button>
              <button type="button" class="btn btn-sm btn-danger v92-n-del" data-nid="${n.id}" title="حذف">✕</button>
            </div>
          </div>
          ${n.title ? `<div class="v92-note-title">${escapeHtml(n.title)}</div>` : ''}
          <div class="v92-note-body">${escapeHtml(n.body)}</div>
          <div class="v92-note-foot">
            <span>${n.dateKey ? '📅 ' + n.dateKey : new Date(n.createdAt).toLocaleDateString('ar-EG')}</span>
            <button type="button" class="btn btn-sm v92-n-share" data-nid="${n.id}" style="padding:2px 8px; font-size:11px;">📤 مشاركة</button>
          </div>
        </div>
      `;
    }).join('')}</div>`;

    wrap.querySelectorAll('.v92-n-pin').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it) { it.pinned = !it.pinned; saveNotes(); renderNotebookList(); }
    });
    wrap.querySelectorAll('.v92-n-done').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it) { it.done = !it.done; saveNotes(); renderNotebookList(); }
    });
    wrap.querySelectorAll('.v92-n-copy').forEach(b => b.onclick = async () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (!it) return;
      try { await navigator.clipboard.writeText((it.title ? it.title + '\n' : '') + it.body); } catch {}
      showToast('تم نسخ الملاحظة 📋');
    });
    wrap.querySelectorAll('.v92-n-del').forEach(b => b.onclick = () => {
      notes = notes.filter(x => x.id !== b.dataset.nid);
      saveNotes();
      renderNotebookList();
      if (document.getElementById('v92CalendarModal')?.classList.contains('open')) renderDualCalendar();
    });
    wrap.querySelectorAll('.v92-n-share').forEach(b => b.onclick = () => {
      const it = notes.find(x => x.id === b.dataset.nid);
      if (it && window.v8OpenShareSheet) {
        window.v8OpenShareSheet({
          header: `📝 ${it.title || 'فائدة من مفكرتي'}`,
          body: it.body,
          footer: 'مفكرة يونس راديو ✨',
          plainText: `${it.title ? it.title + '\n' : ''}${it.body}\n— يونس راديو`,
          filename: `note-${it.id}.png`
        });
      }
    });
  }

  // ==================== 3. Dual Hijri & Gregorian Calendar Modal ====================
  window.v92OpenCalendar = function v92OpenCalendar() {
    const m = document.getElementById('v92CalendarModal');
    if (!m) return;
    m.classList.add('open');
    renderDualCalendar();
  };

  function renderDualCalendar() {
    const body = document.getElementById('v92CalendarBody');
    if (!body) return;
    const firstDay = new Date(calYear, calMonth, 1);
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const lastDay = new Date(calYear, calMonth, daysInMonth);
    const hStart = getHijriParts(firstDay);
    const hEnd = getHijriParts(lastDay);
    const gMonthTitle = new Intl.DateTimeFormat('ar-EG', { month: 'long', year: 'numeric' }).format(firstDay);
    const hMonthRange = hStart.monthName === hEnd.monthName
      ? `${hStart.monthName} ${hStart.year} هـ`
      : `${hStart.monthName} – ${hEnd.monthName} ${hEnd.year} هـ`;

    const startOffset = (firstDay.getDay() + 1) % 7;
    const todayISO = todayKey();
    const notedDates = new Set(notes.filter(n => n.dateKey).map(n => n.dateKey));

    let cellsHtml = '';
    for (let i = 0; i < startOffset; i++) cellsHtml += '<div class="v92-cal-cell is-empty"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const dt = new Date(calYear, calMonth, d);
      const iso = dateToISO(dt);
      const hp = getHijriParts(dt);
      const dow = dt.getDay();
      const isWhite = (hp.day === 13 || hp.day === 14 || hp.day === 15);
      const isSunnahFast = (dow === 1 || dow === 4);
      const hasNote = notedDates.has(iso);
      const cls = [
        'v92-cal-cell',
        iso === todayISO ? 'is-today' : '',
        iso === calSelectedISO ? 'is-selected' : '',
        isWhite && iso !== todayISO ? 'is-white-day' : ''
      ].filter(Boolean).join(' ');

      cellsHtml += `
        <button type="button" class="${cls}" data-ciso="${iso}">
          <span class="v92-cal-h">${hp.day}</span>
          <span class="v92-cal-g">${d}</span>
          <span class="v92-cal-dots">
            ${isWhite ? '<span class="v92-cal-dot white" title="الأيام البيض"></span>' : ''}
            ${isSunnahFast ? '<span class="v92-cal-dot sunnah" title="صيام سنة"></span>' : ''}
            ${hasNote ? '<span class="v92-cal-dot note" title="ملاحظة محفوظة"></span>' : ''}
          </span>
        </button>
      `;
    }

    const selParts = calSelectedISO.split('-').map(Number);
    const selDate = new Date(selParts[0], selParts[1] - 1, selParts[2]);
    const selH = getHijriParts(selDate);
    const selG = getGregorianAr(selDate);
    const occasion = getIslamicOccasion(selH.month, selH.day);
    const selDow = selDate.getDay();
    const fastHint = (selDow === 1 || selDow === 4) ? '🌙 يُستحب صيام هذا اليوم (الإثنين / الخميس)' : '';
    const dayNotes = notes.filter(n => n.dateKey === calSelectedISO);

    body.innerHTML = `
      <div class="v92-cal-header">
        <div>
          <div class="v92-cal-month-title">📅 ${escapeHtml(hMonthRange)}</div>
          <div class="v92-cal-month-sub">${escapeHtml(gMonthTitle)}</div>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" id="v92CalPrev">⏮ السابق</button>
          <button type="button" class="btn btn-sm btn-primary" id="v92CalToday">اليوم</button>
          <button type="button" class="btn btn-sm" id="v92CalNext">التالي ⏭</button>
        </div>
      </div>

      <div class="v92-cal-weekdays">
        ${['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map(w => `<div class="v92-cal-wday">${w}</div>`).join('')}
      </div>
      <div class="v92-cal-grid">${cellsHtml}</div>

      <div style="display:flex; gap:12px; flex-wrap:wrap; font-size:11.5px; color:var(--text-secondary); justify-content:center;">
        <span><span class="v92-cal-dot white" style="display:inline-block; vertical-align:middle;"></span> الأيام البيض (13-14-15 هـ)</span>
        <span><span class="v92-cal-dot sunnah" style="display:inline-block; vertical-align:middle;"></span> صيام الإثنين/الخميس</span>
        <span><span class="v92-cal-dot note" style="display:inline-block; vertical-align:middle;"></span> ملاحظة في المفكرة</span>
      </div>

      <div class="v92-cal-detail-card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <div>
            <div style="font-size:15px; font-weight:800; color:var(--accent);">${escapeHtml(selH.fullAr)}</div>
            <div style="font-size:12.5px; color:var(--text-secondary); margin-top:2px;">الموافق ميلادياً: ${escapeHtml(selG)}</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="v92CalAddNoteBtn">📝 أضف ملاحظة لهذا اليوم</button>
        </div>
        ${occasion ? `<div class="pill" style="color:var(--gold); border-color:rgba(245,158,11,0.45); width:fit-content;">${occasion}</div>` : ''}
        ${fastHint ? `<div style="font-size:12px; color:var(--accent); font-weight:700;">${fastHint}</div>` : ''}
        ${dayNotes.length ? `
          <div style="display:flex; flex-direction:column; gap:5px; margin-top:4px;">
            <strong style="font-size:12px; color:var(--text-secondary);">ملاحظات هذا اليوم (${dayNotes.length}):</strong>
            ${dayNotes.map(dn => `<div style="font-size:12.5px; padding:6px 10px; border-radius:10px; background:var(--bg-card); border:1px solid var(--border);">• <strong>${escapeHtml(dn.title || '')}</strong> ${escapeHtml(dn.body)}</div>`).join('')}
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('v92CalPrev').onclick = () => {
      calMonth--; if (calMonth < 0) { calMonth = 11; calYear--; }
      renderDualCalendar();
    };
    document.getElementById('v92CalNext').onclick = () => {
      calMonth++; if (calMonth > 11) { calMonth = 0; calYear++; }
      renderDualCalendar();
    };
    document.getElementById('v92CalToday').onclick = () => {
      const now = new Date();
      calYear = now.getFullYear(); calMonth = now.getMonth(); calSelectedISO = todayKey();
      renderDualCalendar();
    };
    document.getElementById('v92CalAddNoteBtn').onclick = () => {
      document.getElementById('v92CalendarModal').classList.remove('open');
      window.v92OpenNotebook(calSelectedISO);
    };
    body.querySelectorAll('[data-ciso]').forEach(btn => {
      btn.onclick = () => { calSelectedISO = btn.dataset.ciso; renderDualCalendar(); };
    });
  }

  // ==================== 4. Stop-Adhan Floating Bar + Post-Adhan Dua + Instant Resume ====================
  let adhanDuaHideTimer = null;

  window.v92ShowAdhanBar = function v92ShowAdhanBar(prayerName, mode = 'playing') {
    const bar = document.getElementById('v92AdhanBar');
    const titleEl = document.getElementById('v92AdhanTitle');
    const stopBtn = document.getElementById('v92StopAdhanBtn');
    const resumeBtn = document.getElementById('v92ResumeNowBtn');
    const duaEl = document.getElementById('v92AdhanDuaBox');
    if (!bar) return;
    clearTimeout(adhanDuaHideTimer);

    if (mode === 'playing') {
      if (titleEl) titleEl.textContent = `🕌 يرفع الآن أذان ${prayerName || 'الصلاة'}`;
      if (stopBtn) stopBtn.style.display = 'inline-flex';
      if (resumeBtn) resumeBtn.style.display = state.pausedForPrayer ? 'inline-flex' : 'none';
      if (duaEl) duaEl.style.display = 'none';
      bar.classList.add('open');
    } else if (mode === 'dua') {
      if (titleEl) titleEl.textContent = '🤲 دعاء ما بعد الأذان';
      if (stopBtn) stopBtn.style.display = 'none';
      if (resumeBtn) resumeBtn.style.display = (state.pausedForPrayer && !state.isPlaying) ? 'inline-flex' : 'none';
      if (duaEl) duaEl.style.display = 'block';
      bar.classList.add('open');
      adhanDuaHideTimer = setTimeout(() => bar.classList.remove('open'), 18000);
    } else {
      bar.classList.remove('open');
    }
  };

  window.v92StopAdhanNow = function v92StopAdhanNow(showDuaCard = false) {
    if (typeof adhanAudio !== 'undefined' && adhanAudio) {
      try { adhanAudio.pause(); adhanAudio.currentTime = 0; } catch {}
    }
    if (showDuaCard) {
      window.v92ShowAdhanBar('', 'dua');
      if (state.pausedForPrayer && state.prayerCfg && String(state.prayerCfg.resumeAfterMin) === 'after_adhan') {
        state.pausedForPrayer = false;
        setTimeout(() => {
          if (state.currentStation && !state.isPlaying && typeof window.v92FreshRecoverPlayback === 'function') {
            window.v92FreshRecoverPlayback('تم استئناف البث تلقائياً بعد انتهاء الأذان 🔊');
          }
        }, 900);
      }
    } else {
      window.v92ShowAdhanBar('', 'hide');
    }
  };

  // ==================== 5. Rock-Solid Fresh Stream Recovery & 7-Second Auto-Heal Watchdog ====================
  let lastProgressTs = Date.now();
  let lastAudioTime = 0;
  let lastHealTs = 0;
  let webHiddenWhilePlaying = false;

  window.v92FreshRecoverPlayback = function v92FreshRecoverPlayback(toastMsg = '') {
    if (!state.currentStation) return;
    if (state.currentSurah) {
      const { station, surahNum } = state.currentSurah;
      const savedPos = (typeof audio !== 'undefined' && audio.currentTime > 2) ? audio.currentTime : 0;
      if (savedPos > 0) {
        state.surahPositions[`${station.id}:${surahNum}`] = savedPos;
        saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
      }
      playSurah(station, surahNum);
    } else {
      playStation(state.currentStation);
    }
    lastProgressTs = Date.now();
    if (toastMsg) showToast(toastMsg);
  };

  function startPlaybackWatchdog() {
    if (typeof audio === 'undefined' || !audio) return;

    audio.addEventListener('timeupdate', () => {
      if (audio.currentTime !== lastAudioTime) {
        lastAudioTime = audio.currentTime;
        lastProgressTs = Date.now();
      }
    });
    audio.addEventListener('playing', () => { lastProgressTs = Date.now(); });

    document.addEventListener('visibilitychange', () => {
      if (window.v10NativeActive) {
        // v11.2 FIX: ExoPlayer runs natively in ForegroundService! Never interrupt or restart Surah/Radio on screen lock or app switch!
        webHiddenWhilePlaying = false;
        return;
      }
      if (document.hidden) {
        webHiddenWhilePlaying = !!state.isPlaying;
      } else if (webHiddenWhilePlaying && state.currentStation && !state.userPausedManually) {
        webHiddenWhilePlaying = false;
        setTimeout(() => {
          if (window.v10NativeActive) return;
          if (audio.paused || audio.readyState < 2) {
            window.v92FreshRecoverPlayback('🔄 تم إعادة ربط البث تلقائياً بدون تقطيع');
          }
        }, 900);
      }
    });

    window.addEventListener('online', () => {
      if (window.v10NativeActive) return;
      if (state.isPlaying && state.currentStation && !state.userPausedManually) {
        setTimeout(() => window.v92FreshRecoverPlayback('🌐 عاد الاتصال — تم تنشيط البث تلقائياً'), 1000);
      }
    });

    setInterval(() => {
      if (window.v10NativeActive) return;
      if (!state.isPlaying || state.userPausedManually || !state.currentStation || state.currentSurah) return;
      if (navigator.onLine === false) return;
      const now = Date.now();
      const stalledForMs = now - lastProgressTs;
      if (stalledForMs > 8000 && (now - lastHealTs) > 15000 && (audio.readyState < 3 || audio.paused)) {
        lastHealTs = now;
        lastProgressTs = now;
        window.v92FreshRecoverPlayback('🔄 تم تنشيط البث تلقائياً بعد تغيّر الشبكة');
      }
    }, 3000);
  }

  // ==================== 6. Wire Tasbih Sound, Notebook, Calendar, Adhan Bar & Watchdog ====================
  function wireV92Events() {
    if (state.tasbih && !state.tasbih.soundMode) {
      state.tasbih.soundMode = 'wood';
      saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
    }
    syncTasbihSoundButtons();
    document.querySelectorAll('#tasbihSoundRow [data-tsound]').forEach(btn => {
      btn.onclick = () => {
        state.tasbih.soundMode = btn.dataset.tsound;
        saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
        syncTasbihSoundButtons();
        if (btn.dataset.tsound !== 'off') window.v92PlayTasbihSound(false);
        showToast(btn.dataset.tsound === 'off' ? '🔇 تم كتم صوت السبحة' : `🔊 تم اختيار صوت السبحة: ${btn.textContent.trim()}`);
      };
    });

    const saveNoteBtn = document.getElementById('v92AddNoteBtn');
    if (saveNoteBtn) {
      saveNoteBtn.onclick = () => {
        const title = (document.getElementById('v92NoteTitleInp').value || '').trim();
        const body = (document.getElementById('v92NoteBodyInp').value || '').trim();
        const tag = document.getElementById('v92NoteTagSel').value || 'benefit';
        const dateKey = (document.getElementById('v92NoteDateInp').value || '').trim();
        if (!body && !title) { showToast('اكتب عنواناً أو نصاً للملاحظة أولاً'); return; }
        notes.unshift({
          id: 'n-' + Date.now(), title, body: body || title, tag,
          pinned: false, done: false, dateKey, createdAt: Date.now()
        });
        saveNotes();
        document.getElementById('v92NoteTitleInp').value = '';
        document.getElementById('v92NoteBodyInp').value = '';
        document.getElementById('v92NoteDateInp').value = '';
        renderNotebookList();
        showToast('📝 تم حفظ الملاحظة في المفكرة بنجاح');
      };
    }

    const nSearch = document.getElementById('v92NoteSearchInp');
    if (nSearch) nSearch.oninput = (e) => { noteSearch = e.target.value; renderNotebookList(); };
    document.querySelectorAll('#v92NoteTagChips [data-ntag]').forEach(btn => {
      btn.onclick = () => {
        noteFilterTag = btn.dataset.ntag;
        document.querySelectorAll('#v92NoteTagChips [data-ntag]').forEach(b => b.classList.toggle('active', b === btn));
        renderNotebookList();
      };
    });

    const openNbSide = document.getElementById('openNotebookBtn');
    if (openNbSide) openNbSide.onclick = () => { setMenuOpen(false); window.v92OpenNotebook(); };
    const openCalSide = document.getElementById('openCalendarBtn');
    if (openCalSide) openCalSide.onclick = () => { setMenuOpen(false); window.v92OpenCalendar(); };

    const stopAdhanBtn = document.getElementById('v92StopAdhanBtn');
    if (stopAdhanBtn) stopAdhanBtn.onclick = () => {
      window.v92StopAdhanNow(true);
      showToast('تم إيقاف صوت الأذان');
    };
    const closeAdhanBtn = document.getElementById('v92CloseAdhanBarBtn');
    if (closeAdhanBtn) closeAdhanBtn.onclick = () => window.v92ShowAdhanBar('', 'hide');
    const resumeNowBtn = document.getElementById('v92ResumeNowBtn');
    if (resumeNowBtn) resumeNowBtn.onclick = () => {
      clearTimeout(state.prayerResumeTimerId);
      state.pausedForPrayer = false;
      window.v92StopAdhanNow(false);
      window.v92FreshRecoverPlayback('▶ تم استئناف تشغيل البث الآن');
    };

    if (typeof adhanAudio !== 'undefined' && adhanAudio) {
      adhanAudio.addEventListener('ended', () => window.v92StopAdhanNow(true));
    }

    startPlaybackWatchdog();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(wireV92Events, 130), { once: true });
  } else {
    setTimeout(wireV92Events, 130);
  }
})();
;

/* ===== MODULE: v8-upgrade.js ===== */
// يونس راديو v8.0 — الواجهة الرئيسية البسيطة والهادئة + التاريخ الهجري والميلادي + المشاركة المباشرة للتطبيقات + شريط المواقيت النحيف + ربط إشعار الصلاة الدائم لأندرويد

(function initV8CalmAndDirectShare() {
  const CITY_AR_MAP = {
    'Abha|Saudi Arabia|4': 'أبها',
    'Khamis Mushait|Saudi Arabia|4': 'خميس مشيط',
    'Riyadh|Saudi Arabia|4': 'الرياض',
    'Jeddah|Saudi Arabia|4': 'جدة',
    'Makkah|Saudi Arabia|4': 'مكة المكرمة',
    'Madinah|Saudi Arabia|4': 'المدينة المنورة',
    'Dammam|Saudi Arabia|4': 'الدمام',
    'Cairo|Egypt|5': 'القاهرة',
    'Alexandria|Egypt|5': 'الإسكندرية',
    'Mansoura|Egypt|5': 'المنصورة',
    'Tanta|Egypt|5': 'طنطا',
    'Asyut|Egypt|5': 'أسيوط',
    'GPS': 'موقعي GPS'
  };

  let activeSharePayload = null;
  let lastAndroidPrayerPushMs = 0;
  let lastAndroidPrayerSig = '';

  // ==================== 1. City & Dual Date Helpers (Hijri + Gregorian) ====================
  window.v8GetActiveCityName = function v8GetActiveCityName() {
    const val = (state && state.prayerCfg && state.prayerCfg.cityVal) || 'Abha|Saudi Arabia|4';
    if (CITY_AR_MAP[val]) return CITY_AR_MAP[val];
    const sel = document.getElementById('citySelect');
    if (sel && sel.selectedOptions && sel.selectedOptions[0]) {
      return sel.selectedOptions[0].textContent.replace('📍', '').trim();
    }
    return 'أبها';
  };

  function getDualDateStrings() {
    const now = new Date();
    let weekday = '';
    let greg = '';
    try {
      weekday = new Intl.DateTimeFormat('ar-EG', { weekday: 'long' }).format(now);
      greg = new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(now) + ' م';
    } catch {
      greg = now.toLocaleDateString('ar');
    }
    let hijri = document.getElementById('prayerDateText')?.textContent?.trim() || '';
    if (!hijri) {
      try {
        hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(now) + ' هـ';
      } catch {
        hijri = '';
      }
    }
    return { weekday, hijri, greg };
  }

  function syncCityPills() {
    const city = window.v8GetActiveCityName();
    const topEl = document.getElementById('v8TopCityName');
    const slimEl = document.getElementById('v8SlimCityTag');
    if (topEl) topEl.textContent = city;
    if (slimEl) slimEl.textContent = '📍 ' + city;
  }

  // ==================== 2. Smart On-Demand Mini Player ====================
  window.v8ShowMiniPlayer = function v8ShowMiniPlayer(visible) {
    document.body.classList.toggle('v8-player-hidden', !visible);
  };

  // Start hidden on calm Home screen if nothing is actively playing
  window.v8ShowMiniPlayer(!!state.isPlaying);
  if (typeof audio !== 'undefined' && audio) {
    audio.addEventListener('playing', () => {
      window.v8ShowMiniPlayer(true);
      const qBtn = document.getElementById('v8QuickPlayRadioBtn');
      if (qBtn) qBtn.textContent = '⏸';
    });
    audio.addEventListener('pause', () => {
      const qBtn = document.getElementById('v8QuickPlayRadioBtn');
      if (qBtn) qBtn.textContent = '▶';
    });
  }

  const dismissBtn = document.getElementById('v8DismissPlayerBtn');
  if (dismissBtn) {
    dismissBtn.onclick = (e) => {
      e.stopPropagation();
      if (state.isPlaying) pauseAudio('متوقف مؤقتاً', false);
      window.v8ShowMiniPlayer(false);
    };
  }

  // ==================== 3. Calm & Joyful Home Screen Renderer ====================
  window.v8RenderHomeView = function v8RenderHomeView() {
    const panel = document.getElementById('homePanel');
    if (!panel) return;
    syncCityPills();

    const { weekday, hijri, greg } = getDualDateStrings();
    const lastMushaf = (typeof window.v8GetLastMushafInfo === 'function')
      ? window.v8GetLastMushafInfo()
      : { num: 1, name: 'الفاتحة' };
    const lastStationName = state.currentStation ? state.currentStation.name : 'إذاعة القرآن الكريم';
    const gem = (typeof window.v8GetDailyGem === 'function')
      ? window.v8GetDailyGem()
      : {
          tag: '📜 حديث شريف',
          text: 'اتق الله حيثما كنت، وأتبع السيئة الحسنة تمحها، وخالق الناس بخلق حسن.',
          src: 'أبو ذر ومعاذ رضي الله عنهما',
          header: '📜 الأربعون النووية • #18',
          footer: 'يونس راديو'
        };

    const np = state.nextPrayerInfo || null;
    const nextName = np ? np.arName : '...';
    const nextCd = np ? np.countdown : '--:--:--';
    const nextT12 = np ? np.nextTime12 : '';
    const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
    const timings = state.prayerTimings || null;
    const tasbihTotal = (state.tasbih && state.tasbih.todayTotal) || 0;

    panel.innerHTML = `
      <div class="v8-home-grid">
        <div class="v8-home-col">
          <!-- Hero Prayer & Dual-Date Card -->
          <div class="v8-hero-prayer">
            <div class="v8-hero-brand-row">
              <img src="./icons/icon-192.png" alt="يونس راديو" />
              <span class="v9-calligraphy-title" style="font-size:22px !important;">يونس راديو</span>
            </div>
            <div class="v8-hero-dates-line">
              <span>${escapeHtml(weekday)}</span>
              ${hijri ? `<span class="v8-hero-dates-sep">•</span><span>${escapeHtml(hijri)}</span>` : ''}
              <span class="v8-hero-dates-sep">|</span>
              <span>${escapeHtml(greg)}</span>
            </div>

            <div class="v8-hero-next-label">
              الصلاة القادمة: <strong id="v8HomeNextName">${escapeHtml(nextName)}</strong>
              <span id="v8HomeNextTime" style="font-size:12.5px; color:var(--text-muted); margin-right:5px;">${nextT12 ? '(' + escapeHtml(nextT12) + ')' : ''}</span>
            </div>

            <div class="v8-hero-countdown" id="v8HomeCountdown">${escapeHtml(nextCd)}</div>

            <div class="v8-hero-five-row" id="v8HomeFiveRow">
              ${keys.map(k => {
                const isUp = np && np.key === k;
                const tStr = timings ? format12Hour(timings[k]) : '--:--';
                return `
                  <div class="v8-five-cell ${isUp ? 'upcoming' : ''}">
                    <span class="fn">${PRAYER_AR[k]}</span>
                    <span class="ft">${tStr}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Daily Gem ("نفحة اليوم") with Direct Share -->
          <div class="v8-gem-card">
            <div class="v8-gem-head">
              <span class="v8-gem-badge">✨ نفحة اليوم • ${escapeHtml(gem.tag)}</span>
            </div>
            <div class="v8-gem-text">«${escapeHtml(gem.text)}»</div>
            <div class="v8-gem-foot">
              <span class="v8-gem-src">${escapeHtml(gem.src)}</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-sm" id="v8GemCopyBtn">📋 نسخ</button>
                <button type="button" class="btn btn-sm btn-primary" id="v8GemShareBtn">📤 مشاركة</button>
              </div>
            </div>
          </div>
        </div>

        <div class="v8-home-col">
          <!-- 4 Spacious 2x2 Main Gateways (v9.0 Theme-Adaptive Vector Icons) -->
          <div class="v8-gateways-grid">
            <div class="v8-gate-card gate-mushaf" id="v8GateMushaf" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('mushaf', 24) : '📖'}</div>
                <span class="pill">604 صفحة</span>
              </div>
              <div class="v8-gate-title">المصحف الشريف</div>
              <div class="v8-gate-sub">أكمل من ص ${lastMushaf.page || 1} • سورة ${escapeHtml(lastMushaf.name)}</div>
            </div>

            <div class="v8-gate-card gate-radio" id="v8GateRadio" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('radio', 24) : '📻'}</div>
                <button type="button" class="v8-gate-quick-play" id="v8QuickPlayRadioBtn" title="تشغيل أو إيقاف فوري">${state.isPlaying ? '⏸' : '▶'}</button>
              </div>
              <div class="v8-gate-title">الراديو والقرّاء</div>
              <div class="v8-gate-sub">${escapeHtml(lastStationName)}</div>
            </div>

            <div class="v8-gate-card gate-live" id="v8GateLiveTv" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('livetv', 24) : '🕋'}</div>
                <span class="pill">7 قنوات</span>
              </div>
              <div class="v8-gate-title">البث المباشر</div>
              <div class="v8-gate-sub">الحرمين، المجد، زاد، الرسالة</div>
            </div>

            <div class="v8-gate-card gate-worship" id="v8GateWorship" role="button" tabindex="0">
              <div class="v8-gate-top">
                <div class="v8-gate-icon">${window.v9SvgIcon ? window.v9SvgIcon('worship', 24) : '🕌'}</div>
                <span class="pill">مكتبة شاملة</span>
              </div>
              <div class="v8-gate-title">العبادة والمكتبة</div>
              <div class="v8-gate-sub">الأذكار، كلام السلف، السنة، الصيام</div>
            </div>
          </div>

          <!-- Calm Quick Shortcuts Row (v9.0 Theme-Adaptive Vector Icons) -->
          <div class="v8-calm-pills-row">
            <button type="button" class="v8-calm-pill" id="v8PillTasbih">${window.v9SvgIcon ? window.v9SvgIcon('tasbih', 16) : '📿'} <span>السبحة ${tasbihTotal > 0 ? '(' + tasbihTotal + ')' : ''}</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillAzkar">${window.v9SvgIcon ? window.v9SvgIcon('azkar', 16) : '🤲'} <span>الأذكار</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillMyDay">${window.v9SvgIcon ? window.v9SvgIcon('myday', 16) : '🌙'} <span>يومي الإيماني</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillQibla">${window.v9SvgIcon ? window.v9SvgIcon('qibla', 16) : '🧭'} <span>القبلة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillLibrary">${window.v9SvgIcon ? window.v9SvgIcon('library', 16) : '📜'} <span>المكتبة الشاملة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillNotebook">📝 <span>المفكرة</span></button>
            <button type="button" class="v8-calm-pill" id="v8PillCalendar">📅 <span>التقويم</span></button>
          </div>
        </div>
      </div>
    `;

    // Bind Home Gateway Clicks
    document.getElementById('v8GateMushaf').onclick = () => {
      if (window.v8OpenLastMushaf) window.v8OpenLastMushaf();
      else switchCategory('MUSHAF');
    };
    document.getElementById('v8GateRadio').onclick = () => switchCategory('ALL');
    document.getElementById('v8QuickPlayRadioBtn').onclick = (e) => {
      e.stopPropagation();
      if (state.currentStation) {
        togglePlayPause();
      } else {
        const defSt = findStationById('cairo') || getAllLocalStations()[0];
        if (defSt) playStation(defSt);
      }
      window.v8ShowMiniPlayer(true);
      const btn = document.getElementById('v8QuickPlayRadioBtn');
      if (btn) btn.textContent = state.isPlaying ? '⏸' : '▶';
    };
    document.getElementById('v8GateLiveTv').onclick = () => {
      if (window.v8OpenLiveTvHub) window.v8OpenLiveTvHub();
      else switchCategory('WORSHIP');
    };
    document.getElementById('v8GateWorship').onclick = () => switchCategory('WORSHIP');

    document.getElementById('v8PillTasbih').onclick = () => document.getElementById('openTasbihBtn').click();
    document.getElementById('v8PillAzkar').onclick = () => document.getElementById('openAzkarBtn').click();
    document.getElementById('v8PillMyDay').onclick = () => switchCategory('MY_DAY');
    document.getElementById('v8PillQibla').onclick = () => document.getElementById('openQiblaBtn').click();
    document.getElementById('v8PillLibrary').onclick = () => switchCategory('LIBRARY');
    document.getElementById('v8PillNotebook').onclick = () => { if (window.v92OpenNotebook) window.v92OpenNotebook(); };
    document.getElementById('v8PillCalendar').onclick = () => { if (window.v92OpenCalendar) window.v92OpenCalendar(); };

    document.getElementById('v8GemCopyBtn').onclick = async () => {
      try { await navigator.clipboard.writeText(`«${gem.text}»\n— ${gem.src}\n📻 يونس راديو`); } catch {}
      showToast('تم نسخ نفحة اليوم 📋');
    };
    document.getElementById('v8GemShareBtn').onclick = () => {
      window.v8OpenShareSheet({
        header: gem.header,
        body: `«${gem.text}»`,
        footer: gem.footer,
        plainText: `«${gem.text}»\n— ${gem.src}\n📻 يونس راديو`,
        filename: 'younis-daily-gem.png'
      });
    };
  };

  // ==================== 4. Live 1-Second Prayer Sync (Home + Slim Bar + Android Persistent Notification!) ====================
  window.v8SyncPrayerDisplays = function v8SyncPrayerDisplays(info) {
    if (!info) return;
    syncCityPills();

    const cdEl = document.getElementById('v8HomeCountdown');
    const nmEl = document.getElementById('v8HomeNextName');
    const tmEl = document.getElementById('v8HomeNextTime');
    if (cdEl) cdEl.textContent = info.countdown;
    if (nmEl) nmEl.textContent = info.arName;
    if (tmEl && info.nextTime12) tmEl.textContent = `(${info.nextTime12})`;
    const carPB = document.getElementById('carPrayerBadge');
    if (carPB) carPB.textContent = `🕌 ${info.arName} ${info.countdown}`;
    const fiveRow = document.getElementById('v8HomeFiveRow');
    if (fiveRow && state.prayerTimings && fiveRow.dataset.activeKey !== info.key) {
      fiveRow.dataset.activeKey = info.key;
      const ks = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      fiveRow.innerHTML = ks.map(k => `
        <div class="v8-five-cell ${k === info.key ? 'upcoming' : ''}">
          <span class="fn">${PRAYER_AR[k]}</span>
          <span class="ft">${format12Hour(state.prayerTimings[k])}</span>
        </div>
      `).join('');
    }

    // Sync Android Persistent Prayer Countdown Notification (exact look: City | Hijri • Gregorian + live Chronometer + Open/Update Location!)
    if (window.AndroidBridge && typeof window.AndroidBridge.updatePrayerNotification === 'function') {
      const nowMs = Date.now();
      const sig = `${info.cityLabel}|${info.key}|${info.hijriStr}|${info.nextTime12}`;
      if (sig !== lastAndroidPrayerSig || (nowMs - lastAndroidPrayerPushMs) > 60000) {
        lastAndroidPrayerSig = sig;
        lastAndroidPrayerPushMs = nowMs;
        try {
          window.AndroidBridge.updatePrayerNotification(JSON.stringify({
            city: info.cityLabel,
            hijri: info.hijriStr,
            greg: info.gregStr,
            prayerName: info.arName,
            prayerTime: info.nextTime12,
            nextEpochMs: info.nextEpochMs
          }));
        } catch {}
      }
    }
  };

  // ==================== 5. Topbar, On-Demand Search, & Slim Prayer Strip Bindings ====================
  const cityPillBtn = document.getElementById('v8CityPillBtn');
  if (cityPillBtn) {
    cityPillBtn.onclick = () => document.getElementById('prayerSettingsModal').classList.add('open');
  }

  const openPSettingsBtn = document.getElementById('v8OpenPrayerSettingsBtn');
  if (openPSettingsBtn) {
    openPSettingsBtn.onclick = (e) => {
      e.stopPropagation();
      document.getElementById('prayerSettingsModal').classList.add('open');
    };
  }

  const slimHead = document.getElementById('v8SlimPrayerHead');
  if (slimHead) {
    slimHead.onclick = () => {
      const bar = document.getElementById('prayerBar');
      const chev = document.getElementById('v8SlimChevron');
      if (!bar) return;
      const exp = bar.classList.toggle('expanded');
      if (chev) chev.textContent = exp ? '⌃' : '⌄';
    };
  }

  const searchToggleBtn = document.getElementById('v8ToggleSearchBtn');
  const searchDrawer = document.getElementById('v8SearchDrawer');
  if (searchToggleBtn && searchDrawer) {
    searchToggleBtn.onclick = () => {
      const isOpen = searchDrawer.classList.toggle('open');
      if (isOpen) {
        if (state.activeCategory === 'HOME') switchCategory('ALL');
        setTimeout(() => searchInput.focus(), 80);
      } else if (state.searchQuery) {
        searchInput.value = '';
        state.searchQuery = '';
        searchClearBtn.classList.remove('visible');
        renderStations();
      }
    };
  }

  // Re-sync Home view whenever city changes
  const citySel = document.getElementById('citySelect');
  if (citySel) {
    citySel.addEventListener('change', () => {
      syncCityPills();
      if (state.activeCategory === 'HOME') window.v8RenderHomeView();
    });
  }

  // ==================== 6. Direct Share Engine (WhatsApp / Telegram Directly — NO Gallery Pollution!) ====================
  function buildThemedCardCanvas(headerText, bodyText, footerText) {
    const cs = getComputedStyle(document.documentElement);
    const bgMain = (cs.getPropertyValue('--bg-main') || '#061314').trim();
    const accent = (cs.getPropertyValue('--accent') || '#14b8a6').trim();
    const gold = (cs.getPropertyValue('--gold') || '#fbbf24').trim();
    const textPrim = (cs.getPropertyValue('--text-primary') || '#f8fafc').trim();
    const isLight = ['light', 'parchment', 'azhar-marble', 'mughal-jade'].includes(document.documentElement.getAttribute('data-theme'));

    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1080, 1080);
    if (isLight) {
      grad.addColorStop(0, '#fdfbf7');
      grad.addColorStop(0.5, '#f0fdfa');
      grad.addColorStop(1, '#fef3c7');
    } else {
      grad.addColorStop(0, '#042f2e');
      grad.addColorStop(0.45, '#0f172a');
      grad.addColorStop(1, '#1e1b4b');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Modern joyful glowing orbs
    const orb1 = ctx.createRadialGradient(180, 180, 20, 180, 180, 360);
    orb1.addColorStop(0, isLight ? 'rgba(20, 184, 166, 0.22)' : 'rgba(45, 212, 191, 0.28)');
    orb1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb1; ctx.fillRect(0, 0, 1080, 1080);

    const orb2 = ctx.createRadialGradient(900, 900, 20, 900, 900, 380);
    orb2.addColorStop(0, isLight ? 'rgba(245, 158, 11, 0.24)' : 'rgba(251, 191, 36, 0.24)');
    orb2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb2; ctx.fillRect(0, 0, 1080, 1080);

    // Draw Younis Radio Branded Logo Badge at top-center
    try {
      const logoImg = window.v10BrandedLogoImg || document.querySelector('img[src*="logo-branded.png"]') || document.querySelector('img[src*="icon-192.png"]');
      if (logoImg && logoImg.complete && logoImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(540, 118, 44, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        ctx.drawImage(logoImg, 496, 74, 88, 88);
        ctx.restore();
        ctx.strokeStyle = gold;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(540, 118, 46, 0, Math.PI * 2);
        ctx.stroke();
      }
    } catch {}

    // Subtle decorative corner glow
    const rad = ctx.createRadialGradient(540, 480, 40, 540, 480, 500);
    rad.addColorStop(0, isLight ? 'rgba(139, 38, 53, 0.08)' : 'rgba(20, 184, 166, 0.18)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1080, 1080);

    // Double Islamic frame
    ctx.strokeStyle = gold;
    ctx.lineWidth = 4;
    ctx.strokeRect(50, 50, 980, 980);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(70, 70, 940, 940);

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.fillStyle = isLight ? accent : gold;
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(headerText, 540, 206);

    const fontSize = bodyText.length > 260 ? 33 : (bodyText.length > 140 ? 41 : 48);
    ctx.fillStyle = textPrim;
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;
    const words = bodyText.split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > 830 && cur) { lines.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) lines.push(cur);

    const lineH = Math.round(fontSize * 1.82);
    const maxLines = 10;
    const shown = lines.slice(0, maxLines);
    let y = Math.max(245, 530 - (shown.length * lineH) / 2 + lineH / 2);
    shown.forEach((ln, i) => ctx.fillText(ln, 540, y + i * lineH));

    ctx.fillStyle = accent;
    ctx.font = 'bold 26px Cairo, Tahoma, sans-serif';
    const cleanFooter = (footerText || '').replace(/(?:📻\s*)?(?:تطبيق\s*)?يونس\s*راديو/g, '').replace(/^\s*[•\-—|]+\s*|\s*[•\-—|]+\s*$/g, '').trim(); ctx.fillText((cleanFooter ? cleanFooter + '  •  ' : '') + 'يونس راديو', 540, 968);

    return canvas;
  }

  window.v8OpenShareSheet = function v8OpenShareSheet(payload) {
    activeSharePayload = payload;
    const prev = document.getElementById('sharePreviewBox');
    if (prev) prev.textContent = payload.plainText || payload.body || '';
    document.getElementById('shareSheetModal').classList.add('open');
  };

  async function shareDirectlyAsText() {
    if (!activeSharePayload) return;
    const txt = activeSharePayload.plainText || `${activeSharePayload.body}\n— ${activeSharePayload.footer}`;
    closeModal('shareSheetModal');

    if (window.AndroidBridge && typeof window.AndroidBridge.shareText === 'function') {
      try {
        window.AndroidBridge.shareText(txt);
        return;
      } catch {}
    }
    if (navigator.share) {
      try {
        await navigator.share({ title: activeSharePayload.header || 'يونس راديو', text: txt });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(txt);
      showToast('تم نسخ النص — الصقه مباشرة في واتساب أو تيليجرام 📋');
    } catch {
      showToast('تعذر النسخ التلقائي');
    }
  }

  async function shareDirectlyAsCardImage(forceDownload = false) {
    if (!activeSharePayload) return;
    const { header, body, footer, plainText, filename } = activeSharePayload;
    const canvas = buildThemedCardCanvas(header || 'يونس راديو', body || '', footer || '📻 يونس راديو');
    const fname = filename || 'younis-card.png';
    closeModal('shareSheetModal');

    if (forceDownload) {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = fname;
      a.click();
      showToast('💾 تم حفظ البطاقة في جهازك');
      return;
    }

    // 1. Native Android APK direct share via FileProvider (Cache dir -> WhatsApp/Telegram without touching Gallery!)
    if (window.AndroidBridge && typeof window.AndroidBridge.shareImageBase64 === 'function') {
      try {
        const b64 = canvas.toDataURL('image/png').split(',')[1];
        window.AndroidBridge.shareImageBase64(b64, plainText || header || 'يونس راديو');
        return;
      } catch {}
    }

    // 2. Mobile & Modern Web Share API with File attachment (Direct to WhatsApp/Telegram without saving to Downloads!)
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (blob && navigator.share && typeof File !== 'undefined') {
      try {
        const file = new File([blob], fname, { type: 'image/png' });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: header || 'يونس راديو',
            text: plainText || ''
          });
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // 3. Desktop Web/Windows: Copy PNG Image straight to Clipboard (Ctrl+V directly into WhatsApp/Telegram!)
    if (blob && navigator.clipboard && typeof ClipboardItem !== 'undefined') {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        showToast('✅ تم نسخ البطاقة كصورة — اضغط Ctrl+V في واتساب أو تيليجرام مباشرة!');
        return;
      } catch {}
    }

    // Fallback: Text Share or Download
    if (navigator.share) {
      try { await navigator.share({ title: header || 'يونس راديو', text: plainText || body }); return; } catch {}
    }
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = fname;
    a.click();
    showToast('متصفحك لا يدعم مشاركة الملفات مباشرة — تم تجهيز البطاقة للمشاركة 🖼️');
  }

  document.getElementById('shareAsTextBtn').onclick = shareDirectlyAsText;
  document.getElementById('shareAsCardBtn').onclick = () => shareDirectlyAsCardImage(false);
  document.getElementById('shareCopyOnlyBtn').onclick = async () => {
    if (!activeSharePayload) return;
    try { await navigator.clipboard.writeText(activeSharePayload.plainText || activeSharePayload.body); } catch {}
    closeModal('shareSheetModal');
    showToast('تم نسخ النص 📋');
  };
  document.getElementById('shareSavePngOptBtn').onclick = () => shareDirectlyAsCardImage(true);

  // ==================== 7. Android Back Button & Refresh Location Host Command ====================
  window.v8HandleAndroidBack = function v8HandleAndroidBack() {
    const openModal = document.querySelector('.modal-backdrop.open, .fullscreen-overlay.open, .now-playing-sheet.open');
    if (openModal) {
      openModal.classList.remove('open');
      return true;
    }
    const sb = document.getElementById('sidebar');
    if (sb && sb.classList.contains('open')) {
      setMenuOpen(false);
      return true;
    }
    if (window.v92ExitMushafFullscreenIfActive && window.v92ExitMushafFullscreenIfActive()) { return true; }
    if (window.v8ExitMushafCalmIfActive && window.v8ExitMushafCalmIfActive()) {
      return true;
    }
    if (state.activeCategory !== 'HOME') {
      switchCategory('HOME');
      return true;
    }
    return false;
  };

  // Handle "تحديث الموقع" button clicked from Android Persistent Prayer Notification!
  const prevHostCmd = window.younisHostCommand;
  window.younisHostCommand = function v8HostCmd(cmd, value = null) {
    if (cmd === 'refreshLocation') {
      const gpsBtn = document.getElementById('gpsLocationBtn');
      if (gpsBtn) gpsBtn.click();
      return;
    }
    if (typeof prevHostCmd === 'function') prevHostCmd(cmd, value);
  };

  // ==================== 8. Unified Clean App Boot (v9.0 — All Modules + Theme Icons + Modes + Splash) ====================
  function wireV9Modes() {
    const carTasbBtn = document.getElementById('carTasbihBtn');
    const carTasbVal = document.getElementById('carTasbihVal');
    if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.count || 0);
    if (carTasbBtn) {
      carTasbBtn.onclick = () => {
        const tap = document.getElementById('tasbihTapBtn');
        if (tap) tap.click();
        if (carTasbVal && state.tasbih) carTasbVal.textContent = String(state.tasbih.count || 0);
      };
    }

    const zenAmbBtn = document.getElementById('zenAmbientBtn');
    if (zenAmbBtn) {
      zenAmbBtn.onclick = () => {
        if (typeof startAmbientSound !== 'function' || typeof ambientEngine === 'undefined') return;
        const next = ambientEngine.mode === 'rain' ? 'off' : 'rain';
        startAmbientSound(next);
        zenAmbBtn.classList.toggle('btn-primary', next === 'rain');
        zenAmbBtn.textContent = next === 'rain' ? '🌧️ مطر (شغال)' : '🌧️ مطر';
      };
    }

    // Hide splash screen smoothly
    const sp = document.getElementById('v9Splash');
    if (sp) {
      sp.onclick = () => sp.classList.add('hide');
      setTimeout(() => sp.classList.add('hide'), 650);
    }
  }

  function bootYounisRadioV90() {
    try {
      if (typeof window.initYounisRadio === 'function') {
        window.initYounisRadio();
      }
    } catch (err) {
      console.error('YounisRadio boot error:', err);
    }
    if (typeof window.v9RefreshAllThemeIcons === 'function') {
      window.v9RefreshAllThemeIcons();
    }
    syncCityPills();
    if (state.activeCategory === 'HOME') {
      window.v8RenderHomeView();
    }
    wireV9Modes();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootYounisRadioV90, { once: true });
  } else {
    bootYounisRadioV90();
  }
})();
;

/* ===== MODULE: v94-swipe-dismiss.js ===== */
(function initV94SwipeDownDismiss() {
  function attachSwipeDownDismiss(overlayId, pullZoneId, onDismiss) {
    const el = document.getElementById(overlayId);
    if (!el) return;
    const pullZone = pullZoneId ? document.getElementById(pullZoneId) : null;

    let startY = 0;
    let startX = 0;
    let currentDy = 0;
    let tracking = false;
    let fromPullHandle = false;

    const resetVisual = () => {
      el.classList.remove('v94-dragging');
      el.style.removeProperty('transform');
      el.style.removeProperty('opacity');
    };

    const onTouchStart = (e) => {
      if (!el.classList.contains('open')) return;
      if (e.touches.length !== 1) return;
      const target = e.target;
      // Never hijack volume sliders or interactive buttons unless dragging from pull handle
      if (target && target.closest('input[type="range"], select, textarea')) return;

      fromPullHandle = !!(pullZone && target && (pullZone.contains(target) || target.closest('.zen-studio-bar, .car-hud-bar, .np-header, .np-handle')));
      if (!fromPullHandle && el.scrollTop > 4) return;

      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
      currentDy = 0;
      tracking = true;
    };

    const onTouchMove = (e) => {
      if (!tracking || e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - startY;
      const dx = e.touches[0].clientX - startX;

      // Cancel if user is scrolling up or swiping sideways
      if (dy <= 0 || (!fromPullHandle && Math.abs(dx) > Math.abs(dy) * 1.15)) {
        if (currentDy > 0) resetVisual();
        if (dy < -8) tracking = false;
        currentDy = 0;
        return;
      }

      // Only activate pull-down if scrolled to top or started on pull zone
      if (!fromPullHandle && el.scrollTop > 4) {
        tracking = false;
        return;
      }

      if (dy > 10) {
        currentDy = dy;
        el.classList.add('v94-dragging');
        const damped = dy > 160 ? 160 + (dy - 160) * 0.45 : dy;
        el.style.transform = `translate3d(0, ${Math.round(damped)}px, 0)`;
        el.style.opacity = String(Math.max(0.45, 1 - damped / 420));
        if (e.cancelable) e.preventDefault();
      }
    };

    const onTouchEnd = () => {
      if (!tracking) return;
      tracking = false;
      const pulled = currentDy;
      currentDy = 0;

      if (pulled >= 85) {
        el.classList.remove('v94-dragging');
        el.style.transform = 'translate3d(0, 100%, 0)';
        el.style.opacity = '0';
        setTimeout(() => {
          onDismiss();
          resetVisual();
        }, 190);
      } else {
        resetVisual();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', () => { tracking = false; currentDy = 0; resetVisual(); }, { passive: true });

    if (pullZone) {
      pullZone.onclick = () => onDismiss();
    }
  }

  function wireAll() {
    attachSwipeDownDismiss('carOverlay', 'carPullZone', () => {
      const btn = document.getElementById('closeCarBtn');
      if (btn) btn.click();
    });
    attachSwipeDownDismiss('zenOverlay', 'zenPullZone', () => {
      const btn = document.getElementById('closeZenBtn');
      if (btn) btn.click();
    });
    attachSwipeDownDismiss('nowPlayingSheet', 'npDragHandle', () => {
      const btn = document.getElementById('closeNpSheetBtn');
      if (btn) btn.click();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(wireAll, 150), { once: true });
  } else {
    setTimeout(wireAll, 150);
  }
})();

/* ===== MODULE: v96-ultimate-suite.js ===== */
(function initV96UltimateSuite() {
  // 1. Universal Swipe-Down to Close for ALL Modals (.modal-backdrop) + Sleep Overlay
  function wireUniversalModalSwipe() {
    document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
      const modal = backdrop.querySelector('.modal');
      if (!modal || modal.dataset.v96SwipeWired) return;
      modal.dataset.v96SwipeWired = '1';

      // Insert subtle top drag handle inside modal
      if (!modal.querySelector('.v96-modal-handle')) {
        const handle = document.createElement('div');
        handle.className = 'v96-modal-handle';
        modal.insertBefore(handle, modal.firstChild);
      }

      let sy = 0, sx = 0, dy = 0, active = false;
      const bodyEl = modal.querySelector('.modal-body') || modal;
      const reset = () => {
        modal.classList.remove('v94-dragging');
        modal.style.removeProperty('transform');
        modal.style.removeProperty('opacity');
      };

      modal.addEventListener('touchstart', (e) => {
        if (!backdrop.classList.contains('open') || e.touches.length !== 1) return;
        const t = e.target;
        if (t && t.closest('input, textarea, select')) return;
        const fromHeader = !!(t && t.closest('.modal-header, .v96-modal-handle'));
        if (!fromHeader && bodyEl.scrollTop > 4) return;
        sy = e.touches[0].clientY;
        sx = e.touches[0].clientX;
        dy = 0;
        active = true;
      }, { passive: true });

      modal.addEventListener('touchmove', (e) => {
        if (!active || e.touches.length !== 1) return;
        const curDy = e.touches[0].clientY - sy;
        const curDx = e.touches[0].clientX - sx;
        if (curDy <= 0 || Math.abs(curDx) > Math.abs(curDy) * 1.2) {
          if (dy > 0) reset();
          if (curDy < -8) active = false;
          dy = 0;
          return;
        }
        if (curDy > 12) {
          dy = curDy;
          modal.classList.add('v94-dragging');
          modal.style.transform = `translate3d(0, ${Math.round(curDy)}px, 0)`;
          modal.style.opacity = String(Math.max(0.45, 1 - curDy / 400));
          if (e.cancelable) e.preventDefault();
        }
      }, { passive: false });

      modal.addEventListener('touchend', () => {
        if (!active) return;
        active = false;
        if (dy >= 80) {
          backdrop.classList.remove('open');
          if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
        }
        dy = 0;
        reset();
      }, { passive: true });
    });
  }

  // 2. Car Mode Tasbih Reset Button
  function wireCarTasbihReset() {
    const resetBtn = document.getElementById('carTasbihResetBtn');
    if (resetBtn) {
      resetBtn.onclick = (e) => {
        e.stopPropagation();
        if (state.tasbih) {
          state.tasbih.count = 0;
          saveJSON(STORAGE_KEYS.TASBIH, state.tasbih);
          const v = document.getElementById('carTasbihVal');
          if (v) v.textContent = '0';
          if (typeof renderTasbihUI === 'function') renderTasbihUI();
          if (navigator.vibrate) try { navigator.vibrate(12); } catch {}
          showToast('تم تصفير عداد السبحة ↺');
        }
      };
    }
  }

  // 3. Simple 4-Preset Audio Equalizer (Web Audio BiquadFilter with graceful fallback)
  let eqCtx = null, eqLow = null, eqMid = null, eqHigh = null, eqWired = false;
  const EQ_PRESETS = {
    flat:  { label: 'عادي',         low: 0,  mid: 0,  high: 0 },
    quran: { label: 'تلاوة واضحة',  low: -2, mid: 4,  high: 3 },
    bass:  { label: 'باس هادئ',     low: 5,  mid: 0,  high: -1 },
    night: { label: 'ليلي ناعم',    low: -4, mid: 1,  high: -5 }
  };

  function applyEqPreset(key) {
    const p = EQ_PRESETS[key] || EQ_PRESETS.flat;
    try {
      if (!eqWired && typeof audio !== 'undefined' && audio && !(window.AndroidBridge && window.AndroidBridge.exoPlay) && audio.src && (audio.src.startsWith('blob:') || audio.crossOrigin === 'anonymous')) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          eqCtx = new AC();
          const src = eqCtx.createMediaElementSource(audio);
          eqLow = eqCtx.createBiquadFilter(); eqLow.type = 'lowshelf'; eqLow.frequency.value = 180;
          eqMid = eqCtx.createBiquadFilter(); eqMid.type = 'peaking'; eqMid.frequency.value = 1400; eqMid.Q.value = 1;
          eqHigh = eqCtx.createBiquadFilter(); eqHigh.type = 'highshelf'; eqHigh.frequency.value = 4500;
          src.connect(eqLow); eqLow.connect(eqMid); eqMid.connect(eqHigh); eqHigh.connect(eqCtx.destination);
          eqWired = true;
        }
      }
      if (eqCtx && eqCtx.state === 'suspended') eqCtx.resume();
      if (eqLow && eqMid && eqHigh) {
        eqLow.gain.value = p.low;
        eqMid.gain.value = p.mid;
        eqHigh.gain.value = p.high;
      }
    } catch {}
    const lbl = document.getElementById('v96EqActiveLabel');
    if (lbl) lbl.textContent = p.label;
    document.querySelectorAll('#v96EqGrid [data-eq]').forEach(b => {
      b.classList.toggle('btn-primary', b.dataset.eq === key);
    });
    localStorage.setItem('younis_v96_eq', key);
  }

  function wireEqualizer() {
    const grid = document.getElementById('v96EqGrid');
    if (!grid) return;
    grid.querySelectorAll('[data-eq]').forEach(btn => {
      btn.onclick = () => {
        applyEqPreset(btn.dataset.eq);
        showToast(`🎚️ معادل الصوت: ${EQ_PRESETS[btn.dataset.eq].label}`);
      };
    });
    const saved = localStorage.getItem('younis_v96_eq');
    if (saved && EQ_PRESETS[saved]) {
      const lbl = document.getElementById('v96EqActiveLabel');
      if (lbl) lbl.textContent = EQ_PRESETS[saved].label;
      grid.querySelectorAll('[data-eq]').forEach(b => b.classList.toggle('btn-primary', b.dataset.eq === saved));
    }
  }

  // 4. OLED Sleep Mode with Gentle 60s Fade-Out
  let sleepEndTs = 0, sleepTickId = null, sleepOrigVol = 0.8;
  function updateSleepClockAndTimer() {
    const ov = document.getElementById('sleepOverlay');
    const now = new Date();
    const hh = String(now.getHours() % 12 || 12).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    const clk = document.getElementById('sleepClock');
    if (clk && ov && ov.classList.contains('open')) clk.textContent = `${hh}:${mm}`;

    if (sleepEndTs > 0) {
      const remSec = Math.max(0, Math.round((sleepEndTs - Date.now()) / 1000));
      const stEl = document.getElementById('sleepTimerStatus');
      if (remSec <= 0) {
        sleepEndTs = 0;
        if (typeof audio !== 'undefined' && audio) {
          audio.pause();
          audio.volume = sleepOrigVol;
        }
        if (typeof startAmbientSound === 'function') startAmbientSound('off');
        if (stEl) stEl.textContent = '✅ تم إيقاف الصوت بهدوء — نوماً هنيئاً';
        document.querySelectorAll('#sleepTimerBtns .v96-sleep-pill').forEach(b => b.classList.remove('active'));
      } else {
        const m = Math.floor(remSec / 60), s = remSec % 60;
        if (stEl) stEl.textContent = `⏳ الإيقاف التدريجي بعد ${m}:${String(s).padStart(2, '0')}`;
        // Smooth Fade-Out during final 60 seconds
        if (remSec <= 60 && typeof audio !== 'undefined' && audio && !audio.paused) {
          audio.volume = Math.max(0.02, sleepOrigVol * (remSec / 60));
        }
      }
    }
  }

  function wireSleepMode() {
    const openBtn = document.getElementById('npSleepBtn');
    const closeBtn = document.getElementById('closeSleepBtn');
    const ov = document.getElementById('sleepOverlay');
    if (!ov) return;

    if (openBtn) {
      openBtn.onclick = () => {
        if (typeof closeNowPlayingSheet === 'function') closeNowPlayingSheet();
        ov.classList.add('open');
        updateSleepClockAndTimer();
      };
    }
    if (closeBtn) closeBtn.onclick = () => ov.classList.remove('open');

    const pull = document.getElementById('sleepPullZone');
    if (pull) pull.onclick = () => ov.classList.remove('open');

    document.querySelectorAll('#sleepTimerBtns [data-smin]').forEach(btn => {
      btn.onclick = () => {
        const mins = Number(btn.dataset.smin);
        document.querySelectorAll('#sleepTimerBtns .v96-sleep-pill').forEach(b => b.classList.toggle('active', b === btn && mins > 0));
        if (mins > 0) {
          sleepOrigVol = (typeof audio !== 'undefined' && audio) ? audio.volume : 0.8;
          sleepEndTs = Date.now() + mins * 60000;
          showToast(`😴 مؤقت النوم: ${mins} دقيقة مع خفض تدريجي للصوت`);
        } else {
          sleepEndTs = 0;
          if (typeof audio !== 'undefined' && audio) audio.volume = sleepOrigVol;
          const stEl = document.getElementById('sleepTimerStatus');
          if (stEl) stEl.textContent = 'تم إيقاف مؤقت النوم';
        }
        updateSleepClockAndTimer();
      };
    });

    const mulkBtn = document.getElementById('sleepPlayMulkBtn');
    if (mulkBtn) {
      mulkBtn.onclick = () => {
        const st = typeof findStationById === 'function' ? findStationById('surah-al-mulk') : null;
        if (st && typeof playStation === 'function') playStation(st);
        else showToast('جاري تشغيل سورة الملك...');
      };
    }
    const azkarBtn = document.getElementById('sleepOpenAzkarBtn');
    if (azkarBtn) {
      azkarBtn.onclick = () => {
        ov.classList.remove('open');
        const btn = document.getElementById('openAzkarBtn');
        if (btn) btn.click();
      };
    }
    const rainBtn = document.getElementById('sleepRainBtn');
    if (rainBtn) rainBtn.onclick = () => { if (typeof startAmbientSound === 'function') startAmbientSound('rain'); showToast('🌧️ صوت المطر الهادئ'); };
    const oceanBtn = document.getElementById('sleepOceanBtn');
    if (oceanBtn) oceanBtn.onclick = () => { if (typeof startAmbientSound === 'function') startAmbientSound('ocean'); showToast('🌊 صوت البحر الهادئ'); };
    const playBtn = document.getElementById('sleepPlayPauseBtn');
    if (playBtn) playBtn.onclick = () => { if (typeof togglePlayPause === 'function') togglePlayPause(); };

    if (!sleepTickId) sleepTickId = setInterval(updateSleepClockAndTimer, 1000);
  }

  // 5. Seasonal Ramadan Mode + 30-Juz Khatmah Checklist
  function renderRamadanModal() {
    const grid = document.getElementById('ramadanJuzGrid');
    if (!grid) return;
    const doneSet = new Set(loadJSON('younis_v96_ramadan_juz', []));
    const badge = document.getElementById('ramadanKhatmahBadge');
    const bar = document.getElementById('ramadanKhatmahBar');
    if (badge) badge.textContent = `${doneSet.size} / 30`;
    if (bar) bar.style.width = Math.round((doneSet.size / 30) * 100) + '%';

    grid.innerHTML = Array.from({ length: 30 }, (_, i) => {
      const n = i + 1;
      const done = doneSet.has(n);
      return `<button type="button" class="v96-juz-btn ${done ? 'done' : ''}" data-rjuz="${n}">${done ? '✓ ' : ''}ج ${n}</button>`;
    }).join('');

    grid.querySelectorAll('[data-rjuz]').forEach(btn => {
      btn.onclick = () => {
        const n = Number(btn.dataset.rjuz);
        if (doneSet.has(n)) doneSet.delete(n);
        else doneSet.add(n);
        saveJSON('younis_v96_ramadan_juz', Array.from(doneSet));
        if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
        renderRamadanModal();
      };
    });

    // Update Suhoor / Iftar times from loaded prayer timings
    const timesLine = document.getElementById('ramadanTimesLine');
    const cdEl = document.getElementById('ramadanCountdown');
    if (state.prayerTimings && timesLine) {
      const fajr = (state.prayerTimings.Fajr || '--').split(' ')[0];
      const maghrib = (state.prayerTimings.Maghrib || '--').split(' ')[0];
      timesLine.textContent = `السحور (الفجر): ${fajr}  •  الإفطار (المغرب): ${maghrib}`;
    }
    if (state.nextPrayerInfo && cdEl) {
      const s = Math.max(0, state.nextPrayerInfo.remSec || 0);
      const hh = String(Math.floor(s / 3600)).padStart(2, '0');
      const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      cdEl.textContent = `${hh}:${mm}:${ss}`;
      const lbl = document.getElementById('ramadanNextLabel');
      if (lbl) lbl.textContent = `⏳ المتبقي على ${state.nextPrayerInfo.name || 'الصلاة القادمة'}`;
    }
  }

  function wireRamadanMode() {
    const btn = document.getElementById('npRamadanBtn');
    const modal = document.getElementById('ramadanModal');
    if (btn && modal) {
      btn.onclick = () => {
        if (typeof closeNowPlayingSheet === 'function') closeNowPlayingSheet();
        renderRamadanModal();
        modal.classList.add('open');
      };
    }
  }

  // 6. Auto-Compact Bottom Player on Scroll + Subtle Haptics
  function wireScrollAndHaptics() {
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const pb = document.querySelector('.player-bar');
      if (!pb) return;
      const curY = window.scrollY || 0;
      if (curY > 120 && curY > lastY + 12) pb.classList.add('v96-compact');
      else if (curY < lastY - 12 || curY < 60) pb.classList.remove('v96-compact');
      lastY = curY;
    }, { passive: true });

    document.addEventListener('click', (e) => {
      if (e.target && e.target.closest('.mob-nav-btn, .play-main, .car-big-btn')) {
        if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
      }
    }, { passive: true });
  }

  function bootV96() {
    wireUniversalModalSwipe();
    wireCarTasbihReset();
    wireEqualizer();
    wireSleepMode();
    wireRamadanMode();
    wireScrollAndHaptics();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(bootV96, 200), { once: true });
  } else {
    setTimeout(bootV96, 200);
  }
})();

/* ===== MODULE: v98-ux-navigation.js ===== */
(function initV98UxNavigation() {
  // 1. Home Screen "آخر استماع" (Last Played) Quick Resume Card
  function injectHomeLastPlayedCard() {
    const homeEl = document.getElementById('homePanel') || document.querySelector('.v8-home-wrap');
    if (!homeEl) return;
    const last = loadJSON(STORAGE_KEYS.LAST_PLAYED, null);
    const st = state.currentStation || (last && last.stationId && typeof findStationById === 'function' ? findStationById(last.stationId) : null);
    if (!st) return;

    let card = document.getElementById('v98HomeLastPlayedCard');
    if (state.isPlaying) {
      if (card) card.style.display = 'none';
      return;
    }
    if (!card) {
      card = document.createElement('div');
      card.id = 'v98HomeLastPlayedCard';
      card.className = 'v98-last-played-card';
      homeEl.insertBefore(card, homeEl.firstChild);
    }
    card.style.display = '';

    const isPlayingThis = !!(state.isPlaying && state.currentStation && state.currentStation.id === st.id);
    let subTxt = st.sub || st.country || 'اضغط للتشغيل فوراً';
    if (last && last.surahNum && st.surahs && typeof SURAH_NAMES !== 'undefined') {
      subTxt = 'سورة ' + (SURAH_NAMES[last.surahNum - 1] || last.surahNum);
    }

    card.innerHTML = `
      <div class="v98-lp-info">
        <div class="v98-lp-badge">📻 آخر استماع</div>
        <div class="v98-lp-title">${escapeHtml(st.name)}</div>
        <div class="v98-lp-sub">${escapeHtml(subTxt)}</div>
      </div>
      <button type="button" class="btn btn-primary v98-lp-btn" id="v98HomeResumeBtn">
        ${isPlayingThis ? '⏸ إيقاف' : '▶ تشغيل'}
      </button>
    `;

    const btn = document.getElementById('v98HomeResumeBtn');
    if (btn) {
      btn.onclick = () => {
        if (state.currentStation && state.currentStation.id === st.id && typeof togglePlayPause === 'function') {
          togglePlayPause();
        } else if (typeof playStation === 'function') {
          if (last && last.surahNum && st.surahs && typeof playSurah === 'function') {
            playSurah(st, last.surahNum);
          } else {
            playStation(st);
          }
        }
        setTimeout(injectHomeLastPlayedCard, 250);
      };
    }
  }

  // Hook into v8RenderHomeView so the card always appears at top of Home
  if (typeof window.v8RenderHomeView === 'function') {
    const origHome = window.v8RenderHomeView;
    window.v8RenderHomeView = function v98WrappedHome() {
      origHome();
      injectHomeLastPlayedCard();
    };
  }

  // 2. Android / Browser Back Button Handler (Step-Back instead of Exiting App!)
  const tabStack = ['HOME'];
  let ignorePop = false;

  function pushBackGuard(tag) {
    try {
      history.pushState({ younisV98: true, tag: tag || 'nav' }, '');
    } catch {}
  }

  window.v98OnNavigate = function v98OnNavigate(catId, opts) {
    if (opts && opts.fromBack) return;
    if (tabStack[tabStack.length - 1] !== catId) {
      tabStack.push(catId);
      if (tabStack.length > 25) tabStack.shift();
      pushBackGuard('tab:' + catId);
    }
  };

  function closeTopmostOpenLayer() {
    // 1. Fullscreen Overlays (Car, Desk, Sleep)
    const openOverlay = document.querySelector('.fullscreen-overlay.open');
    if (openOverlay) {
      openOverlay.classList.remove('open');
      if (typeof releaseWakeLockIfAuto === 'function') releaseWakeLockIfAuto();
      return true;
    }
    // 2. Now Playing Expanded Sheet
    const npSheet = document.getElementById('nowPlayingSheet');
    if (npSheet && npSheet.classList.contains('open')) {
      if (typeof closeNowPlayingSheet === 'function') closeNowPlayingSheet();
      else npSheet.classList.remove('open');
      return true;
    }
    // 3. Any open Modal
    const openModals = document.querySelectorAll('.modal-backdrop.open');
    if (openModals.length > 0) {
      openModals[openModals.length - 1].classList.remove('open');
      return true;
    }
    // 4. Sidebar Drawer
    const sidebar = document.getElementById('sidebar');
    if (sidebar && sidebar.classList.contains('open')) {
      if (typeof setMenuOpen === 'function') setMenuOpen(false);
      else sidebar.classList.remove('open');
      return true;
    }
    return false;
  }

  // Push a guard state whenever any modal/overlay opens via class change
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'attributes' && m.attributeName === 'class') {
        const el = m.target;
        if (el.classList.contains('open') && (el.classList.contains('modal-backdrop') || el.classList.contains('fullscreen-overlay') || el.id === 'nowPlayingSheet')) {
          pushBackGuard('layer:' + (el.id || 'modal'));
        }
      }
    }
  });

  window.addEventListener('popstate', () => {
    if (ignorePop) { ignorePop = false; return; }
    if (closeTopmostOpenLayer()) {
      return;
    }
    if (tabStack.length > 1) {
      tabStack.pop();
      const prev = tabStack[tabStack.length - 1] || 'HOME';
      if (typeof switchCategory === 'function') {
        switchCategory(prev, { fromBack: true });
      }
      return;
    }
    if (state.activeCategory && state.activeCategory !== 'HOME') {
      if (typeof switchCategory === 'function') {
        switchCategory('HOME', { fromBack: true });
      }
      pushBackGuard('home');
    }
  });

  // 3. Strengthened Global Swipe-Down to Close for ANY open modal/overlay
  function wireGlobalSwipeFallback() {
    let sy = 0, sx = 0, dy = 0, activeTarget = null, activeContainer = null;

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      const t = e.target;
      if (t && t.closest('input, textarea, select')) return;

      const modal = t && t.closest('.modal-backdrop.open .modal');
      if (modal) {
        const body = modal.querySelector('.modal-body') || modal;
        const fromTop = !!(t.closest('.modal-header, .v96-modal-handle'));
        if (!fromTop && body.scrollTop > 4) return;
        activeTarget = modal;
        activeContainer = modal.closest('.modal-backdrop');
        sy = e.touches[0].clientY;
        sx = e.touches[0].clientX;
        dy = 0;
      }
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!activeTarget || e.touches.length !== 1) return;
      const curDy = e.touches[0].clientY - sy;
      const curDx = e.touches[0].clientX - sx;
      if (curDy <= 0 || Math.abs(curDx) > Math.abs(curDy) * 1.2) {
        activeTarget.style.removeProperty('transform');
        if (curDy < -8) activeTarget = null;
        dy = 0;
        return;
      }
      if (curDy > 14) {
        dy = curDy;
        activeTarget.style.transform = `translate3d(0, ${Math.round(curDy)}px, 0)`;
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (!activeTarget) return;
      if (dy >= 75 && activeContainer) {
        activeContainer.classList.remove('open');
        if (navigator.vibrate) try { navigator.vibrate(8); } catch {}
      }
      activeTarget.style.removeProperty('transform');
      activeTarget = null;
      activeContainer = null;
      dy = 0;
    }, { passive: true });
  }

  function bootV98() {
    pushBackGuard('init');
    document.querySelectorAll('.modal-backdrop, .fullscreen-overlay, #nowPlayingSheet').forEach(el => {
      mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    wireGlobalSwipeFallback();
    injectHomeLastPlayedCard();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(bootV98, 250), { once: true });
  } else {
    setTimeout(bootV98, 250);
  }
})();


/* ===== MODULE: v10-ultimate-upgrade.js ===== */
(function initV10UltimateUpgrade() {
  try { const img = new Image(); img.src = './icons/logo-branded.png'; window.v10BrandedLogoImg = img; } catch {}

  let v11LastNativePlaying = null;
  let v11LastNativeBuffering = null;
  window.v10OnNativeAudioState = function(isPlaying, isBuffering, posMs, durMs) {
    if (!window.v10NativeActive) return;
    const playingNow = !!isPlaying;
    const bufNow = !!isBuffering;
    const stateChanged = (playingNow !== v11LastNativePlaying) || (bufNow !== v11LastNativeBuffering);
    v11LastNativePlaying = playingNow;
    v11LastNativeBuffering = bufNow;
    state.isPlaying = playingNow;

    if (stateChanged) {
      const pb = document.getElementById('playPauseBtn');
      if (pb) pb.textContent = state.isPlaying ? '⏸' : '▶';
      if (bufNow) setPlayerStatus('loading', 'جاري الاتصال بالبث...', false);
      else if (state.isPlaying) setPlayerStatus('playing', state.currentSurah ? 'جاري تشغيل السورة' : 'بث مباشر شغال الآن', true);
      else setPlayerStatus('', 'متوقف مؤقتاً', false);
      if (typeof syncPlayingCardUI === 'function') syncPlayingCardUI();
      if (typeof updateCarOverlayUI === 'function') { try { updateCarOverlayUI(); } catch {} }
    }

    if ((state.currentSurah || (state.currentStation && state.currentStation.isRecorded)) && durMs > 0) {
      const curSec = Math.floor(posMs / 1000), durSec = Math.floor(durMs / 1000);
      const cEl = document.getElementById('surahCurrentTime'), dEl = document.getElementById('surahDuration'), sEl = document.getElementById('surahSeekSlider');
      if (cEl && typeof formatTimeMMSS === 'function') cEl.textContent = formatTimeMMSS(curSec);
      if (dEl && typeof formatTimeMMSS === 'function') dEl.textContent = formatTimeMMSS(durSec);
      if (sEl) sEl.value = String(Math.min(100, Math.round((curSec / durSec) * 100)));
      if (state.currentSurah && curSec > 2) {
        const pk = state.currentSurah.isPodcast && state.currentStation
          ? state.currentStation.id
          : `${state.currentSurah.station.id}:${state.currentSurah.surahNum}`;
        state.surahPositions[pk] = curSec;
        if (curSec % 6 === 0) saveJSON(STORAGE_KEYS.SURAH_POS, state.surahPositions);
      }
    }
  };

  ['volumeSlider', 'carVolumeSlider', 'sheetVolumeSlider'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      if (window.v10NativeActive && window.AndroidBridge && typeof window.AndroidBridge.exoSetVolume === 'function') {
        try { window.AndroidBridge.exoSetVolume(Math.max(0, Math.min(1, parseFloat(el.value) / 100))); } catch {}
      }
    });
  });

  const v10Stars = Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.2, sp: 0.25 + Math.random() * 0.85, ph: Math.random() * 6.28 }));
  window.v10VizStyle = localStorage.getItem('younis_v10_viz') || 'bars';

  window.v10DrawCreativeViz = function(canvas, style, phase, active, volScale, colors) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const w = canvas.width, h = canvas.height; ctx.clearRect(0, 0, w, h);
    const acc = (colors && colors[0]) || '#14b8a6', gld = (colors && colors[1]) || '#fbbf24';
    const avg = active ? (0.45 + 0.35 * Math.sin(phase * 1.4)) * Math.max(0.35, volScale || 0.8) : 0.1;
    if (style === 'aura') {
      const cx = w / 2, cy = h / 2, maxR = Math.min(w, h) * 0.44;
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath(); ctx.strokeStyle = ring === 1 ? gld : acc; ctx.globalAlpha = active ? (0.85 - ring * 0.22) : 0.25; ctx.lineWidth = 2.4 - ring * 0.4;
        ctx.arc(cx, cy, Math.max(4, maxR * (0.35 + ring * 0.27) * (0.76 + avg * 0.42)), 0, Math.PI * 2); ctx.stroke();
      }
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + phase * 0.45, rr = maxR * (0.52 + (active ? (0.2 + 0.25 * Math.abs(Math.sin(phase * 1.8 + i))) : 0.08));
        ctx.beginPath(); ctx.fillStyle = i % 2 === 0 ? gld : acc; ctx.globalAlpha = active ? 0.88 : 0.22;
        ctx.arc(cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    } else if (style === 'silk') {
      for (let l = 0; l < 3; l++) {
        ctx.beginPath(); ctx.strokeStyle = l === 0 ? gld : acc; ctx.globalAlpha = l === 0 ? 0.92 : (0.52 - l * 0.14); ctx.lineWidth = l === 0 ? 2.5 : 1.5;
        for (let x = 0; x <= w; x += 4) { const p = x / w, y = h / 2 + Math.sin(p * 11 + phase * (1.8 + l * 0.5) + l * 1.3) * (h * 0.36 * avg) * Math.sin(p * Math.PI); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else if (style === 'stars') {
      v10Stars.forEach((st, idx) => {
        const pulse = active ? (0.45 + 0.55 * Math.abs(Math.sin(phase * 1.5 + st.ph))) : 0.25;
        ctx.beginPath(); ctx.fillStyle = idx % 3 === 0 ? gld : acc; ctx.globalAlpha = Math.min(1, 0.2 + pulse * 0.8);
        ctx.arc(((st.x + (active ? phase * 0.008 * st.sp : 0)) % 1) * w, st.y * h, st.r * (0.65 + pulse * 0.65), 0, Math.PI * 2); ctx.fill();
      });
      ctx.globalAlpha = 1;
    } else {
      ctx.beginPath(); ctx.strokeStyle = active ? gld : acc; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
      for (let x = 0; x <= w; x += 3) { const p = x / w, y = h / 2 + Math.sin(p * 28 - phase * 4.5) * (h * 0.42 * avg * Math.pow(Math.sin(p * Math.PI), 2)); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
    }
  };

  const V10_BACKGROUNDS = [
    { id: 'theme', name: '🎨 افتراضي الثيم', css: '' },
    { id: 'haram_night', name: '🕋 ليلة الحرمين', css: 'radial-gradient(circle at 50% 8%, rgba(245,158,11,0.34), transparent 52%), radial-gradient(circle at 18% 82%, rgba(16,185,129,0.28), transparent 50%), linear-gradient(175deg, #07191a 0%, #02090a 100%)' },
    { id: 'fajr_stars', name: '🌌 سماء الفجر', css: 'radial-gradient(2px 2px at 14% 20%, #fef08a, transparent), radial-gradient(2px 2px at 78% 15%, #ffffff, transparent), radial-gradient(1.5px 1.5px at 46% 32%, #34d399, transparent), radial-gradient(2px 2px at 88% 44%, #fde68a, transparent), radial-gradient(1.5px 1.5px at 28% 58%, #38bdf8, transparent), linear-gradient(180deg, #06182c 0%, #020812 100%)' },
    { id: 'andalus_arch', name: '🕌 أقواس أندلسية', css: 'repeating-radial-gradient(circle at 50% 115%, rgba(245,158,11,0.11) 0 26px, transparent 26px 54px), linear-gradient(155deg, #0c2e2b 0%, #041312 100%)' },
    { id: 'desert_gold', name: '🏜️ غروب ذهبي', css: 'radial-gradient(circle at 75% 18%, rgba(251,146,60,0.34), transparent 50%), radial-gradient(circle at 20% 88%, rgba(245,158,11,0.20), transparent 48%), linear-gradient(168deg, #24160e 0%, #0d0704 100%)' },
    { id: 'emerald_silk', name: '💚 زمرد ليلي', css: 'radial-gradient(circle at 22% 18%, rgba(16,185,129,0.32), transparent 48%), radial-gradient(circle at 82% 80%, rgba(20,184,166,0.22), transparent 48%), linear-gradient(160deg, #052925 0%, #021110 100%)' }
  ];

  function applyV10BackdropAndGlass() {
    const bgLayer = document.getElementById('v10BgLayer'), dimLayer = document.getElementById('v10BgDim');
    const bgId = localStorage.getItem('younis_v10_bg_id') || 'theme', customImg = localStorage.getItem('younis_v10_bg_custom') || '';
    const dimPct = parseInt(localStorage.getItem('younis_v10_dim') || '35', 10), blurPx = parseInt(localStorage.getItem('younis_v10_blur') || '14', 10);
    document.documentElement.style.setProperty('--v10-glass-blur', blurPx + 'px');
    if (dimLayer) dimLayer.style.opacity = (bgId === 'theme') ? '0' : String(dimPct / 100);
    if (bgLayer) {
      if (bgId === 'custom' && customImg) { bgLayer.style.display = 'block'; bgLayer.style.backgroundImage = `url("${customImg}")`; document.body.classList.add('v10-has-bg'); }
      else {
        const bp = V10_BACKGROUNDS.find(x => x.id === bgId);
        if (bp && bp.css) { bgLayer.style.display = 'block'; bgLayer.style.backgroundImage = bp.css; document.body.classList.add('v10-has-bg'); }
        else { bgLayer.style.display = 'none'; bgLayer.style.backgroundImage = ''; document.body.classList.remove('v10-has-bg'); }
      }
    }
    const dv = document.getElementById('v10DimVal'); if (dv) dv.textContent = dimPct + '%';
    const bv = document.getElementById('v10BlurVal'); if (bv) bv.textContent = blurPx + 'px';
    const ds = document.getElementById('v10DimSlider'); if (ds) ds.value = String(dimPct);
    const bs = document.getElementById('v10BlurSlider'); if (bs) bs.value = String(blurPx);
    document.querySelectorAll('#v10BgPresets [data-v10-bg]').forEach(b => b.classList.toggle('btn-primary', b.getAttribute('data-v10-bg') === bgId));
    document.querySelectorAll('#v10VizChips [data-v10-viz]').forEach(b => b.classList.toggle('btn-primary', b.getAttribute('data-v10-viz') === window.v10VizStyle));
  }

  function wireV10ThemeStudio() {
    const presetsEl = document.getElementById('v10BgPresets');
    if (presetsEl && !presetsEl.dataset.wired) {
      presetsEl.dataset.wired = '1';
      presetsEl.innerHTML = V10_BACKGROUNDS.map(b => `<button type="button" class="btn btn-sm" data-v10-bg="${b.id}">${b.name}</button>`).join('');
      presetsEl.addEventListener('click', e => {
        const btn = e.target.closest('[data-v10-bg]'); if (!btn) return;
        localStorage.setItem('younis_v10_bg_id', btn.getAttribute('data-v10-bg'));
        applyV10BackdropAndGlass();
        if (typeof showToast === 'function') showToast('تم تطبيق الخلفية بنجاح ✨');
      });
    }
    const customInput = document.getElementById('v10CustomBgInput');
    if (customInput && !customInput.dataset.wired) {
      customInput.dataset.wired = '1';
      customInput.addEventListener('change', () => {
        const file = customInput.files && customInput.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try { localStorage.setItem('younis_v10_bg_custom', reader.result); localStorage.setItem('younis_v10_bg_id', 'custom'); applyV10BackdropAndGlass(); if (typeof showToast === 'function') showToast('تم تطبيق صورتك كخلفية للتطبيق 🖼️'); }
          catch { if (typeof showToast === 'function') showToast('حجم الصورة كبير جداً — اختر صورة أصغر من 2 ميجا'); }
        };
        reader.readAsDataURL(file);
      });
    }
    const resetBtn = document.getElementById('v10ResetBgBtn');
    if (resetBtn && !resetBtn.dataset.wired) { resetBtn.dataset.wired = '1'; resetBtn.onclick = () => { localStorage.setItem('younis_v10_bg_id', 'theme'); localStorage.removeItem('younis_v10_dim_touched'); localStorage.setItem('younis_v10_dim', '0'); applyV10BackdropAndGlass(); if (typeof showToast === 'function') showToast('تمت العودة لخلفية الثيم الافتراضية'); }; }
    const dimSlider = document.getElementById('v10DimSlider');
    if (dimSlider && !dimSlider.dataset.wired) { dimSlider.dataset.wired = '1'; dimSlider.addEventListener('input', () => { localStorage.setItem('younis_v10_dim', dimSlider.value); applyV10BackdropAndGlass(); }); }
    const blurSlider = document.getElementById('v10BlurSlider');
    if (blurSlider && !blurSlider.dataset.wired) { blurSlider.dataset.wired = '1'; blurSlider.addEventListener('input', () => { localStorage.setItem('younis_v10_blur', blurSlider.value); applyV10BackdropAndGlass(); }); }
    const vizWrap = document.getElementById('v10VizChips');
    if (vizWrap && !vizWrap.dataset.wired) {
      vizWrap.dataset.wired = '1';
      vizWrap.addEventListener('click', e => {
        const btn = e.target.closest('[data-v10-viz]'); if (!btn) return;
        window.v10VizStyle = btn.getAttribute('data-v10-viz'); localStorage.setItem('younis_v10_viz', window.v10VizStyle);
        applyV10BackdropAndGlass(); if (typeof showToast === 'function') showToast('تم تغيير شكل موجة الصوت 🌊');
      });
    }
    applyV10BackdropAndGlass();
  }

  const V10_STORIES = {
    prophets: [
      { id:'p_adam', title:'قصة نبي الله آدم عليه السلام', sub:'أبو البشر وبداية التوبة والاستخلاف', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'خلق الله آدم عليه السلام بيديه الكريمتين وعلّمه الأسماء كلها تكريماً للعلم، وأمر الملائكة بالسجود له فسجدوا إلا إبليس أبى واستكبر.\n\nوحين زلّ آدم وحواء بالأكل من الشجرة، لم يستكبرا بل بادرا بالتوبة الصادقة: ﴿رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ﴾ فتاب الله عليهما واصطفاهما.', lesson:'الفرق بين التائب والمستكبر أن التائب يعترف بخطئه ويعود لربه فوراً، فيفتح الله له باب الرحمة.' },
      { id:'p_nuh', title:'قصة نبي الله نوح عليه السلام', sub:'شيخ المرسلين وسفينة النجاة', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'دعا نوح عليه السلام قومه إلى توحيد الله تسعمائة وخمسين عاماً ليلاً ونهاراً وسراً وجهاراً بصبر لا ينفد. فأوحى الله إليه بصناعة الفلك في أرض جافة، فحمل فيها المؤمنين ومن كل زوجين اثنين، ونجّاه الله من الطوفان العظيم.', lesson:'الثبات على الحق والصبر الطويل يثمر نجاةً وتأييداً من الله ولو طال الزمن.' },
      { id:'p_ibrahim', title:'قصة خليل الله إبراهيم عليه السلام', sub:'إمام الحنفاء وباني الكعبة المشرفة', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'واجه إبراهيم عليه السلام الأصنام بالحجة واليقين، وحين أُلقِي في النار قال «حسبي الله ونعم الوكيل»، فجعلها الله عليه برداً وسلاماً. ثم رفع وإسماعيل قواعد الكعبة المشرفة فخلّد الله ذكره إماماً للعالمين.', lesson:'من صدق توكله على الله جعل الله له من أشد المحن برداً وسلاماً.' },
      { id:'p_yusuf', title:'قصة نبي الله يوسف عليه السلام', sub:'أحسن القصص — من البئر إلى خزائن الأرض', audio:'https://server12.mp3quran.net/s_saeed/012.mp3', body:'ألقاه إخوته في غيابة الجب، ثم ابتُلي بالعفة في مصر فاستعصم بالله وآثر السجن على المعصية، فمكّنه الله على خزائن الأرض وأنقذ العباد من المجاعة، وعفا عن إخوته قائلاً: ﴿لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ﴾.', lesson:'لطف الله الخفي قد يجعل البئر والسجن طريقاً للتمكين؛ ومن يتق ويصبر لا يضيع الله أجره.' },
      { id:'p_musa', title:'قصة كليم الله موسى عليه السلام', sub:'اليقين عند البحر ونصرة المستضعفين', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'تربّى في قصر فرعون بحفظ الله، ثم اصطفاه بالنبوة وكلمه تكليماً. وحين حاصره البحر وفرعون قال بيقين الجبال: ﴿كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ﴾ فانفلق البحر ونجا موسى ومن معه.', lesson:'عندما تضيق الأسباب، يفتح اليقين بمعية الله طرقاً لا تخطر على بال بشر.' },
      { id:'p_ayyub', title:'قصة نبي الله أيوب عليه السلام', sub:'آية الصبر الجميل والرضا', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'ابتلاه الله بذهاب المال والولد والمرض سنوات طويلة فلم يزدد إلا حمداً وصبراً، ثم ناجى ربه بأدب: ﴿أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ﴾، فشفاه الله وردّ عليه أهله ومثلهم معهم.', lesson:'الأدب مع الله في الدعاء والرضا بقدره في الشدة مفتاح الفرج ومضاعفة العوض.' },
      { id:'p_yunus', title:'قصة نبي الله يونس عليه السلام', sub:'دعوة ذي النون في الظلمات', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'في ظلمة الليل والبحر وبطن الحوت لهج بالتسبيح: ﴿لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾، فنجاه الله من الغم وآمن قومه جميعاً.', lesson:'التسبيح في الرخاء ينجي في الشدة، ودعاء يونس مفتاح تفريج الكروب.' },
      { id:'p_sulaiman', title:'قصة نبي الله سليمان عليه السلام', sub:'المُلك الشاكر والحكمة والعدل', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'سخّر الله له الريح والطير والجن، ومع ذلك تبسم لقول نملة ودعا الله أن يوزعه شكر نعمته، ودعا ملكة سبأ بالحكمة إلى عبادة الله الواحد.', lesson:'العظمة الحقيقية في التواضع وشكر النعمة والرحمة حتى بأضعف المخلوقات.' },
      { id:'p_muhammad', title:'سيرة خاتم الأنبياء محمد ﷺ', sub:'الرحمة المهداة والقدوة الحسنة', audio:'https://backup.qurango.net/radio/fi_zilal_alsiyra', body:'عُرف بالصادق الأمين قبل البعثة، وصبر في مكة ثلاث عشرة سنة ثم بنى دولة العدل في المدينة، ودخل مكة فاتحاً متواضعاً وعفا عن أهلها: «اذهبوا فأنتم الطلقاء».', lesson:'تُفتح القلوب بالرحمة والأمانة والعفو عند المقدرة، والصلاة عليه ﷺ طمأنينة للقلب.' }
    ],
    companions: [
      { id:'c_abubakr', title:'أبو بكر الصدّيق رضي الله عنه', sub:'رفيق الغار وأول الخلفاء الراشدين', audio:'https://backup.qurango.net/radio/sahabah', body:'أول من آمن من الرجال بلا تردد، وصدّق النبي ﷺ في الإسراء والمعراج، ورافقه في الهجرة وغار ثور، وثبت يوم وفاته ﷺ وجمع القرآن الكريم وحفظ وحدة الأمة.', lesson:'الصحبة الصالحة والسباق إلى الخير والثبات وقت الأزمات علامات الصدق مع الله.' },
      { id:'c_omar', title:'عمر بن الخطاب رضي الله عنه', sub:'الفاروق العادل', audio:'https://backup.qurango.net/radio/sahabah', body:'كان إسلامه عزاً للمسلمين، وفي خلافته أسّس الدواوين والتقويم الهجري وكان يتفقد الرعية ليلاً بنفسه، حتى قيل فيه: «حكمتَ فعدلتَ فأمنتَ فنمتَ يا عمر».', lesson:'العدل والتواضع ومراقبة الله تصنع هيبةً لا تصنعها الجيوش.' },
      { id:'c_othman', title:'عثمان بن عفان رضي الله عنه', sub:'ذو النورين وصاحب الحياء والجود', audio:'https://backup.qurango.net/radio/sahabah', body:'اشترى بئر رومة وقفاً للمسلمين وجهّز جيش العسرة بماله حتى قال النبي ﷺ: «ما ضر عثمان ما عمل بعد اليوم»، وجمع الأمة على مصحف واحد.', lesson:'المال الصالح في يد الرجل الصالح صدقة جارية يبقى نفعها عبر القرون.' },
      { id:'c_ali', title:'علي بن أبي طالب رضي الله عنه', sub:'باب الحكمة والفروسية والشجاعة', audio:'https://backup.qurango.net/radio/sahabah', body:'أول من أسلم من الفتيان، نام في فراش النبي ﷺ ليلة الهجرة فداءً له، واشتهر بالعلم الغزير والفصاحة والقضاء العادل والزهد في الدنيا.', lesson:'الشجاعة المقترنة بالعلم والحلم تصنع شخصية لا تنكسر أمام الفتن.' },
      { id:'c_khalid', title:'خالد بن الوليد رضي الله عنه', sub:'سيف الله المسلول', audio:'https://backup.qurango.net/radio/sahabah', body:'لقّبه النبي ﷺ بسيف الله المسلول يوم مؤتة، وقاد معركة اليرموك بعبقرية فذّة، وحين عُزل عن القيادة قاتل جندياً قائلاً: «إني لا أقاتل لعمر، إنما أقاتل لرب عمر».', lesson:'الإخلاص الحقيقي يظهر حين تعمل لله لا للمنصب.' },
      { id:'c_bilal', title:'بلال بن رباح رضي الله عنه', sub:'مؤذن الرسول ﷺ ورمز الثبات', audio:'https://backup.qurango.net/radio/sahabah', body:'صبر على التعذيب في رمضاء مكة وهو يردد «أحدٌ أحد»، فأعتقه أبو بكر وجعله النبي ﷺ أول مؤذن في الإسلام وصدح بالأذان فوق الكعبة يوم الفتح.', lesson:'الكرامة في الإسلام بالتقوى والثبات على المبدأ.' },
      { id:'c_salman', title:'سلمان الفارسي رضي الله عنه', sub:'الباحث عن الحقيقة وصاحب فكرة الخندق', audio:'https://backup.qurango.net/radio/sahabah', body:'قطع البلدان بحثاً عن الحق حتى أسلم وشرفه النبي ﷺ بقوله «سلمان منا آل البيت»، وأشار بحفر الخندق في غزوة الأحزاب فحمى المدينة.', lesson:'من صدق في طلب الحق هداه الله إليه، والأفكار المبتكرة تنقذ الأمة.' },
      { id:'c_musab', title:'مصعب بن عمير رضي الله عنه', sub:'أول سفير في الإسلام', audio:'https://backup.qurango.net/radio/sahabah', body:'ترك الترف طاعةً لله، فأرسله النبي ﷺ سفيراً إلى المدينة قبل الهجرة فدخل الإسلام بسببه في كل بيت من بيوت الأنصار بحكمته وحسن خلقه.', lesson:'الشباب الواعي الخلوق قادر على تغيير التاريخ بالعلم والدعوة الحكيمة.' },
      { id:'c_khadija', title:'أم المؤمنين خديجة رضي الله عنها', sub:'السند الأول وبشارة بيت في الجنة', audio:'https://backup.qurango.net/radio/sahabah', body:'أول من آمن بالنبي ﷺ على الإطلاق، طمأنته لحظة الوحي بكلمات خالدة، وآزرته بمالها ونفسها فبشّرها الله ببيت في الجنة لا صخب فيه ولا نصب.', lesson:'الكلمة الطيبة والاحتواء الصادق أعظم سند يبني البيوت العظيمة.' }
    ]
  };
  window.V10_STORIES = V10_STORIES;

  let v10StoryTab = 'prophets';
  function openV10Story(storyId) {
    const st = [...V10_STORIES.prophets, ...V10_STORIES.companions].find(x => x.id === storyId);
    if (!st) return;
    document.getElementById('v10StoryTitle').textContent = st.title;
    document.getElementById('v10StorySub').textContent = st.sub;
    document.getElementById('v10StoryBody').textContent = st.body;
    document.getElementById('v10StoryLesson').textContent = st.lesson;
    document.getElementById('v10StoryPlayBtn').onclick = () => { playStation({ id: 'story_' + st.id, name: st.title, url: st.audio, group: 'قصص الأنبياء والصحابة' }); if (typeof closeModal === 'function') closeModal('v10StoryModal'); };
    document.getElementById('v10StoryQueueBtn').onclick = () => v10AddToQueue({ id: 'story_' + st.id, name: st.title, url: st.audio, group: 'قصص الأنبياء والصحابة' });
    document.getElementById('v10StoryShareBtn').onclick = () => {
      if (typeof window.v8OpenShareSheet === 'function') window.v8OpenShareSheet({ header: '✨ العِبرة المستفادة', body: st.lesson, footer: st.title, plainText: `${st.title}\n\n✨ العِبرة المستفادة:\n${st.lesson}\n— يونس راديو` });
    };
    document.getElementById('v10StoryModal').classList.add('open');
  }
  window.v10OpenStory = openV10Story;

  function injectStoriesIntoWorship() {
    const wp = document.getElementById('worshipPanel');
    if (!wp || !wp.classList.contains('visible')) return;
    let box = document.getElementById('v10StoriesHub');
    if (!box) { box = document.createElement('div'); box.id = 'v10StoriesHub'; box.className = 'v10-panel-card'; wp.appendChild(box); }
    const list = v10StoryTab === 'prophets' ? V10_STORIES.prophets : V10_STORIES.companions;
    box.innerHTML = `<div class="v10-card-head"><div><h4>📖 قصص الأنبياء والصحابة (مقروء أوفلاين + صوتي)</h4><small>اقرأ القصة والعِبرة المستفادة بدون إنترنت أو استمع إليها صوتياً</small></div><div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-sm ${v10StoryTab==='prophets'?'btn-primary':''}" id="v10TabProphets">الأنبياء (${V10_STORIES.prophets.length})</button><button type="button" class="btn btn-sm ${v10StoryTab==='companions'?'btn-primary':''}" id="v10TabCompanions">الصحابة (${V10_STORIES.companions.length})</button></div></div><div class="v10-stories-grid">${list.map(st => `<div class="v10-story-item" onclick="window.v10OpenStory('${st.id}')"><div class="v10-story-t">${st.title}</div><div class="v10-story-s">${st.sub}</div></div>`).join('')}</div>`;
    const bp = document.getElementById('v10TabProphets'), bc = document.getElementById('v10TabCompanions');
    if (bp) bp.onclick = () => { v10StoryTab = 'prophets'; /* moved to standalone STORIES section */ };
    if (bc) bc.onclick = () => { v10StoryTab = 'companions'; /* moved to standalone STORIES section */ };
  }

  const V10_Q_KEY = 'younis_v10_upnext', V10_DL_DB = 'YounisV10Downloads';
  function getQueue() { try { return JSON.parse(localStorage.getItem(V10_Q_KEY) || '[]'); } catch { return []; } }
  function saveQueue(q) { localStorage.setItem(V10_Q_KEY, JSON.stringify(q)); injectQueueAndDownloadsIntoLibrary(); }
  function v10AddToQueue(item) { const q = getQueue(); q.push(item); saveQueue(q); if (typeof showToast === 'function') showToast('➕ أُضيف إلى طابور التشغيل'); }
  window.v10AddToQueue = v10AddToQueue;

  function openDlDB() {
    return new Promise((res, rej) => {
      const r = indexedDB.open(V10_DL_DB, 1);
      r.onupgradeneeded = e => { if (!e.target.result.objectStoreNames.contains('files')) e.target.result.createObjectStore('files', { keyPath: 'id' }); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
  }
  async function listOfflineDownloads() {
    try { const db = await openDlDB(); return await new Promise((res, rej) => { const req = db.transaction('files', 'readonly').objectStore('files').getAll(); req.onsuccess = () => res(req.result || []); req.onerror = () => rej(req.error); }); } catch { return []; }
  }
  window.v10DownloadSurahOffline = async function(station, surahNum) {
    const pad = String(surahNum).padStart(3, '0'), url = station.surahs.server + pad + '.mp3';
    const sName = (typeof SURAH_NAMES !== 'undefined' && SURAH_NAMES[surahNum - 1]) || ('سورة ' + surahNum), title = `سورة ${sName} — ${station.name}`;
    if (typeof showToast === 'function') showToast('⬇️ جاري تنزيل السورة للاستماع أوفلاين...');
    try {
      const resp = await fetch(url); if (!resp.ok) throw new Error('HTTP');
      const blob = await resp.blob(), db = await openDlDB();
      await new Promise((res, rej) => { const tx = db.transaction('files', 'readwrite'); tx.objectStore('files').put({ id: station.id + '_' + surahNum, title, size: blob.size, blob, at: Date.now() }); tx.oncomplete = () => res(true); tx.onerror = () => rej(tx.error); });
      if (typeof showToast === 'function') showToast('✅ تم حفظ السورة أوفلاين في المكتبة!');
      if (window.AndroidBridge && typeof window.AndroidBridge.notifyIslandEvent === 'function') { try { window.AndroidBridge.notifyIslandEvent('download', 'اكتمل التنزيل أوفلاين', title, ''); } catch {} }
      injectQueueAndDownloadsIntoLibrary();
    } catch { window.open(url, '_blank', 'noopener'); }
  };

  async function injectQueueAndDownloadsIntoLibrary() {
    const lp = document.getElementById('libraryPanel');
    if (!lp || !lp.classList.contains('visible')) return;
    let box = document.getElementById('v10LibraryExtra');
    if (!box) { box = document.createElement('div'); box.id = 'v10LibraryExtra'; box.className = 'v10-panel-card'; lp.appendChild(box); }
    const q = getQueue(), dls = await listOfflineDownloads();
    box.innerHTML = `<div class="v10-card-head"><h4>📃 طابور التشغيل (${q.length}) &nbsp;•&nbsp; ⬇️ التنزيلات أوفلاين (${dls.length})</h4><div style="display:flex;gap:6px;">${q.length ? '<button type="button" class="btn btn-sm btn-primary" id="v10PlayNextQ">▶ شغّل التالي</button><button type="button" class="btn btn-sm" id="v10ClearQ">مسح</button>' : ''}</div></div>${q.length ? `<div class="v10-stories-grid" style="margin-bottom:10px;">${q.map((it, idx) => `<div class="v10-story-item"><div class="v10-story-t">${idx+1}. ${it.name}</div><div class="v10-story-s">${it.group||''}</div></div>`).join('')}</div>` : '<div style="font-size:12.5px;color:var(--text-secondary);margin-bottom:8px;">طابور التشغيل فارغ — أضف قصصاً أو سوراً لتعمل بالتتابع.</div>'}${dls.length ? `<div class="v10-stories-grid">${dls.map(d => `<div class="v10-story-item" data-v10-dl="${d.id}"><div class="v10-story-t">⬇️ ${d.title}</div><div class="v10-story-s">${(d.size/1048576).toFixed(2)} MB • اضغط للتشغيل أوفلاين</div></div>`).join('')}</div>` : '<div style="font-size:12.5px;color:var(--text-secondary);">لا توجد تنزيلات محفوظة بعد.</div>'}`;
    const pn = document.getElementById('v10PlayNextQ'); if (pn) pn.onclick = () => { const list = getQueue(); if (list.length) { const next = list.shift(); saveQueue(list); playStation(next); } };
    const cq = document.getElementById('v10ClearQ'); if (cq) cq.onclick = () => saveQueue([]);
    box.querySelectorAll('[data-v10-dl]').forEach(el => { el.onclick = () => { const found = dls.find(x => x.id === el.getAttribute('data-v10-dl')); if (found && found.blob) playStation({ id: found.id, name: found.title, url: URL.createObjectURL(found.blob), group: 'تنزيلات أوفلاين' }); }; });
  }

  if (typeof audio !== 'undefined' && audio) {
    audio.addEventListener('ended', () => { const q = getQueue(); if (q.length > 0 && !state.currentSurah) { const next = q.shift(); saveQueue(q); playStation(next); } });
  }

  function runV10GlobalSearch(raw) {
    const out = document.getElementById('v10GlobalSearchResults'); if (!out) return;
    const term = (raw || '').trim().toLowerCase();
    if (!term) { out.innerHTML = '<div style="text-align:center;color:var(--text-secondary);padding:16px;">ابحث عن أي إذاعة، قارئ (الصياد، البهتيمي، حرك، السيد سعيد، المنشاوي)، سورة، أو قصة نبي/صحابي...</div>'; return; }
    const allSt = (typeof getAllStations === 'function' ? getAllStations() : (typeof BUILTIN_STATIONS !== 'undefined' ? BUILTIN_STATIONS : []));
    const stHits = allSt.filter(s => (s.name && s.name.toLowerCase().includes(term)) || (s.sub && s.sub.toLowerCase().includes(term))).slice(0, 8);
    const surahHits = (typeof SURAH_NAMES !== 'undefined' ? SURAH_NAMES.map((n, i) => ({ num: i + 1, name: n })).filter(s => s.name.includes(term) || String(s.num) === term) : []).slice(0, 6);
    const storyHits = [...V10_STORIES.prophets, ...V10_STORIES.companions].filter(st => st.title.includes(term) || st.sub.includes(term) || st.body.includes(term)).slice(0, 6);
    let h = '';
    if (stHits.length) h += '<div class="v10-sr-cat">📻 الإذاعات والقراء</div>' + stHits.map(s => `<div class="v10-sr-row" data-sr-st="${s.id}"><span>${s.name}</span><small>${s.group||''}</small></div>`).join('');
    if (surahHits.length) h += '<div class="v10-sr-cat">📖 السور (المصحف الشريف)</div>' + surahHits.map(s => `<div class="v10-sr-row" data-sr-surah="${s.num}"><span>سورة ${s.name}</span><small>قراءة في المصحف</small></div>`).join('');
    if (storyHits.length) h += '<div class="v10-sr-cat">✨ قصص الأنبياء والصحابة</div>' + storyHits.map(st => `<div class="v10-sr-row" data-sr-story="${st.id}"><span>${st.title}</span><small>مقروء + صوتي</small></div>`).join('');
    out.innerHTML = h || '<div style="text-align:center;color:var(--text-secondary);padding:16px;">لا توجد نتائج مطابقة</div>';
    out.querySelectorAll('[data-sr-st]').forEach(el => { el.onclick = () => { const st = allSt.find(x => x.id === el.getAttribute('data-sr-st')); if (typeof closeModal === 'function') closeModal('v10GlobalSearchModal'); if (st) { if (st.surahs && typeof openSurahModal === 'function') openSurahModal(st); else playStation(st); } }; });
    out.querySelectorAll('[data-sr-surah]').forEach(el => { el.onclick = () => { const num = parseInt(el.getAttribute('data-sr-surah'), 10); if (typeof closeModal === 'function') closeModal('v10GlobalSearchModal'); if (typeof window.v8OpenLastMushaf === 'function') window.v8OpenLastMushaf(); else if (typeof switchCategory === 'function') switchCategory('MUSHAF'); setTimeout(() => { if (typeof window.v7OpenMushafSurah === 'function') window.v7OpenMushafSurah(num); }, 180); }; });
    out.querySelectorAll('[data-sr-story]').forEach(el => { el.onclick = () => { const id = el.getAttribute('data-sr-story'); if (typeof closeModal === 'function') closeModal('v10GlobalSearchModal'); openV10Story(id); }; });
  }

  function wireCarGestures() {
    const area = document.getElementById('v10CarGestureArea');
    if (!area || area.dataset.wired) return;
    area.dataset.wired = '1';
    let sx = 0, lastTap = 0;
    area.addEventListener('touchstart', e => { if (!e.target.closest('button, input')) sx = e.touches[0].clientX; }, { passive: true });
    area.addEventListener('touchend', e => {
      if (e.target.closest('button, input')) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 65) { if (typeof stepChannel === 'function') stepChannel(dx > 0 ? 1 : -1); else { const b = document.getElementById(dx > 0 ? 'carNextBtn' : 'carPrevBtn'); if (b) b.click(); } return; }
      const now = Date.now(); if (now - lastTap < 320) { if (typeof togglePlayPause === 'function') togglePlayPause(); lastTap = 0; } else lastTap = now;
    }, { passive: true });
  }

  function showV10UpdateBanner(tag, url, label) {
    const bar = document.getElementById('v10UpdateBanner'); if (!bar) return;
    bar.style.display = 'flex';
    bar.innerHTML = `<span>🚀 ${label || ('تحديث جديد متاح ليونس راديو: ' + tag)}</span><div style="display:flex;gap:6px;align-items:center;"><a class="btn btn-sm btn-gold" href="${url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ تحديث الآن</a><button type="button" class="btn btn-sm" onclick="document.getElementById('v10UpdateBanner').style.display='none'">✕</button></div>`;
  }
  window.v10ShowUpdateBanner = showV10UpdateBanner;

  async function checkV10Updates() {
    const isAnd = !!(window.AndroidBridge), isDesk = !!(window.chrome && window.chrome.webview);
    if (!isAnd && !isDesk) return;
    const repo = isAnd ? 'ebrahim2/Younis-test' : 'ebrahim2/Younis-test';
    try {
      const resp = await fetch(`https://api.github.com/repos/${repo}/releases/latest`); if (!resp.ok) return;
      const data = await resp.json(), latestTag = (data.tag_name || '').trim();
      const curNum = parseFloat(APP_VERSION.replace(/^v/i, '')) || 10.0, latNum = parseFloat(latestTag.replace(/^v/i, '')) || 0;
      if (latNum > curNum) {
        const directUrl = isAnd ? 'https://github.com/ebrahim2/YounisRadio-Android/releases/latest/download/Younis-Radio-Android.apk' : 'https://github.com/ebrahim2/Younis-Radio-Desktop/releases/latest/download/Younis-Radio-Setup.exe';
        if (window.v10ShowUpdateBanner) window.v10ShowUpdateBanner(latestTag, directUrl, `تحديث جديد متاح (${latestTag})!`);
        if (isAnd && typeof window.AndroidBridge.notifyIslandEvent === 'function') { try { window.AndroidBridge.notifyIslandEvent('update', `تحديث جديد ليونس راديو ${latestTag}`, 'اضغط هنا لتحميل وتثبيت أحدث نسخة', directUrl); } catch {} }
      }
    } catch {}
  }

  if ('serviceWorker' in navigator && !window.AndroidBridge && !(window.chrome && window.chrome.webview)) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const bar = document.getElementById('v10UpdateBanner');
      if (bar) { bar.style.display = 'flex'; bar.innerHTML = `<span>✨ تم تثبيت تحديث جديد لنسخة الويب!</span><button type="button" class="btn btn-sm btn-gold" onclick="location.reload()">تحديث الصفحة</button>`; }
    });
  }

  window.v10OpenAndroidPermGuide = () => { const m = document.getElementById('v10AndroidPermModal'); if (m) m.classList.add('open'); };

  function bootV10() {
    wireV10ThemeStudio(); wireCarGestures();
    const gsIn = document.getElementById('v10GlobalSearchInput'); if (gsIn) gsIn.addEventListener('input', () => runV10GlobalSearch(gsIn.value));
    const b1 = document.getElementById('v10OpenAppInfoBtn'); if (b1) b1.onclick = () => { if (window.AndroidBridge && window.AndroidBridge.openAppInfoSettings) window.AndroidBridge.openAppInfoSettings(); };
    const b2 = document.getElementById('v10OpenOverlayPermBtn'); if (b2) b2.onclick = () => { if (window.AndroidBridge && window.AndroidBridge.openOverlaySettings) window.AndroidBridge.openOverlaySettings(); };
    const topSearchBtn = document.getElementById('mobileSearchToggleBtn') || document.getElementById('openThemeStudioBtn');
    if (topSearchBtn && !document.getElementById('v10UnifiedSearchTrigger')) {
      const btn = document.createElement('button'); btn.type = 'button'; btn.id = 'v10UnifiedSearchTrigger'; btn.className = 'btn btn-sm v10-top-btn'; btn.title = 'البحث الموحّد الشامل'; btn.textContent = '🔎';
      btn.onclick = () => { document.getElementById('v10GlobalSearchModal').classList.add('open'); setTimeout(() => { const i = document.getElementById('v10GlobalSearchInput'); if (i) { i.focus(); runV10GlobalSearch(i.value); } }, 80); };
      topSearchBtn.parentNode.insertBefore(btn, topSearchBtn);
    }
    const obs = new MutationObserver(() => { /* moved to standalone STORIES section */ injectQueueAndDownloadsIntoLibrary(); });
    const wp = document.getElementById('worshipPanel'), lp = document.getElementById('libraryPanel');
    if (wp) obs.observe(wp, { attributes: true, attributeFilter: ['class'], childList: true });
    if (lp) obs.observe(lp, { attributes: true, attributeFilter: ['class'], childList: true });
    if (window.AndroidBridge && typeof window.AndroidBridge.notifyIslandEvent === 'function' && typeof SPIRITUAL_REMINDERS !== 'undefined') {
      setInterval(() => {
        try { if (window.AndroidBridge.isIslandRunning && window.AndroidBridge.isIslandRunning()) { const rem = SPIRITUAL_REMINDERS[Math.floor(Math.random() * SPIRITUAL_REMINDERS.length)]; if (rem) window.AndroidBridge.notifyIslandEvent('zikr', `${rem.icon || '📿'} ${rem.tag || 'ذكر الله'}`, rem.text || '', ''); } } catch {}
      }, 25 * 60 * 1000);
    }
    setTimeout(checkV10Updates, 4500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV10);
  else bootV10();
})();


/* ===== MODULE: v10.1-sections-and-studio-fix.js ===== */
(function initV101SectionsAndStudioFix() {
  const PROPHETS_ALL = [{"id": "p01", "title": "آدم عليه السلام", "sub": "أبو البشر وبداية الاستخلاف والتوبة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "خلق الله آدم عليه السلام بيديه الكريمتين من طين الأرض ونفخ فيه من روحه وعلّمه الأسماء كلها تكريماً للعلم، ثم أمر الملائكة بالسجود له سجود تكريم فسجدوا جميعاً إلا إبليس أبى واستكبر.\n\nأسكن الله آدم وزوجه حواء الجنة، فلما وسوس لهما الشيطان فأكلا من الشجرة لم يستكبرا بل بادرا بالتوبة الصادقة: ﴿رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ﴾، فتاب الله عليهما وأهبطهما إلى الأرض لعمارتها بالخير والهدى.", "lesson": "التائب الحقيقي يعترف بخطئه ويعود لربه فوراً، فيفتح الله له أبواب الرحمة والاصطفاء."}, {"id": "p02", "title": "إدريس عليه السلام", "sub": "النبي الصدّيق وأول من خطّ بالقلم", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "هو من أوائل أنبياء الله بعد آدم وشيث عليهما السلام، وصفه الله في كتابه بقوله: ﴿وَاذْكُرْ فِي الْكِتَابِ إِدْرِيسَ إِنَّهُ كَانَ صِدِّيقًا نَّبِيًّا * وَرَفَعْنَاهُ مَكَانًا عَلِيًّا﴾.\n\nاشتهر بكثرة الذكر والعبادة والحكمة وتعليم الناس الكتابة والخياطة والنظر في ملكوت السماوات، ورفع الله قدره ومكانته في الدنيا والآخرة.", "lesson": "الصدق مع الله والجمع بين العبادة والعمل النافع يرفع الإنسان مكاناً علياً."}, {"id": "p03", "title": "نوح عليه السلام", "sub": "شيخ المرسلين وسفينة النجاة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "مكث نوح عليه السلام يدعو قومه إلى توحيد الله تسعمائة وخمسين عاماً ليلاً ونهاراً وسراً وجهاراً، بصبر لا يعرف الملل. ومع قلة المؤمنين وسخرية قومه أمره الله بصناعة السفينة بأعين الله ووحيه في أرض جافة.\n\nفلما جاء أمر الله وفار التنور حمل فيها من كل زوجين اثنين والمؤمنين، فأغرق الله المكذبين ونجّى نوحاً ومن معه واستقرت السفينة على الجودي.", "lesson": "الثبات على الحق والصبر الطويل يثمر نجاةً وتأييداً من الله ولو طال الزمن وسخر الناس."}, {"id": "p04", "title": "هود عليه السلام", "sub": "نبي قوم عاد في الأحقاف", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "بُعث هود عليه السلام إلى قوم عاد الذين آتاهم الله بسطة في الأجسام والقوة والعمران، فاغتروا بقوتهم وقالوا: ﴿مَنْ أَشَدُّ مِنَّا قُوَّةً﴾ وعبدوا الأصنام وتجبروا في الأرض.\n\nدعاهم هود بالحكمة إلى عبادة الله والاستغفار فأصروا على كفرهم، فأرسل الله عليهم ريحاً صرصراً عاتية سبع ليالٍ وثمانية أيام حسوماً فأهلكت المتكبرين ونجّى الله هوداً والذين آمنوا معه.", "lesson": "القوة والمال والحضارة لا تغني عن الله شيئاً إذا خلت من الإيمان والتواضع."}, {"id": "p05", "title": "صالح عليه السلام", "sub": "نبي قوم ثمود ومعجزة الناقة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "أُرسل صالح عليه السلام إلى قوم ثمود الذين كانوا ينحتون من الجبال بيوتاً فارهين. طلبوا منه آية فدعا الله فأخرج لهم ناقة عظيمة من صخرة صماء وأمرهم ألا يمسوها بسوء.\n\nلكن أشقى القوم عقروا الناقة عناداً وتحدياً، فأمهلهم الله ثلاثة أيام ثم أخذتهم الصيحة والرجفة، ونجّى الله صالحاً ومن آمن معه برحمته.", "lesson": "تحدي آيات الله والكبر على النصيحة طريق الهلاك، والعاقبة للمتقين."}, {"id": "p06", "title": "إبراهيم عليه السلام", "sub": "خليل الله وإمام الحنفاء وباني الكعبة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "واجه إبراهيم عليه السلام عبادة الأصنام بالحجة العقلية الساطعة، وحين أجمع قومه على إحراقه قال «حسبي الله ونعم الوكيل»، فأمر الله النار أن تكون برداً وسلاماً عليه.\n\nثم ابتُلي بالهجرة وبترك هاجر وإسماعيل عند البيت الحرام ففجّر الله لهما زمزم، ورفع مع ابنه إسماعيل قواعد الكعبة المشرفة، ونجح في كل الابتلاءات فجعله الله خليله وإماماً للناس.", "lesson": "من صدق توكله على الله وسلّم لأمره، جعل الله له من أشد المحن برداً وسلاماً وذكراً خالداً."}, {"id": "p07", "title": "لوط عليه السلام", "sub": "الداعي إلى الطهارة والعفة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "آمن لوط بعمه إبراهيم وهاجر معه، ثم بعثه الله إلى أهل سدوم الذين ابتدعوا فاحشة لم يسبقهم بها أحد من العالمين وقطعوا السبيل وأساءوا للضيوف.\n\nصبر لوط في دعوتهم إلى الطهارة والفطرة السليمة، ولما أصروا على الفساد أرسل الله الملائكة فأمروه بالخروج بأهله ليلاً وأهلك الله القرية الظالمة.", "lesson": "الدفاع عن الفطرة والأخلاق والطهارة رسالة الأنبياء ولو انحرف المجتمع كله."}, {"id": "p08", "title": "إسماعيل عليه السلام", "sub": "الذبيح الصابر وعماد الكعبة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "نشأ إسماعيل عليه السلام في وادي مكة المبارك عند بئر زمزم، وكان صادق الوعد باراً بوالديه. ولما رأى أبوه إبراهيم في المنام أنه يذبحه استسلم إسماعيل لأمر الله بثبات عجيب قائلاً: ﴿يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ﴾.\n\nففداه الله بذبح عظيم، وشارك أباه في بناء الكعبة المشرفة، وجاء من نسله خاتم الأنبياء محمد ﷺ.", "lesson": "الطاعة المطلقة لله وبر الوالدين يجلبان الفرج العظيم والبركة الممتدة للأجيال."}, {"id": "p09", "title": "إسحاق عليه السلام", "sub": "البشارة المباركة لخليل الله", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "بشّرت الملائكة إبراهيم وزوجه سارة على كبر سنهما بغلام عليم هو إسحاق عليه السلام، وبشّرتهما من ورائه بحفيده يعقوب.\n\nبارك الله في إسحاق وجعل في ذريته النبوة والكتاب فكان أباً لكثير من أنبياء بني إسرائيل الذين حملوا رسالة التوحيد.", "lesson": "قدرة الله لا تحدّها الأسباب ولا السن؛ إذا أراد الله عطاءً هيّأ أسبابه وبشّر عباده."}, {"id": "p10", "title": "يعقوب عليه السلام", "sub": "إسرائيل وصاحب الصبر الجميل", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "ابتُلي يعقوب عليه السلام بفراق أحب أبنائه يوسف سنوات طويلة حتى ابيضّت عيناه من الحزن، ومع ذلك لم ييأس من رحمة الله قط وقال: ﴿إِنَّمَا أَشْكُو بَثِّي وَحُزْنِي إِلَى اللَّهِ﴾ وقال لأبنائه: ﴿وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ﴾.\n\nفكافأه الله على حسن ظنه وصبره الجميل، وردّ عليه بصره وجمع شمله بيوسف وأهله جميعاً في مصر.", "lesson": "بثّ الشكوى لله وحده وحسن الظن برحمته يحوّلان أطول الأحزان إلى فرح ولمّ شمل."}, {"id": "p11", "title": "يوسف عليه السلام", "sub": "أحسن القصص — من غيابة الجب إلى خزائن الأرض", "audio": "https://server12.mp3quran.net/s_saeed/012.mp3", "body": "ألقاه إخوته في البئر حسداً، وبِيع في مصر، ثم تعرّض لابتلاء العفة فاستعصم بالله قائلاً ﴿مَعَاذَ اللَّهِ﴾ وآثر السجن على المعصية، فمكث فيه داعياً ومفسّراً للرؤى.\n\nوحين فسّر رؤيا الملك أخرجه الله ببراءة تامة ومكّنه على خزائن الأرض فأنقذ الناس من المجاعة، ولما جاءه إخوته عفا عنهم قائلاً: ﴿لَا تَثْرِيبَ عَلَيْكُمُ الْيَوْمَ﴾.", "lesson": "لطف الله الخفي يدبر لأوليائه الخير من قلب المحن؛ ومن يتق ويصبر فإن الله لا يضيع أجر المحسنين."}, {"id": "p12", "title": "أيوب عليه السلام", "sub": "آية الصبر والرضا عن الله", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "كان أيوب غنياً شاكراً ثم ابتلاه الله بذهاب المال والولد والمرض الشديد سنوات طويلة، فصبر صبراً ضرب به المثل ولم يشكُ إلا لربه بأدب رفيع: ﴿أَنِّي مَسَّنِيَ الضُّرُّ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ﴾.\n\nفاستجاب الله له وأنبع له عيناً باردة اغتسل منها وشرب فشُفي تماماً، وردّ الله عليه أهله ومثلهم معهم رحمةً وذكرى للعابدين.", "lesson": "الأدب مع الله في البلاء والرضا بقدره مفتاح الشفاء العاجل ومضاعفة العوض."}, {"id": "p13", "title": "شعيب عليه السلام", "sub": "خطيب الأنبياء وداعي الأمانة الاقتصادية", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "أُرسل شعيب عليه السلام إلى أهل مدين الذين جمعوا بين الشرك وتطفيف الكيل والميزان وبخس الناس أشياءهم. خاطبهم ببلاغة ولين وحكمة: ﴿إِنْ أُرِيدُ إِلَّا الْإِصْلَاحَ مَا اسْتَطَعْتُ وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ﴾.\n\nفلما رفضوا الإصلاح وأصروا على الظلم أخذتهم الرجفة وعذاب يوم الظلة، ونجّى الله شعيباً والمؤمنين.", "lesson": "الأمانة في البيع والعمل والتعامل المالي جزء أصيل من الدين وليست منفصلة عن العبادة."}, {"id": "p14", "title": "موسى عليه السلام", "sub": "كليم الله وصاحب اليقين عند البحر", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "نجّاه الله رضيعاً في اليم وربّاه في قصر فرعون نفسه، ثم اصطفاه بالنبوة وكلمه تكليماً عند الطور وأرسله إلى فرعون بالآيات التسع.\n\nوحين حاصره البحر أمامه وجيش فرعون خلفه قال بيقين الجبال: ﴿كَلَّا إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ﴾، فانفلق البحر فكان كل فرق كالطود العظيم، فنجا موسى وقومه وغرق الطغيان.", "lesson": "حين تنغلق الأسباب الأرضية كلها، يفتح اليقين بمعية الله طرقاً لا تخطر على بال بشر."}, {"id": "p15", "title": "هارون عليه السلام", "sub": "الوزير الفصيح والسند الأخوي", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "دعا موسى ربه أن يشد أزره بأخيه هارون لفصاحته وهدوئه، فأجاب الله دعاءه وجعل هارون نبياً وشريكاً في الرسالة.\n\nوقف هارون مع أخيه في مواجهة فرعون وحرص على وحدة بني إسرائيل ومنع الفتنة عندما عبد بعضهم العجل، فكان نموذجاً للرفق والحكمة والأخوة الصادقة.", "lesson": "الأخوة الصالحة وتكامل المهارات بين الإخوة تضاعف القوة وتثبت الحق."}, {"id": "p16", "title": "ذو الكفل عليه السلام", "sub": "الصابر الموفي بعهده", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "ذكره الله في صفوة الصابرين والأخيار فقال: ﴿وَإِسْمَاعِيلَ وَإِدْرِيسَ وَذَا الْكِفْلِ كُلٌّ مِّنَ الصَّابِرِينَ * وَأَدْخَلْنَاهُمْ فِي رَحْمَتِنَا إِنَّهُم مِّنَ الصَّالِحِينَ﴾.\n\nسُمي ذا الكفل لأنه تكفّل بأمر قومه وصيام النهار وقيام الليل والقضاء بين الناس بالعدل دون غضب، فوفّى بعهده حتى لقي الله صالحاً.", "lesson": "الوفاء بالعهد وضبط النفس عند الغضب والعدل بين الناس من صفات أنبياء الله."}, {"id": "p17", "title": "داود عليه السلام", "sub": "النبي الملك صاحب الصوت الندي", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "آتى الله داود عليه السلام النبوة والملك والحكمة والزبور، وألان له الحديد وسخّر معه الجبال والطير يسبّحن معه بالعشي والإشراق لحلاوة صوته وخشوعه.\n\nكان يأكل من عمل يده ويصوم يوماً ويفطر يوماً ويقوم الليل، وكان سريع الأوبة والرجوع إلى الله، فجعله الله خليفة في الأرض يحكم بالحق.", "lesson": "أفضل العبادة المداومة عليها، وأطيب الكسب ما كان من عمل اليد ولو كنت ملكاً."}, {"id": "p18", "title": "سليمان عليه السلام", "sub": "المُلك الشاكر والحكمة والرحمة", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "ورث سليمان النبوة والحكمة عن أبيه داود وسخّر الله له الريح والجن والطير وعلمه منطقها. ومع هذا الملك العظيم تبسم ضاحكاً لقول نملة ودعا الله: ﴿رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ﴾.\n\nودعا ملكة سبأ بالحكمة إلى عبادة الله الواحد، فأسلمت مع سليمان لله رب العالمين.", "lesson": "العظمة الحقيقية في التواضع وشكر النعمة والرحمة حتى بأضعف المخلوقات."}, {"id": "p19", "title": "إلياس عليه السلام", "sub": "الداعي الثابت أمام عبادة بعل", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "بعث الله إلياس عليه السلام إلى قوم في بعلبك عبدوا صنماً يسمى «بعلاً» وتركوا عبادة الله أحسن الخالقين، فدعاهم بحزم وصدق: ﴿أَتَدْعُونَ بَعْلًا وَتَذَرُونَ أَحْسَنَ الْخَالِقِينَ﴾.\n\nصبر على أذاهم وتكذيبهم حتى أثنى الله عليه في كتابه قائلاً: ﴿سَلَامٌ عَلَىٰ إِلْ يَاسِينَ * إِنَّا كَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ﴾.", "lesson": "الإحسان والثبات على التوحيد يورثان سلاماً وثناءً خالداً من الله في العالمين."}, {"id": "p20", "title": "اليسع عليه السلام", "sub": "خليفة إلياس في الدعوة والإصلاح", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "تتلمذ اليسع عليه السلام على يد نبي الله إلياس وحمل راية الدعوة من بعده في بني إسرائيل، يدعوهم إلى التمسك بشريعة الله وترك المنكرات.\n\nوصفه الله مع صفوة أنبيائه فقال: ﴿وَاذْكُرْ إِسْمَاعِيلَ وَالْيَسَعَ وَذَا الْكِفْلِ وَكُلٌّ مِّنَ الْأَخْيَارِ﴾.", "lesson": "استمرار رسالة الخير من جيل إلى جيل يبقي نور الهداية حياً في الأرض."}, {"id": "p21", "title": "يونس عليه السلام", "sub": "ذو النون وتسبيح الظلمات الثلاث", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "دعا يونس أهل نينوى فأعرضوا فخرج مغاضباً قبل أن يُؤذن له، فركب سفينة فوقعت عليه القرعة فأُلقي في البحر فالتقمه الحوت بإذن الله دون أن يؤذيه.\n\nفي ظلمة الليل والبحر وبطن الحوت نادى ربه: ﴿لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾، فنجّاه الله من الغم وعاد لقومه وقد آمنوا جميعاً فمتّعهم الله إلى حين.", "lesson": "التسبيح في الرخاء ينجي في الشدة، ودعاء ذي النون مفتاح تفريج الكروب لكل مؤمن."}, {"id": "p22", "title": "زكريا عليه السلام", "sub": "الدعاء الخفي الذي كسر المستحيل", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "كفل زكريا عليه السلام السيدة مريم، ولما رأى عندها رزق الله في غير أوانه تعلّق قلبه بالدعاء رغم كبر سنه وعقم زوجه: ﴿قَالَ رَبِّ إِنِّي وَهَنَ الْعَظْمُ مِنِّي وَاشْتَعَلَ الرَّأْسُ شَيْبًا وَلَمْ أَكُن بِدُعَائِكَ رَبِّ شَقِيًّا﴾.\n\nفنادته الملائكة وهو قائم يصلي في المحراب بالبشارة بنبي الله يحيى.", "lesson": "الدعاء الخفي بقلب صادق لا يخيب أبداً، ولا يوجد مستحيل أمام قدرة الله."}, {"id": "p23", "title": "يحيى عليه السلام", "sub": "النبي الحصور صاحب الحنان والتقوى", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "آتاه الله الحكم والحكمة صبياً، ووصفه بالحنان والزكاة والتقوى وبر الوالدين ولم يكن جباراً عصياً.\n\nعاش يحيى عليه السلام زاهداً عابداً يصدع بالحق ولا يخشى في الله لومة لائم، فألقى الله عليه السلام يوم وُلد ويوم يموت ويوم يُبعث حياً.", "lesson": "التربية على كتاب الله منذ الصغر تصنع قلباً رحيماً شجاعاً يخشى الله وحده."}, {"id": "p24", "title": "عيسى عليه السلام", "sub": "كلمة الله وروحه والمسيح المبارك", "audio": "https://backup.qurango.net/radio/alanbiya", "body": "وُلد عيسى ابن مريم عليه السلام بمعجزة إلهية بلا أب، وتكلم في المهد تبرئة لأمه الصدّيقة: ﴿إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا * وَجَعَلَنِي مُبَارَكًا أَيْنَ مَا كُنتُ﴾.\n\nأيّده الله بالمعجزات الباهرة كإبراء الأكمه والأبرص وإحياء الموتى بإذن الله، وبشّر برسول يأتي من بعده اسمه أحمد ﷺ، ورفعه الله إليه سالماً من كيد أعدائه.", "lesson": "البركة الحقيقية أن تكون نافعاً للناس أينما حللت، محافظاً على الصلاة والبر بالوالدة."}, {"id": "p25", "title": "محمد خاتم الأنبياء ﷺ", "sub": "الرحمة المهداة والقدوة الكاملة للعالمين", "audio": "https://backup.qurango.net/radio/fi_zilal_alsiyra", "body": "وُلد النبي محمد ﷺ يتيماً في مكة وعُرف بالصادق الأمين قبل البعثة. نزل عليه القرآن في غار حراء برسالة التوحيد والرحمة والعدل، فصبر في مكة ثلاث عشرة سنة ثم هاجر إلى المدينة فآخى بين المهاجرين والأنصار وبنى خير أمة.\n\nودخل مكة فاتحاً متواضعاً وعفا عن أهلها: «اذهبوا فأنتم الطلقاء»، فأكمل الله به الدين وأتم به النعمة وبقي أثره نوراً إلى يوم القيامة.", "lesson": "الرحمة والأمانة والعفو عند المقدرة تفتح القلوب وتبني الحضارات، والصلاة عليه ﷺ طمأنينة وكفاية هم."}];
  const COMPANIONS_ALL = [{"id": "c01", "title": "أبو بكر الصدّيق رضي الله عنه", "sub": "رفيق الغار وأول الخلفاء الراشدين (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أول من آمن من الرجال بلا تردد، صدّق النبي ﷺ في الإسراء والمعراج ورافقه في الهجرة وغار ثور، وأنفق ماله في عتق المستضعفين. ثبت يوم وفاة النبي ﷺ وجمع القرآن الكريم وحفظ وحدة الأمة.", "lesson": "الصحبة الصالحة والسباق إلى الخير والثبات وقت الأزمات علامات الصدق مع الله."}, {"id": "c02", "title": "عمر بن الخطاب رضي الله عنه", "sub": "الفاروق العادل (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "كان إسلامه عزاً للمسلمين، وفي خلافته أسس الدواوين والتقويم الهجري وكان يتفقد الرعية ليلاً بنفسه ويحمل الطعام للفقراء، حتى قيل فيه: «حكمتَ فعدلتَ فأمنتَ فنمتَ يا عمر».", "lesson": "العدل والتواضع ومراقبة الله تصنع هيبةً لا تصنعها الجيوش والقصور."}, {"id": "c03", "title": "عثمان بن عفان رضي الله عنه", "sub": "ذو النورين وصاحب الجود والحياء (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "تستحيي منه الملائكة لشدة حيائه. اشترى بئر رومة وقفاً للمسلمين وجهّز جيش العسرة بماله حتى قال النبي ﷺ: «ما ضر عثمان ما عمل بعد اليوم»، وجمع الأمة على مصحف واحد.", "lesson": "المال الصالح في يد الرجل الصالح صدقة جارية يمتد نفعها عبر القرون."}, {"id": "c04", "title": "علي بن أبي طالب رضي الله عنه", "sub": "باب الحكمة والفروسية (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "تربّى في بيت النبوة وكان أول الفتيان إسلاماً، نام في فراش النبي ﷺ ليلة الهجرة فداءً له، وفتح الله على يديه خيبر، واشتهر بغزارة علمه وفصاحته وعدله وزهده.", "lesson": "الشجاعة المقترنة بالعلم والحلم والزهد تصنع شخصية لا تنكسر أمام الفتن."}, {"id": "c05", "title": "طلحة بن عبيد الله رضي الله عنه", "sub": "طلحة الخير والشهيد الحي (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "فدى النبي ﷺ بجسده يوم أحد وتلقى السهام بيده حتى شُلّت، فقال النبي ﷺ: «أوجب طلحة»، وكان من أجود الصحابة بماله حتى سُمّي طلحة الخير وطلحة الفياض.", "lesson": "الوفاء الحقيقي يظهر لحظة الخطر حين تقدم نفسك دون من تحب."}, {"id": "c06", "title": "الزبير بن العوام رضي الله عنه", "sub": "حواري رسول الله ﷺ (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أول من سلّ سيفاً في سبيل الله وهو شاب صغير، وقال عنه النبي ﷺ: «إن لكل نبي حوارياً وحواريي الزبير»، فكان فارساً شجاعاً سنداً للإسلام في كل المواطن.", "lesson": "المبادرة إلى نصرة الحق بشجاعة وأمانة تجعل صاحبها من خواص الصالحين."}, {"id": "c07", "title": "عبد الرحمن بن عوف رضي الله عنه", "sub": "التاجر الأمين والمنفق السخي (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "هاجر إلى المدينة بلا مال، فلما عرض عليه أخوه الأنصاري شطر ماله تعفّف وقال: «دلّني على السوق»، فبارك الله في تجارته وأمانته فكان ينفق القوافل كاملة في سبيل الله.", "lesson": "العفة والعمل الجاد والأمانة في التجارة مفاتيح البركة والغنى النافع."}, {"id": "c08", "title": "سعد بن أبي وقاص رضي الله عنه", "sub": "فاتح القادسية ومستجاب الدعوة (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أول من رمى بسهم في سبيل الله، وفداه النبي ﷺ بأبويه يوم أحد قائلاً: «ارمِ سعد فداك أبي وأمي»، وكان مستجاب الدعوة وقاد المسلمين للنصر العظيم في القادسية.", "lesson": "إطابة المطعم والبر والإخلاص تجعل العبد مستجاب الدعوة منصور الراية."}, {"id": "c09", "title": "سعيد بن زيد رضي الله عنه", "sub": "السابق إلى الإسلام ومستجاب الدعوة (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أسلم مبكراً مع زوجه فاطمة أخت عمر بن الخطاب، وكان بيته سبب هداية عمر رضي الله عنه، وشهد المشاهد الكبرى وعاش زاهداً عفيفاً مستجاب الدعوة.", "lesson": "قد يكون بيت صالح واحد سبباً في هداية عظماء يغيّرون تاريخ الأمة."}, {"id": "c10", "title": "أبو عبيدة بن الجراح رضي الله عنه", "sub": "أمين هذه الأمة (من العشرة)", "audio": "https://backup.qurango.net/radio/sahabah", "body": "قال عنه النبي ﷺ: «لكل أمة أمين وأمين هذه الأمة أبو عبيدة بن الجراح». قاد فتوح الشام بتواضع وزهد مدهش حتى دخل عليه عمر فبكى حين رأى بيته خالياً إلا من سيفه وترسه.", "lesson": "الأمانة والزهد في المناصب أرفع الأوسمة التي ينالها القادة الصادقون."}, {"id": "c11", "title": "خالد بن الوليد رضي الله عنه", "sub": "سيف الله المسلول", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أنقذ جيش المسلمين يوم مؤتة ببراعة عسكرية نادرة، وقاد اليرموك للنصر، ولما عُزل عن القيادة قاتل جندياً تحت راية أبي عبيدة قائلاً: «إني لا أقاتل لعمر، إنما أقاتل لرب عمر».", "lesson": "الإخلاص يظهر حين تواصل العطاء لله وحده سواء كنت قائداً أو جندياً."}, {"id": "c12", "title": "بلال بن رباح رضي الله عنه", "sub": "مؤذن الرسول ﷺ ورمز الثبات", "audio": "https://backup.qurango.net/radio/sahabah", "body": "ثبت تحت الصخرة في رمضاء مكة مردداً «أحدٌ أحد»، فأعتقه أبو بكر وشرفه النبي ﷺ فكان أول مؤذن في الإسلام وصدح بالأذان فوق الكعبة يوم الفتح.", "lesson": "الكرامة في الإسلام بالتقوى والثبات على المبدأ لا بالنسب ولا بالمال."}, {"id": "c13", "title": "سلمان الفارسي رضي الله عنه", "sub": "الباحث عن الحقيقة وصاحب فكرة الخندق", "audio": "https://backup.qurango.net/radio/sahabah", "body": "قطع البلدان بحثاً عن الدين الحق حتى أسلم وقال عنه النبي ﷺ «سلمان منا آل البيت»، وأشار بحفر الخندق يوم الأحزاب فحمى المدينة المنورة.", "lesson": "من صدق في طلب الحق هداه الله إليه، والفكرة المبتكرة تنقذ الأمة وقت الشدة."}, {"id": "c14", "title": "مصعب بن عمير رضي الله عنه", "sub": "أول سفير في الإسلام", "audio": "https://backup.qurango.net/radio/sahabah", "body": "ترك الترف طاعةً لله، فأرسله النبي ﷺ سفيراً إلى المدينة قبل الهجرة ففتح القلوب بحكمته ولين كلامه حتى دخل الإسلام كل بيت من بيوت الأنصار، واستشهد يوم أحد مدافعاً عن اللواء.", "lesson": "الشباب الواعي الخلوق قادر على تغيير التاريخ بالعلم والحكمة والتضحية."}, {"id": "c15", "title": "حمزة بن عبد المطلب رضي الله عنه", "sub": "أسد الله وسيد الشهداء", "audio": "https://backup.qurango.net/radio/sahabah", "body": "عم النبي ﷺ وأخوه من الرضاعة، نصره بعزة وشجاعة في أصعب أيام مكة، وقاتل ببسالة في بدر وأحد حتى استشهد ولقّبه النبي ﷺ بسيد الشهداء.", "lesson": "الغيرة على الحق ونصرة المظلوم بشجاعة ترفع صاحبها إلى أعلى الدرجات."}, {"id": "c16", "title": "جعفر بن أبي طالب رضي الله عنه", "sub": "ذو الجناحين وسفير الحبشة", "audio": "https://backup.qurango.net/radio/sahabah", "body": "وقف أمام النجاشي فبيّن حقيقة الإسلام بأفصح خطاب وتلا سورة مريم فبكى النجاشي وآوى المسلمين. واستشهد يوم مؤتة محتضناً الراية فأبدله الله جناحين يطير بهما في الجنة.", "lesson": "الوعي بحقيقة الدين وحسن عرضه بالحكمة يكسب القلوب والعقول في كل مكان."}, {"id": "c17", "title": "أبو ذر الغفاري رضي الله عنه", "sub": "أصدق لهجة وأزهد الصحابة", "audio": "https://backup.qurango.net/radio/sahabah", "body": "قال عنه النبي ﷺ: «ما أظلت الخضراء ولا أقلت الغبراء أصدق لهجة من أبي ذر». جهر بإسلامه عند الكعبة وعاش زاهداً ناصحاً للفقراء لا يخشى في الحق أحداً.", "lesson": "صدق اللسان والزهد في حطام الدنيا يورثان عزةً وراحة قلب لا توصف."}, {"id": "c18", "title": "معاذ بن جبل رضي الله عنه", "sub": "أعلم الأمة بالحلال والحرام", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أوصاه النبي ﷺ بقوله: «يا معاذ والله إني لأحبك» وعلمه الدعاء دبر كل صلاة، وأرسله قاضياً ومعلماً إلى اليمن لرجاحة عقله وعلمه الغزير.", "lesson": "الجمع بين العلم الشرعي والفقه في الواقع يصنع معلماً وقائداً ملهماً."}, {"id": "c19", "title": "عبد الله بن مسعود رضي الله عنه", "sub": "صاحب الصوت الندي في القرآن", "audio": "https://backup.qurango.net/radio/sahabah", "body": "كان أول من جهر بالقرآن الكريم عند الكعبة، وقال النبي ﷺ: «من أحب أن يقرأ القرآن غضاً كما أنزل فليقرأه على قراءة ابن أم عبد»، وأسّس مدرسة الفقه والعلم في الكوفة.", "lesson": "القرآن يرفع صاحبه؛ قد يكون الإنسان ضعيف الجسد لكنه عند الله أثقل من جبل أحد."}, {"id": "c20", "title": "عمرو بن العاص رضي الله عنه", "sub": "داهية العرب وفاتح مصر", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أسلم عن قناعة وعقل، واستثمر ذكاءه الفذ في خدمة الإسلام وقيادة فتح مصر وبناء أول مسجد فيها (مسجد عمرو بن العاص)، فكان قائداً إدارياً وعسكرياً بارعاً.", "lesson": "العقل الراجح وحسن التخطيط إذا وُجّها للخير أثمرا فتوحات ونهضة عظيمة."}, {"id": "c21", "title": "أنس بن مالك رضي الله عنه", "sub": "خادم رسول الله ﷺ عشر سنين", "audio": "https://backup.qurango.net/radio/sahabah", "body": "خدم النبي ﷺ عشر سنوات كاملة فما قال له أفّ قط ولا لامه على شيء، ودعا له النبي ﷺ بكثرة المال والولد والبركة وطول العمر، فكان من أكثر الصحابة رواية للحديث.", "lesson": "خدمة الصالحين وحسن الأدب تورث بركة عجيبة في العمر والرزق والعلم."}, {"id": "c22", "title": "أم المؤمنين خديجة رضي الله عنها", "sub": "السند الأول وبشارة بيت في الجنة", "audio": "https://backup.qurango.net/radio/sahabah", "body": "أول من آمن بالنبي ﷺ على الإطلاق، طمأنته يوم الوحي بكلمات خالدة وآزرته بمالها ونفسها، فبعث الله لها السلام مع جبريل وبشّرها ببيت في الجنة لا صخب فيه ولا نصب.", "lesson": "الكلمة الطيبة والاحتواء الصادق في لحظات القلق أعظم سند يبني البيوت العظيمة."}, {"id": "c23", "title": "أم المؤمنين عائشة رضي الله عنها", "sub": "الفقيهة العالمة والمرجع الأول في الحديث", "audio": "https://backup.qurango.net/radio/sahabah", "body": "حفظت عن النبي ﷺ علماً غزيراً في الفقه والحديث والطب والشعر، فكانت مرجع كبار الصحابة فيما أشكل عليهم من أمور الدين، وعاشت كريمة متصدقة تنفق كل ما يأتيها.", "lesson": "العلم والذكاء ونفع الناس بالفتوى والمعرفة يخلّد الأثر قروناً طويلة."}, {"id": "c24", "title": "فاطمة الزهراء رضي الله عنها", "sub": "سيدة نساء أهل الجنة", "audio": "https://backup.qurango.net/radio/sahabah", "body": "ابنة النبي ﷺ وريحانته، كانت أشبه الناس به سمتاً وهدياً وحديثاً، صبرت على شظف العيش وتعلمت التسبيح عند النوم، وربّت الحسن والحسين سيدي شباب أهل الجنة.", "lesson": "التربية الصالحة والرضا باليسير والذكر اليومي تصنع بيوتاً مباركة."}, {"id": "c25", "title": "أسماء بنت أبي بكر رضي الله عنها", "sub": "ذات النطاقين وصاحبة الشجاعة", "audio": "https://backup.qurango.net/radio/sahabah", "body": "شقّت نطاقها لتربط به طعام الهجرة إلى غار ثور، وتحملت أذى قريش بشجاعة وثبات دون أن تبوح بسر النبي ﷺ ووالدها، وعاشت مئة عام ثابتة على الحق.", "lesson": "الشجاعة والكتمان والثبات على المبدأ تصنع أدواراً تاريخية عظيمة."}];
  const SCHOLARS_ALL = [{"id": "sh_shaarawi", "name": "الشيخ محمد متولي الشعراوي", "title": "إمام الدعاة • خواطر وتفسير القرآن", "query": "الشيخ محمد متولي الشعراوي", "fallbackUrl": "https://backup.qurango.net/radio/tafseer", "yt": "https://www.youtube.com/results?search_query=%D8%AE%D9%88%D8%A7%D8%B7%D8%B1+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A"}, {"id": "sh_kishk", "name": "الشيخ عبد الحميد كشك", "title": "فارس المنابر • خطب ودروس مؤثرة", "query": "الشيخ عبد الحميد كشك", "fallbackUrl": "https://backup.qurango.net/radio/sahabah", "yt": "https://www.youtube.com/results?search_query=%D8%AE%D8%B7%D8%A8+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D9%83%D8%B4%D9%83"}, {"id": "sh_uthaymeen", "name": "الشيخ محمد بن صالح العثيمين", "title": "العلامة الفقيه • شروح وفتاوى وعقيدة", "query": "الشيخ ابن عثيمين", "fallbackUrl": "https://backup.qurango.net/radio/fatwa", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%A7%D8%A8%D9%86+%D8%B9%D8%AB%D9%8A%D9%85%D9%8A%D9%86"}, {"id": "sh_awadi", "name": "الشيخ نبيل العوضي", "title": "قصص الأنبياء والسيرة والرقائق", "query": "نبيل العوضي", "fallbackUrl": "https://backup.qurango.net/radio/alanbiya", "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D9%86%D8%A8%D9%8A%D9%84+%D8%A7%D9%84%D8%B9%D9%88%D8%B6%D9%8A"}, {"id": "sh_abdelkafi", "name": "د. عمر عبد الكافي", "title": "الدار الآخرة، الوعد الحق، وتزكية النفوس", "query": "عمر عبد الكافي", "fallbackUrl": "https://backup.qurango.net/radio/fi_zilal_alsiyra", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%B9%D9%85%D8%B1+%D8%B9%D8%A8%D8%AF+%D8%A7%D9%84%D9%83%D8%A7%D9%81%D9%8A"}, {"id": "sh_maghamsi", "name": "الشيخ صالح المغامسي", "title": "تأملات قرآنية ورقائق إيمانية هادئة", "query": "صالح المغامسي", "fallbackUrl": "https://backup.qurango.net/radio/mukhtasartafsir", "yt": "https://www.youtube.com/results?search_query=%D8%AA%D8%A3%D9%85%D9%84%D8%A7%D8%AA+%D8%B5%D8%A7%D9%84%D8%AD+%D8%A7%D9%84%D9%85%D8%BA%D8%A7%D9%85%D8%B3%D9%8A"}, {"id": "sh_khamees", "name": "الشيخ عثمان الخميس", "title": "السيرة والتاريخ الإسلامي والفقه الميسر", "query": "عثمان الخميس", "fallbackUrl": "https://backup.qurango.net/radio/saheh-bokharee", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%B9%D8%AB%D9%85%D8%A7%D9%86+%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3"}, {"id": "sh_serjani", "name": "د. راغب السرجاني", "title": "روائع السيرة النبوية والتاريخ الإسلامي", "query": "راغب السرجاني", "fallbackUrl": "https://backup.qurango.net/radio/fi_zilal_alsiyra", "yt": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%A9+%D8%B1%D8%A7%D8%BA%D8%A8+%D8%A7%D9%84%D8%B3%D8%B1%D8%AC%D8%A7%D9%86%D9%8A"}, {"id": "sh_ghazali", "name": "الشيخ محمد الغزالي", "title": "فقه السيرة وخلق المسلم وتجديد الفهم", "query": "الشيخ محمد الغزالي", "fallbackUrl": "https://backup.qurango.net/radio/riyad", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D9%85%D8%AD%D9%85%D8%AF+%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A"}, {"id": "sh_samir", "name": "الشيخ سمير مصطفى", "title": "تربية النفس والرقائق والشباب", "query": "سمير مصطفى", "fallbackUrl": "https://backup.qurango.net/radio/shmaeel", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%B3%D9%85%D9%8A%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89"}];

  // Expose full 50 stories globally so Global Search & Story Modal find ALL 50!
  window.V10_STORIES = { prophets: PROPHETS_ALL, companions: COMPANIONS_ALL };

  // Override v10OpenStory to read from full 50 stories
  window.v10OpenStory = function(storyId) {
    const st = [...PROPHETS_ALL, ...COMPANIONS_ALL].find(x => x.id === storyId);
    if (!st) return;
    document.getElementById('v10StoryTitle').textContent = st.title;
    document.getElementById('v10StorySub').textContent = st.sub;
    document.getElementById('v10StoryBody').textContent = st.body;
    document.getElementById('v10StoryLesson').textContent = st.lesson;
    document.getElementById('v10StoryPlayBtn').onclick = () => {
      playStation({ id: 'story_' + st.id, name: st.title, url: st.audio, group: 'قصص الأنبياء والصحابة' });
      if (typeof closeModal === 'function') closeModal('v10StoryModal');
    };
    document.getElementById('v10StoryQueueBtn').onclick = () => {
      if (window.v10AddToQueue) window.v10AddToQueue({ id: 'story_' + st.id, name: st.title, url: st.audio, group: 'قصص الأنبياء والصحابة' });
    };
    document.getElementById('v10StoryShareBtn').onclick = () => {
      if (typeof window.v8OpenShareSheet === 'function') {
        window.v8OpenShareSheet({
          header: '✨ العِبرة المستفادة',
          body: st.lesson,
          footer: st.title,
          plainText: `${st.title}\n\n✨ العِبرة المستفادة:\n${st.lesson}\n— يونس راديو`
        });
      }
    };
    document.getElementById('v10StoryModal').classList.add('open');
  };

  // --------------------------------------------------------------------------
  // 1. FIX STUDIO OF BACKGROUNDS, DIMMING, GLASS BLUR & LIVE 5-VISUALIZER PREVIEW
  // --------------------------------------------------------------------------
  function applyV101VisualStudio() {
    const bgLayer = document.getElementById('v10BgLayer');
    const dimLayer = document.getElementById('v10BgDim');
    const bgId = localStorage.getItem('younis_v10_bg_id') || 'theme';
    const dimPct = parseInt(localStorage.getItem('younis_v10_dim') || '35', 10);
    const blurPx = parseInt(localStorage.getItem('younis_v10_blur') || '14', 10);

    document.documentElement.style.setProperty('--v10-glass-blur', blurPx + 'px');
    // Never darken the 22 default themes unless user explicitly chose a background or dragged Dimming!
    const userTouchedDim = localStorage.getItem('younis_v10_dim_touched') === '1';
    if (dimLayer) {
      const effDim = (bgId === 'theme' && !userTouchedDim) ? 0 : Math.max(0, Math.min(0.85, dimPct / 100));
      dimLayer.style.opacity = String(effDim);
    }
    // Ensure body.v10-has-bg toggles cleanly so body::before doesn't cover chosen backdrop
    if (bgId !== 'theme' && bgLayer && bgLayer.style.backgroundImage) {
      document.body.classList.add('v10-has-bg');
    } else if (bgId === 'theme') {
      document.body.classList.remove('v10-has-bg');
    }
    const dv = document.getElementById('v10DimVal'); if (dv) dv.textContent = dimPct + '%';
    const bv = document.getElementById('v10BlurVal'); if (bv) bv.textContent = blurPx + 'px';
  }

  // Re-wire dim & blur sliders to immediately invoke applyV101VisualStudio
  function bindV101StudioLivePreview() {
    const dimS = document.getElementById('v10DimSlider');
    const blurS = document.getElementById('v10BlurSlider');
    if (dimS) dimS.addEventListener('input', () => { localStorage.setItem('younis_v10_dim', dimS.value); localStorage.setItem('younis_v10_dim_touched', '1'); applyV101VisualStudio(); });
    if (blurS) blurS.addEventListener('input', () => { localStorage.setItem('younis_v10_blur', blurS.value); applyV101VisualStudio(); });
    const bgPres = document.getElementById('v10BgPresets');
    if (bgPres) bgPres.addEventListener('click', () => setTimeout(applyV101VisualStudio, 30));
    const rst = document.getElementById('v10ResetBgBtn');
    if (rst) rst.addEventListener('click', () => setTimeout(applyV101VisualStudio, 30));
    applyV101VisualStudio();

    // Live animated preview canvas inside Theme Studio Modal (shows ALL 5 visualizers clearly!)
    let prevPhase = 0;
    const prevLoop = () => {
      requestAnimationFrame(prevLoop);
      const modal = document.getElementById('themeStudioModal');
      if (!modal || !modal.classList.contains('open')) return;
      const cv = document.getElementById('v10VizPreview');
      if (!cv) return;
      prevPhase += 0.065;
      const style = window.v10VizStyle || localStorage.getItem('younis_v10_viz') || 'bars';
      const cs = getComputedStyle(document.documentElement);
      const acc = (cs.getPropertyValue('--accent') || '#14b8a6').trim();
      const gld = (cs.getPropertyValue('--gold') || '#fbbf24').trim();
      if (style === 'bars') {
        const ctx = cv.getContext('2d'), w = cv.width, h = cv.height;
        ctx.clearRect(0, 0, w, h);
        const n = 26, gap = 4, bw = (w - gap * (n + 1)) / n;
        const grad = ctx.createLinearGradient(0, h, w, 0);
        grad.addColorStop(0, acc); grad.addColorStop(0.5, gld); grad.addColorStop(1, acc);
        ctx.fillStyle = grad;
        for (let i = 0; i < n; i++) {
          const cw = 1 - Math.abs((i / (n - 1)) - 0.5) * 0.9;
          const v = (0.25 + 0.65 * Math.abs(Math.sin(prevPhase * 2.2 + i * 0.45))) * cw;
          const bh = Math.max(6, v * (h - 8));
          const x = gap + i * (bw + gap), y = (h - bh) / 2;
          ctx.beginPath();
          if (ctx.roundRect) ctx.roundRect(x, y, bw, bh, 3); else ctx.rect(x, y, bw, bh);
          ctx.fill();
        }
      } else if (typeof window.v10DrawCreativeViz === 'function') {
        window.v10DrawCreativeViz(cv, style, prevPhase, true, 0.95, [acc, gld, acc]);
      }
    };
    requestAnimationFrame(prevLoop);
  }

  // --------------------------------------------------------------------------
  // 2. STANDALONE SECTION: 👑 دولة التلاوة المصرية (القراء الـ 7 الجدد)
  // --------------------------------------------------------------------------
  const DAWLAT_IDS = [
    { id:'shaban-alsayyad', tag:'أمير التلاوة والمحافل', featured:[1,12,18,19,36,55,67] },
    { id:'kamel-albahtimi', tag:'الحنجرة الفولاذية • مجود', featured:[1,3,12,18,19,36,55] },
    { id:'abdelnasser-harak', tag:'روائع الفجر والإذاعة', featured:[1,12,18,19,36,50,67] },
    { id:'ahmed-mohammed-ramadan', tag:'المدرسة المصرية الأصيلة', featured:[1,2,18,19,36,55,56] },
    { id:'taha-alnomani', tag:'عذوبة الترتيل والتجويد', featured:[1,12,18,19,36,55,67] },
    { id:'alsayed-saeed', tag:'سلطان القراء • سورة يوسف', featured:[12,1,3,18,19,36,55] },
    { id:'alsayed-metwally', tag:'عملاق التجويد والمقامات', featured:[1,2,12,18,19,36,55] }
  ];

  window.v10RenderDawlatView = function() {
    const panel = document.getElementById('dawlatPanel');
    if (!panel) return;
    const allSt = (typeof getAllLocalStations === 'function') ? getAllLocalStations() : (typeof BUILTIN_STATIONS !== 'undefined' ? BUILTIN_STATIONS : []);
    const cardsHtml = DAWLAT_IDS.map(meta => {
      const st = allSt.find(x => x.id === meta.id);
      if (!st) return '';
      const featChips = meta.featured.slice(0, 4).map(num => {
        const sn = (typeof SURAH_NAMES !== 'undefined' && SURAH_NAMES[num - 1]) || ('سورة ' + num);
        return `<button type="button" class="btn btn-sm" data-dawlat-surah="${st.id}:${num}">▶ ${sn}</button>`;
      }).join('');
      return `
        <div class="v10-dawlat-card">
          <div class="v10-dawlat-top">
            <div class="v10-dawlat-avatar">👑</div>
            <div style="min-width:0;flex:1;">
              <div class="v10-dawlat-name">${st.name}</div>
              <div class="v10-dawlat-tag">${meta.tag}</div>
            </div>
          </div>
          <div class="v10-dawlat-actions">
            <button type="button" class="btn btn-sm btn-primary" data-dawlat-all="${st.id}">📖 المصحف والسور (114)</button>
            <button type="button" class="btn btn-sm btn-gold" data-dawlat-live="${st.id}">📻 بث مباشر</button>
          </div>
          <div class="v10-dawlat-chips">${featChips}</div>
        </div>`;
    }).join('');

    panel.innerHTML = `
      <div class="v10-hub-hero">
        <div class="v10-hub-badge">👑 قسم مستقل • نجوم دولة التلاوة المصرية</div>
        <h3>عمالقة دولة التلاوة المصرية الـ 7</h3>
        <p>استمع للتلاوات النادرة والمحافل الخاشعة أو حمّل السور للاستماع أوفلاين بدون إنترنت.</p>
      </div>
      <div class="v10-dawlat-grid">${cardsHtml}</div>`;

    panel.querySelectorAll('[data-dawlat-all]').forEach(b => {
      b.onclick = () => {
        const st = allSt.find(x => x.id === b.getAttribute('data-dawlat-all'));
        if (st && typeof openSurahModal === 'function') openSurahModal(st);
      };
    });
    panel.querySelectorAll('[data-dawlat-live]').forEach(b => {
      b.onclick = () => {
        const st = allSt.find(x => x.id === b.getAttribute('data-dawlat-live'));
        if (st) playStation(st);
      };
    });
    panel.querySelectorAll('[data-dawlat-surah]').forEach(b => {
      b.onclick = () => {
        const [sid, snum] = b.getAttribute('data-dawlat-surah').split(':');
        const st = allSt.find(x => x.id === sid);
        if (st && typeof playSurah === 'function') playSurah(st, parseInt(snum, 10));
      };
    });
  };

  // --------------------------------------------------------------------------
  // 3. STANDALONE SECTION: 📖 قصص الأنبياء والصحابة (الموسوعة الكاملة — 50 قصة!)
  // --------------------------------------------------------------------------
  let storiesFilterTab = 'prophets';
  let storiesSearchTerm = '';

  window.v10RenderStoriesView = function() {
    const panel = document.getElementById('storiesPanel');
    if (!panel) return;
    let list = storiesFilterTab === 'prophets' ? PROPHETS_ALL
             : (storiesFilterTab === 'companions' ? COMPANIONS_ALL : [...PROPHETS_ALL, ...COMPANIONS_ALL]);
    const q = storiesSearchTerm.trim();
    if (q) list = list.filter(x => x.title.includes(q) || x.sub.includes(q) || x.body.includes(q));

    panel.innerHTML = `
      <div class="v10-hub-hero">
        <div class="v10-hub-badge">📖 موسوعة أوفلاين 100% + استماع صوتي</div>
        <h3>قصص الأنبياء (25 نبياً) وسير الصحابة (25 صحابياً)</h3>
        <p>جميع أنبياء الله المذكورين في القرآن الكريم والعشرة المبشرون وكبار الصحابة والصحابيات — مقروءة مع العِبرة وتذكرة مشاركة + إذاعات صوتية.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="btn btn-sm btn-primary" id="v10PlayAnbiyaRadio">📻 إذاعة قصص الأنبياء (مباشر)</button>
          <button type="button" class="btn btn-sm btn-gold" id="v10PlaySahabaRadio">📻 إذاعة صور من حياة الصحابة (مباشر)</button>
        </div>
      </div>

      <div class="v10-panel-card" style="margin-top:12px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;margin-bottom:12px;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${storiesFilterTab==='prophets'?'btn-primary':''}" data-st-tab="prophets">🕌 قصص الأنبياء (25)</button>
            <button type="button" class="btn btn-sm ${storiesFilterTab==='companions'?'btn-primary':''}" data-st-tab="companions">⚔️ قصص الصحابة (25)</button>
            <button type="button" class="btn btn-sm ${storiesFilterTab==='all'?'btn-primary':''}" data-st-tab="all">الكل (50)</button>
          </div>
          <input type="search" id="v10StoriesSearch" class="v10-search-input" style="max-width:260px;margin:0;" placeholder="ابحث باسم نبي أو صحابي..." value="${storiesSearchTerm.replace(/"/g, '&quot;')}" />
        </div>
        <div class="v10-stories-grid">
          ${list.map((st, idx) => `
            <div class="v10-story-item" onclick="window.v10OpenStory('${st.id}')">
              <div class="v10-story-t">${idx + 1}. ${st.title}</div>
              <div class="v10-story-s">${st.sub}</div>
            </div>`).join('') || '<div style="color:var(--text-secondary);padding:12px;">لا توجد قصة مطابقة للبحث</div>'}
        </div>
      </div>`;

    const r1 = document.getElementById('v10PlayAnbiyaRadio');
    if (r1) r1.onclick = () => playStation({ id:'alanbiya', name:'إذاعة قصص الأنبياء', url:'https://backup.qurango.net/radio/alanbiya', group:'قصص الأنبياء والصحابة' });
    const r2 = document.getElementById('v10PlaySahabaRadio');
    if (r2) r2.onclick = () => playStation({ id:'sahabah', name:'صور من حياة الصحابة والتابعين', url:'https://backup.qurango.net/radio/sahabah', group:'قصص الأنبياء والصحابة' });

    panel.querySelectorAll('[data-st-tab]').forEach(b => {
      b.onclick = () => { storiesFilterTab = b.getAttribute('data-st-tab'); window.v10RenderStoriesView(); };
    });
    const si = document.getElementById('v10StoriesSearch');
    if (si) {
      si.oninput = () => {
        storiesSearchTerm = si.value;
        const pos = si.selectionStart;
        window.v10RenderStoriesView();
        const ni = document.getElementById('v10StoriesSearch');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }
  };

  // --------------------------------------------------------------------------
  // 4. STANDALONE SECTION: 🎙️ خطب ودروس المشايخ (إذاعات علمية + 10 مشايخ + iTunes MP3)
  // --------------------------------------------------------------------------
  const CUSTOM_SERMONS_KEY = 'younis_v10_custom_sermons';
  let activeScholarId = null;
  const scholarEpisodesCache = {};

  function getCustomSermons() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_SERMONS_KEY) || '[]'); } catch { return []; }
  }

  async function loadScholarLectures(sch) {
    const box = document.getElementById('v10ScholarEpisodesBox');
    if (!box) return;
    if (scholarEpisodesCache[sch.id]) {
      renderScholarEpisodes(sch, scholarEpisodesCache[sch.id]);
      return;
    }
    box.innerHTML = `<div style="text-align:center;padding:18px;color:var(--text-secondary);">⏳ جاري جلب خطب ودروس <strong>${sch.name}</strong>...</div>`;
    try {
      const url = `https://itunes.apple.com/search?media=podcast&entity=podcastEpisode&limit=18&term=${encodeURIComponent(sch.query)}`;
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('HTTP');
      const data = await resp.json();
      const eps = (data.results || [])
        .filter(r => r.episodeUrl && (r.episodeUrl.startsWith('http://') || r.episodeUrl.startsWith('https://')))
        .map((r, i) => ({
          id: `${sch.id}_ep_${i}`,
          title: r.trackName || r.collectionName || ('درس ' + (i + 1)),
          sub: (r.collectionName || sch.name) + (r.trackTimeMillis ? ' • ' + Math.round(r.trackTimeMillis / 60000) + ' د' : ''),
          url: r.episodeUrl
        }));
      scholarEpisodesCache[sch.id] = eps;
      renderScholarEpisodes(sch, eps);
    } catch {
      scholarEpisodesCache[sch.id] = [];
      renderScholarEpisodes(sch, []);
    }
  }

  function renderScholarEpisodes(sch, eps) {
    const box = document.getElementById('v10ScholarEpisodesBox');
    if (!box) return;
    if (!eps.length) {
      box.innerHTML = `
        <div class="v10-panel-card" style="text-align:center;">
          <div style="margin-bottom:10px;color:var(--text-secondary);">لم يتم العثور على حلقات MP3 مباشرة حالياً لهذا الشيخ — يمكنك الاستماع للإذاعة المباشرة أو فتح دروسه على يوتيوب:</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="v10SchFallbackPlay">📻 تشغيل إذاعة علمية مباشرة</button>
            <a class="btn btn-sm btn-gold" href="${sch.yt}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ دروس ${sch.name} على يوتيوب</a>
          </div>
        </div>`;
      const fb = document.getElementById('v10SchFallbackPlay');
      if (fb) fb.onclick = () => playStation({ id: sch.id + '_live', name: 'دروس وتأملات — ' + sch.name, url: sch.fallbackUrl, group: 'خطب ودروس المشايخ' });
      return;
    }
    box.innerHTML = `
      <div class="v10-stories-grid">
        ${eps.map((ep, idx) => `
          <div class="v10-story-item">
            <div class="v10-story-t">${idx + 1}. ${ep.title}</div>
            <div class="v10-story-s" style="margin-bottom:8px;">${ep.sub}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-ep-play="${idx}">▶ استماع</button>
              <button type="button" class="btn btn-sm" data-ep-q="${idx}">+ طابور</button>
              <a class="btn btn-sm" href="${ep.url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ MP3</a>
            </div>
          </div>`).join('')}
      </div>`;
    box.querySelectorAll('[data-ep-play]').forEach(b => {
      b.onclick = () => {
        const ep = eps[parseInt(b.getAttribute('data-ep-play'), 10)];
        if (ep) playStation({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'خطب ودروس المشايخ' });
      };
    });
    box.querySelectorAll('[data-ep-q]').forEach(b => {
      b.onclick = () => {
        const ep = eps[parseInt(b.getAttribute('data-ep-q'), 10)];
        if (ep && window.v10AddToQueue) window.v10AddToQueue({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'خطب ودروس المشايخ' });
      };
    });
  }

  window.v10RenderSermonsView = function() {
    const panel = document.getElementById('sermonsPanel');
    if (!panel) return;
    if (activeScholarId) {
      const sch = SCHOLARS_ALL.find(x => x.id === activeScholarId);
      if (!sch) { activeScholarId = null; window.v10RenderSermonsView(); return; }
      panel.innerHTML = `
        <div class="v10-hub-hero">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <div class="v10-hub-badge">🎙️ خطب ودروس مسجلة</div>
              <h3 style="margin:6px 0 4px;">${sch.name}</h3>
              <p style="margin:0;">${sch.title}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="v10SchLiveBtn">📻 إذاعة علمية فورية</button>
              <a class="btn btn-sm btn-gold" href="${sch.yt}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
              <button type="button" class="btn btn-sm" id="v10SchBackBtn">← كل المشايخ</button>
            </div>
          </div>
        </div>
        <div id="v10ScholarEpisodesBox" style="margin-top:12px;"></div>`;
      document.getElementById('v10SchBackBtn').onclick = () => { activeScholarId = null; window.v10RenderSermonsView(); };
      document.getElementById('v10SchLiveBtn').onclick = () => playStation({ id: sch.id + '_live', name: 'دروس — ' + sch.name, url: sch.fallbackUrl, group: 'خطب ودروس المشايخ' });
      loadScholarLectures(sch);
      return;
    }

    const liveLectures = [
      { id:'tafseer', name:'إذاعة التفسير العام', url:'https://backup.qurango.net/radio/tafseer', desc:'تفسير الآيات وخواطر إيمانية 24 ساعة' },
      { id:'mukhtasartafsir', name:'المختصر في تفسير القرآن', url:'https://backup.qurango.net/radio/mukhtasartafsir', desc:'شرح موجز وميسر لكتاب الله' },
      { id:'fi-zilal-alsiyra', name:'في ظلال السيرة النبوية (400 حلقة)', url:'https://backup.qurango.net/radio/fi_zilal_alsiyra', desc:'سلسلة السيرة العطرة متواصلة' },
      { id:'fatwa', name:'إذاعة الفتاوى الشرعية العامة', url:'https://backup.qurango.net/radio/fatwa', desc:'أحكام وفتاوى موثوقة لكبار العلماء' },
      { id:'riyad', name:'دروس رياض الصالحين', url:'https://backup.qurango.net/radio/riyad', desc:'أحاديث الآداب والرقائق والأخلاق' },
      { id:'binbaz', name:'الاختيارات الفقهية للشيخ ابن باز', url:'https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz', desc:'دروس فقه العبادات والمعاملات' }
    ];
    const customList = getCustomSermons();

    panel.innerHTML = `
      <div class="v10-hub-hero">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            <div class="v10-hub-badge">🎙️ قسم مستقل • الخطب والدروس والمواعظ</div>
            <h3>خطب ودروس كبار المشايخ</h3>
            <p>اختر شيخك المفضل للاستماع لخطبه ودروسه الصوتية المسجلة، أو استمع لإذاعات التفسير والسيرة والفتاوى المباشرة.</p>
          </div>
          <button type="button" class="btn btn-sm btn-gold" id="v10AddCustomSermonBtn">+ أضف رابط خطبة / درس</button>
        </div>
      </div>

      <div class="v10-panel-card">
        <div class="v10-card-head"><h4>🌟 مكتبة المشايخ (اضغط لفتح الخطب والدروس الصوتية)</h4></div>
        <div class="v10-stories-grid">
          ${SCHOLARS_ALL.map(s => `
            <div class="v10-story-item" data-open-scholar="${s.id}">
              <div class="v10-story-t">🎙️ ${s.name}</div>
              <div class="v10-story-s">${s.title}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="v10-panel-card">
        <div class="v10-card-head"><h4>📻 إذاعات الدروس والتفسير والفتاوى المباشرة (24 ساعة)</h4></div>
        <div class="v10-stories-grid">
          ${liveLectures.map((l, i) => `
            <div class="v10-story-item" data-live-lec="${i}">
              <div class="v10-story-t">▶ ${l.name}</div>
              <div class="v10-story-s">${l.desc}</div>
            </div>`).join('')}
        </div>
      </div>

      ${customList.length ? `
        <div class="v10-panel-card">
          <div class="v10-card-head"><h4>📌 خطبي ودروسي المضافة (${customList.length})</h4></div>
          <div class="v10-stories-grid">
            ${customList.map((c, i) => `
              <div class="v10-story-item" data-cust-serm="${i}">
                <div class="v10-story-t">▶ ${c.name}</div>
                <div class="v10-story-s">درس مضاف بواسطة المستخدم</div>
              </div>`).join('')}
          </div>
        </div>` : ''}`;

    panel.querySelectorAll('[data-open-scholar]').forEach(el => {
      el.onclick = () => { activeScholarId = el.getAttribute('data-open-scholar'); window.v10RenderSermonsView(); };
    });
    panel.querySelectorAll('[data-live-lec]').forEach(el => {
      el.onclick = () => {
        const l = liveLectures[parseInt(el.getAttribute('data-live-lec'), 10)];
        if (l) playStation({ id: l.id, name: l.name, url: l.url, group: 'خطب ودروس المشايخ' });
      };
    });
    panel.querySelectorAll('[data-cust-serm]').forEach(el => {
      el.onclick = () => {
        const idx = parseInt(el.getAttribute('data-cust-serm'), 10);
        const c = customList[idx];
        if (c) playStation({ id: 'cserm_' + idx, name: c.name, url: c.url, group: 'خطب ودروس المشايخ' });
      };
    });
    const addBtn = document.getElementById('v10AddCustomSermonBtn');
    if (addBtn) addBtn.onclick = () => {
      const name = prompt('اسم الخطبة أو الدرس والشيخ:');
      if (!name) return;
      const url = prompt('رابط الصوت المباشر (HTTPS MP3 / M3U8):');
      if (!url) return;
      const list = getCustomSermons();
      list.unshift({ name: name.trim(), url: url.trim() });
      localStorage.setItem(CUSTOM_SERMONS_KEY, JSON.stringify(list));
      window.v10RenderSermonsView();
      if (typeof showToast === 'function') showToast('✅ تمت إضافة الدرس بنجاح');
    };
  };

  // --------------------------------------------------------------------------
  // 5. Add Clean Quick-Jump Strip on Home View for the 3 New Standalone Sections
  // --------------------------------------------------------------------------
  function injectHomeQuickShortcuts() {
    const homeEl = document.getElementById('homePanel');
    if (!homeEl || document.getElementById('v101HomeQuickRow')) return;
    const row = document.createElement('div');
    row.id = 'v101HomeQuickRow';
    row.className = 'v101-home-quick-row';
    row.innerHTML = `
      <button type="button" class="v101-qbtn" data-go-cat="DAWLAT_TILAWA"><span>👑</span><span>دولة التلاوة (7)</span></button>
      <button type="button" class="v101-qbtn" data-go-cat="STORIES"><span>📖</span><span>القصص (50)</span></button>
      <button type="button" class="v101-qbtn" data-go-cat="SERMONS"><span>🎙️</span><span>خطب ودروس</span></button>`;
    row.querySelectorAll('[data-go-cat]').forEach(b => {
      b.onclick = () => { if (typeof switchCategory === 'function') switchCategory(b.getAttribute('data-go-cat')); };
    });
    homeEl.appendChild(row);
  }

  function balanceDesktopHomeLayout() {
    const homeEl = document.getElementById('homePanel');
    if (!homeEl) return;
    const grid = homeEl.querySelector('.v8-home-grid');
    const gem = homeEl.querySelector('.v8-gem-card');
    if (grid && gem && gem.parentElement !== homeEl) {
      // Place "نفحة اليوم" cleanly full-width right after the balanced 2-column Hero + 4-Cards grid!
      grid.insertAdjacentElement('afterend', gem);
    }
  }

  if (typeof window.v8RenderHomeView === 'function') {
    const origH = window.v8RenderHomeView;
    window.v8RenderHomeView = function() { origH(); balanceDesktopHomeLayout(); injectHomeQuickShortcuts(); };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { bindV101StudioLivePreview(); balanceDesktopHomeLayout(); injectHomeQuickShortcuts(); });
  else { bindV101StudioLivePreview(); balanceDesktopHomeLayout(); injectHomeQuickShortcuts(); }
})();


/* ===== MODULE: v10.3-archive-sermons-compass-audio-fix.js ===== */
(function initV103Fixes() {
  const VERIFIED_SCHOLARS = [{"id": "sh_shaarawi", "name": "الشيخ محمد متولي الشعراوي", "title": "إمام الدعاة • لقاء الإيمان وخواطر التفسير", "archiveIds": ["moharram1965_gmail_0707", "Khwater.El-Sharawy.Fi.Tafsir.EL-Quran-Karim-Up-By-mUSLEm"], "fallbackUrl": "https://backup.qurango.net/radio/tafseer", "yt": "https://www.youtube.com/results?search_query=%D8%AE%D9%88%D8%A7%D8%B7%D8%B1+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%A7%D9%84%D8%B4%D8%B9%D8%B1%D8%A7%D9%88%D9%8A"}, {"id": "sh_kishk", "name": "الشيخ عبد الحميد كشك", "title": "فارس المنابر • 385 خطبة ومحاضرة صوتية", "archiveIds": ["Lectures-voice-abd-hamid-Kishk-mp3_koonoz_blogspot_com_3", "Way2sona_20160402_2226"], "fallbackUrl": "https://backup.qurango.net/radio/sahabah", "yt": "https://www.youtube.com/results?search_query=%D8%AE%D8%B7%D8%A8+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D9%83%D8%B4%D9%83"}, {"id": "sh_uthaymeen", "name": "الشيخ محمد بن صالح العثيمين", "title": "العلامة الفقيه • شروح وفتاوى ودروس المسجد الحرام", "archiveIds": ["Uthaymin-doros", "005_20210715_20210715"], "fallbackUrl": "https://backup.qurango.net/radio/fatwa", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%A7%D8%A8%D9%86+%D8%B9%D8%AB%D9%8A%D9%85%D9%8A%D9%86"}, {"id": "sh_awadi", "name": "الشيخ نبيل العوضي", "title": "سلسلة قصص الأنبياء الكاملة والرقائق", "archiveIds": ["Nabil_Al_Awadi_Stories_Of_The_Prophets", "qasas-anbiya"], "fallbackUrl": "https://backup.qurango.net/radio/alanbiya", "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D9%86%D8%A8%D9%8A%D9%84+%D8%A7%D9%84%D8%B9%D9%88%D8%B6%D9%8A"}, {"id": "sh_abdelkafi", "name": "د. عمر عبد الكافي", "title": "القلوب السليمة وصفوة الصفوة والدار الآخرة", "archiveIds": ["Al9alb-Assalim_Omar-abdlkafi-mp3", "Safwat_Assafwa_Mp3_H.Q_up-by-muslem"], "fallbackUrl": "https://backup.qurango.net/radio/fi_zilal_alsiyra", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%B9%D9%85%D8%B1+%D8%B9%D8%A8%D8%AF+%D8%A7%D9%84%D9%83%D8%A7%D9%81%D9%8A"}, {"id": "sh_maghamsi", "name": "الشيخ صالح المغامسي", "title": "190+ موعظة وتأملات قرآنية ورقائق هادئة", "archiveIds": ["way2sona_20160319_1532", "way2sona_20151223_2114"], "fallbackUrl": "https://backup.qurango.net/radio/mukhtasartafsir", "yt": "https://www.youtube.com/results?search_query=%D8%AA%D8%A3%D9%85%D9%84%D8%A7%D8%AA+%D8%B5%D8%A7%D9%84%D8%AD+%D8%A7%D9%84%D9%85%D8%BA%D8%A7%D9%85%D8%B3%D9%8A"}, {"id": "sh_khamees", "name": "الشيخ عثمان الخميس", "title": "قصص الأنبياء والتاريخ الإسلامي والفقه الميسر", "archiveIds": ["Qisas_al_Anbiya", "Last_515"], "fallbackUrl": "https://backup.qurango.net/radio/saheh-bokharee", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%B9%D8%AB%D9%85%D8%A7%D9%86+%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3"}, {"id": "sh_serjani", "name": "د. راغب السرجاني", "title": "سلسلة السيرة النبوية الكاملة والتاريخ الإسلامي", "archiveIds": ["040_20211108", "sera_nabawia_dr_ragheb"], "fallbackUrl": "https://backup.qurango.net/radio/fi_zilal_alsiyra", "yt": "https://www.youtube.com/results?search_query=%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A9+%D8%A7%D9%84%D9%86%D8%A8%D9%88%D9%8A%D8%A9+%D8%B1%D8%A7%D8%BA%D8%A8+%D8%A7%D9%84%D8%B3%D8%B1%D8%AC%D8%A7%D9%86%D9%8A"}, {"id": "sh_ghazali", "name": "الشيخ محمد الغزالي", "title": "سلسلة خُلق المسلم ولقاءات فكرية ودعوية", "archiveIds": ["42482016", "ShahedAlaAlasr"], "fallbackUrl": "https://backup.qurango.net/radio/riyad", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D9%85%D8%AD%D9%85%D8%AF+%D8%A7%D9%84%D8%BA%D8%B2%D8%A7%D9%84%D9%8A"}, {"id": "sh_samir", "name": "الشيخ سمير مصطفى", "title": "70+ خطبة ودروس السيرة النبوية والرقائق", "archiveIds": ["20231226_20231226_1901", "islami-888"], "fallbackUrl": "https://backup.qurango.net/radio/shmaeel", "yt": "https://www.youtube.com/results?search_query=%D8%AF%D8%B1%D9%88%D8%B3+%D8%A7%D9%84%D8%B4%D9%8A%D8%AE+%D8%B3%D9%85%D9%8A%D8%B1+%D9%85%D8%B5%D8%B7%D9%81%D9%89"}];

  // --------------------------------------------------------------------------
  // 1. ANDROID EXOPLAYER AUTOMATIC FALLBACK TO WEBVIEW AUDIO IF ANY STREAM FAILS
  // --------------------------------------------------------------------------
  window.v10OnNativeAudioError = function(failedUrl) {
    if (!window.v10NativeActive) return;
    window.v10NativeActive = false;
    window.v10BypassNativeOnce = true;
    const url = failedUrl || window.v10LastNativeUrl || (state.currentStation && state.currentStation.url);
    if (url && typeof playStreamUrl === 'function') {
      playStreamUrl(url, window.v10LastNativeResume || 0);
    }
  };

  // --------------------------------------------------------------------------
  // 2. VERIFIED INTERNET ARCHIVE (archive.org) SERMONS & LECTURES ENGINE
  //    Direct HTTPS MP3 playback inside Younis Radio + Search + Pagination!
  // --------------------------------------------------------------------------
  const CUSTOM_SERMONS_KEY = 'younis_v10_custom_sermons';
  const archiveCache = {};
  let activeSchId = null;
  let schSearchTerm = '';
  let schLimit = 24;

  function getCustomSermons() {
    try { return JSON.parse(localStorage.getItem(CUSTOM_SERMONS_KEY) || '[]'); } catch { return []; }
  }

  function cleanArchiveTitle(rawName, metaTitle) {
    let t = (metaTitle || rawName || '').toString().trim();
    t = t.replace(/\.(mp3|ogg|m4a|wav)$/i, '').replace(/_64kb$/i, '').replace(/[_]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    return t || 'درس صوتي';
  }

  function fmtDur(lenVal) {
    if (!lenVal) return '';
    if (String(lenVal).includes(':')) return String(lenVal);
    const sec = Math.round(parseFloat(lenVal) || 0);
    if (sec <= 0) return '';
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')} د`;
  }

  async function fetchArchiveCollection(identifier) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 14000) : null;
    const resp = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, ctrl ? { signal: ctrl.signal } : undefined);
    if (tmr) clearTimeout(tmr);
    if (!resp.ok) throw new Error('HTTP ' + resp.status);
    const data = await resp.json();
    const files = Array.isArray(data.files) ? data.files : [];

    // Prefer MP3 first, fallback to OGG/M4A; avoid _64kb duplicate if main MP3 exists
    const mp3s = files.filter(f => f && f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name));
    let audioFiles = mp3s.length ? mp3s : files.filter(f => f && f.name && /\.(mp3|ogg|m4a)$/i.test(f.name));
    audioFiles.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar', { numeric: true }));

    return audioFiles.map((f, i) => ({
      id: `${identifier}_${i}`,
      title: cleanArchiveTitle(f.name, f.title),
      dur: fmtDur(f.length),
      sizeMb: f.size ? (parseFloat(f.size) / 1048576).toFixed(1) + ' MB' : '',
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${f.name.split('/').map(encodeURIComponent).join('/')}`
    }));
  }

  async function loadArchiveForScholar(sch) {
    const box = document.getElementById('v103ScholarListBox');
    if (!box) return;
    if (archiveCache[sch.id]) {
      renderScholarAudioList(sch, archiveCache[sch.id]);
      return;
    }
    box.innerHTML = `<div style="text-align:center;padding:22px;color:var(--text-secondary);">⏳ جاري جلب مكتبة <strong>${sch.name}</strong> من الأرشيف الصوتي المباشر...</div>`;

    let collected = [];
    for (const aid of sch.archiveIds) {
      try {
        const list = await fetchArchiveCollection(aid);
        if (list.length > 0) {
          collected = list;
          break;
        }
      } catch {}
    }
    archiveCache[sch.id] = collected;
    renderScholarAudioList(sch, collected);
  }

  function renderScholarAudioList(sch, allEps) {
    const box = document.getElementById('v103ScholarListBox');
    if (!box) return;
    if (!allEps.length) {
      box.innerHTML = `
        <div class="v10-panel-card" style="text-align:center;">
          <div style="margin-bottom:10px;color:var(--text-secondary);">تعذّر الاتصال بالأرشيف الصوتي حالياً — جرّب الإذاعة المباشرة أو أعد المحاولة:</div>
          <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm btn-primary" id="v103RetrySch">🔄 إعادة المحاولة</button>
            <button type="button" class="btn btn-sm btn-gold" id="v103FbLive">📻 إذاعة علمية مباشرة</button>
            <a class="btn btn-sm" href="${sch.yt}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
          </div>
        </div>`;
      const rt = document.getElementById('v103RetrySch');
      if (rt) rt.onclick = () => { delete archiveCache[sch.id]; loadArchiveForScholar(sch); };
      const fb = document.getElementById('v103FbLive');
      if (fb) fb.onclick = () => playStation({ id: sch.id + '_live', name: 'دروس — ' + sch.name, url: sch.fallbackUrl, group: 'خطب ودروس المشايخ' });
      return;
    }

    const q = schSearchTerm.trim().toLowerCase();
    const filtered = q ? allEps.filter(e => e.title.toLowerCase().includes(q)) : allEps;
    const shown = filtered.slice(0, schLimit);

    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:12.5px;color:var(--gold,#fbbf24);font-weight:800;">🎧 متاح ${filtered.length} خطبة ودرس MP3 جاهز للتشغيل المباشر</span>
        <input type="search" id="v103SchSearchIn" class="v10-search-input" style="max-width:280px;margin:0;" placeholder="ابحث باسم الخطبة أو الموضوع..." value="${schSearchTerm.replace(/"/g, '&quot;')}" />
      </div>
      <div class="v10-stories-grid">
        ${shown.map((ep, idx) => `
          <div class="v10-story-item">
            <div class="v10-story-t">${idx + 1}. ${ep.title}</div>
            <div class="v10-story-s" style="margin-bottom:8px;">${[ep.dur, ep.sizeMb, 'MP3 مباشر'].filter(Boolean).join(' • ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-aep-play="${idx}">▶ تشغيل داخل الراديو</button>
              <button type="button" class="btn btn-sm" data-aep-q="${idx}">+ طابور</button>
              <a class="btn btn-sm" href="${ep.url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ تحميل</a>
            </div>
          </div>`).join('') || '<div style="padding:14px;color:var(--text-secondary);">لا توجد خطبة مطابقة لهذا البحث</div>'}
      </div>
      ${shown.length < filtered.length ? `<div style="text-align:center;margin-top:12px;"><button type="button" class="btn btn-sm btn-gold" id="v103LoadMoreEps">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button></div>` : ''}`;

    const si = document.getElementById('v103SchSearchIn');
    if (si) {
      si.oninput = () => {
        schSearchTerm = si.value; schLimit = 24;
        const pos = si.selectionStart;
        renderScholarAudioList(sch, allEps);
        const ni = document.getElementById('v103SchSearchIn');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }
    const lm = document.getElementById('v103LoadMoreEps');
    if (lm) lm.onclick = () => { schLimit += 24; renderScholarAudioList(sch, allEps); };

    box.querySelectorAll('[data-aep-play]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-aep-play'), 10)];
        if (ep) {
          playStation({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'خطب ودروس المشايخ', isRecorded: true });
        }
      };
    });
    box.querySelectorAll('[data-aep-q]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-aep-q'), 10)];
        if (ep && window.v10AddToQueue) window.v10AddToQueue({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'خطب ودروس المشايخ', isRecorded: true });
      };
    });
  }

  window.v10RenderSermonsView = function() {
    const panel = document.getElementById('sermonsPanel');
    if (!panel) return;
    if (activeSchId) {
      const sch = VERIFIED_SCHOLARS.find(x => x.id === activeSchId);
      if (!sch) { activeSchId = null; window.v10RenderSermonsView(); return; }
      panel.innerHTML = `
        <div class="v10-hub-hero">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <div class="v10-hub-badge">🎙️ مكتبة MP3 مباشرة من الأرشيف الصوتي</div>
              <h3 style="margin:6px 0 4px;">${sch.name}</h3>
              <p style="margin:0;">${sch.title}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" id="v103SchLiveBtn">📻 إذاعة علمية فورية</button>
              <a class="btn btn-sm btn-gold" href="${sch.yt}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
              <button type="button" class="btn btn-sm" id="v103SchBackBtn">← كل المشايخ</button>
            </div>
          </div>
        </div>
        <div id="v103ScholarListBox" style="margin-top:12px;"></div>`;
      document.getElementById('v103SchBackBtn').onclick = () => { activeSchId = null; schSearchTerm = ''; schLimit = 24; window.v10RenderSermonsView(); };
      document.getElementById('v103SchLiveBtn').onclick = () => playStation({ id: sch.id + '_live', name: 'دروس — ' + sch.name, url: sch.fallbackUrl, group: 'خطب ودروس المشايخ' });
      loadArchiveForScholar(sch);
      return;
    }

    const liveLectures = [
      { id:'tafseer', name:'إذاعة التفسير العام', url:'https://backup.qurango.net/radio/tafseer', desc:'تفسير الآيات وخواطر إيمانية 24 ساعة' },
      { id:'mukhtasartafsir', name:'المختصر في تفسير القرآن', url:'https://backup.qurango.net/radio/mukhtasartafsir', desc:'شرح موجز وميسر لكتاب الله' },
      { id:'fi-zilal-alsiyra', name:'في ظلال السيرة النبوية (400 حلقة)', url:'https://backup.qurango.net/radio/fi_zilal_alsiyra', desc:'سلسلة السيرة العطرة متواصلة' },
      { id:'fatwa', name:'إذاعة الفتاوى الشرعية العامة', url:'https://backup.qurango.net/radio/fatwa', desc:'أحكام وفتاوى موثوقة لكبار العلماء' },
      { id:'riyad', name:'دروس رياض الصالحين', url:'https://backup.qurango.net/radio/riyad', desc:'أحاديث الآداب والرقائق والأخلاق' },
      { id:'binbaz', name:'الاختيارات الفقهية للشيخ ابن باز', url:'https://backup.qurango.net/radio/alaikhtiarat_alfiqhayh_bin_baz', desc:'دروس فقه العبادات والمعاملات' }
    ];
    const customList = getCustomSermons();

    panel.innerHTML = `
      <div class="v10-hub-hero">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            <div class="v10-hub-badge">🎙️ قسم مستقل • الخطب والدروس المسجلة والمباشرة</div>
            <h3>خطب ودروس كبار المشايخ (MP3 مباشر داخل الراديو)</h3>
            <p>اضغط على أي شيخ لعرض قائمة خطبه ودروسه الصوتية المسجلة وتشغيل أي خطبة بالاسم مباشرة داخل يونس راديو.</p>
          </div>
          <button type="button" class="btn btn-sm btn-gold" id="v103AddCustBtn">+ أضف رابط خطبة</button>
        </div>
      </div>

      <div class="v10-panel-card">
        <div class="v10-card-head"><h4>🌟 اختر الشيخ لفتح مكتبة خطبه ودروسه (10 مشايخ)</h4></div>
        <div class="v10-stories-grid">
          ${VERIFIED_SCHOLARS.map(s => `
            <div class="v10-story-item" data-v103-sch="${s.id}">
              <div class="v10-story-t">🎙️ ${s.name}</div>
              <div class="v10-story-s">${s.title}</div>
            </div>`).join('')}
        </div>
      </div>

      <div class="v10-panel-card">
        <div class="v10-card-head"><h4>📻 إذاعات التفسير والسيرة والفتاوى المباشرة (24 ساعة)</h4></div>
        <div class="v10-stories-grid">
          ${liveLectures.map((l, i) => `
            <div class="v10-story-item" data-v103-live="${i}">
              <div class="v10-story-t">▶ ${l.name}</div>
              <div class="v10-story-s">${l.desc}</div>
            </div>`).join('')}
        </div>
      </div>

      ${customList.length ? `
        <div class="v10-panel-card">
          <div class="v10-card-head"><h4>📌 خطبي ودروسي المضافة (${customList.length})</h4></div>
          <div class="v10-stories-grid">
            ${customList.map((c, i) => `
              <div class="v10-story-item" data-v103-cust="${i}">
                <div class="v10-story-t">▶ ${c.name}</div>
                <div class="v10-story-s">درس مضاف بواسطة المستخدم</div>
              </div>`).join('')}
          </div>
        </div>` : ''}`;

    panel.querySelectorAll('[data-v103-sch]').forEach(el => {
      el.onclick = () => { activeSchId = el.getAttribute('data-v103-sch'); schSearchTerm = ''; schLimit = 24; window.v10RenderSermonsView(); };
    });
    panel.querySelectorAll('[data-v103-live]').forEach(el => {
      el.onclick = () => {
        const l = liveLectures[parseInt(el.getAttribute('data-v103-live'), 10)];
        if (l) playStation({ id: l.id, name: l.name, url: l.url, group: 'خطب ودروس المشايخ' });
      };
    });
    panel.querySelectorAll('[data-v103-cust]').forEach(el => {
      el.onclick = () => {
        const idx = parseInt(el.getAttribute('data-v103-cust'), 10);
        const c = customList[idx];
        if (c) playStation({ id: 'cserm_' + idx, name: c.name, url: c.url, group: 'خطب ودروس المشايخ', isRecorded: true });
      };
    });
    const ab = document.getElementById('v103AddCustBtn');
    if (ab) ab.onclick = () => {
      const name = prompt('اسم الخطبة أو الدرس والشيخ:'); if (!name) return;
      const url = prompt('رابط الصوت المباشر (HTTPS MP3):'); if (!url) return;
      const list = getCustomSermons(); list.unshift({ name: name.trim(), url: url.trim() });
      localStorage.setItem(CUSTOM_SERMONS_KEY, JSON.stringify(list));
      window.v10RenderSermonsView();
      if (typeof showToast === 'function') showToast('✅ تمت إضافة الدرس بنجاح');
    };
  };

  // --------------------------------------------------------------------------
  // 3. REAL WORKING QIBLA COMPASS (Android Native SensorManager + Clean Web Mobile)
  // --------------------------------------------------------------------------
  let smoothHeading = null;
  let webAbsActive = false;
  let webCompassRunning = false;

  function applyCompassHeading(rawDeg) {
    if (typeof rawDeg !== 'number' || Number.isNaN(rawDeg)) return;
    const h = ((rawDeg % 360) + 360) % 360;
    if (smoothHeading === null) smoothHeading = h;
    else {
      let delta = ((h - smoothHeading + 540) % 360) - 180;
      smoothHeading = (smoothHeading + delta * 0.25 + 360) % 360;
    }
    const svg = document.getElementById('qiblaCompassSvg');
    if (svg) {
      svg.style.transition = 'transform 0.09s linear';
      svg.style.transform = `rotate(${-smoothHeading}deg)`;
    }
    const bearingMatch = (document.getElementById('qiblaAngleBadge')?.textContent || '').match(/(\d+)/);
    const qBearing = bearingMatch ? parseInt(bearingMatch[1], 10) : 0;
    const diff = Math.abs(((smoothHeading - qBearing + 540) % 360) - 180);
    const noteEl = document.getElementById('qiblaLocationNote');
    const dialWrap = document.querySelector('.compass-dial-wrap');
    const isAligned = diff <= 5;
    if (isAligned) {
      if (dialWrap) dialWrap.classList.add('v112-qibla-aligned');
      if (!window._v112QiblaLocked) {
        window._v112QiblaLocked = true;
        if (window.AndroidBridge && typeof window.AndroidBridge.vibrateQiblaAlign === 'function') {
          try { window.AndroidBridge.vibrateQiblaAlign(); } catch {}
        } else if (navigator.vibrate) {
          try { navigator.vibrate([45, 70, 55]); } catch {}
        }
        if (window._v112QiblaSoundEnabled && typeof playGentleChime === 'function') {
          try { playGentleChime(); } catch {}
        }
      }
    } else {
      if (dialWrap) dialWrap.classList.remove('v112-qibla-aligned');
      if (diff > 12) window._v112QiblaLocked = false;
    }
    if (noteEl) {
      if (isAligned) {
        noteEl.textContent = `✅ أنت الآن باتجاه القبلة تماماً (${Math.round(smoothHeading)}°) 🕋`;
        noteEl.style.color = 'var(--accent, #10b981)';
      } else {
        noteEl.textContent = `اتجاه هاتفك: ${Math.round(smoothHeading)}° • وجّه السهم الذهبي للأعلى (${qBearing}°)`;
        noteEl.style.color = '';
      }
    }
  }

  // Callback invoked directly by Android Kotlin SensorManager!
  window.v10OnNativeCompassHeading = function(deg) {
    applyCompassHeading(deg);
  };

  function onWebAbsOrient(ev) {
    if (typeof ev.alpha === 'number' && !Number.isNaN(ev.alpha)) {
      webAbsActive = true;
      applyCompassHeading((360 - ev.alpha) % 360);
    }
  }
  function onWebOrient(ev) {
    if (typeof ev.webkitCompassHeading === 'number' && !Number.isNaN(ev.webkitCompassHeading)) {
      applyCompassHeading(ev.webkitCompassHeading);
    } else if (!webAbsActive && ev.absolute === true && typeof ev.alpha === 'number' && !Number.isNaN(ev.alpha)) {
      applyCompassHeading((360 - ev.alpha) % 360);
    }
  }

  async function startV103Compass(isManualClick) {
    smoothHeading = null;
    // 1. Native Android APK SensorManager (100% reliable!)
    if (window.AndroidBridge && typeof window.AndroidBridge.startCompass === 'function') {
      try {
        const ok = window.AndroidBridge.startCompass();
        if (ok && isManualClick && typeof showToast === 'function') showToast('🧭 تم تفعيل حساس البوصلة المغناطيسية بنجاح');
        if (!ok && isManualClick && typeof showToast === 'function') showToast('هذا الجهاز لا يحتوي على حساس بوصلة — يمكنك الاعتماد على زاوية القبلة بالدرجات');
        return;
      } catch {}
    }
    // 2. Clean Web Mobile Compass (no dual-event clash!)
    try {
      if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        const perm = await DeviceOrientationEvent.requestPermission();
        if (perm !== 'granted') { if (isManualClick && typeof showToast === 'function') showToast('لم يتم منح صلاحية حساس البوصلة'); return; }
      }
      webAbsActive = false;
      window.removeEventListener('deviceorientationabsolute', onWebAbsOrient, true);
      window.removeEventListener('deviceorientation', onWebOrient, true);
      window.addEventListener('deviceorientationabsolute', onWebAbsOrient, true);
      window.addEventListener('deviceorientation', onWebOrient, true);
      webCompassRunning = true;
      if (isManualClick && typeof showToast === 'function') showToast('🧭 تم تفعيل البوصلة — حرّك هاتفك بشكل رقم 8 للمعايرة');
    } catch {
      if (isManualClick && typeof showToast === 'function') showToast('الجهاز لا يدعم حساس البوصلة — اعتمد على زاوية القبلة الثابتة');
    }
  }

  function stopV103Compass() {
    if (window.AndroidBridge && typeof window.AndroidBridge.stopCompass === 'function') {
      try { window.AndroidBridge.stopCompass(); } catch {}
    }
    if (webCompassRunning) {
      window.removeEventListener('deviceorientationabsolute', onWebAbsOrient, true);
      window.removeEventListener('deviceorientation', onWebOrient, true);
      webCompassRunning = false;
    }
  }

  function wireV103Compass() {
    const enableBtn = document.getElementById('enableCompassSensorBtn');
    if (enableBtn) {
      // Replace conflicting v4 handler cleanly
      const clone = enableBtn.cloneNode(true);
      enableBtn.parentNode.replaceChild(clone, enableBtn);
      clone.onclick = () => startV103Compass(true);
    }
    // Auto-start compass when qiblaModal opens & auto-stop when it closes!
    const qm = document.getElementById('qiblaModal');
    if (qm) {
      const mo = new MutationObserver(() => {
        if (qm.classList.contains('open')) startV103Compass(false);
        else stopV103Compass();
      });
      mo.observe(qm, { attributes: true, attributeFilter: ['class'] });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireV103Compass);
  else wireV103Compass();
})();


/* ===== MODULE: v10.4-stories-scholars-friday-updater-symmetry.js ===== */
(function initV104Upgrade() {
  const STORY_SCHOLARS = [{"id": "st_awadi", "name": "الشيخ نبيل العوضي", "title": "سلسلة قصص الأنبياء الكاملة (MP3 مباشر)", "archiveIds": ["Nabil_Al_Awadi_Stories_Of_The_Prophets", "qasas-anbiya", "way_12_20160523"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D9%86%D8%A8%D9%8A%D9%84+%D8%A7%D9%84%D8%B9%D9%88%D8%B6%D9%8A"}, {"id": "st_nawaf", "name": "الشيخ نواف السالم", "title": "قصص الأنبياء شرح مبسط وممتع", "archiveIds": ["20240222_20240222_1914"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D9%86%D9%88%D8%A7%D9%81+%D8%A7%D9%84%D8%B3%D8%A7%D9%84%D9%85"}, {"id": "st_suwaidan", "name": "د. طارق السويدان", "title": "السيرة النبوية (22 حلقة) وقصص الأنبياء", "archiveIds": ["scrom.miui.gallery", "1_20210202_20210202_0732"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D8%B7%D8%A7%D8%B1%D9%82+%D8%A7%D9%84%D8%B3%D9%88%D9%8A%D8%AF%D8%A7%D9%86"}, {"id": "st_khamees", "name": "الشيخ عثمان الخميس", "title": "قصص الأنبياء والتاريخ وسير الصحابة", "archiveIds": ["Qisas_al_Anbiya", "Last_515"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D8%B9%D8%AB%D9%85%D8%A7%D9%86+%D8%A7%D9%84%D8%AE%D9%85%D9%8A%D8%B3"}, {"id": "st_mashari", "name": "الشيخ بدر المشاري", "title": "مواقف الصحابة وسيرة النبي ﷺ بأسلوب مؤثر", "archiveIds": ["way2sona_20160410"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%B5%D8%AD%D8%A7%D8%A8%D8%A9+%D8%A8%D8%AF%D8%B1+%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%8A"}, {"id": "st_abdelkafi", "name": "د. عمر عبد الكافي", "title": "صفوة الصفوة وقصص الأنبياء والصحابة", "archiveIds": ["Safwat_Assafwa_Mp3_H.Q_up-by-muslem", "Al9alb-Assalim_Omar-abdlkafi-mp3"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D8%B9%D9%85%D8%B1+%D8%B9%D8%A8%D8%AF+%D8%A7%D9%84%D9%83%D8%A7%D9%81%D9%8A"}, {"id": "st_masry", "name": "الشيخ محمود المصري", "title": "قصص الرسول ﷺ وأصحاب الرسول", "archiveIds": ["way2sona_20170607_0840"], "yt": "https://www.youtube.com/results?search_query=%D9%82%D8%B5%D8%B5+%D8%A7%D9%84%D8%A7%D9%86%D8%A8%D9%8A%D8%A7%D8%A1+%D9%85%D8%AD%D9%85%D9%88%D8%AF+%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A"}];
  const FRIDAY_DUAS = ["اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ، عَدَدَ مَا ذَكَرَهُ الذَّاكِرُونَ، وَغَفَلَ عَنْ ذِكْرِهِ الْغَافِلُونَ.", "اللَّهُمَّ فِي يَوْمِ الْجُمُعَةِ اجْعَلْ لَنَا مِنْ كُلِّ هَمٍّ فَرَجًا، وَمِنْ كُلِّ ضِيقٍ مَخْرَجًا، وَمِنْ كُلِّ بَلَاءٍ عَافِيَةً، وَارْزُقْنَا مِنْ حَيْثُ لَا نَحْتَسِبُ.", "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ.", "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ.", "اللَّهُمَّ اغْفِرْ لَنَا وَلِوَالِدِينَا وَلِأَهْلِنَا وَلِجَمِيعِ الْمُسْلِمِينَ، وَاشْفِ مَرْضَانَا، وَارْحَمْ مَوْتَانَا، وَبَارِكْ لَنَا فِي أَعْمَارِنَا وَأَرْزَاقِنَا.", "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى، وَحُسْنَ الْخَاتِمَةِ وَالْفِرْدَوْسَ الْأَعْلَى بِغَيْرِ حِسَابٍ."];

  // Tag body when running inside Android APK to hide duplicate Web floating island
  if (window.AndroidBridge) {
    document.body.classList.add('v10-android-apk');
  }

  // --------------------------------------------------------------------------
  // 1. MULTI-SCHOLAR AUDIO STORIES (KEEPING LIVE RADIO LINKS + ALL 50 OFFLINE STORIES!)
  // --------------------------------------------------------------------------
  const storyAudioCache = {};
  let v104StoryTab = 'prophets'; // 'prophets' | 'companions' | 'all' | 'audio'
  let v104StorySearch = '';
  let v104ActiveAudioScholar = null;
  let v104AudioSearch = '';
  let v104AudioLimit = 24;

  function cleanTitle(rawName, metaTitle) {
    let t = (metaTitle || rawName || '').toString().trim();
    t = t.replace(/\.(mp3|ogg|m4a|wav)$/i, '').replace(/_64kb$/i, '').replace(/[_]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    return t || 'قصة صوتية';
  }

  function fmtLen(val) {
    if (!val) return '';
    if (String(val).includes(':')) return String(val);
    const sec = Math.round(parseFloat(val) || 0);
    if (sec <= 0) return '';
    return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')} د`;
  }

  async function fetchStoryArchive(identifier) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 14000) : null;
    const r = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, ctrl ? { signal: ctrl.signal } : undefined);
    if (tmr) clearTimeout(tmr);
    if (!r.ok) throw new Error('HTTP');
    const data = await r.json();
    const files = Array.isArray(data.files) ? data.files : [];
    const mp3s = files.filter(f => f && f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name));
    const audioFiles = (mp3s.length ? mp3s : files.filter(f => f && f.name && /\.(mp3|ogg|m4a)$/i.test(f.name)))
      .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar', { numeric: true }));
    return audioFiles.map((f, i) => ({
      id: `starc_${identifier}_${i}`,
      title: cleanTitle(f.name, f.title),
      dur: fmtLen(f.length),
      sizeMb: f.size ? (parseFloat(f.size) / 1048576).toFixed(1) + ' MB' : '',
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${f.name.split('/').map(encodeURIComponent).join('/')}`
    }));
  }

  async function loadStoryScholar(sch) {
    const box = document.getElementById('v104StoryScholarEps');
    if (!box) return;
    if (storyAudioCache[sch.id]) {
      renderStoryScholarEps(sch, storyAudioCache[sch.id]);
      return;
    }
    box.innerHTML = `<div style="text-align:center;padding:20px;color:var(--text-secondary);">⏳ جاري جلب قصص <strong>${sch.name}</strong> من الأرشيف الصوتي...</div>`;
    let items = [];
    for (const aid of sch.archiveIds) {
      try {
        const list = await fetchStoryArchive(aid);
        if (list.length > 0) { items = list; break; }
      } catch {}
    }
    storyAudioCache[sch.id] = items;
    renderStoryScholarEps(sch, items);
  }

  function renderStoryScholarEps(sch, allEps) {
    const box = document.getElementById('v104StoryScholarEps');
    if (!box) return;
    if (!allEps.length) {
      box.innerHTML = `<div class="v10-panel-card" style="text-align:center;">
        <div style="margin-bottom:10px;color:var(--text-secondary);">تعذّر جلب حلقات هذا الشيخ حالياً — جرّب الإذاعة المباشرة أو إعادة المحاولة:</div>
        <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm btn-primary" id="v104RetryStSch">🔄 إعادة المحاولة</button>
          <a class="btn btn-sm btn-gold" href="${sch.yt}" target="_blank" rel="noopener" style="text-decoration:none;">↗️ يوتيوب</a>
        </div></div>`;
      const rt = document.getElementById('v104RetryStSch');
      if (rt) rt.onclick = () => { delete storyAudioCache[sch.id]; loadStoryScholar(sch); };
      return;
    }
    const q = v104AudioSearch.trim().toLowerCase();
    const filtered = q ? allEps.filter(e => e.title.toLowerCase().includes(q)) : allEps;
    const shown = filtered.slice(0, v104AudioLimit);

    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:12.5px;color:var(--gold,#fbbf24);font-weight:800;">🎧 متاح ${filtered.length} قصة وحلقة صوتية MP3</span>
        <input type="search" id="v104AudioStorySearch" class="v10-search-input" style="max-width:260px;margin:0;" placeholder="ابحث باسم القصة أو النبي..." value="${v104AudioSearch.replace(/"/g, '&quot;')}" />
      </div>
      <div class="v10-stories-grid">
        ${shown.map((ep, idx) => `
          <div class="v10-story-item">
            <div class="v10-story-t">${idx + 1}. ${ep.title}</div>
            <div class="v10-story-s" style="margin-bottom:8px;">${[ep.dur, ep.sizeMb, 'MP3 مباشر'].filter(Boolean).join(' • ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-step-play="${idx}">▶ تشغيل</button>
              <button type="button" class="btn btn-sm" data-step-q="${idx}">+ طابور</button>
              <a class="btn btn-sm" href="${ep.url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ MP3</a>
            </div>
          </div>`).join('') || '<div style="padding:12px;color:var(--text-secondary);">لا توجد قصة مطابقة للبحث</div>'}
      </div>
      ${shown.length < filtered.length ? `<div style="text-align:center;margin-top:12px;"><button type="button" class="btn btn-sm btn-gold" id="v104MoreStEps">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button></div>` : ''}`;

    const si = document.getElementById('v104AudioStorySearch');
    if (si) {
      si.oninput = () => {
        v104AudioSearch = si.value; v104AudioLimit = 24;
        const pos = si.selectionStart;
        renderStoryScholarEps(sch, allEps);
        const ni = document.getElementById('v104AudioStorySearch');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }
    const lm = document.getElementById('v104MoreStEps');
    if (lm) lm.onclick = () => { v104AudioLimit += 24; renderStoryScholarEps(sch, allEps); };

    box.querySelectorAll('[data-step-play]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-step-play'), 10)];
        if (ep) playStation({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'قصص الأنبياء والصحابة', isRecorded: true });
      };
    });
    box.querySelectorAll('[data-step-q]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-step-q'), 10)];
        if (ep && window.v10AddToQueue) window.v10AddToQueue({ id: ep.id, name: `${ep.title} — ${sch.name}`, url: ep.url, group: 'قصص الأنبياء والصحابة', isRecorded: true });
      };
    });
  }

  // Override v10OpenStory to also wire "🎙️ اسمعها بصوت شيخ" button
  const origOpenStory = window.v10OpenStory;
  window.v10OpenStory = function(storyId) {
    if (origOpenStory) origOpenStory(storyId);
    const schBtn = document.getElementById('v10StoryScholarsBtn');
    if (schBtn) {
      schBtn.onclick = () => {
        const titleTxt = (document.getElementById('v10StoryTitle')?.textContent || '').replace(/عليه السلام|رضي الله عنه|رضي الله عنها|ﷺ|خاتم الأنبياء|أم المؤمنين|قصة نبي الله|قصة خليل الله|قصة كليم الله|سيرة/g, '').trim();
        const firstWord = titleTxt.split(/\s+/)[0] || '';
        if (typeof closeModal === 'function') closeModal('v10StoryModal');
        v104StoryTab = 'audio';
        v104ActiveAudioScholar = STORY_SCHOLARS[0].id;
        v104AudioSearch = firstWord;
        v104AudioLimit = 24;
        if (typeof switchCategory === 'function') switchCategory('STORIES');
        else window.v10RenderStoriesView();
      };
    }
  };

  window.v10RenderStoriesView = function() {
    const panel = document.getElementById('storiesPanel');
    if (!panel) return;
    const prophets = (window.V10_STORIES && window.V10_STORIES.prophets) || [];
    const companions = (window.V10_STORIES && window.V10_STORIES.companions) || [];

    // Live Radio Banner ALWAYS preserved at the top!
    let innerBody = '';
    if (v104StoryTab === 'audio') {
      if (v104ActiveAudioScholar) {
        const sch = STORY_SCHOLARS.find(x => x.id === v104ActiveAudioScholar) || STORY_SCHOLARS[0];
        innerBody = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
            <div>
              <strong style="color:var(--gold,#fbbf24);font-size:15px;">🎙️ ${sch.name}</strong>
              <div style="font-size:12px;color:var(--text-secondary);">${sch.title}</div>
            </div>
            <button type="button" class="btn btn-sm" id="v104BackStorySch">← كل مشايخ القصص (${STORY_SCHOLARS.length})</button>
          </div>
          <div id="v104StoryScholarEps"></div>`;
      } else {
        innerBody = `
          <div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px;">اختر الشيخ المفضل لديك لعرض كل قصص الأنبياء والصحابة والسيرة بصوته (MP3 مباشر داخل الراديو):</div>
          <div class="v10-stories-grid">
            ${STORY_SCHOLARS.map(s => `
              <div class="v10-story-item" data-st-sch="${s.id}">
                <div class="v10-story-t">🎙️ ${s.name}</div>
                <div class="v10-story-s">${s.title}</div>
              </div>`).join('')}
          </div>`;
      }
    } else {
      let list = v104StoryTab === 'prophets' ? prophets : (v104StoryTab === 'companions' ? companions : [...prophets, ...companions]);
      const q = v104StorySearch.trim();
      if (q) list = list.filter(x => x.title.includes(q) || x.sub.includes(q) || x.body.includes(q));
      innerBody = `
        <div style="display:flex;justify-content:flex-end;margin-bottom:10px;">
          <input type="search" id="v104StoriesSearch" class="v10-search-input" style="max-width:280px;margin:0;" placeholder="ابحث باسم نبي أو صحابي..." value="${v104StorySearch.replace(/"/g, '&quot;')}" />
        </div>
        <div class="v10-stories-grid">
          ${list.map((st, idx) => `
            <div class="v10-story-item" onclick="window.v10OpenStory('${st.id}')">
              <div class="v10-story-t">${idx + 1}. ${st.title}</div>
              <div class="v10-story-s">${st.sub}</div>
            </div>`).join('') || '<div style="color:var(--text-secondary);padding:12px;">لا توجد قصة مطابقة للبحث</div>'}
        </div>`;
    }

    panel.innerHTML = `
      <div class="v10-hub-hero">
        <div class="v10-hub-badge">📖 50 قصة أوفلاين • 🎧 7 مشايخ MP3 • 📻 بث إذاعي مباشر</div>
        <h3>موسوعة قصص الأنبياء والصحابة (مقروءة وصوتية)</h3>
        <p>اقرأ جميع قصص الأنبياء الـ 25 والصحابة الـ 25 أوفلاين مع العِبرة، أو استمع لها بصوت 7 مشايخ مختلفين أو عبر البث الإذاعي المباشر 24 ساعة.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
          <button type="button" class="btn btn-sm btn-primary" id="v104LiveAnbiya">📻 إذاعة قصص الأنبياء (مباشر)</button>
          <button type="button" class="btn btn-sm btn-gold" id="v104LiveSahaba">📻 إذاعة صور من حياة الصحابة (مباشر)</button>
        </div>
      </div>

      <div class="v10-panel-card" style="margin-top:0;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          <button type="button" class="btn btn-sm ${v104StoryTab==='prophets'?'btn-primary':''}" data-v104-sttab="prophets">🕌 قصص الأنبياء (${prophets.length})</button>
          <button type="button" class="btn btn-sm ${v104StoryTab==='companions'?'btn-primary':''}" data-v104-sttab="companions">⚔️ قصص الصحابة (${companions.length})</button>
          <button type="button" class="btn btn-sm ${v104StoryTab==='audio'?'btn-primary':''}" data-v104-sttab="audio">🎧 قصص صوتية بمشايخ مختلفين (${STORY_SCHOLARS.length})</button>
          <button type="button" class="btn btn-sm ${v104StoryTab==='all'?'btn-primary':''}" data-v104-sttab="all">الكل (${prophets.length + companions.length})</button>
        </div>
        ${innerBody}
      </div>`;

    document.getElementById('v104LiveAnbiya').onclick = () => playStation({ id:'alanbiya', name:'إذاعة قصص الأنبياء', url:'https://backup.qurango.net/radio/alanbiya', group:'قصص الأنبياء والصحابة' });
    document.getElementById('v104LiveSahaba').onclick = () => playStation({ id:'sahabah', name:'صور من حياة الصحابة والتابعين', url:'https://backup.qurango.net/radio/sahabah', group:'قصص الأنبياء والصحابة' });

    panel.querySelectorAll('[data-v104-sttab]').forEach(b => {
      b.onclick = () => {
        v104StoryTab = b.getAttribute('data-v104-sttab');
        if (v104StoryTab !== 'audio') v104ActiveAudioScholar = null;
        window.v10RenderStoriesView();
      };
    });

    const si = document.getElementById('v104StoriesSearch');
    if (si) {
      si.oninput = () => {
        v104StorySearch = si.value;
        const pos = si.selectionStart;
        window.v10RenderStoriesView();
        const ni = document.getElementById('v104StoriesSearch');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }

    panel.querySelectorAll('[data-st-sch]').forEach(el => {
      el.onclick = () => {
        v104ActiveAudioScholar = el.getAttribute('data-st-sch');
        v104AudioSearch = ''; v104AudioLimit = 24;
        window.v10RenderStoriesView();
      };
    });

    const bk = document.getElementById('v104BackStorySch');
    if (bk) bk.onclick = () => { v104ActiveAudioScholar = null; v104AudioSearch = ''; window.v10RenderStoriesView(); };

    if (v104StoryTab === 'audio' && v104ActiveAudioScholar) {
      const sch = STORY_SCHOLARS.find(x => x.id === v104ActiveAudioScholar) || STORY_SCHOLARS[0];
      loadStoryScholar(sch);
    }
  };

  // --------------------------------------------------------------------------
  // 2. FRIDAY BLESSING CARD ON HOME SCREEN + AUTOMATIC FRIDAY NOTIFICATION
  // --------------------------------------------------------------------------
  function isFridayBlessingTime() {
    const now = new Date();
    const day = now.getDay(); // 4 = Thu, 5 = Fri
    return (day === 5) || (day === 4 && now.getHours() >= 17);
  }

  function openFridayDuasModal() {
    const body = document.getElementById('v104FridayDuaBody');
    if (!body) return;
    body.innerHTML = FRIDAY_DUAS.map((d, i) => `
      <div class="v10-panel-card" style="margin-top:${i===0?0:10}px;">
        <div style="font-family:Amiri,Cairo,serif;font-size:18px;line-height:1.9;margin-bottom:8px;">${d}</div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" data-fdua-copy="${i}">📋 نسخ الدعاء</button>
          <button type="button" class="btn btn-sm btn-primary" data-fdua-share="${i}">📤 مشاركة كتذكرة</button>
        </div>
      </div>`).join('');
    body.querySelectorAll('[data-fdua-copy]').forEach(b => {
      b.onclick = () => {
        const txt = FRIDAY_DUAS[parseInt(b.getAttribute('data-fdua-copy'), 10)];
        if (navigator.clipboard) navigator.clipboard.writeText(txt).catch(() => {});
        if (typeof showToast === 'function') showToast('📋 تم نسخ الدعاء');
      };
    });
    body.querySelectorAll('[data-fdua-share]').forEach(b => {
      b.onclick = () => {
        const txt = FRIDAY_DUAS[parseInt(b.getAttribute('data-fdua-share'), 10)];
        if (typeof window.v8OpenShareSheet === 'function') {
          window.v8OpenShareSheet({ header: '🕌 دعاء يوم الجمعة المبارك', body: txt, footer: 'ساعة الاستجابة', plainText: txt + '\n— يونس راديو' });
        }
      };
    });
    document.getElementById('v104FridayDuaModal').classList.add('open');
  }

  function injectHomeFridayCard() {
    const homeEl = document.getElementById('homePanel');
    const friDismissKey = 'younis_v112_fri_closed_' + new Date().toISOString().slice(0, 10);
    if (!homeEl || !isFridayBlessingTime() || localStorage.getItem(friDismissKey) === '1') return;
    if (document.getElementById('v104HomeFridayCard')) return;

    const salKey = 'younis_fri_salawat_' + new Date().toISOString().slice(0, 10);
    let salCount = parseInt(localStorage.getItem(salKey) || '0', 10) || 0;

    const card = document.createElement('div');
    card.id = 'v104HomeFridayCard';
    card.className = 'friday-special-card v104-home-friday';
    card.innerHTML = `
      <div class="myday-card-head">
        <div>
          <div class="myday-card-title">🕌 جمعة مباركة — لا تنسَ سورة الكهف وساعة الاستجابة</div>
          <div style="font-size:12.5px; color:var(--text-secondary);">«من قرأ سورة الكهف يوم الجمعة أضاء له من النور ما بين الجمعتين» • أكثر من الصلاة على النبي ﷺ</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;"><span class="pill" style="color:var(--gold); border-color:rgba(251,191,36,0.5);">جمعة مباركة ✨</span><button type="button" class="btn btn-sm" id="v112FriCloseBtn" title="إخفاء بطاقة الجمعة اليوم" style="padding:3px 8px;min-width:28px;">✕</button></div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-top:8px;">
        <button type="button" class="btn btn-sm btn-primary" id="v104FriReadKahf">📖 قراءة سورة الكهف</button>
        <button type="button" class="btn btn-sm btn-gold" id="v104FriListenKahf">🎧 سماع سورة الكهف</button>
        <button type="button" class="btn btn-sm" id="v104FriDuasBtn">🤲 أدعية ساعة الاستجابة</button>
        <button type="button" class="btn btn-sm" id="v104FriSalawatBtn">🤍 صلّيت على النبي ﷺ (${salCount})</button>
      </div>`;

    const heroPrayer = homeEl.querySelector('.v8-hero-prayer');
    if (heroPrayer && window.innerWidth <= 960) {
      heroPrayer.insertAdjacentElement('afterend', card);
    } else {
      const lastPlayed = document.getElementById('v98HomeLastPlayedCard');
      if (lastPlayed && lastPlayed.parentElement === homeEl) lastPlayed.insertAdjacentElement('afterend', card);
      else homeEl.insertBefore(card, homeEl.firstChild);
    }
    const fClose = document.getElementById('v112FriCloseBtn');
    if (fClose) fClose.onclick = () => {
      localStorage.setItem(friDismissKey, '1');
      card.remove();
    };

    document.getElementById('v104FriReadKahf').onclick = () => {
      if (typeof switchCategory === 'function') switchCategory('MUSHAF');
      setTimeout(() => {
        if (typeof window.v7OpenMushafSurah === 'function') window.v7OpenMushafSurah(18);
        else if (typeof window.v7GoToMushafPage === 'function') window.v7GoToMushafPage(293);
      }, 200);
    };
    document.getElementById('v104FriListenKahf').onclick = () => {
      const all = (typeof getAllLocalStations === 'function') ? getAllLocalStations() : [];
      const rec = all.find(s => s.id === 'mohammed-siddiq-alminshawi') || all.find(s => s.surahs);
      if (rec && typeof playSurah === 'function') playSurah(rec, 18);
      else playStation({ id:'kahf_quick', name:'سورة الكهف كاملة — ماهر المعيقلي', url:'https://cdn.mp3quran.net/audio/maher-muaiqly/r1/018.mp3', group:'يوم الجمعة', isRecorded: true });
    };
    document.getElementById('v104FriDuasBtn').onclick = openFridayDuasModal;
    document.getElementById('v104FriSalawatBtn').onclick = function() {
      salCount++;
      localStorage.setItem(salKey, String(salCount));
      this.textContent = `🤍 صلّيت على النبي ﷺ (${salCount})`;
      if (typeof showToast === 'function' && salCount % 10 === 0) showToast(`✨ اللهم صلِّ وسلم على نبينا محمد (${salCount})`);
    };
  }

  function triggerFridayNotificationOnceToday() {
    if (!isFridayBlessingTime()) return;
    const todayKey = 'younis_fri_notif_' + new Date().toISOString().slice(0, 10);
    if (localStorage.getItem(todayKey)) return;
    localStorage.setItem(todayKey, '1');

    const title = '🕌 جمعة مباركة — تذكير سورة الكهف والدعاء';
    const body = 'لا تنسَ قراءة سورة الكهف والإكثار من الصلاة على النبي ﷺ وتحرّي ساعة الاستجابة قبل المغرب.';
    setTimeout(() => {
      if (typeof showToast === 'function') showToast(title);
      if (window.AndroidBridge && typeof window.AndroidBridge.postFridayNotification === 'function') {
        try { window.AndroidBridge.postFridayNotification(title, body); } catch {}
      }
      if (window.AndroidBridge && typeof window.AndroidBridge.notifyIslandEvent === 'function') {
        try { window.AndroidBridge.notifyIslandEvent('friday', title, body, ''); } catch {}
      }
      if (window.chrome && window.chrome.webview) {
        try { window.chrome.webview.postMessage({ type: 'prayerAlert', payload: { kind: 'friday', prayerName: title, message: body, seq: Date.now() } }); } catch {}
      }
    }, 2200);
  }

  // --------------------------------------------------------------------------
  // 3. IN-APP ANDROID APK UPDATER WITH REAL LIVE PROGRESS (0% -> 100% -> INSTALL!)
  // --------------------------------------------------------------------------
  window.v10OnUpdateProgress = function(pct, statusMsg) {
    const bar = document.getElementById('v10UpdateBanner');
    if (!bar) return;
    bar.style.display = 'flex';
    const txtEl = bar.querySelector('.v104-upd-txt');
    const btnEl = bar.querySelector('.v104-upd-btn');
    if (txtEl) txtEl.textContent = statusMsg || `⏳ جاري تحميل التحديث... ${pct}%`;
    if (btnEl) {
      if (pct >= 0 && pct < 100) {
        btnEl.textContent = `${pct}%`;
        btnEl.disabled = true;
      } else {
        btnEl.disabled = false;
        btnEl.textContent = pct === 100 ? '✅ تثبيت الآن' : '🔄 إعادة المحاولة';
      }
    }
  };

  window.v10ShowUpdateBanner = function(tag, url, label) {
    const bar = document.getElementById('v10UpdateBanner');
    if (!bar) return;
    bar.style.display = 'flex';
    const isNativeAnd = !!(window.AndroidBridge && typeof window.AndroidBridge.downloadAndInstallUpdate === 'function');
    if (isNativeAnd) {
      bar.innerHTML = `
        <span class="v104-upd-txt">🚀 ${label || ('تحديث جديد متاح ليونس راديو: ' + tag)}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          <button type="button" class="btn btn-sm btn-gold v104-upd-btn" id="v104NativeUpdBtn">⬇️ تحديث وتثبيت الآن</button>
          <button type="button" class="btn btn-sm" onclick="document.getElementById('v10UpdateBanner').style.display='none'">✕</button>
        </div>`;
      const nb = document.getElementById('v104NativeUpdBtn');
      if (nb) nb.onclick = () => {
        nb.disabled = true; nb.textContent = '0%';
        window.AndroidBridge.downloadAndInstallUpdate(url, tag || 'latest');
      };
    } else {
      bar.innerHTML = `
        <span class="v104-upd-txt">🚀 ${label || ('تحديث جديد متاح ليونس راديو: ' + tag)}</span>
        <div style="display:flex;gap:6px;align-items:center;">
          <a class="btn btn-sm btn-gold" href="${url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ تحديث الآن</a>
          <button type="button" class="btn btn-sm" onclick="document.getElementById('v10UpdateBanner').style.display='none'">✕</button>
        </div>`;
    }
  };

  // Hook Home view so Friday card appears automatically whenever Home renders
  if (typeof window.v8RenderHomeView === 'function') {
    const origH4 = window.v8RenderHomeView;
    window.v8RenderHomeView = function() { origH4(); injectHomeFridayCard(); };
  }

  function bootV104() {
    injectHomeFridayCard();
    triggerFridayNotificationOnceToday();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootV104);
  else bootV104();
})();


/* ===== MODULE: v11.0-grid-view-heritage-filters-accordions.js ===== */
(function initV11ProExperience() {
  const HERITAGE_SERIES = [{"id": "her_science_faith", "name": "العلم والإيمان — د. مصطفى محمود", "cat": "علم وفكر", "badge": "أشهر الحلقات", "grad": "linear-gradient(135deg,#0f4c5c,#1b263b)", "icon": "🔭", "archiveIds": ["nordarby_20161221", "nordarby_20161222"], "img": "https://archive.org/services/img/nordarby_20161221"}, {"id": "her_alf_leila", "name": "ألف ليلة وليلة (الإذاعة المصرية)", "cat": "تراث إذاعي", "badge": "زوزو نبيل", "grad": "linear-gradient(135deg,#5b2333,#2c1654)", "icon": "🌙", "archiveIds": ["samir_cat0304_yahoo_20160307_1554", "10-2022_20220429_1327", "20220415_20220415_0133"], "img": "https://archive.org/services/img/samir_cat0304_yahoo_20160307_1554"}, {"id": "her_saa_lealbak", "name": "ساعة لقلبك (البرنامج العام)", "cat": "كوميديا زمان", "badge": "تراث القاهرة", "grad": "linear-gradient(135deg,#9a3412,#78350f)", "icon": "🎭", "archiveIds": ["LaughHour_Radio_Of_Cairo", "Zekrayat_Mar_18_2009"], "img": "https://archive.org/services/img/LaughHour_Radio_Of_Cairo"}, {"id": "her_radio_zaman", "name": "مسلسلات وبرامج راديو زمان", "cat": "دراما إذاعية", "badge": "نوستالجيا مصرية", "grad": "linear-gradient(135deg,#065f46,#1e293b)", "icon": "📻", "archiveIds": ["22._20211115", "11-12-2023_20231230"], "img": "https://archive.org/services/img/22._20211115"}, {"id": "her_ramadan_mem", "name": "ذكريات رمضانية إذاعية", "cat": "تراث رمضان", "badge": "البرنامج العام", "grad": "linear-gradient(135deg,#713f12,#064e3b)", "icon": "🏮", "archiveIds": ["ZekreyatRamdaneya_Sep_09_2009", "Zekrayat_Mar_18_2009"], "img": "https://archive.org/services/img/ZekreyatRamdaneya_Sep_09_2009"}, {"id": "her_audiobooks", "name": "موسوعة الكتب والمتون الصوتية", "cat": "كتب صوتية", "badge": "مكتبة ضخمة", "grad": "linear-gradient(135deg,#1e3a8a,#312e81)", "icon": "📚", "archiveIds": ["soundbooks01", "sawt-other-books"], "img": "https://archive.org/services/img/soundbooks01"}, {"id": "her_kalila", "name": "كليلة ودمنة (كتاب صوتي كامل)", "cat": "أدب وحكمة", "badge": "كتاب مسموع", "grad": "linear-gradient(135deg,#14532d,#365314)", "icon": "🦁", "archiveIds": ["kalilawadimna_2608_librivox"], "img": "https://archive.org/services/img/kalilawadimna_2608_librivox"}, {"id": "her_mawraa", "name": "ما وراء الطبيعة — أحمد خالد توفيق", "cat": "روايات صوتية", "badge": "بودكاست وروايات", "grad": "linear-gradient(135deg,#3b0764,#111827)", "icon": "🕯️", "itunesSearch": "ما وراء الطبيعة احمد خالد توفيق", "img": ""}, {"id": "her_daheeh", "name": "الدحيح وعلوم مبسّطة", "cat": "ثقافة ومعرفة", "badge": "بودكاست عربي", "grad": "linear-gradient(135deg,#1e293b,#0f766e)", "icon": "🧠", "itunesSearch": "الدحيح", "img": ""}, {"id": "her_aqlia", "name": "بودكاست عقلية وتطوير الذات", "cat": "وعي وتطوير", "badge": "حلقات ملهمة", "grad": "linear-gradient(135deg,#0f172a,#334155)", "icon": "💡", "itunesSearch": "عقلية", "img": ""}, {"id": "her_qadaya", "name": "أغرب القضايا والقصص الواقعية", "cat": "قصص وتحقيقات", "badge": "مشوّق", "grad": "linear-gradient(135deg,#450a0a,#1f2937)", "icon": "⚖️", "itunesSearch": "أغرب القضايا", "img": ""}, {"id": "her_waai", "name": "بودكاست وعي والرقائق", "cat": "ديني وتربوي", "badge": "تزكية النفس", "grad": "linear-gradient(135deg,#064e3b,#022c22)", "icon": "🌿", "itunesSearch": "بودكاست وعي", "img": ""}];
  const STATION_VISUAL_BADGES = {"cairo": {"bg": "linear-gradient(135deg,#047857,#064e3b)", "abbr": "القرآن • القاهرة", "freq": "98.2 FM", "icon": "🕌"}, "saudi": {"bg": "linear-gradient(135deg,#065f46,#0f766e)", "abbr": "القرآن • السعودية", "freq": "100.0 FM", "icon": "🕋"}, "nogoum-fm": {"bg": "linear-gradient(135deg,#1d4ed8,#1e3a8a)", "abbr": "نجوم FM", "freq": "100.6", "icon": "⭐"}, "nile-fm": {"bg": "linear-gradient(135deg,#0369a1,#0c4a6e)", "abbr": "Nile FM", "freq": "104.2", "icon": "🌊"}, "radio-9090": {"bg": "linear-gradient(135deg,#b91c1c,#7f1d1d)", "abbr": "الراديو 9090", "freq": "90.90", "icon": "📻"}, "mega-fm": {"bg": "linear-gradient(135deg,#d97706,#9a3412)", "abbr": "Mega FM", "freq": "92.7", "icon": "🔥"}, "nagham-fm": {"bg": "linear-gradient(135deg,#7c3aed,#4c1d95)", "abbr": "نغم FM", "freq": "105.3", "icon": "🎵"}, "sha3by-fm": {"bg": "linear-gradient(135deg,#dc2626,#991b1b)", "abbr": "شعبي FM", "freq": "95.0", "icon": "🥁"}, "umm-kulthum": {"bg": "linear-gradient(135deg,#78350f,#451a03)", "abbr": "أم كلثوم", "freq": "طرب أصيل", "icon": "🎤"}, "rotana-fm": {"bg": "linear-gradient(135deg,#15803d,#14532d)", "abbr": "روتانا FM", "freq": "السعودية", "icon": "🎶"}, "mbc-fm": {"bg": "linear-gradient(135deg,#be123c,#881337)", "abbr": "MBC FM", "freq": "السعودية", "icon": "🎙️"}, "panorama-fm": {"bg": "linear-gradient(135deg,#4338ca,#1e1b4b)", "abbr": "Panorama", "freq": "FM", "icon": "🎧"}, "mix-fm-ksa": {"bg": "linear-gradient(135deg,#0f766e,#115e59)", "abbr": "Mix FM", "freq": "السعودية", "icon": "🎛️"}, "radio-masr": {"bg": "linear-gradient(135deg,#991b1b,#450a0a)", "abbr": "راديو مصر", "freq": "88.7 FM", "icon": "📰"}, "bbc-arabic": {"bg": "linear-gradient(135deg,#b91c1c,#450a0a)", "abbr": "BBC عربي", "freq": "أخبار", "icon": "🌍"}, "monte-carlo": {"bg": "linear-gradient(135deg,#dc2626,#7f1d1d)", "abbr": "MCD", "freq": "مونت كارلو", "icon": "📡"}, "skynews-arabia": {"bg": "linear-gradient(135deg,#1d4ed8,#b91c1c)", "abbr": "Sky News", "freq": "عربية", "icon": "📺"}, "aljazeera-audio": {"bg": "linear-gradient(135deg,#b45309,#78350f)", "abbr": "الجزيرة", "freq": "بث صوتي", "icon": "🌐"}, "al-arabiya-fm": {"bg": "linear-gradient(135deg,#6d28d9,#4c1d95)", "abbr": "العربية FM", "freq": "أخبار", "icon": "🗞️"}, "sawt-el-arab": {"bg": "linear-gradient(135deg,#065f46,#1e293b)", "abbr": "البرنامج العام", "freq": "مصر", "icon": "🏛️"}};

  // --------------------------------------------------------------------------
  // 1. 3-MODE SMART VIEW SWITCHER (قائمة بالطول / شبكة صور كبيرة / شبكة صور صغيرة)
  // --------------------------------------------------------------------------
  const VIEW_MODES = [
    { id: 'grid-lg', label: '⊞ شبكة كبيرة', nextHint: 'اضغط للتبديل إلى شبكة صغيرة' },
    { id: 'grid-sm', label: '▦ شبكة صغيرة', nextHint: 'اضغط للتبديل إلى قائمة بالطول' },
    { id: 'list',    label: '☰ قائمة بالطول', nextHint: 'اضغط للتبديل إلى شبكة كبيرة' }
  ];
  const VIEW_MODE_KEY = 'younis_v11_view_mode';

  function getViewMode() {
    const saved = localStorage.getItem(VIEW_MODE_KEY);
    return VIEW_MODES.some(m => m.id === saved) ? saved : 'grid-lg';
  }

  function applyViewMode(modeId) {
    const m = VIEW_MODES.find(x => x.id === modeId) || VIEW_MODES[0];
    document.body.setAttribute('data-view-mode', m.id);
    localStorage.setItem(VIEW_MODE_KEY, m.id);
    const btn = document.getElementById('v11ViewModeBtn');
    if (btn) {
      btn.textContent = m.label;
      btn.title = m.nextHint;
    }
    document.querySelectorAll('.v11-inline-view-btn').forEach(b => { b.textContent = m.label; });
  }

  function cycleViewMode() {
    const cur = getViewMode();
    const idx = VIEW_MODES.findIndex(x => x.id === cur);
    const next = VIEW_MODES[(idx + 1) % VIEW_MODES.length];
    applyViewMode(next.id);
  }

  // --------------------------------------------------------------------------
  // 2. STATION COVER ART / REAL LOGOS + ARTISTIC FALLBACK TILE (ZERO BROKEN IMAGES)
  // --------------------------------------------------------------------------
  function pickCategoryStyle(station) {
    const g = (station.group || '').toString();
    if (station.surahs || g.includes('القرّاء') || g.includes('القرآن') || g.includes('تلاوات')) {
      return { bg: 'linear-gradient(135deg,#065f46,#0f766e)', icon: '🕌', tag: station.surahs ? '114 سورة' : 'قرآن كريم' };
    }
    if (g.includes('الأذكار') || g.includes('التفسير') || g.includes('القصص') || g.includes('خطب')) {
      return { bg: 'linear-gradient(135deg,#78350f,#064e3b)', icon: '📿', tag: 'إسلاميات' };
    }
    if (g.includes('أخبار')) {
      return { bg: 'linear-gradient(135deg,#1e3a8a,#0f172a)', icon: '📰', tag: 'أخبار' };
    }
    if (g.includes('أغاني') || g.includes('ترفيه')) {
      return { bg: 'linear-gradient(135deg,#6d28d9,#1e1b4b)', icon: '🎵', tag: 'FM' };
    }
    if (g.includes('ترجمات')) {
      return { bg: 'linear-gradient(135deg,#0369a1,#1e293b)', icon: '🌍', tag: 'ترجمة' };
    }
    return { bg: 'linear-gradient(135deg,#0f766e,#1e293b)', icon: '📻', tag: 'بث مباشر' };
  }

  window.v11BuildStationCover = function(station, avatarMeta) {
    const custom = STATION_VISUAL_BADGES[station.id];
    const catSty = pickCategoryStyle(station);
    const bg = custom ? custom.bg : catSty.bg;
    const icon = custom ? custom.icon : catSty.icon;
    const subTag = custom ? custom.freq : (station.country || catSty.tag);
    const shortName = custom ? custom.abbr : (station.name || '').replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 2).join(' ');
    const imgUrl = (station.favicon || station.image || '').trim();
    const safeUrl = (imgUrl.startsWith('https://') || imgUrl.startsWith('http://')) ? imgUrl : '';

    const fallbackTile = `
      <div class="v11-cover-art-fallback" style="background:${bg};${safeUrl ? 'display:none;' : 'display:flex;'}">
        <span class="v11-cover-icon">${icon}</span>
        <span class="v11-cover-abbr">${escapeHtml(shortName)}</span>
        <span class="v11-cover-sub">${escapeHtml(subTag)}</span>
      </div>`;

    const imgTag = safeUrl
      ? `<img class="v11-cover-img" src="${escapeHtml(safeUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';" />`
      : '';

    return `<div class="station-avatar v11-cover-box ${avatarMeta ? avatarMeta.cls : ''}" aria-hidden="true">${imgTag}${fallbackTile}</div>`;
  };

  // --------------------------------------------------------------------------
  // 3. QUICK RADIO FILTER PILLS (أفضل المحطات / القرآن / محلي القرب مني / ترفيه / اكتشف)
  // --------------------------------------------------------------------------
  let v11RadioFilter = 'all';

  function getUserLocalKeywords() {
    const city = (state && state.prayerCfg && state.prayerCfg.cityVal) ? String(state.prayerCfg.cityVal).toLowerCase() : '';
    const isSaudi = /abha|khamis|riyadh|jeddah|makkah|madinah|dammam|saudi|ksa|عسير|أبها|خميس|الرياض|جدة|مكة|المدينة/.test(city);
    if (isSaudi) return { label: '📍 محلي (السعودية)', keys: ['السعودية', 'mbc', 'روتانا', 'بانوراما', 'مكس', 'العربية', 'القرآن الكريم من السعودية'] };
    return { label: '📍 محلي (مصر)', keys: ['مصر', 'القاهرة', 'نجوم', 'نايل', '9090', 'ميجا', 'نغم', 'شعبي', 'البرنامج العام', 'أم كلثوم'] };
  }

  function renderQuickFiltersBar() {
    const bar = document.getElementById('v11QuickFilters');
    if (!bar) return;
    const show = (state.activeCategory === 'ALL' && !state.searchQuery.trim());
    bar.style.display = show ? 'flex' : 'none';
    if (!show) return;

    const locInfo = getUserLocalKeywords();
    const pills = [
      { id: 'all', label: '⭐ أفضل المحطات' },
      { id: 'quran', label: '🕌 القرآن الكريم' },
      { id: 'local', label: locInfo.label },
      { id: 'variety', label: '🎵 ترفيه وأخبار' },
      { id: 'discover', label: '🌐 اكتشف عالمياً' }
    ];
    bar.innerHTML = pills.map(p => `<button type="button" class="chip ${v11RadioFilter === p.id ? 'active' : ''}" data-v11-rf="${p.id}">${p.label}</button>`).join('');
    bar.querySelectorAll('[data-v11-rf]').forEach(btn => {
      btn.onclick = () => {
        const fid = btn.getAttribute('data-v11-rf');
        if (fid === 'discover') {
          if (typeof switchCategory === 'function') switchCategory('DIRECTORY');
          return;
        }
        v11RadioFilter = fid;
        renderQuickFiltersBar();
        applyQuickFilterToDom();
      };
    });
    applyQuickFilterToDom();
  }

  function applyQuickFilterToDom() {
    if (state.activeCategory !== 'ALL' || state.searchQuery.trim()) return;
    const container = document.getElementById('stationsContainer');
    if (!container) return;
    const locKeys = getUserLocalKeywords().keys;
    container.querySelectorAll('.group-block').forEach(block => {
      const hTxt = (block.querySelector('.group-heading')?.textContent || '');
      if (v11RadioFilter === 'all') {
        block.style.display = '';
        block.querySelectorAll('.station-card').forEach(c => c.style.display = '');
      } else if (v11RadioFilter === 'quran') {
        const match = /قرآن|قرّاء|تلاوات|أذكار|تفسير|ترجمات/.test(hTxt);
        block.style.display = match ? '' : 'none';
        block.querySelectorAll('.station-card').forEach(c => c.style.display = '');
      } else if (v11RadioFilter === 'variety') {
        const match = /أغاني|ترفيه|أخبار|منوعات|محطاتي/.test(hTxt);
        block.style.display = match ? '' : 'none';
        block.querySelectorAll('.station-card').forEach(c => c.style.display = '');
      } else if (v11RadioFilter === 'local') {
        let anyVisible = false;
        block.querySelectorAll('.station-card').forEach(c => {
          const nm = (c.querySelector('.station-title')?.textContent || '').toLowerCase();
          const ok = locKeys.some(k => nm.includes(k.toLowerCase()));
          c.style.display = ok ? '' : 'none';
          if (ok) anyVisible = true;
        });
        block.style.display = anyVisible ? '' : 'none';
      }
    });
  }

  // Wrap renderStations so Quick Filters stay in sync
  if (typeof window.renderStations === 'function' || typeof renderStations === 'function') {
    const origRS = typeof renderStations === 'function' ? renderStations : window.renderStations;
    renderStations = function v11WrappedRenderStations() {
      origRS();
      renderQuickFiltersBar();
    };
    window.renderStations = renderStations;
  }

  // --------------------------------------------------------------------------
  // 4. EGYPTIAN RADIO HERITAGE & AUDIOBOOKS VISUAL GALLERY IN PODCASTS PANEL
  // --------------------------------------------------------------------------
  const heritageCache = {};
  let activeHeritageId = null;
  let heritageSearch = '';
  let heritageLimit = 24;

  function cleanArchTitle(rawName, metaTitle) {
    let t = (metaTitle || rawName || '').toString().trim();
    t = t.replace(/\.(mp3|ogg|m4a|wav)$/i, '').replace(/_64kb$/i, '').replace(/[_]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    return t || 'حلقة صوتية';
  }

  async function fetchHeritageArchive(identifier) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 14000) : null;
    const r = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, ctrl ? { signal: ctrl.signal } : undefined);
    if (tmr) clearTimeout(tmr);
    if (!r.ok) throw new Error('HTTP');
    const data = await r.json();
    const files = Array.isArray(data.files) ? data.files : [];
    const mp3s = files.filter(f => f && f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name));
    const list = (mp3s.length ? mp3s : files.filter(f => f && f.name && /\.(mp3|ogg|m4a)$/i.test(f.name)))
      .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar', { numeric: true }));
    return list.map((f, i) => ({
      id: `her_${identifier}_${i}`,
      title: cleanArchTitle(f.name, f.title),
      sizeMb: f.size ? (parseFloat(f.size) / 1048576).toFixed(1) + ' MB' : '',
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${f.name.split('/').map(encodeURIComponent).join('/')}`
    }));
  }

  async function openHeritageSeries(item) {
    if (item.itunesSearch) {
      const inp = document.getElementById('customRssInput');
      const btn = document.getElementById('searchItunesPodBtn');
      if (inp && btn) {
        inp.value = item.itunesSearch;
        btn.click();
        if (typeof showToast === 'function') showToast(`🔍 جاري جلب حلقات "${item.name}"...`);
      }
      return;
    }
    activeHeritageId = item.id;
    heritageSearch = '';
    heritageLimit = 24;
    renderHeritageGallery();

    const box = document.getElementById('v11HeritageEpisodesBox');
    if (!box) return;
    if (heritageCache[item.id]) {
      renderHeritageEpisodes(item, heritageCache[item.id]);
      return;
    }
    box.innerHTML = `<div style="text-align:center;padding:18px;color:var(--text-secondary);">⏳ جاري جلب حلقات <strong>${item.name}</strong> من الأرشيف الصوتي...</div>`;
    let eps = [];
    for (const aid of (item.archiveIds || [])) {
      try {
        const got = await fetchHeritageArchive(aid);
        if (got.length > 0) { eps = got; break; }
      } catch {}
    }
    heritageCache[item.id] = eps;
    renderHeritageEpisodes(item, eps);
  }

  function renderHeritageEpisodes(item, allEps) {
    const box = document.getElementById('v11HeritageEpisodesBox');
    if (!box) return;
    if (!allEps.length) {
      box.innerHTML = `<div style="text-align:center;padding:14px;color:var(--text-secondary);">تعذّر تحميل حلقات هذه السلسلة حالياً — تأكد من الاتصال بالإنترنت وأعد المحاولة.</div>`;
      return;
    }
    const q = heritageSearch.trim().toLowerCase();
    const filtered = q ? allEps.filter(e => e.title.toLowerCase().includes(q)) : allEps;
    const shown = filtered.slice(0, heritageLimit);

    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:12.5px;color:var(--gold,#fbbf24);font-weight:800;">🎧 متاح ${filtered.length} حلقة MP3 للتشغيل الفوري</span>
        <input type="search" id="v11HerSearch" class="v10-search-input" style="max-width:250px;margin:0;" placeholder="ابحث باسم الحلقة..." value="${heritageSearch.replace(/"/g, '&quot;')}" />
      </div>
      <div class="v10-stories-grid">
        ${shown.map((ep, i) => `
          <div class="v10-story-item">
            <div class="v10-story-t">${i + 1}. ${ep.title}</div>
            <div class="v10-story-s" style="margin-bottom:8px;">${[ep.sizeMb, 'MP3 مباشر'].filter(Boolean).join(' • ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-hep-play="${i}">▶ تشغيل</button>
              <button type="button" class="btn btn-sm" data-hep-q="${i}">+ طابور</button>
              <a class="btn btn-sm" href="${ep.url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ تحميل</a>
            </div>
          </div>`).join('')}
      </div>
      ${shown.length < filtered.length ? `<div style="text-align:center;margin-top:10px;"><button type="button" class="btn btn-sm btn-gold" id="v11HerMore">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button></div>` : ''}`;

    const si = document.getElementById('v11HerSearch');
    if (si) {
      si.oninput = () => {
        heritageSearch = si.value; heritageLimit = 24;
        const pos = si.selectionStart;
        renderHeritageEpisodes(item, allEps);
        const ni = document.getElementById('v11HerSearch');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }
    const mb = document.getElementById('v11HerMore');
    if (mb) mb.onclick = () => { heritageLimit += 24; renderHeritageEpisodes(item, allEps); };

    box.querySelectorAll('[data-hep-play]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-hep-play'), 10)];
        if (ep) playStation({ id: ep.id, name: `${ep.title} — ${item.name}`, url: ep.url, group: 'تراث الإذاعة والبودكاست', isRecorded: true });
      };
    });
    box.querySelectorAll('[data-hep-q]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-hep-q'), 10)];
        if (ep && window.v10AddToQueue) window.v10AddToQueue({ id: ep.id, name: `${ep.title} — ${item.name}`, url: ep.url, group: 'تراث الإذاعة والبودكاست', isRecorded: true });
      };
    });
  }

  function renderHeritageGallery() {
    const mount = document.getElementById('v11HeritageMount');
    if (!mount) return;
    const curMode = VIEW_MODES.find(m => m.id === getViewMode()) || VIEW_MODES[0];

    if (activeHeritageId) {
      const item = HERITAGE_SERIES.find(x => x.id === activeHeritageId);
      if (!item) { activeHeritageId = null; renderHeritageGallery(); return; }
      mount.innerHTML = `
        <div class="v10-panel-card" style="margin-top:12px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <strong style="color:var(--gold,#fbbf24);font-size:15px;">${item.icon} ${item.name}</strong>
              <div style="font-size:12px;color:var(--text-secondary);">${item.cat} • ${item.badge}</div>
            </div>
            <button type="button" class="btn btn-sm" id="v11HerBackBtn">← كل مكتبة التراث والبودكاست</button>
          </div>
          <div id="v11HeritageEpisodesBox"></div>
        </div>`;
      document.getElementById('v11HerBackBtn').onclick = () => { activeHeritageId = null; renderHeritageGallery(); };
      if (heritageCache[item.id]) renderHeritageEpisodes(item, heritageCache[item.id]);
      return;
    }

    mount.innerHTML = `
      <div class="v11-heritage-wrap">
        <div class="v11-heritage-head">
          <h4>📻 تراث الإذاعة المصرية والكتب الصوتية والبودكاست</h4>
          <button type="button" class="btn btn-sm v11-inline-view-btn">${curMode.label}</button>
        </div>
        <div class="v11-cover-grid">
          ${HERITAGE_SERIES.map(item => `
            <div class="v11-poster-card" data-her-id="${item.id}" role="button" tabindex="0">
              <div class="v11-poster-art" style="background:${item.grad};">
                ${item.img ? `<img src="${item.img}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />` : ''}
                <div class="v11-poster-fallback" style="${item.img ? 'display:none;' : 'display:flex;'}">
                  <span class="v11-pf-icon">${item.icon}</span>
                  <span class="v11-pf-badge">${item.badge}</span>
                </div>
                <span class="v11-poster-play-dot">▶</span>
              </div>
              <div class="v11-poster-meta">
                <div class="v11-poster-title">${item.name}</div>
                <div class="v11-poster-sub">${item.cat}</div>
              </div>
            </div>`).join('')}
        </div>
      </div>`;

    mount.querySelectorAll('.v11-inline-view-btn').forEach(b => { b.onclick = cycleViewMode; });
    mount.querySelectorAll('[data-her-id]').forEach(el => {
      el.onclick = () => {
        const it = HERITAGE_SERIES.find(x => x.id === el.getAttribute('data-her-id'));
        if (it) openHeritageSeries(it);
      };
    });
  }

  if (typeof window.v4RenderPodcastsView === 'function') {
    const origPod = window.v4RenderPodcastsView;
    window.v4RenderPodcastsView = function() { origPod(); renderHeritageGallery(); };
  }

  // --------------------------------------------------------------------------
  // 5. SIDEBAR TOOLS ACCORDION + MANUAL UPDATE CHECKER BUTTON
  // --------------------------------------------------------------------------
  function wireV11Controls() {
    applyViewMode(getViewMode());

    const vmBtn = document.getElementById('v11ViewModeBtn');
    if (vmBtn) vmBtn.onclick = cycleViewMode;

    // Collapsible Sidebar Tools Accordion (collapsed by default!)
    const tHead = document.getElementById('v11ToolsAccHead');
    const tBody = document.getElementById('v11SidebarTools');
    if (tHead && tBody) {
      const setToolsOpen = (open) => {
        tBody.classList.toggle('v11-tools-collapsed', !open);
        tHead.classList.toggle('is-open', open);
        tHead.setAttribute('aria-expanded', String(open));
      };
      setToolsOpen(false);
      tHead.onclick = () => setToolsOpen(tBody.classList.contains('v11-tools-collapsed'));
    }

    // Manual Update Check Button (Android Native + Desktop + Web)
    const updBtn = document.getElementById('v11CheckUpdateBtn');
    if (updBtn) {
      updBtn.onclick = async () => {
        if (window.AndroidBridge && typeof window.AndroidBridge.checkUpdateNow === 'function') {
          if (typeof showToast === 'function') showToast('🔄 جاري فحص أحدث إصدار للأندرويد...');
          try { window.AndroidBridge.checkUpdateNow(); } catch {}
          return;
        }
        if (typeof showToast === 'function') showToast('🔄 جاري فحص التحديثات...');
        const isDesk = !!(window.chrome && window.chrome.webview);
        const repo = isDesk ? 'ebrahim2/YounisRadioDesktop' : 'ebrahim2/Younis-Radio-Web';
        try {
          const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`);
          if (r.ok) {
            const d = await r.json();
            const tag = (d.tag_name || '').trim();
            const lat = parseFloat(tag.replace(/^v/i, '')) || 0;
            const cur = parseFloat((typeof APP_VERSION !== 'undefined' ? APP_VERSION : '11.0').replace(/^v/i, '')) || 11.0;
            if (lat > cur && window.v10ShowUpdateBanner) {
              const dl = isDesk
                ? 'https://github.com/ebrahim2/YounisRadioDesktop/releases/latest/download/Younis-Radio-Setup.exe'
                : 'https://ebrahim2.github.io/Younis-Radio-Web/';
              window.v10ShowUpdateBanner(tag, dl, `تحديث جديد متاح (${tag})!`);
              return;
            }
          }
        } catch {}
        if (typeof showToast === 'function') showToast(`✅ أنت تستخدم أحدث إصدار حالياً (${typeof APP_VERSION !== 'undefined' ? APP_VERSION : 'v11.0'})`);
      };
    }

    renderQuickFiltersBar();
    renderHeritageGallery();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireV11Controls);
  else wireV11Controls();
})();


/* ===== MODULE: v11.1-sidebar-reorder-podcast-studio-island-theme-sync.js ===== */
(function initV111PolishedSuite() {
  const POD_CATALOG = [{"id": "ps_shaarawi", "cat": "religious", "name": "تفسير وخواطر الشعراوي", "sub": "الإمام محمد متولي الشعراوي", "badge": "لقاء الإيمان", "icon": "🕌", "grad": "linear-gradient(135deg,#047857,#064e3b)", "img": "https://archive.org/services/img/moharram1965_gmail_0707", "archiveIds": ["moharram1965_gmail_0707", "Khwater.El-Sharawy.Fi.Tafsir.EL-Quran-Karim-Up-By-mUSLEm"]}, {"id": "ps_shaarawi_short", "cat": "religious", "name": "الشيخ الشعراوي — دروس ومختارات", "sub": "خواطر إيمانية قصيرة", "badge": "صوتيات نادرة", "icon": "✨", "grad": "linear-gradient(135deg,#065f46,#0f766e)", "itunesSearch": "تفسير الشعراوي"}, {"id": "ps_kishk", "cat": "religious", "name": "خطب الشيخ عبد الحميد كشك", "sub": "فارس المنابر — مئات الخطب", "badge": "385 محاضرة", "icon": "🎙️", "grad": "linear-gradient(135deg,#9a3412,#7c2d12)", "img": "https://archive.org/services/img/Lectures-voice-abd-hamid-Kishk-mp3_koonoz_blogspot_com_3", "archiveIds": ["Lectures-voice-abd-hamid-Kishk-mp3_koonoz_blogspot_com_3", "Way2sona_20160402_2226"]}, {"id": "ps_waai", "cat": "religious", "name": "بودكاست وعي", "sub": "تزكية النفس والوعي الإسلامي", "badge": "تزكية النفس", "icon": "💡", "grad": "linear-gradient(135deg,#1d4ed8,#1e3a8a)", "rss": "https://anchor.fm/s/132c96c0/podcast/rss", "itunesQuery": "بودكاست وعي"}, {"id": "ps_qasas_quran", "cat": "religious", "name": "قصص القرآن والأنبياء", "sub": "الشيخ نبيل العوضي", "badge": "سلسلة كاملة", "icon": "📖", "grad": "linear-gradient(135deg,#b45309,#78350f)", "img": "https://archive.org/services/img/Nabil_Al_Awadi_Stories_Of_The_Prophets", "archiveIds": ["Nabil_Al_Awadi_Stories_Of_The_Prophets"]}, {"id": "ps_seerah_nabawiya", "cat": "religious", "name": "السيرة النبوية (راغب السرجاني)", "sub": "أحداث السيرة بالتفصيل", "badge": "سلسلة كاملة", "icon": "🌙", "grad": "linear-gradient(135deg,#0f766e,#115e59)", "img": "https://archive.org/services/img/040_20211108", "archiveIds": ["040_20211108", "sera_nabawia_dr_ragheb"]}, {"id": "ps_seerah_alaa", "cat": "religious", "name": "السيرة النبوية — م. علاء حامد", "sub": "شرح ميسّر وممتع للسيرة", "badge": "الأكثر استماعاً", "icon": "🕌", "grad": "linear-gradient(135deg,#0d9488,#134e4a)", "itunesSearch": "السيرة النبوية علاء حامد"}, {"id": "ps_amjad_samir", "cat": "religious", "name": "الشيخ أمجد سمير — بودكاست ودروس", "sub": "تزكية وتربية ومعاني إيمانية", "badge": "دروس مؤثرة", "icon": "🎙️", "grad": "linear-gradient(135deg,#334155,#0f172a)", "itunesSearch": "الشيخ أمجد سمير"}, {"id": "ps_hazem_shouman", "cat": "religious", "name": "قناة الشيخ حازم شومان", "sub": "رقائق ومواعظ للشباب", "badge": "محاضرات", "icon": "🔥", "grad": "linear-gradient(135deg,#991b1b,#450a0a)", "itunesSearch": "حازم شومان"}, {"id": "ps_alaa_hamed_ch", "cat": "religious", "name": "قناة الشيخ علاء حامد", "sub": "فقه وتفسير وبناء المسلم", "badge": "دروس علمية", "icon": "📘", "grad": "linear-gradient(135deg,#1e40af,#172554)", "itunesSearch": "علاء حامد"}, {"id": "ps_rare_tilawat", "cat": "religious", "name": "تلاوات نادرة وخاشعة", "sub": "مختارات من عمالقة القراء", "badge": "تشغيل فوري", "icon": "🎧", "grad": "linear-gradient(135deg,#047857,#022c22)", "curatedId": "pod-seerah-direct"}, {"id": "ps_qiraat_khashia", "cat": "religious", "name": "قراءات خاشعة للقلوب", "sub": "تلاوات هادئة للسكينة", "badge": "تلاوات مختارة", "icon": "🌿", "grad": "linear-gradient(135deg,#15803d,#14532d)", "itunesSearch": "تلاوات خاشعة"}, {"id": "ps_afasy_pod", "cat": "religious", "name": "الشيخ مشاري راشد العفاسي", "sub": "المصحف المرتل وتلاوات مختارة", "badge": "mp3quran", "icon": "🎙️", "grad": "linear-gradient(135deg,#0369a1,#0c4a6e)", "itunesSearch": "Mishary Rashid Alafasy"}, {"id": "ps_dosari_pod", "cat": "religious", "name": "الشيخ ياسر الدوسري", "sub": "تلاوات الحرم المكي الشريف", "badge": "الحرم المكي", "icon": "🕋", "grad": "linear-gradient(135deg,#0f766e,#042f2e)", "itunesSearch": "ياسر الدوسري"}, {"id": "ps_islam_sobhi", "cat": "religious", "name": "المصحف — إسلام صبحي", "sub": "تلاوات عذبة ومريحة", "badge": "تلاوات شابة", "icon": "🌙", "grad": "linear-gradient(135deg,#4338ca,#1e1b4b)", "itunesSearch": "إسلام صبحي"}, {"id": "ps_abdulrahman_mossad", "cat": "religious", "name": "الشيخ عبد الرحمن مسعد", "sub": "تلاوات هادئة وخاشعة", "badge": "سكينة", "icon": "✨", "grad": "linear-gradient(135deg,#0e7490,#164e63)", "itunesSearch": "Abdul Rahman Mossad"}, {"id": "ps_abdulbasit_pod", "cat": "religious", "name": "الشيخ عبد الباسط عبد الصمد", "sub": "صوت مكة — مجوّد ومرتل", "badge": "دولة التلاوة", "icon": "👑", "grad": "linear-gradient(135deg,#92400e,#451a03)", "itunesSearch": "Abdul Basit Abdus Samad"}, {"id": "ps_minshawi_pod", "cat": "religious", "name": "الشيخ محمد صديق المنشاوي", "sub": "المصحف المرتل والمجود", "badge": "دولة التلاوة", "icon": "👑", "grad": "linear-gradient(135deg,#065f46,#022c22)", "itunesSearch": "محمد صديق المنشاوي"}, {"id": "ps_husary_pod", "cat": "religious", "name": "المصحف المرتل — محمود خليل الحصري", "sub": "شيخ عموم المقارئ المصرية", "badge": "دولة التلاوة", "icon": "📖", "grad": "linear-gradient(135deg,#166534,#052e16)", "itunesSearch": "محمود خليل الحصري"}, {"id": "ps_refaat_pod", "cat": "religious", "name": "تلاوات الشيخ محمد رفعت النادرة", "sub": "قيثارة السماء — تسجيلات نادرة", "badge": "تراث نادر", "icon": "📻", "grad": "linear-gradient(135deg,#78350f,#451a03)", "itunesSearch": "الشيخ محمد رفعت"}, {"id": "ps_mustafa_ismail_pod", "cat": "religious", "name": "قرآن كريم — الشيخ مصطفى إسماعيل", "sub": "تلاوات المحافل النادرة", "badge": "دولة التلاوة", "icon": "🕌", "grad": "linear-gradient(135deg,#854d0e,#422006)", "itunesSearch": "الشيخ مصطفى إسماعيل"}, {"id": "ps_ajmi_pod", "cat": "religious", "name": "الشيخ أحمد بن علي العجمي", "sub": "تلاوات خاشعة كاملة", "badge": "المصحف الكامل", "icon": "🎧", "grad": "linear-gradient(135deg,#1e3a8a,#172554)", "itunesSearch": "أحمد العجمي قرآن"}, {"id": "ps_ghamdi_pod", "cat": "religious", "name": "الشيخ سعد الغامدي", "sub": "تلاوات متميزة وهادئة", "badge": "المصحف الكامل", "icon": "📖", "grad": "linear-gradient(135deg,#0f766e,#134e4a)", "itunesSearch": "سعد الغامدي قرآن"}, {"id": "ps_muaiqly_pod", "cat": "religious", "name": "الشيخ ماهر المعيقلي", "sub": "إمام المسجد الحرام", "badge": "الحرم المكي", "icon": "🕋", "grad": "linear-gradient(135deg,#047857,#064e3b)", "itunesSearch": "ماهر المعيقلي قرآن"}, {"id": "ps_quran_radios_pod", "cat": "religious", "name": "إذاعات القرآن الكريم المتنوعة", "sub": "برامج وتلاوات إذاعية مختارة", "badge": "إذاعة القرآن", "icon": "📻", "grad": "linear-gradient(135deg,#14532d,#052e16)", "itunesSearch": "إذاعة القرآن الكريم"}, {"id": "ps_alf_leila", "cat": "heritage", "name": "ألف ليلة وليلة (الإذاعة المصرية)", "sub": "زوزو نبيل — الحلقات الكاملة", "badge": "تراث القاهرة", "icon": "🪔", "grad": "linear-gradient(135deg,#b45309,#451a03)", "img": "https://archive.org/services/img/samir_cat0304_yahoo_20160307_1554", "archiveIds": ["samir_cat0304_yahoo_20160307_1554", "10-2022_20220429_1327"]}, {"id": "ps_saa_lealbak", "cat": "heritage", "name": "ساعة لقلبك (البرنامج العام)", "sub": "كوميديا الإذاعة المصرية الكلاسيكية", "badge": "الزمن الجميل", "icon": "🎭", "grad": "linear-gradient(135deg,#ca8a04,#713f12)", "img": "https://archive.org/services/img/LaughHour_Radio_Of_Cairo", "archiveIds": ["LaughHour_Radio_Of_Cairo"]}, {"id": "ps_radio_masr_gems", "cat": "heritage", "name": "روائع الراديو المصري", "sub": "كنوز وبرامج الإذاعة القديمة", "badge": "تراث مصر", "icon": "📻", "grad": "linear-gradient(135deg,#7c2d12,#431407)", "itunesSearch": "الراديو المصري"}, {"id": "ps_omar", "cat": "heritage", "name": "مسلسل وحكايات عمر الفاروق", "sub": "ملحمة تاريخية إذاعية", "badge": "تاريخ إسلامي", "icon": "⚔️", "grad": "linear-gradient(135deg,#92400e,#451a03)", "itunesSearch": "مسلسل عمر"}, {"id": "ps_radio_zaman", "cat": "heritage", "name": "مسلسلات وبرامج راديو زمان", "sub": "دراما إذاعية مصرية نادرة", "badge": "نوستالجيا", "icon": "📼", "grad": "linear-gradient(135deg,#475569,#1e293b)", "img": "https://archive.org/services/img/22._20211115", "archiveIds": ["22._20211115"]}, {"id": "ps_family_drama", "cat": "heritage", "name": "مسلسلات عائلية إذاعية", "sub": "سمر وحكايات الأسرة المصرية", "badge": "الإذاعة المصرية", "icon": "🏡", "grad": "linear-gradient(135deg,#0f766e,#115e59)", "img": "https://archive.org/services/img/Zekrayat_Mar_18_2009", "archiveIds": ["Zekrayat_Mar_18_2009"]}, {"id": "ps_old_series", "cat": "heritage", "name": "مسلسلات إذاعية مصرية نادرة", "sub": "سميحة أيوب وعمالقة الميكروفون", "badge": "مسلسلات كاملة", "icon": "🎬", "grad": "linear-gradient(135deg,#3f3f46,#18181b)", "itunesSearch": "مسلسلات إذاعية مصرية"}, {"id": "ps_ramadan_mem", "cat": "heritage", "name": "ذكريات رمضانية إذاعية", "sub": "فوازير وبرامج رمضان زمان", "badge": "رمضان زمان", "icon": "🏮", "grad": "linear-gradient(135deg,#9a3412,#7c2d12)", "img": "https://archive.org/services/img/ZekreyatRamdaneya_Sep_09_2009", "archiveIds": ["ZekreyatRamdaneya_Sep_09_2009"]}, {"id": "ps_juha", "cat": "heritage", "name": "نوادر وحكايات جحا", "sub": "قصص طريفة ومسلية للجميع", "badge": "قصص مسلية", "icon": "😄", "grad": "linear-gradient(135deg,#d97706,#92400e)", "itunesSearch": "جحا"}, {"id": "ps_bedtime", "cat": "heritage", "name": "حواديت وقصص قبل النوم", "sub": "حكايات هادئة قبل النوم", "badge": "استرخاء", "icon": "🌌", "grad": "linear-gradient(135deg,#312e81,#1e1b4b)", "itunesSearch": "حواديت قبل النوم"}, {"id": "ps_ablah_fadela", "cat": "heritage", "name": "غنوة وحدوتة — أبلة فضيلة", "sub": "ذكريات الطفولة بالإذاعة المصرية", "badge": "تراث الطفولة", "icon": "🌟", "grad": "linear-gradient(135deg,#be185d,#831843)", "itunesSearch": "أبلة فضيلة"}, {"id": "ps_fnjan", "cat": "culture", "name": "بودكاست فنجان (ثمانية)", "sub": "عبد الرحمن أبومالح — حوارات معمّقة", "badge": "ثمانية", "icon": "☕", "grad": "linear-gradient(135deg,#1e293b,#0f172a)", "rss": "https://feeds.transistor.fm/fnjan", "itunesQuery": "فنجان ثمانية"}, {"id": "ps_socrates", "cat": "culture", "name": "بودكاست سقراط (ثمانية)", "sub": "عمر الجريسي — قيادة وأعمال", "badge": "ثمانية", "icon": "🏛️", "grad": "linear-gradient(135deg,#0f766e,#134e4a)", "rss": "https://feeds.transistor.fm/socrates", "itunesQuery": "سقراط ثمانية"}, {"id": "ps_bdoon", "cat": "culture", "name": "بودكاست بدون ورق", "sub": "حوارات معرفية وتاريخية طويلة", "badge": "حوارات طويلة", "icon": "🎙️", "grad": "linear-gradient(135deg,#1d4ed8,#1e3a8a)", "rss": "https://anchor.fm/s/405875f8/podcast/rss", "itunesQuery": "بدون ورق"}, {"id": "ps_fajr", "cat": "culture", "name": "بودكاست الفجر (ثمانية)", "sub": "ملخص الأخبار اليومي في دقائق", "badge": "ملخص يومي", "icon": "🌅", "grad": "linear-gradient(135deg,#0369a1,#0c4a6e)", "rss": "https://feeds.transistor.fm/alfajr", "itunesQuery": "الفجر ثمانية"}, {"id": "ps_asmar", "cat": "culture", "name": "بودكاست أسمار وتاريخ", "sub": "قصص عربية وتاريخية ممتعة", "badge": "قصص تاريخية", "icon": "📜", "grad": "linear-gradient(135deg,#78350f,#451a03)", "rss": "https://feeds.transistor.fm/asmar", "itunesQuery": "أسمار ثمانية"}, {"id": "ps_daheeh", "cat": "culture", "name": "الدحيح وعلوم مبسّطة", "sub": "تبسيط العلوم والتاريخ بأسلوب شيّق", "badge": "محتوى شيّق", "icon": "🧪", "grad": "linear-gradient(135deg,#3f6212,#1a2e05)", "itunesSearch": "الدحيح"}, {"id": "ps_aqlia", "cat": "culture", "name": "بودكاست عقلية", "sub": "تطوير الذات والفكر والوعي", "badge": "فكر ووعي", "icon": "🧠", "grad": "linear-gradient(135deg,#334155,#0f172a)", "itunesSearch": "بودكاست عقلية"}, {"id": "ps_qadaya", "cat": "culture", "name": "أغرب القضايا والملفات", "sub": "قصص غموض وتحقيقات مشوّقة", "badge": "غموض وتشويق", "icon": "⚖️", "grad": "linear-gradient(135deg,#4c1d95,#2e1065)", "itunesSearch": "أغرب القضايا"}, {"id": "ps_ibrahim_elfiky", "cat": "culture", "name": "الطريق إلى النجاح — د. إبراهيم الفقي", "sub": "تنمية بشرية وإدارة الذات", "badge": "تطوير الذات", "icon": "🚀", "grad": "linear-gradient(135deg,#0284c7,#0369a1)", "itunesSearch": "إبراهيم الفقي"}, {"id": "ps_science_faith", "cat": "books", "name": "العلم والإيمان — د. مصطفى محمود", "sub": "الحلقات والتأملات الكاملة", "badge": "حلقات نادرة", "icon": "🔭", "grad": "linear-gradient(135deg,#1e3a8a,#0f172a)", "img": "https://archive.org/services/img/nordarby_20161221", "archiveIds": ["nordarby_20161221", "nordarby_20161222"]}, {"id": "ps_mustafa_books", "cat": "books", "name": "الأعمال الكاملة — د. مصطفى محمود", "sub": "كتبه الصوتية والفلسفية", "badge": "كتب صوتية", "icon": "📕", "grad": "linear-gradient(135deg,#312e81,#1e1b4b)", "itunesSearch": "مصطفى محمود كتب صوتية"}, {"id": "ps_mawraa", "cat": "books", "name": "سلسلة ما وراء الطبيعة", "sub": "رفعت إسماعيل — أحمد خالد توفيق", "badge": "روايات صوتية", "icon": "🕯️", "grad": "linear-gradient(135deg,#3f3f46,#18181b)", "itunesSearch": "ما وراء الطبيعة"}, {"id": "ps_akt_all", "cat": "books", "name": "الأعمال الكاملة — أحمد خالد توفيق", "sub": "روايات ومقالات العرّاب صوتياً", "badge": "مكتبة العرّاب", "icon": "📚", "grad": "linear-gradient(135deg,#1f2937,#030712)", "itunesSearch": "أحمد خالد توفيق"}, {"id": "ps_audiobooks", "cat": "books", "name": "موسوعة الكتب الصوتية", "sub": "عشرات الكتب والروايات العربية", "badge": "مكتبة ضخمة", "icon": "🎧", "grad": "linear-gradient(135deg,#065f46,#064e3b)", "img": "https://archive.org/services/img/soundbooks01", "archiveIds": ["soundbooks01", "sawt-other-books"]}];

  // --------------------------------------------------------------------------
  // 1. SIDEBAR ACCORDIONS USER REORDERING + COLLAPSIBLE SETTINGS/ACTIONS
  // --------------------------------------------------------------------------
  const NAV_ORDER_KEY = 'younis_v111_nav_order';
  window.v111NavReorderMode = false;

  window.v111GetOrderedNavGroups = function(defaultGroups) {
    try {
      const saved = JSON.parse(localStorage.getItem(NAV_ORDER_KEY) || '[]');
      if (Array.isArray(saved) && saved.length) {
        const map = new Map(defaultGroups.map(g => [g.id, g]));
        const out = [];
        saved.forEach(id => { if (map.has(id)) { out.push(map.get(id)); map.delete(id); } });
        map.forEach(g => out.push(g));
        return out;
      }
    } catch {}
    return defaultGroups;
  };

  window.v111MoveNavGroup = function(groupId, delta, defaultGroups) {
    const list = window.v111GetOrderedNavGroups(defaultGroups).map(g => g.id);
    const idx = list.indexOf(groupId);
    const nextIdx = idx + delta;
    if (idx < 0 || nextIdx < 0 || nextIdx >= list.length) return;
    const tmp = list[idx];
    list[idx] = list[nextIdx];
    list[nextIdx] = tmp;
    localStorage.setItem(NAV_ORDER_KEY, JSON.stringify(list));
    if (typeof renderNavAndTabs === 'function') renderNavAndTabs(false);
  };

  // --------------------------------------------------------------------------
  // 2. THEME COLOR SYNC TO DESKTOP WPF ISLAND & ANDROID NATIVE ISLAND
  // --------------------------------------------------------------------------
  function readActiveThemePalette() {
    const cs = getComputedStyle(document.documentElement);
    const pick = (v, fb) => (cs.getPropertyValue(v) || '').trim() || fb;
    const themeId = document.documentElement.getAttribute('data-theme') || 'nabawi';
    const isLight = ['light', 'parchment', 'azhar-marble', 'mughal-jade'].includes(themeId);
    return {
      themeId,
      isLight,
      bg: pick('--bg-sidebar', isLight ? '#f4f7f5' : '#051a18'),
      card: pick('--bg-card', isLight ? '#ffffff' : '#092926'),
      accent: pick('--accent', '#10b981'),
      gold: pick('--gold', '#f59e0b'),
      text: pick('--text-primary', isLight ? '#0f172a' : '#f8fafc'),
      muted: pick('--text-secondary', isLight ? '#475569' : '#94a3b8')
    };
  }

  function normalizeColorHex(cssCol, fallback) {
    if (!cssCol) return fallback;
    const c = cssCol.trim();
    if (/^#[0-9a-fA-F]{6}$/.test(c)) return c;
    if (/^#[0-9a-fA-F]{3}$/.test(c)) return '#' + c[1]+c[1]+c[2]+c[2]+c[3]+c[3];
    const m = c.match(/rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) {
      const h = n => Math.max(0, Math.min(255, parseInt(n, 10))).toString(16).padStart(2, '0');
      return '#' + h(m[1]) + h(m[2]) + h(m[3]);
    }
    return fallback;
  }

  window.v111PushThemeToNativeIslands = function() {
    const pal = readActiveThemePalette();
    const bgHex = normalizeColorHex(pal.bg, pal.isLight ? '#f1f5f9' : '#051a18');
    const cardHex = normalizeColorHex(pal.card, pal.isLight ? '#ffffff' : '#092926');
    const accHex = normalizeColorHex(pal.accent, '#10b981');
    const goldHex = normalizeColorHex(pal.gold, '#f59e0b');
    const textHex = normalizeColorHex(pal.text, pal.isLight ? '#0f172a' : '#f8fafc');
    const mutedHex = normalizeColorHex(pal.muted, pal.isLight ? '#475569' : '#94a3b8');

    // Desktop WPF Island
    if (window.chrome && window.chrome.webview) {
      try {
        window.chrome.webview.postMessage({
          type: 'themeUpdate',
          payload: { themeId: pal.themeId, isLight: pal.isLight, bg: bgHex, card: cardHex, accent: accHex, gold: goldHex, text: textHex, muted: mutedHex }
        });
      } catch {}
    }
    // Android Native Dynamic Island Pro
    if (window.AndroidBridge && typeof window.AndroidBridge.updateIslandTheme === 'function') {
      try {
        window.AndroidBridge.updateIslandTheme(bgHex, cardHex, accHex, goldHex, textHex, pal.isLight);
      } catch {}
    }
  };

  if (typeof window.setTheme === 'function') {
    const origSetT = window.setTheme;
    window.setTheme = function(t) {
      origSetT(t);
      setTimeout(window.v111PushThemeToNativeIslands, 40);
    };
  }

  // --------------------------------------------------------------------------
  // 3. UNIFIED CATEGORIZED VISUAL PODCAST STUDIO (REPLACES MESSY TEXT CHIPS!)
  // --------------------------------------------------------------------------
  let v111PodCat = 'all';
  let v111ActiveItemId = null;
  let v111PodEpSearch = '';
  let v111PodEpLimit = 24;
  const v111ArchivePodCache = {};

  function cleanArchTitle(rawName, metaTitle) {
    let t = (metaTitle || rawName || '').toString().trim();
    t = t.replace(/\.(mp3|ogg|m4a|wav)$/i, '').replace(/_64kb$/i, '').replace(/[_]+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    return t || 'حلقة صوتية';
  }

  async function fetchPodArchive(identifier) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tmr = ctrl ? setTimeout(() => ctrl.abort(), 14000) : null;
    const r = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`, ctrl ? { signal: ctrl.signal } : undefined);
    if (tmr) clearTimeout(tmr);
    if (!r.ok) throw new Error('HTTP');
    const data = await r.json();
    const files = Array.isArray(data.files) ? data.files : [];
    const mp3s = files.filter(f => f && f.name && /\.mp3$/i.test(f.name) && !/_64kb\.mp3$/i.test(f.name));
    const list = (mp3s.length ? mp3s : files.filter(f => f && f.name && /\.(mp3|ogg|m4a)$/i.test(f.name)))
      .sort((a, b) => (a.name || '').localeCompare(b.name || '', 'ar', { numeric: true }));
    return list.map((f, i) => ({
      id: `podarc_${identifier}_${i}`,
      title: cleanArchTitle(f.name, f.title),
      sizeMb: f.size ? (parseFloat(f.size) / 1048576).toFixed(1) + ' MB' : '',
      url: `https://archive.org/download/${encodeURIComponent(identifier)}/${f.name.split('/').map(encodeURIComponent).join('/')}`
    }));
  }

  async function fetchRssParallelFast(rssUrl, pod) {
    const cacheKey = 'younis_rss_ep_v113_' + pod.id;
    try {
      const c = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (c && Array.isArray(c.eps) && c.eps.length && Date.now() - c.ts < 30 * 60 * 1000) return c.eps;
    } catch {}

    const parseXml = (txt) => {
      if (!txt || !txt.includes('<item')) return [];
      const doc = new DOMParser().parseFromString(txt, 'text/xml');
      return Array.from(doc.querySelectorAll('item')).slice(0, 30).map((it, idx) => {
        const enc = it.querySelector('enclosure');
        let u = enc ? (enc.getAttribute('url') || '') : '';
        if (!u) {
          const mc = it.getElementsByTagName('media:content')[0];
          if (mc) u = mc.getAttribute('url') || '';
        }
        return {
          id: `${pod.id}_rss_${idx}`,
          title: (it.querySelector('title')?.textContent || 'حلقة صوتية').trim(),
          sizeMb: (it.querySelector('pubDate')?.textContent || '').slice(0, 16),
          url: u
        };
      }).filter(x => x.url);
    };

    const tryDirect = async () => {
      const r = await fetch(rssUrl); if (!r.ok) throw 0;
      const eps = parseXml(await r.text()); if (!eps.length) throw 0; return eps;
    };
    const tryR2j = async () => {
      const r = await fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`);
      if (!r.ok) throw 0;
      const j = await r.json();
      if (j.status !== 'ok' || !Array.isArray(j.items)) throw 0;
      const eps = j.items.filter(it => it.enclosure && it.enclosure.link).slice(0, 30).map((it, idx) => ({
        id: `${pod.id}_r2j_${idx}`,
        title: (it.title || 'حلقة').trim(),
        sizeMb: (it.pubDate || '').slice(0, 10),
        url: it.enclosure.link
      }));
      if (!eps.length) throw 0; return eps;
    };
    const tryAllOrigins = async () => {
      const r = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(rssUrl)}`);
      if (!r.ok) throw 0;
      const j = await r.json();
      const eps = parseXml(j.contents || ''); if (!eps.length) throw 0; return eps;
    };
    const tryCors = async () => {
      const r = await fetch(`https://corsproxy.io/?${encodeURIComponent(rssUrl)}`);
      if (!r.ok) throw 0;
      const eps = parseXml(await r.text()); if (!eps.length) throw 0; return eps;
    };

    let eps = [];
    try {
      eps = await Promise.any([tryR2j(), tryAllOrigins(), tryCors(), tryDirect()]);
    } catch {}
    if (eps.length) {
      try { localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), eps })); } catch {}
    }
    return eps;
  }

  async function openPodcastCard(item) {
    v111ActiveItemId = item.id;
    v111PodEpSearch = '';
    v111PodEpLimit = 24;
    renderV111PodcastStudio();

    const box = document.getElementById('v111PodArchiveBox');
    if (!box) return;
    if (v111ArchivePodCache[item.id] && v111ArchivePodCache[item.id].length) {
      renderArchivePodEps(item, v111ArchivePodCache[item.id]);
      return;
    }
    box.innerHTML = `<div style="text-align:center;padding:18px;color:var(--text-secondary);">⏳ جاري جلب حلقات <strong>${item.name}</strong>...</div>`;

    let eps = [];
    // Case 1: Direct Curated Catalog
    if (item.curatedId && typeof CURATED_PODCASTS !== 'undefined') {
      const c = CURATED_PODCASTS.find(x => x.id === item.curatedId);
      if (c && Array.isArray(c.episodes)) {
        eps = c.episodes.map(e => ({ id: e.id, title: e.title, sizeMb: e.pubDate || 'تشغيل فوري', url: e.audioUrl }));
      }
    }
    // Case 2: Direct RSS Feed (Parallel Fast!)
    else if (item.rss) {
      eps = await fetchRssParallelFast(item.rss, item);
    }
    // Case 3: Auto-Resolve iTunes Search -> Fetch Top Matching Podcast RSS Immediately In-Place!
    else if (item.itunesSearch) {
      try {
        const ir = await fetch(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=5&term=${encodeURIComponent(item.itunesSearch)}`);
        if (ir.ok) {
          const ij = await ir.json();
          const hits = (ij.results || []).filter(h => h.feedUrl);
          for (const hit of hits.slice(0, 3)) {
            if (hit.artworkUrl600 && !item.img) item.img = hit.artworkUrl600;
            const got = await fetchRssParallelFast(hit.feedUrl, item);
            if (got.length) { eps = got; break; }
          }
        }
      } catch {}
    }
    // Case 4: Internet Archive Collection
    else if (Array.isArray(item.archiveIds)) {
      for (const aid of item.archiveIds) {
        try {
          const got = await fetchPodArchive(aid);
          if (got.length > 0) { eps = got; break; }
        } catch {}
      }
    }

    v111ArchivePodCache[item.id] = eps;
    renderArchivePodEps(item, eps);
  }

  function renderArchivePodEps(item, allEps) {
    const box = document.getElementById('v111PodArchiveBox');
    if (!box) return;
    if (!allEps.length) {
      box.innerHTML = `<div style="text-align:center;padding:16px;color:var(--text-secondary);">تعذّر جلب حلقات «${item.name}» حالياً — تأكد من الاتصال أو جرّب البحث بالاسم فوق.</div>`;
      return;
    }
    const q = v111PodEpSearch.trim().toLowerCase();
    const filtered = q ? allEps.filter(e => e.title.toLowerCase().includes(q)) : allEps;
    const shown = filtered.slice(0, v111PodEpLimit);

    box.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span style="font-size:12.5px;color:var(--gold,#fbbf24);font-weight:800;">🎧 ${filtered.length} حلقة متاحة (مع تقديم وترجيع وحفظ التوقف)</span>
        <input type="search" id="v111PodEpSearchIn" class="v10-search-input" style="max-width:250px;margin:0;" placeholder="ابحث باسم الحلقة..." value="${v111PodEpSearch.replace(/"/g, '&quot;')}" />
      </div>
      <div class="v10-stories-grid">
        ${shown.map((ep, i) => `
          <div class="v10-story-item">
            <div class="v10-story-t">${i + 1}. ${ep.title}</div>
            <div class="v10-story-s" style="margin-bottom:8px;">${[ep.sizeMb, 'MP3'].filter(Boolean).join(' • ')}</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm btn-primary" data-p111-play="${i}">▶ تشغيل</button>
              <button type="button" class="btn btn-sm" data-p111-q="${i}">+ طابور</button>
              <a class="btn btn-sm" href="${ep.url}" target="_blank" rel="noopener" style="text-decoration:none;">⬇️ MP3</a>
            </div>
          </div>`).join('')}
      </div>
      ${shown.length < filtered.length ? `<div style="text-align:center;margin-top:10px;"><button type="button" class="btn btn-sm btn-gold" id="v111PodEpMore">عرض المزيد (${shown.length} من ${filtered.length}) ⌄</button></div>` : ''}`;

    const si = document.getElementById('v111PodEpSearchIn');
    if (si) {
      si.oninput = () => {
        v111PodEpSearch = si.value; v111PodEpLimit = 24;
        const pos = si.selectionStart;
        renderArchivePodEps(item, allEps);
        const ni = document.getElementById('v111PodEpSearchIn');
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
    }
    const mb = document.getElementById('v111PodEpMore');
    if (mb) mb.onclick = () => { v111PodEpLimit += 24; renderArchivePodEps(item, allEps); };

    box.querySelectorAll('[data-p111-play]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-p111-play'), 10)];
        if (!ep) return;
        // Play with FULL podcast seekbar, ±15s, playback speed & auto-resume!
        const savedSec = (state.surahPositions && state.surahPositions[ep.id]) || 0;
        state.userPausedManually = false;
        state.currentStation = { id: ep.id, name: `${ep.title} — ${item.name}`, group: 'البودكاست والتراث', url: ep.url, isRecorded: true };
        state.currentSurah = {
          station: { id: ep.id, name: item.name, surahs: { list: [1], server: '' } },
          surahNum: 1,
          isPodcast: true
        };
        surahProgressStrip.classList.add('visible');
        surahCurrentTimeEl.textContent = formatTimeMMSS(savedSec);
        surahDurationEl.textContent = '00:00';
        playerName.textContent = `${ep.title} — ${item.name}`;
        document.getElementById('playerArt').textContent = '🎧';
        setPlayerStatus('loading', savedSec > 5 ? `استكمال من ${formatTimeMMSS(savedSec)}...` : 'جاري تشغيل الحلقة...', false);
        playPauseBtn.textContent = '⏸';
        updateMediaSession(ep.title, item.name);
        if (window.v8ShowMiniPlayer) window.v8ShowMiniPlayer(true);
        playStreamUrl(ep.url, savedSec);
        syncPlayingCardUI();
      };
    });
    box.querySelectorAll('[data-p111-q]').forEach(b => {
      b.onclick = () => {
        const ep = shown[parseInt(b.getAttribute('data-p111-q'), 10)];
        if (ep && window.v4AddToQueue) window.v4AddToQueue({ id: ep.id, name: `${ep.title} — ${item.name}`, url: ep.url, group: 'البودكاست والتراث', isRecorded: true });
      };
    });
  }

  function renderV111PodcastStudio() {
    const mount = document.getElementById('v11HeritageMount');
    if (!mount) return;
    const oldChips = document.getElementById('podcastChips');
    if (oldChips) oldChips.style.display = 'none';

    const customPods = window.v111GetCustomPodcasts ? window.v111GetCustomPodcasts() : [];

    if (v111ActiveItemId) {
      const item = POD_CATALOG.find(x => x.id === v111ActiveItemId);
      if (!item) { v111ActiveItemId = null; renderV111PodcastStudio(); return; }
      mount.innerHTML = `
        <div class="v10-panel-card" style="margin-top:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <strong style="color:var(--gold,#fbbf24);font-size:15px;">${item.icon} ${item.name}</strong>
              <div style="font-size:12px;color:var(--text-secondary);">${item.sub} • ${item.badge}</div>
            </div>
            <button type="button" class="btn btn-sm" id="v111PodBackBtn">← العودة لكل البودكاست والتراث</button>
          </div>
          <div id="v111PodArchiveBox"></div>
        </div>`;
      document.getElementById('v111PodBackBtn').onclick = () => { v111ActiveItemId = null; renderV111PodcastStudio(); };
      if (v111ArchivePodCache[item.id]) renderArchivePodEps(item, v111ArchivePodCache[item.id]);
      return;
    }

    const catTabs = [
      { id:'all', label:`الكل (${POD_CATALOG.length})` },
      { id:'religious', label:'🕌 ديني وتلاوات' },
      { id:'heritage', label:'📻 تراث ودراما' },
      { id:'culture', label:'🎙️ ثقافة وحوار' },
      { id:'books', label:'📚 كتب وروايات' },
      { id:'custom', label:`⭐ بودكاستاتي (${customPods.length})` }
    ];

    let cardsHtml = '';
    if (v111PodCat === 'custom') {
      if (!customPods.length) {
        cardsHtml = `<div style="padding:18px;text-align:center;color:var(--text-secondary);">لم تضف أي بودكاست مخصص بعد — استخدم خانة البحث فوق لإضافة أي بودكاست تريده.</div>`;
      } else {
        cardsHtml = `<div class="v11-cover-grid">
          ${customPods.map(cp => `
            <div class="v11-poster-card" data-cpod-id="${escapeHtml(cp.id)}" role="button" tabindex="0">
              <div class="v11-poster-art" style="background:linear-gradient(135deg,#0f766e,#1e293b);">
                ${cp.artwork ? `<img src="${escapeHtml(cp.artwork)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />` : ''}
                <div class="v11-poster-fallback" style="${cp.artwork ? 'display:none;' : 'display:flex;'}">
                  <span class="v11-pf-icon">🎙️</span>
                  <span class="v11-pf-badge">مضاف</span>
                </div>
                <button type="button" class="v111-del-pod-btn" data-del-cpod="${escapeHtml(cp.id)}" title="حذف البودكاست">✕</button>
                <span class="v11-poster-play-dot">▶</span>
              </div>
              <div class="v11-poster-meta">
                <div class="v11-poster-title">${escapeHtml(cp.name)}</div>
                <div class="v11-poster-sub">${escapeHtml(cp.category || 'بودكاست مضاف')}</div>
              </div>
            </div>`).join('')}
        </div>`;
      }
    } else {
      const list = v111PodCat === 'all' ? POD_CATALOG : POD_CATALOG.filter(x => x.cat === v111PodCat);
      cardsHtml = `<div class="v11-cover-grid">
        ${list.map(item => `
          <div class="v11-poster-card" data-p111-id="${item.id}" role="button" tabindex="0">
            <div class="v11-poster-art" style="background:${item.grad};">
              ${item.img ? `<img src="${item.img}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';" />` : ''}
              <div class="v11-poster-fallback" style="${item.img ? 'display:none;' : 'display:flex;'}">
                <span class="v11-pf-icon">${item.icon}</span>
                <span class="v11-pf-badge">${item.badge}</span>
              </div>
              <span class="v11-poster-play-dot">▶</span>
            </div>
            <div class="v11-poster-meta">
              <div class="v11-poster-title">${item.name}</div>
              <div class="v11-poster-sub">${item.sub}</div>
            </div>
          </div>`).join('')}
      </div>`;
    }

    mount.innerHTML = `
      <div class="v11-heritage-wrap" style="margin-top:8px; padding-top:8px;">
        <div class="v111-pod-tabs">
          ${catTabs.map(t => `<button type="button" class="chip ${v111PodCat===t.id?'active':''}" data-pcat="${t.id}">${t.label}</button>`).join('')}
        </div>
        ${cardsHtml}
      </div>`;

    mount.querySelectorAll('[data-pcat]').forEach(b => {
      b.onclick = () => { v111PodCat = b.getAttribute('data-pcat'); renderV111PodcastStudio(); };
    });
    mount.querySelectorAll('[data-p111-id]').forEach(el => {
      el.onclick = () => {
        const it = POD_CATALOG.find(x => x.id === el.getAttribute('data-p111-id'));
        if (it) openPodcastCard(it);
      };
    });
    mount.querySelectorAll('[data-del-cpod]').forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const cid = btn.getAttribute('data-del-cpod');
        if (window.v111DeleteCustomPodcast) window.v111DeleteCustomPodcast(cid);
      };
    });
    mount.querySelectorAll('[data-cpod-id]').forEach(el => {
      el.onclick = (e) => {
        if (e.target.closest('[data-del-cpod]')) return;
        const cid = el.getAttribute('data-cpod-id');
        const cp = customPods.find(x => x.id === cid);
        if (cp && window.v111PlayRssPodcastObj) {
          window.v111PlayRssPodcastObj(cp);
          const sc = document.getElementById('stationsContainer');
          if (sc) sc.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
    });
  }

  if (typeof window.v4RenderPodcastsView === 'function') {
    const origPodV11 = window.v4RenderPodcastsView;
    window.v4RenderPodcastsView = function() { origPodV11(); renderV111PodcastStudio(); };
  }

  // --------------------------------------------------------------------------
  // 4. WIRE SIDEBAR ACTIONS ACCORDION, REORDER BUTTON, ALERT CLICK-DISMISS & ANDROID ISLAND CONTROLS
  // --------------------------------------------------------------------------
  function wireV111UI() {
    // Reorder button for the 4 main sidebar Accordions
    const rBtn = document.getElementById('v111ReorderToggleBtn');
    if (rBtn) {
      rBtn.onclick = () => {
        window.v111NavReorderMode = !window.v111NavReorderMode;
        rBtn.classList.toggle('is-active', window.v111NavReorderMode);
        rBtn.textContent = window.v111NavReorderMode ? '✓ تم' : '↕️ ترتيب';
        if (typeof renderNavAndTabs === 'function') renderNavAndTabs(false);
      };
    }

    // Collapsible Settings & Updates Accordion at bottom of sidebar
    const aHead = document.getElementById('v111ActionsAccHead');
    const aBody = document.getElementById('v111SidebarActions');
    if (aHead && aBody) {
      const setActOpen = (open) => {
        aBody.classList.toggle('v11-tools-collapsed', !open);
        aHead.classList.toggle('is-open', open);
        aHead.setAttribute('aria-expanded', String(open));
      };
      setActOpen(false);
      aHead.onclick = () => setActOpen(aBody.classList.contains('v11-tools-collapsed'));
    }

    // Clicking Web Island Alert View dismisses it immediately
    const alView = document.getElementById('diAlertView');
    const islEl = document.getElementById('dynamicIsland');
    if (alView && islEl) {
      alView.onclick = (e) => {
        e.stopPropagation();
        window._v111SuppressIslandHoverUntil = Date.now() + 1800;
        islEl.classList.remove('is-alert', 'is-expanded', 'is-spiritual');
        islEl.classList.add('is-stealth');
      };
    }

    // Android Native Island Settings inside islandModal
    const andCard = document.getElementById('v111AndroidIslandCard');
    if (andCard && window.AndroidBridge) {
      andCard.style.display = 'block';
      const notifBtn = document.getElementById('v111AndNotifPermBtn');
      if (notifBtn) notifBtn.onclick = () => {
        if (typeof window.AndroidBridge.openNotificationListenerSettings === 'function') {
          window.AndroidBridge.openNotificationListenerSettings();
        }
      };
      const dockBtn = document.getElementById('v111AndDockCycleBtn');
      if (dockBtn) dockBtn.onclick = () => {
        if (typeof window.AndroidBridge.cycleIslandDock === 'function') {
          window.AndroidBridge.cycleIslandDock();
        }
      };
      const opSlider = document.getElementById('v111AndOpSlider');
      const opVal = document.getElementById('v111AndOpVal');
      if (opSlider) {
        const savedOp = localStorage.getItem('younis_v111_and_op') || '40';
        opSlider.value = savedOp;
        if (opVal) opVal.textContent = savedOp + '%';
        opSlider.oninput = () => {
          const v = parseInt(opSlider.value, 10) || 40;
          if (opVal) opVal.textContent = v + '%';
          localStorage.setItem('younis_v111_and_op', String(v));
          if (typeof window.AndroidBridge.setIslandOpacity === 'function') {
            window.AndroidBridge.setIslandOpacity(v);
          }
        };
      }
    }

    // Initial theme sync to Desktop & Android islands
    setTimeout(window.v111PushThemeToNativeIslands, 450);
    setTimeout(window.v111PushThemeToNativeIslands, 1800);
    renderV111PodcastStudio();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireV111UI);
  else wireV111UI();
})();


/* ===== MODULE: v11.2-share-studio-mushaf-pro-autodrive-qibla.js ===== */
(function initV112ProUpgrade() {

  // ==========================================================================
  // 1. VISUAL SHARE STUDIO PRO + REDESIGNED ISLAMIC CARD ENGINE
  // ==========================================================================
  const SHARE_PALETTES = {
    theme: null,
    nabawi: { bg1: '#04231c', bg2: '#0a3d31', gold: '#e5c158', accent: '#34d399', text: '#f8fafc', quote: '#fef08a', muted: '#a7f3d0', isLight: false },
    royal:  { bg1: '#090b10', bg2: '#161b24', gold: '#eab308', accent: '#fde047', text: '#f8fafc', quote: '#fef9c3', muted: '#cbd5e1', isLight: false },
    marble: { bg1: '#faf6ee', bg2: '#efe6d5', gold: '#a16207', accent: '#047857', text: '#1e293b', quote: '#7c2d12', muted: '#475569', isLight: true },
    navy:   { bg1: '#0b132b', bg2: '#1c2541', gold: '#f5c563', accent: '#38bdf8', text: '#f8fafc', quote: '#fef08a', muted: '#bae6fd', isLight: false }
  };

  let v112ShareState = {
    payload: null,
    mode: 'card',
    ratio: '1:1',
    pal: 'theme',
    showSign: true,
    fontDelta: 0
  };

  let cachedLogoImg = null;
  function ensureBrandLogoLoaded(cb) {
    if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) { cb(cachedLogoImg); return; }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => { cachedLogoImg = im; cb(im); };
    im.onerror = () => cb(null);
    im.src = './icons/icon-192.png';
  }

  function resolveSharePalette(palKey) {
    if (palKey !== 'theme' && SHARE_PALETTES[palKey]) return SHARE_PALETTES[palKey];
    const cs = getComputedStyle(document.documentElement);
    const tid = document.documentElement.getAttribute('data-theme') || 'nabawi';
    const isLight = ['light', 'parchment', 'azhar-marble', 'mughal-jade'].includes(tid);
    const pick = (k, fb) => (cs.getPropertyValue(k) || '').trim() || fb;
    if (isLight) {
      return {
        bg1: pick('--bg-sidebar', '#faf6ee'),
        bg2: pick('--bg-card', '#f0e7d8'),
        gold: '#9a6700',
        accent: pick('--accent', '#047857'),
        text: '#1e293b',
        quote: '#7c2d12',
        muted: '#475569',
        isLight: true
      };
    }
    return {
      bg1: pick('--bg-sidebar', '#041c1a'),
      bg2: pick('--bg-card', '#0a2e2b'),
      gold: '#e5c158',
      accent: '#34d399',
      text: '#f1f5f9',
      quote: '#fef08a',
      muted: '#cbd5e1',
      isLight: false
    };
  }

  function cleanShareHeaderAndBody(payload) {
    let rawHeader = String(payload.header || 'يونس راديو')
      .replace(/[📜💎📖✨🕌🎙️📻]/g, '')
      .replace(/حديث\s*#\s*(\d+)/g, 'حديث رقم $1')
      .replace(/\s+/g, ' ')
      .trim();

    let grade = String(payload.grade || '').trim();
    const parenMatch = rawHeader.match(/\(([^)]+)\)\s*$/);
    if (parenMatch) {
      const inner = parenMatch[1].trim();
      const baseWithoutParen = rawHeader.replace(/\([^)]+\)\s*$/, '').trim();
      if (baseWithoutParen.includes(inner)) {
        rawHeader = baseWithoutParen;
      } else if (!grade && /صحيح|حسن|متفق|البخاري|مسلم|الترمذي|أبو داود/.test(inner)) {
        grade = inner;
        rawHeader = baseWithoutParen;
      }
    }

    let rawBody = String(payload.body || '')
      .replace(/^[«"\s]+|[»"\s]+$/g, '')
      .trim();

    const gradeRegex = /[\s،.]*\({1,2}\s*((?:متفق\s+عليه|رواه\s+[^()]+|أخرجه\s+[^()]+|صحيح\s+[^()]*))\s*\){1,2}\s*[.»"]*\s*$/;
    const gm = rawBody.match(gradeRegex);
    if (gm) {
      if (!grade) grade = gm[1].trim();
      rawBody = rawBody.replace(gradeRegex, '').replace(/[.،\s]+$/, '').trim();
    }
    rawBody = rawBody.replace(/\s*[.»"]+\s*$/, '').trim();

    let rawFooter = String(payload.footer || '')
      .replace(/(?:📻\s*)?(?:تطبيق\s*)?يونس\s*راديو/g, '')
      .replace(/^\s*[•\-—|]+\s*|\s*[•\-—|]+\s*$/g, '')
      .trim();
    if (/^الراوي\s*:\s*(?:رياض|صحيح|سنن|مسند|الأربعون|كتاب)/.test(rawFooter)) {
      rawFooter = rawFooter.replace(/^الراوي\s*:/, 'المصدر:');
    }

    return { header: rawHeader, body: rawBody, grade, footer: rawFooter };
  }

  function drawCornerOrnament(ctx, x, y, dx, dy, color) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y + dy * 42);
    ctx.lineTo(x, y);
    ctx.lineTo(x + dx * 42, y);
    ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + dx * 12, y + dy * 28);
    ctx.lineTo(x + dx * 12, y + dy * 12);
    ctx.lineTo(x + dx * 28, y + dy * 12);
    ctx.stroke();
    ctx.restore();
  }

  function renderV112CardCanvas(payload, logoImg) {
    const isStory = v112ShareState.ratio === '9:16';
    const W = 1080;
    const H = isStory ? 1920 : 1080;
    const pal = resolveSharePalette(v112ShareState.pal);
    const info = cleanShareHeaderAndBody(payload || {});

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, pal.bg1);
    bgGrad.addColorStop(0.55, pal.bg2);
    bgGrad.addColorStop(1, pal.bg1);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    const rad = ctx.createRadialGradient(W / 2, H * 0.48, 40, W / 2, H * 0.48, W * 0.56);
    rad.addColorStop(0, pal.isLight ? 'rgba(161, 98, 7, 0.08)' : 'rgba(52, 211, 153, 0.14)');
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, W, H);

    const pad = 54;
    ctx.strokeStyle = pal.gold;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    ctx.globalAlpha = 0.95;
    drawCornerOrnament(ctx, pad + 14, pad + 14, 1, 1, pal.gold);
    drawCornerOrnament(ctx, W - pad - 14, pad + 14, -1, 1, pal.gold);
    drawCornerOrnament(ctx, pad + 14, H - pad - 14, 1, -1, pal.gold);
    drawCornerOrnament(ctx, W - pad - 14, H - pad - 14, -1, -1, pal.gold);
    ctx.globalAlpha = 1;

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';

    const topY = isStory ? 235 : 158;
    ctx.fillStyle = pal.gold;
    ctx.font = 'bold 34px Cairo, Tahoma, sans-serif';
    ctx.fillText(info.header || 'يونس راديو', W / 2, topY);

    const divY = topY + 34;
    ctx.strokeStyle = pal.gold;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 170, divY);
    ctx.lineTo(W / 2 - 22, divY);
    ctx.moveTo(W / 2 + 22, divY);
    ctx.lineTo(W / 2 + 170, divY);
    ctx.stroke();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = pal.gold;
    ctx.beginPath();
    ctx.moveTo(W / 2, divY - 7);
    ctx.lineTo(W / 2 + 9, divY);
    ctx.lineTo(W / 2, divY + 7);
    ctx.lineTo(W / 2 - 9, divY);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;

    const baseFs = info.body.length > 320 ? 34 : (info.body.length > 180 ? 41 : (info.body.length > 90 ? 48 : 54));
    const fontSize = Math.max(24, Math.min(68, baseFs + v112ShareState.fontDelta * 4));
    ctx.font = `700 ${fontSize}px Amiri, "Traditional Arabic", serif`;

    const maxW = W - 210;
    const rawWords = (`«${info.body}»`).split(/\s+/);
    const lines = [];
    let cur = '';
    for (const w of rawWords) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) lines.push(cur);

    const maxLines = isStory ? 18 : 10;
    const shown = lines.slice(0, maxLines);
    const lineH = Math.round(fontSize * 1.88);
    const totalTextH = shown.length * lineH;

    const quoteIdx = info.body.indexOf('"');
    const hasInnerQuote = quoteIdx > 8;
    const preQuoteStr = hasInnerQuote ? info.body.slice(0, quoteIdx) : '';

    const contentTop = divY + 55;
    const contentBottom = H - (isStory ? 290 : 210);
    const centerY = (contentTop + contentBottom) / 2;
    const startY = Math.max(contentTop + fontSize, centerY - totalTextH / 2 + lineH * 0.45 - (info.grade ? 26 : 0));

    let seenChars = 0;
    shown.forEach((ln, i) => {
      const inQuoteZone = hasInnerQuote && (seenChars + ln.length > preQuoteStr.length + 2);
      ctx.fillStyle = inQuoteZone ? pal.quote : pal.text;
      ctx.fillText(ln, W / 2, startY + i * lineH);
      seenChars += ln.length + 1;
    });

    if (info.grade) {
      const badgeY = startY + shown.length * lineH + 22;
      ctx.font = 'bold 26px Cairo, Tahoma, sans-serif';
      const tw = ctx.measureText(info.grade).width;
      const bw = Math.min(W - 220, tw + 56);
      const bh = 50;
      const bx = W / 2 - bw / 2;
      const by = badgeY - 34;

      ctx.save();
      ctx.fillStyle = pal.isLight ? 'rgba(161, 98, 7, 0.12)' : 'rgba(229, 193, 88, 0.14)';
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(bx, by, bw, bh, 25);
      else ctx.rect(bx, by, bw, bh);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = pal.gold;
      ctx.fillText(info.grade, W / 2, badgeY);
      ctx.restore();
    }

    const footY = H - (isStory ? 175 : 138);
    if (info.footer) {
      ctx.fillStyle = pal.muted;
      ctx.font = '700 26px Cairo, Tahoma, sans-serif';
      ctx.fillText(info.footer, W / 2, footY);
    }

    if (v112ShareState.showSign) {
      const signY = H - (isStory ? 112 : 86);
      ctx.font = '800 26px Cairo, Tahoma, sans-serif';
      const brandLabel = 'يونس راديو';
      const labelW = ctx.measureText(brandLabel).width;
      const logoSize = 44;
      const gap = 12;
      const totalW = (logoImg ? logoSize + gap : 0) + labelW;
      const rightEdge = W / 2 + totalW / 2;

      if (logoImg) {
        ctx.save();
        const lx = rightEdge - logoSize;
        const ly = signY - logoSize + 10;
        ctx.beginPath();
        ctx.arc(lx + logoSize / 2, ly + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(logoImg, lx, ly, logoSize, logoSize);
        ctx.restore();

        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(lx + logoSize / 2, ly + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = pal.accent;
      ctx.textAlign = 'center';
      ctx.fillText(brandLabel, logoImg ? (W / 2 - (logoSize + gap) / 2) : (W / 2), signY);
    }

    return canvas;
  }

  function refreshV112SharePreview() {
    if (!v112ShareState.payload) return;
    const isCard = v112ShareState.mode === 'card';
    const stage = document.getElementById('v112ShareCardStage');
    const txtBox = document.getElementById('sharePreviewBox');
    const ctrls = document.getElementById('v112ShareControls');
    const mainLbl = document.getElementById('v112SharePrimaryLabel');
    const tabCard = document.getElementById('v112ShareTabCard');
    const tabText = document.getElementById('v112ShareTabText');
    const saveBtn = document.getElementById('shareSavePngOptBtn');

    if (tabCard) tabCard.classList.toggle('active', isCard);
    if (tabText) tabText.classList.toggle('active', !isCard);
    if (stage) stage.style.display = isCard ? 'flex' : 'none';
    if (ctrls) ctrls.style.display = isCard ? 'flex' : 'none';
    if (txtBox) txtBox.style.display = isCard ? 'none' : 'block';
    if (saveBtn) saveBtn.style.display = isCard ? 'inline-flex' : 'none';
    if (mainLbl) mainLbl.textContent = isCard ? 'مشاركة البطاقة الآن' : 'مشاركة النص الآن';

    if (isCard) {
      ensureBrandLogoLoaded((logoImg) => {
        const canvas = renderV112CardCanvas(v112ShareState.payload, logoImg);
        const imgEl = document.getElementById('v112SharePreviewImg');
        if (imgEl) {
          imgEl.src = canvas.toDataURL('image/png');
          imgEl.className = v112ShareState.ratio === '9:16' ? 'is-story' : 'is-square';
        }
      });
    }
  }

  async function executeV112Share(forceDownload = false) {
    const p = v112ShareState.payload;
    if (!p) return;
    const plainTxt = p.plainText || `${p.body || ''}\n— ${p.footer || 'يونس راديو'}`;

    if (v112ShareState.mode === 'text' && !forceDownload) {
      if (typeof closeModal === 'function') closeModal('shareSheetModal');
      if (window.AndroidBridge && typeof window.AndroidBridge.shareText === 'function') {
        try { window.AndroidBridge.shareText(plainTxt); return; } catch {}
      }
      if (navigator.share) {
        try { await navigator.share({ title: p.header || 'يونس راديو', text: plainTxt }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      try { await navigator.clipboard.writeText(plainTxt); showToast('تم نسخ النص للمشاركة 📋'); } catch {}
      return;
    }

    const canvas = await new Promise(res => ensureBrandLogoLoaded(im => res(renderV112CardCanvas(p, im))));
    const fname = (p.filename || 'younis-card.png').replace(/\.png$/i, '') + (v112ShareState.ratio === '9:16' ? '-story.png' : '.png');
    if (typeof closeModal === 'function') closeModal('shareSheetModal');

    if (forceDownload) {
      const a = document.createElement('a');
      a.href = canvas.toDataURL('image/png');
      a.download = fname;
      a.click();
      if (typeof showToast === 'function') showToast('💾 تم حفظ البطاقة بجودة عالية');
      return;
    }

    if (window.AndroidBridge && typeof window.AndroidBridge.shareImageBase64 === 'function') {
      try {
        const b64 = canvas.toDataURL('image/png').split(',')[1];
        window.AndroidBridge.shareImageBase64(b64, plainTxt);
        return;
      } catch {}
    }

    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (blob && navigator.share && typeof File !== 'undefined') {
      try {
        const file = new File([blob], fname, { type: 'image/png' });
        if (!navigator.canShare || navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: p.header || 'يونس راديو', text: plainTxt });
          return;
        }
      } catch (err) { if (err && err.name === 'AbortError') return; }
    }
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = fname;
    a.click();
    if (typeof showToast === 'function') showToast('💾 تم تجهيز البطاقة وتحميلها');
  }

  window.v8OpenShareSheet = function v112OpenShareStudio(payload) {
    v112ShareState.payload = payload || {};
    v112ShareState.fontDelta = 0;
    const prev = document.getElementById('sharePreviewBox');
    if (prev) prev.textContent = payload.plainText || payload.body || '';
    const modal = document.getElementById('shareSheetModal');
    if (modal) modal.classList.add('open');
    refreshV112SharePreview();
  };

  function wireShareStudioEvents() {
    const tCard = document.getElementById('v112ShareTabCard');
    const tText = document.getElementById('v112ShareTabText');
    if (tCard) tCard.onclick = () => { v112ShareState.mode = 'card'; refreshV112SharePreview(); };
    if (tText) tText.onclick = () => { v112ShareState.mode = 'text'; refreshV112SharePreview(); };

    ['v112RatioSquare', 'v112RatioStory'].forEach(id => {
      const b = document.getElementById(id);
      if (!b) return;
      b.onclick = () => {
        v112ShareState.ratio = b.getAttribute('data-ratio') || '1:1';
        document.getElementById('v112RatioSquare')?.classList.toggle('active', v112ShareState.ratio === '1:1');
        document.getElementById('v112RatioStory')?.classList.toggle('active', v112ShareState.ratio === '9:16');
        refreshV112SharePreview();
      };
    });

    document.querySelectorAll('#v112ShareSwatches .v112-swatch').forEach(sw => {
      sw.onclick = () => {
        v112ShareState.pal = sw.getAttribute('data-pal') || 'theme';
        document.querySelectorAll('#v112ShareSwatches .v112-swatch').forEach(x => x.classList.toggle('active', x === sw));
        refreshV112SharePreview();
      };
    });

    const signChk = document.getElementById('v112ShareShowSign');
    if (signChk) signChk.onchange = () => { v112ShareState.showSign = signChk.checked; refreshV112SharePreview(); };
    const fDec = document.getElementById('v112ShareFontDec');
    const fInc = document.getElementById('v112ShareFontInc');
    if (fDec) fDec.onclick = () => { v112ShareState.fontDelta = Math.max(-4, v112ShareState.fontDelta - 1); refreshV112SharePreview(); };
    if (fInc) fInc.onclick = () => { v112ShareState.fontDelta = Math.min(4, v112ShareState.fontDelta + 1); refreshV112SharePreview(); };

    const prim = document.getElementById('v112SharePrimaryBtn');
    if (prim) prim.onclick = () => executeV112Share(false);
    const saveOpt = document.getElementById('shareSavePngOptBtn');
    if (saveOpt) saveOpt.onclick = () => executeV112Share(true);
    const copyOpt = document.getElementById('shareCopyOnlyBtn');
    if (copyOpt) copyOpt.onclick = async () => {
      if (!v112ShareState.payload) return;
      const t = v112ShareState.payload.plainText || v112ShareState.payload.body || '';
      try { await navigator.clipboard.writeText(t); if (typeof showToast === 'function') showToast('تم نسخ النص 📋'); } catch {}
    };
  }

  // ==========================================================================
  // 2. MUSHAF PRO: VISUAL CORNER RIBBON, 3 COLORED BOOKMARKS, AYAH PIN,
  //    TOUCH SWIPE FLIP, AYAH SEARCH, KEEP SCREEN ON & OLED NIGHT MODE
  // ==========================================================================
  const MUSHAF_BM_KEY = 'younis_v112_mushaf_bookmarks';
  const MUSHAF_AYAH_PIN_KEY = 'younis_v112_mushaf_ayah_pin';
  const MUSHAF_WAKE_KEY = 'younis_v112_mushaf_keep_awake';
  const MUSHAF_OLED_KEY = 'younis_v112_mushaf_oled';

  const BM_SLOTS = [
    { id: 'khatmah', label: 'الختمة', color: '#10b981', icon: '🟢' },
    { id: 'hifz',    label: 'الحفظ',  color: '#f59e0b', icon: '🟡' },
    { id: 'quick',   label: 'سريعة',  color: '#38bdf8', icon: '🔵' }
  ];

  let wakeLockSentinel = null;

  function loadMushafBms() {
    try { return JSON.parse(localStorage.getItem(MUSHAF_BM_KEY) || '{}') || {}; } catch { return {}; }
  }
  function saveMushafBms(obj) { localStorage.setItem(MUSHAF_BM_KEY, JSON.stringify(obj)); }
  function loadAyahPin() {
    try { return JSON.parse(localStorage.getItem(MUSHAF_AYAH_PIN_KEY) || 'null'); } catch { return null; }
  }
  function saveAyahPin(pin) {
    if (pin) localStorage.setItem(MUSHAF_AYAH_PIN_KEY, JSON.stringify(pin));
    else localStorage.removeItem(MUSHAF_AYAH_PIN_KEY);
  }

  async function applyKeepScreenOn(enable) {
    localStorage.setItem(MUSHAF_WAKE_KEY, enable ? '1' : '0');
    if (window.AndroidBridge && typeof window.AndroidBridge.setKeepScreenOn === 'function') {
      try { window.AndroidBridge.setKeepScreenOn(!!enable); } catch {}
    }
    if ('wakeLock' in navigator) {
      try {
        if (enable && !wakeLockSentinel) wakeLockSentinel = await navigator.wakeLock.request('screen');
        else if (!enable && wakeLockSentinel) { await wakeLockSentinel.release(); wakeLockSentinel = null; }
      } catch {}
    }
  }

  function getCurrentMushafPageNum() {
    const meta = document.getElementById('mushafPageMetaStrip')?.textContent || document.getElementById('sectionMeta')?.textContent || '';
    const m = meta.match(/صفحة\s*(\d+)/);
    return m ? parseInt(m[1], 10) : 1;
  }

  function highlightPinnedAyahOnCanvas() {
    const pin = loadAyahPin();
    const canvas = document.getElementById('mushafPageCanvas');
    if (!canvas) return;
    canvas.querySelectorAll('.v112-pinned-ayah').forEach(el => el.classList.remove('v112-pinned-ayah'));
    if (!pin) return;
    const target = canvas.querySelector(`.ayah-clickable[data-msurah="${pin.sNum}"][data-mayah="${pin.aNum}"]`);
    if (target) target.classList.add('v112-pinned-ayah');
  }

  function enhanceMushafViewPro() {
    const panel = document.getElementById('mushafPanel');
    const canvas = document.getElementById('mushafPageCanvas');
    if (!panel || !canvas) return;

    const curPage = getCurrentMushafPageNum();
    const bms = loadMushafBms();
    const pin = loadAyahPin();
    const isOled = localStorage.getItem(MUSHAF_OLED_KEY) === '1';
    const isWake = localStorage.getItem(MUSHAF_WAKE_KEY) === '1';

    canvas.classList.toggle('v112-mushaf-oled', isOled);
    if (isWake) applyKeepScreenOn(true);

    const existingBar = document.getElementById('v112MushafProBar');
    if (existingBar) existingBar.remove();

    const activeSlotOnThisPage = BM_SLOTS.find(s => bms[s.id] && bms[s.id].page === curPage);

    const bar = document.createElement('div');
    bar.id = 'v112MushafProBar';
    bar.className = 'v112-mushaf-pro-bar';
    bar.innerHTML = `
      <div class="v112-bm-row">
        <button type="button" class="v112-ribbon-btn ${activeSlotOnThisPage ? 'is-marked' : ''}" id="v112QuickRibbonBtn" style="${activeSlotOnThisPage ? `--rb-col:${activeSlotOnThisPage.color};` : ''}" title="ضع/أزل علامة الوقوف على هذه الصفحة">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="${activeSlotOnThisPage ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
          <span>${activeSlotOnThisPage ? ('علامة ' + activeSlotOnThisPage.label + ' ✓') : 'علّم الصفحة'}</span>
        </button>
        ${BM_SLOTS.map(s => {
          const saved = bms[s.id];
          return `<button type="button" class="v112-bm-chip ${saved && saved.page === curPage ? 'is-here' : ''}" data-bm-slot="${s.id}" title="${saved ? ('اضغط للانتقال لصفحة ' + saved.page + ' • ضغط مطوّل للحفظ هنا') : ('اضغط لحفظ فاصل ' + s.label + ' هنا')}">
            <span>${s.icon}</span><span>${s.label}${saved ? (' ص' + saved.page) : ''}</span>
          </button>`;
        }).join('')}
        ${pin ? `<button type="button" class="v112-bm-chip is-pin" id="v112JumpAyahPin" title="الانتقال للآية المعلّمة">📌 ${pin.sName}:${pin.aNum}</button>` : ''}
      </div>
      <div class="v112-mushaf-util-row">
        <button type="button" class="v112-mini-pill ${isOled ? 'active' : ''}" id="v112MushafOledBtn" title="وضع ليلي أسود صافي OLED">🌑 ليلي OLED</button>
        <button type="button" class="v112-mini-pill ${isWake ? 'active' : ''}" id="v112MushafWakeBtn" title="منع إطفاء الشاشة أثناء القراءة">🔆 إبقاء الشاشة</button>
        <button type="button" class="v112-mini-pill" id="v112MushafSearchToggle">🔍 بحث آية / صفحة</button>
      </div>
      <div id="v112MushafSearchBox" class="v112-mushaf-search-box" style="display:none;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <input type="text" id="v112MushafQueryIn" placeholder="اكتب كلمة من آية أو رقم صفحة (1-604)..." style="flex:1;min-width:160px;padding:7px 10px;border-radius:10px;border:1px solid var(--border);background:var(--bg-card);color:var(--text-primary);font-size:12.5px;" />
          <button type="button" class="btn btn-sm btn-primary" id="v112MushafSearchGo">انتقال / بحث</button>
        </div>
        <div id="v112MushafSearchRes" class="v112-mushaf-search-res"></div>
      </div>`;

    canvas.parentElement.insertBefore(bar, canvas);

    let corner = canvas.parentElement.querySelector('.v112-page-corner-ribbon');
    if (corner) corner.remove();
    if (activeSlotOnThisPage) {
      corner = document.createElement('div');
      corner.className = 'v112-page-corner-ribbon';
      corner.style.background = activeSlotOnThisPage.color;
      corner.textContent = `🔖 ${activeSlotOnThisPage.label}`;
      canvas.parentElement.style.position = 'relative';
      canvas.parentElement.insertBefore(corner, canvas);
    }

    document.getElementById('v112QuickRibbonBtn').onclick = () => {
      const cur = loadMushafBms();
      if (cur.khatmah && cur.khatmah.page === curPage) {
        delete cur.khatmah;
        saveMushafBms(cur);
        if (typeof showToast === 'function') showToast('تمت إزالة علامة الختمة من هذه الصفحة');
      } else {
        cur.khatmah = { page: curPage, ts: Date.now() };
        saveMushafBms(cur);
        if (typeof showToast === 'function') showToast(`🟢 تم وضع علامة الختمة عند صفحة ${curPage}`);
      }
      enhanceMushafViewPro();
    };

    bar.querySelectorAll('[data-bm-slot]').forEach(btn => {
      const slotId = btn.getAttribute('data-bm-slot');
      const slotMeta = BM_SLOTS.find(x => x.id === slotId);
      let holdTimer = null;
      let held = false;
      const saveSlotHere = () => {
        const cur = loadMushafBms();
        cur[slotId] = { page: curPage, ts: Date.now() };
        saveMushafBms(cur);
        if (typeof showToast === 'function') showToast(`${slotMeta.icon} تم حفظ فاصل «${slotMeta.label}» عند صفحة ${curPage}`);
        enhanceMushafViewPro();
      };
      btn.onpointerdown = () => { held = false; holdTimer = setTimeout(() => { held = true; saveSlotHere(); }, 550); };
      btn.onpointerup = () => { clearTimeout(holdTimer); };
      btn.onpointerleave = () => { clearTimeout(holdTimer); };
      btn.oncontextmenu = (e) => { e.preventDefault(); saveSlotHere(); };
      btn.onclick = () => {
        if (held) return;
        const cur = loadMushafBms();
        const saved = cur[slotId];
        if (!saved || saved.page === curPage) {
          saveSlotHere();
        } else if (typeof window.v7GoToMushafPage === 'function') {
          window.v7GoToMushafPage(saved.page);
        }
      };
    });

    const jPin = document.getElementById('v112JumpAyahPin');
    if (jPin && pin) {
      jPin.onclick = () => {
        if (pin.page && typeof window.v7GoToMushafPage === 'function') window.v7GoToMushafPage(pin.page);
      };
    }

    document.getElementById('v112MushafOledBtn').onclick = () => {
      const next = localStorage.getItem(MUSHAF_OLED_KEY) !== '1';
      localStorage.setItem(MUSHAF_OLED_KEY, next ? '1' : '0');
      enhanceMushafViewPro();
    };
    document.getElementById('v112MushafWakeBtn').onclick = () => {
      const next = localStorage.getItem(MUSHAF_WAKE_KEY) !== '1';
      applyKeepScreenOn(next);
      if (typeof showToast === 'function') showToast(next ? '🔆 تم تفعيل إبقاء الشاشة مضيئة أثناء القراءة' : 'تم إيقاف إبقاء الشاشة');
      enhanceMushafViewPro();
    };

    const sToggle = document.getElementById('v112MushafSearchToggle');
    const sBox = document.getElementById('v112MushafSearchBox');
    if (sToggle && sBox) {
      sToggle.onclick = () => {
        const open = sBox.style.display === 'none';
        sBox.style.display = open ? 'block' : 'none';
        if (open) document.getElementById('v112MushafQueryIn')?.focus();
      };
    }

    const doMushafSearch = async () => {
      const q = (document.getElementById('v112MushafQueryIn')?.value || '').trim();
      const resBox = document.getElementById('v112MushafSearchRes');
      if (!q || !resBox) return;
      if (/^\d{1,3}$/.test(q)) {
        const num = parseInt(q, 10);
        if (num >= 1 && num <= 604 && typeof window.v7GoToMushafPage === 'function') {
          window.v7GoToMushafPage(num);
          return;
        }
      }
      resBox.innerHTML = '<div style="font-size:12px;color:var(--text-secondary);padding:6px;">⏳ جاري البحث في آيات القرآن الكريم...</div>';
      try {
        const r = await fetch(`https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-simple-clean`);
        const j = await r.json();
        const matches = (j && j.data && Array.isArray(j.data.matches)) ? j.data.matches.slice(0, 10) : [];
        if (!matches.length) {
          resBox.innerHTML = '<div style="font-size:12px;color:var(--text-secondary);padding:6px;">لم يتم العثور على آيات مطابقة — جرّب كلمة بدون تشكيل.</div>';
          return;
        }
        resBox.innerHTML = matches.map(m => `
          <button type="button" class="v112-msearch-hit" data-surah-hit="${m.surah.number}" data-ayah-hit="${m.numberInSurah}">
            <div style="font-weight:800;font-size:12px;color:var(--gold,#fbbf24);">${escapeHtml(m.surah.name)} • آية ${m.numberInSurah}</div>
            <div style="font-size:12px;color:var(--text-primary);">${escapeHtml((m.text || '').slice(0, 110))}...</div>
          </button>`).join('');
        resBox.querySelectorAll('[data-surah-hit]').forEach(hb => {
          hb.onclick = async () => {
            const sn = parseInt(hb.getAttribute('data-surah-hit'), 10);
            const an = parseInt(hb.getAttribute('data-ayah-hit'), 10);
            try {
              const ar = await fetch(`https://api.alquran.cloud/v1/ayah/${sn}:${an}/quran-uthmani`);
              const aj = await ar.json();
              const pg = aj?.data?.page;
              if (pg && typeof window.v7GoToMushafPage === 'function') {
                saveAyahPin({ sNum: sn, aNum: an, sName: (typeof SURAH_NAMES !== 'undefined' ? SURAH_NAMES[sn - 1] : '') || '', page: pg });
                window.v7GoToMushafPage(pg);
                return;
              }
            } catch {}
            if (typeof window.v7OpenMushafSurah === 'function') window.v7OpenMushafSurah(sn);
          };
        });
      } catch {
        resBox.innerHTML = '<div style="font-size:12px;color:var(--text-secondary);padding:6px;">تأكد من الاتصال بالإنترنت للبحث في الآيات.</div>';
      }
    };
    document.getElementById('v112MushafSearchGo').onclick = doMushafSearch;
    document.getElementById('v112MushafQueryIn').onkeydown = (e) => { if (e.key === 'Enter') doMushafSearch(); };

    if (!canvas.dataset.v112SwipeBound) {
      canvas.dataset.v112SwipeBound = '1';
      // Pull-Down (شد الشاشة لتحت) in Fullscreen reveals HUD overlay; Swipe-Up hides HUD back to pure paper!
      // Horizontal page-flip swipe is already handled natively by pageCanvas pointerup (no duplicate double-flip!).
      let fsStartX = 0, fsStartY = 0, fsStartScroll = 0, fsStartTime = 0;
      const getMainScrollTop = () => {
        const mainEl = document.querySelector('.main');
        return Math.max(window.scrollY || 0, document.documentElement.scrollTop || 0, mainEl ? mainEl.scrollTop : 0);
      };
      canvas.addEventListener('touchstart', (e) => {
        if (e.touches.length !== 1) return;
        fsStartX = e.touches[0].clientX;
        fsStartY = e.touches[0].clientY;
        fsStartScroll = getMainScrollTop();
        fsStartTime = Date.now();
      }, { passive: true });
      canvas.addEventListener('touchend', (e) => {
        if (!fsStartTime || e.changedTouches.length !== 1) return;
        const dx = e.changedTouches[0].clientX - fsStartX;
        const dy = e.changedTouches[0].clientY - fsStartY;
        const dt = Date.now() - fsStartTime;
        fsStartTime = 0;
        if (!document.body.classList.contains('mushaf-true-fullscreen')) return;
        if (dt < 750 && Math.abs(dy) > 48 && Math.abs(dy) > Math.abs(dx) * 1.35) {
          const hudHidden = document.body.classList.contains('mushaf-fs-hud-hidden');
          // Pull down from top or upper 42% of screen -> show floating HUD overlay
          if (dy > 48 && hudHidden && (fsStartScroll <= 18 || fsStartY < window.innerHeight * 0.42)) {
            document.body.classList.remove('mushaf-fs-hud-hidden');
          } else if (dy < -44 && !hudHidden) {
            // Swipe up -> hide HUD back to pure paper!
            document.body.classList.add('mushaf-fs-hud-hidden');
          }
        }
      }, { passive: true });

      let ayahHoldTimer = null;
      canvas.addEventListener('pointerdown', (e) => {
        const ay = e.target.closest('.ayah-clickable');
        if (!ay) return;
        ayahHoldTimer = setTimeout(() => {
          const sNum = parseInt(ay.dataset.msurah, 10) || 1;
          const aNum = parseInt(ay.dataset.mayah, 10) || 1;
          const sName = ay.dataset.msname || '';
          const pg = getCurrentMushafPageNum();
          saveAyahPin({ sNum, aNum, sName, page: pg });
          highlightPinnedAyahOnCanvas();
          if (navigator.vibrate) try { navigator.vibrate(25); } catch {}
          if (typeof showToast === 'function') showToast(`📌 تم وضع علامة الوقوف عند سورة ${sName} • آية ${aNum}`);
          enhanceMushafViewPro();
        }, 620);
      });
      ['pointerup', 'pointermove', 'pointercancel'].forEach(ev => {
        canvas.addEventListener(ev, () => { clearTimeout(ayahHoldTimer); });
      });
    }

    setTimeout(highlightPinnedAyahOnCanvas, 150);
    setTimeout(highlightPinnedAyahOnCanvas, 700);
  }

  if (typeof window.v7RenderMushafView === 'function') {
    const origMushaf = window.v7RenderMushafView;
    window.v7RenderMushafView = function(skipAutoFetch) {
      origMushaf(skipAutoFetch);
      enhanceMushafViewPro();
    };
  }

  // ==========================================================================
  // 3. NATIVE GPS SPEED + AUTO-DRIVE DETECTOR (BLUETOOTH + >25 KM/H) + SOCIAL RESUME
  // ==========================================================================
  const AD_GPS_KEY = 'younis_v112_autodrive_gps';
  const AD_BT_KEY = 'younis_v112_car_bt_name';
  const AD_SOCIAL_KEY = 'younis_v112_auto_resume_social';

  let highSpeedStartMs = 0;
  let passengerDismissedUntil = 0;
  let adCountdownId = null;

  function showAutoDriveCountdown(reasonLabel) {
    const carEl = document.getElementById('carOverlay');
    if (carEl && carEl.classList.contains('open')) return;
    if (Date.now() < passengerDismissedUntil) return;
    const banner = document.getElementById('v112AutoDriveBanner');
    if (!banner || banner.style.display === 'flex') return;

    const rEl = document.getElementById('v112AdReason');
    const sEl = document.getElementById('v112AdSec');
    if (rEl) rEl.textContent = reasonLabel;
    let rem = 5;
    if (sEl) sEl.textContent = String(rem);
    banner.style.display = 'flex';

    clearInterval(adCountdownId);
    adCountdownId = setInterval(() => {
      rem--;
      if (sEl) sEl.textContent = String(Math.max(0, rem));
      if (rem <= 0) {
        clearInterval(adCountdownId);
        banner.style.display = 'none';
        const openBtn = document.getElementById('openCarBtn');
        if (openBtn) openBtn.click();
      }
    }, 1000);
  }

  window.v10OnNativeSpeed = function(kmhVal) {
    const kmh = Math.max(0, Math.round(Number(kmhVal) || 0));
    const sn = document.getElementById('v10CarSpeedNum');
    const gb = document.getElementById('v10CarGpsBadge');
    if (sn) sn.textContent = String(kmh);
    if (gb) gb.textContent = '• GPS نشط';

    if (localStorage.getItem(AD_GPS_KEY) === '1') {
      if (kmh >= 25) {
        if (!highSpeedStartMs) highSpeedStartMs = Date.now();
        else if (Date.now() - highSpeedStartMs >= 8000) {
          highSpeedStartMs = 0;
          showAutoDriveCountdown(`سرعة ${kmh} كم/س`);
        }
      } else {
        highSpeedStartMs = 0;
      }
    }
  };

  window.v112OnCarBluetoothEvent = function(connected, deviceName) {
    const carEl = document.getElementById('carOverlay');
    if (connected) {
      if (carEl && !carEl.classList.contains('open')) {
        const openBtn = document.getElementById('openCarBtn');
        if (openBtn) openBtn.click();
        if (typeof showToast === 'function') showToast(`🚗 تم الاتصال ببلوتوث سيارتك (${deviceName}) — مرحباً في وضع القيادة`);
      }
    } else {
      if (carEl && carEl.classList.contains('open')) {
        const closeBtn = document.getElementById('closeCarBtn');
        if (closeBtn) closeBtn.click();
      }
    }
  };

  function populateBluetoothDevices() {
    const sel = document.getElementById('v112CarBtSelect');
    if (!sel) return;
    const saved = localStorage.getItem(AD_BT_KEY) || '';
    if (window.AndroidBridge && typeof window.AndroidBridge.getPairedBluetoothDevices === 'function') {
      try {
        const raw = window.AndroidBridge.getPairedBluetoothDevices();
        const list = JSON.parse(raw || '[]');
        sel.innerHTML = '<option value="">— غير محدد (إيقاف التفعيل بالبلوتوث) —</option>' +
          list.map(name => `<option value="${escapeHtml(name)}" ${name === saved ? 'selected' : ''}>🔵 ${escapeHtml(name)}</option>`).join('');
      } catch {}
    } else {
      const row = document.getElementById('v112CarBtRow');
      if (row) row.style.display = 'none';
    }
  }

  // ==========================================================================
  // 4. WIRE ALL CONTROLS & HOME SCREEN CLEANUP
  // ==========================================================================
  function wireV112All() {
    wireShareStudioEvents();

    window._v112QiblaSoundEnabled = localStorage.getItem('younis_v112_qibla_sound') === '1';
    const qBtn = document.getElementById('v112QiblaSoundBtn');
    if (qBtn) {
      const syncQBtn = () => {
        qBtn.textContent = window._v112QiblaSoundEnabled ? '🔔 نغمة' : '🔇 نغمة';
        qBtn.classList.toggle('btn-gold', window._v112QiblaSoundEnabled);
      };
      syncQBtn();
      qBtn.onclick = () => {
        window._v112QiblaSoundEnabled = !window._v112QiblaSoundEnabled;
        localStorage.setItem('younis_v112_qibla_sound', window._v112QiblaSoundEnabled ? '1' : '0');
        syncQBtn();
      };
    }

    const cfgBtn = document.getElementById('v112CarAutoCfgBtn');
    const cfgDr = document.getElementById('v112CarAutoDrawer');
    if (cfgBtn && cfgDr) {
      cfgBtn.onclick = () => {
        const open = cfgDr.style.display === 'none';
        cfgDr.style.display = open ? 'flex' : 'none';
        if (open) populateBluetoothDevices();
      };
    }

    const adGpsChk = document.getElementById('v112AutoDriveGpsChk');
    if (adGpsChk) {
      adGpsChk.checked = localStorage.getItem(AD_GPS_KEY) === '1';
      adGpsChk.onchange = () => {
        localStorage.setItem(AD_GPS_KEY, adGpsChk.checked ? '1' : '0');
        if (adGpsChk.checked && window.AndroidBridge && typeof window.AndroidBridge.startNativeGpsSpeed === 'function') {
          window.AndroidBridge.startNativeGpsSpeed();
        }
      };
    }

    const socialChk = document.getElementById('v112AutoResumeSocialChk');
    if (socialChk) {
      const savedSoc = localStorage.getItem(AD_SOCIAL_KEY);
      socialChk.checked = savedSoc !== '0';
      if (window.AndroidBridge && typeof window.AndroidBridge.setAutoResumeAfterVideo === 'function') {
        try { window.AndroidBridge.setAutoResumeAfterVideo(socialChk.checked); } catch {}
      }
      socialChk.onchange = () => {
        localStorage.setItem(AD_SOCIAL_KEY, socialChk.checked ? '1' : '0');
        if (window.AndroidBridge && typeof window.AndroidBridge.setAutoResumeAfterVideo === 'function') {
          try { window.AndroidBridge.setAutoResumeAfterVideo(socialChk.checked); } catch {}
        }
        if (typeof showToast === 'function') showToast(socialChk.checked ? '✅ تم تفعيل الاستئناف التلقائي بعد فيديوهات التطبيقات' : 'تم إيقاف الاستئناف التلقائي');
      };
    }

    const btSel = document.getElementById('v112CarBtSelect');
    if (btSel) {
      btSel.onchange = () => {
        localStorage.setItem(AD_BT_KEY, btSel.value);
        if (window.AndroidBridge && typeof window.AndroidBridge.setCarBluetoothDevice === 'function') {
          try { window.AndroidBridge.setCarBluetoothDevice(btSel.value); } catch {}
        }
        if (btSel.value && typeof showToast === 'function') showToast(`🚗 تم ربط وضع السيارة ببلوتوث «${btSel.value}»`);
      };
    }
    const rBt = document.getElementById('v112RefreshBtBtn');
    if (rBt) rBt.onclick = populateBluetoothDevices;

    const adCancel = document.getElementById('v112AdCancelBtn');
    const adEnter = document.getElementById('v112AdEnterNow');
    if (adCancel) adCancel.onclick = () => {
      clearInterval(adCountdownId);
      passengerDismissedUntil = Date.now() + 20 * 60 * 1000;
      const b = document.getElementById('v112AutoDriveBanner');
      if (b) b.style.display = 'none';
      if (typeof showToast === 'function') showToast('تم إلغاء وضع القيادة تلقائياً لمدة 20 دقيقة');
    };
    if (adEnter) adEnter.onclick = () => {
      clearInterval(adCountdownId);
      const b = document.getElementById('v112AutoDriveBanner');
      if (b) b.style.display = 'none';
      document.getElementById('openCarBtn')?.click();
    };

    if (typeof window.syncPlayingCardUI === 'function') {
      const origSync = window.syncPlayingCardUI;
      window.syncPlayingCardUI = function() {
        origSync();
        const lp = document.getElementById('v98HomeLastPlayedCard');
        if (lp) lp.style.display = state.isPlaying ? 'none' : '';
      };
    }

    if (localStorage.getItem(AD_GPS_KEY) === '1' && window.AndroidBridge && typeof window.AndroidBridge.startNativeGpsSpeed === 'function') {
      setTimeout(() => { try { window.AndroidBridge.startNativeGpsSpeed(); } catch {} }, 2500);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireV112All);
  else wireV112All();
})();


/* ===== MODULE: v11.2b-mushaf-pure-paper-and-desktop-hscroll.js ===== */
(function initV112PurePaperAndHScroll() {
  // 1. Desktop Mouse-Wheel Horizontal Scrolling for ALL horizontal pill/filter strips (no Shift needed!)
  const HSCROLL_SEL = '.v8-calm-pills-row, .v11-quick-filters, .v111-pod-tabs, .v112-bm-row, .v112-mushaf-util-row, .quick-tabs';
  document.addEventListener('wheel', (e) => {
    const strip = e.target && e.target.closest ? e.target.closest(HSCROLL_SEL) : null;
    if (!strip) return;
    if (strip.scrollWidth <= strip.clientWidth + 4) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      strip.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  // 2. Mushaf Fullscreen: Floating HUD Wrapper Sync + Subtle Top Pull-Handle + Desktop Top-Edge Reveal + Esc Key
  function ensureFsPullHandle() {
    if (document.getElementById('v112FsPullTab')) return;
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = 'v112FsPullTab';
    tab.className = 'v112-fs-pull-tab';
    tab.title = 'اسحب للأسفل أو اضغط لإظهار العلامات وأدوات المصحف';
    tab.innerHTML = '<span class="v112-fs-pull-bar"></span>';
    tab.onclick = (e) => {
      e.stopPropagation();
      document.body.classList.toggle('mushaf-fs-hud-hidden');
    };
    let pStartY = 0;
    tab.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) pStartY = e.touches[0].clientY;
    }, { passive: true });
    tab.addEventListener('touchend', (e) => {
      if (e.changedTouches.length === 1 && (e.changedTouches[0].clientY - pStartY) > 22) {
        document.body.classList.remove('mushaf-fs-hud-hidden');
      }
    }, { passive: true });
    document.body.appendChild(tab);
  }

  // Wrap Mushaf top controls cleanly into a single floating overlay container when in Fullscreen!
  function groupFsHudOverlay() {
    const panel = document.getElementById('mushafPanel');
    if (!panel) return;
    const card = panel.querySelector('.v7-card');
    if (!card || card.querySelector('.v112-fs-hud-sheet')) return;

    const compactBar = card.querySelector('.mushaf-compact-bar');
    const toolsDrawer = card.querySelector('.mushaf-tools-drawer');
    const proBar = document.getElementById('v112MushafProBar');
    const metaStrip = document.getElementById('mushafPageMetaStrip');
    if (!compactBar) return;

    const sheet = document.createElement('div');
    sheet.className = 'v112-fs-hud-sheet';
    compactBar.parentElement.insertBefore(sheet, compactBar);
    sheet.appendChild(compactBar);
    if (toolsDrawer) sheet.appendChild(toolsDrawer);
    if (proBar) sheet.appendChild(proBar);
    if (metaStrip) sheet.appendChild(metaStrip);

    // Swipe-up on the HUD sheet itself hides it immediately!
    let sy = 0;
    sheet.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) sy = e.touches[0].clientY;
    }, { passive: true });
    sheet.addEventListener('touchend', (e) => {
      if (!document.body.classList.contains('mushaf-true-fullscreen')) return;
      if (e.changedTouches.length === 1 && (e.changedTouches[0].clientY - sy) < -36) {
        document.body.classList.add('mushaf-fs-hud-hidden');
      }
    }, { passive: true });
  }

  // Hook into v7RenderMushafView so HUD overlay grouping runs on every page render!
  if (typeof window.v7RenderMushafView === 'function') {
    const prevRender = window.v7RenderMushafView;
    window.v7RenderMushafView = function(skipAutoFetch) {
      prevRender(skipAutoFetch);
      groupFsHudOverlay();
      ensureFsPullHandle();
    };
  }

  // Pressing Esc in Fullscreen exits Mushaf Fullscreen cleanly
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('mushaf-true-fullscreen')) {
      if (typeof window.v92ExitMushafFullscreenIfActive === 'function') {
        window.v92ExitMushafFullscreenIfActive();
      }
    }
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ensureFsPullHandle);
  else ensureFsPullHandle();
})();








/* ===== MODULE: v12.0-dual-page-mushaf-full-station-art-auto-close-drawer.js ===== */
(function initV12Suite() {

  // --------------------------------------------------------------------------
  // 1. SHARE CARD STUDIO WITH BOTH IDEA 1 & IDEA 3 + ONE-TAP TOGGLE SWITCH
  // --------------------------------------------------------------------------
  const V12_PALS = {
    theme: null,
    nabawi: { bg1: '#04231c', bg2: '#093f32', gold: '#e8c45a', accent: '#34d399', text: '#ffffff', quote: '#fef08a', muted: '#a7f3d0', isLight: false },
    royal:  { bg1: '#090b10', bg2: '#151b26', gold: '#f0b90b', accent: '#fde047', text: '#ffffff', quote: '#fef9c3', muted: '#cbd5e1', isLight: false },
    marble: { bg1: '#faf6ee', bg2: '#efe5d3', gold: '#9a5b08', accent: '#047857', text: '#0f172a', quote: '#7c2d12', muted: '#475569', isLight: true },
    navy:   { bg1: '#0a1428', bg2: '#162447', gold: '#f6c860', accent: '#38bdf8', text: '#ffffff', quote: '#fef08a', muted: '#bae6fd', isLight: false }
  };

  let v12ShareSt = { payload: null, mode: 'card', ratio: '1:1', pal: 'theme', styleIdea: 'idea1', showWatermark: true, fontDelta: 0 };
  let v12LogoImg = null;

  function loadLogoOnce(cb) {
    if (v12LogoImg && v12LogoImg.complete && v12LogoImg.naturalWidth > 0) { cb(v12LogoImg); return; }
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => { v12LogoImg = im; cb(im); };
    im.onerror = () => cb(null);
    im.src = './icons/logo-branded.png';
  }

  function pickPal(k) {
    if (k !== 'theme' && V12_PALS[k]) return V12_PALS[k];
    const cs = getComputedStyle(document.documentElement);
    const tid = document.documentElement.getAttribute('data-theme') || 'nabawi';
    const isLight = ['light', 'parchment', 'azhar-marble', 'mughal-jade'].includes(tid);
    const g = (v, fb) => (cs.getPropertyValue(v) || '').trim() || fb;
    return isLight
      ? { bg1: g('--bg-sidebar', '#faf6ee'), bg2: g('--bg-card', '#efe5d3'), gold: '#9a5b08', accent: g('--accent', '#047857'), text: '#0f172a', quote: '#7c2d12', muted: '#475569', isLight: true }
      : { bg1: g('--bg-sidebar', '#041c1a'), bg2: g('--bg-card', '#0a2f2b'), gold: '#e8c45a', accent: '#34d399', text: '#ffffff', quote: '#fef08a', muted: '#cbd5e1', isLight: false };
  }

  function parseShareContent(p) {
    let hdr = String(p.header || 'يونس راديو').replace(/[📜💎📖✨🕌🎙️📻]/g, '').replace(/حديث\s*#\s*(\d+)/g, 'حديث رقم $1').replace(/\s+/g, ' ').trim();
    let grade = String(p.grade || '').trim();
    const pm = hdr.match(/\(([^)]+)\)\s*$/);
    if (pm) {
      const inner = pm[1].trim();
      const base = hdr.replace(/\([^)]+\)\s*$/, '').trim();
      if (base.includes(inner)) hdr = base;
      else if (!grade && /صحيح|حسن|متفق|البخاري|مسلم|الترمذي/.test(inner)) { grade = inner; hdr = base; }
    }
    let body = String(p.body || '').replace(/^[«"\s]+|[»"\s]+$/g, '').trim();
    const grx = /[\s،.]*\({1,2}\s*((?:متفق\s+عليه|رواه\s+[^()]+|أخرجه\s+[^()]+|صحيح\s+[^()]*))\s*\){1,2}\s*[.»"]*\s*$/;
    const gm = body.match(grx);
    if (gm) { if (!grade) grade = gm[1].trim(); body = body.replace(grx, '').replace(/[.،\s]+$/, '').trim(); }
    let foot = String(p.footer || '').replace(/(?:📻\s*)?(?:تطبيق\s*)?يونس\s*راديو/g, '').replace(/^\s*[•\-—|]+\s*|\s*[•\-—|]+\s*$/g, '').trim();
    if (/^الراوي\s*:\s*(?:رياض|صحيح|سنن|مسند|الأربعون|كتاب)/.test(foot)) foot = foot.replace(/^الراوي\s*:/, 'المصدر:');
    return { hdr, body, grade, foot };
  }

  function drawOctagonPattern(ctx, W, H, gold, alpha) {
    ctx.save();
    ctx.strokeStyle = gold;
    ctx.globalAlpha = alpha;
    ctx.lineWidth = 2;
    const cx = W / 2, cy = H / 2;
    for (let r of [260, 400, 540]) {
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();
  }

  function wrapQuoteLines(ctx, body, fs, maxW) {
    ctx.font = `700 ${fs}px Amiri, "Traditional Arabic", serif`;
    const words = (`«${body}»`).split(/\s+/);
    const out = []; let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (ctx.measureText(test).width > maxW && cur) { out.push(cur); cur = w; }
      else cur = test;
    }
    if (cur) out.push(cur);
    return out;
  }

  function drawIdea1Card(ctx, W, H, isStory, pal, info, logoImg) {
    const cx = W / 2;
    const pad = 46;
    ctx.strokeStyle = pal.gold;
    ctx.globalAlpha = 0.52;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    ctx.globalAlpha = 1;

    let medalBotY = isStory ? 275 : 210;
    if (v12ShareSt.showWatermark) {
      const medR = isStory ? 74 : 62;
      const medY = isStory ? 185 : 132;
      ctx.save();
      ctx.fillStyle = pal.isLight ? 'rgba(255,255,255,0.88)' : 'rgba(6, 26, 24, 0.92)';
      ctx.strokeStyle = pal.gold;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(cx, medY, medR, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      if (logoImg) {
        const imSz = medR * 1.42;
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, medY - 4, medR - 5, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(logoImg, cx - imSz / 2, medY - 4 - imSz / 2, imSz, imSz);
        ctx.restore();
      }

      ctx.direction = 'rtl';
      ctx.textAlign = 'center';
      ctx.font = '900 26px Cairo, Tahoma, sans-serif';
      const lblTxt = 'يونس راديو';
      const lw = ctx.measureText(lblTxt).width + 44;
      const ly = medY + medR - 6;
      ctx.fillStyle = pal.gold;
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(cx - lw / 2, ly, lw, 38, 19);
      else ctx.rect(cx - lw / 2, ly, lw, 38);
      ctx.fill();
      ctx.fillStyle = pal.isLight ? '#ffffff' : '#041816';
      ctx.fillText(lblTxt, cx, ly + 27);
      medalBotY = ly + 56;
    }

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    ctx.font = '800 32px Cairo, Tahoma, sans-serif';
    const hdrText = info.hdr || 'تذكرة إيمانية';
    const hw = Math.min(W - 180, ctx.measureText(hdrText).width + 64);
    ctx.save();
    ctx.fillStyle = pal.isLight ? 'rgba(154,91,8,0.11)' : 'rgba(232,196,90,0.14)';
    ctx.strokeStyle = pal.gold;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(cx - hw / 2, medalBotY, hw, 54, 27);
    else ctx.rect(cx - hw / 2, medalBotY, hw, 54);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = pal.gold;
    ctx.fillText(hdrText, cx, medalBotY + 37);
    ctx.restore();

    const availTop = medalBotY + 72;
    const availBot = H - (info.foot ? (isStory ? 195 : 145) : (isStory ? 120 : 95));
    const availH = availBot - availTop - (info.grade ? 76 : 0);
    const maxW = W - 180;

    let fs = (info.body.length < 75 ? (isStory ? 78 : 70) : (info.body.length < 160 ? (isStory ? 62 : 54) : (isStory ? 48 : 42))) + v12ShareSt.fontDelta * 5;
    fs = Math.max(28, Math.min(90, fs));
    let lines = wrapQuoteLines(ctx, info.body, fs, maxW);
    while (lines.length * (fs * 1.7) > availH && fs > 28) {
      fs -= 3;
      lines = wrapQuoteLines(ctx, info.body, fs, maxW);
    }

    const lineH = Math.round(fs * 1.7);
    const boxPadY = 44;
    const boxH = Math.min(availH + 16, lines.length * lineH + boxPadY * 2 + (info.grade ? 66 : 0));
    const boxY = (availTop + availBot) / 2 - boxH / 2;

    ctx.save();
    ctx.fillStyle = pal.isLight ? 'rgba(255,255,255,0.62)' : 'rgba(5, 18, 22, 0.56)';
    ctx.strokeStyle = pal.isLight ? 'rgba(154,91,8,0.25)' : 'rgba(232,196,90,0.28)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(70, boxY, W - 140, boxH, 26);
    else ctx.rect(70, boxY, W - 140, boxH);
    ctx.fill(); ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.font = `700 ${fs}px Amiri, "Traditional Arabic", serif`;
    if (!pal.isLight) { ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 10; }
    const startY = boxY + boxPadY + fs * 0.85;
    lines.forEach((ln, idx) => {
      ctx.fillStyle = pal.text;
      ctx.fillText(ln, cx, startY + idx * lineH);
    });
    ctx.restore();

    if (info.grade) {
      const by = startY + lines.length * lineH + 12;
      ctx.font = '800 26px Cairo, Tahoma, sans-serif';
      ctx.fillStyle = pal.gold;
      ctx.fillText(info.grade, cx, by);
    }

    if (info.foot) {
      ctx.fillStyle = pal.muted;
      ctx.font = '800 30px Cairo, Tahoma, sans-serif';
      ctx.fillText(info.foot, cx, H - (isStory ? 115 : 85));
    }
  }

  function drawIdea3Card(ctx, W, H, isStory, pal, info, logoImg) {
    const cx = W / 2;
    const pad = 44;
    ctx.strokeStyle = pal.gold;
    ctx.globalAlpha = 0.45;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);
    ctx.globalAlpha = 1;

    if (v12ShareSt.showWatermark && logoImg) {
      ctx.save();
      ctx.globalAlpha = pal.isLight ? 0.12 : 0.14;
      const wmSz = isStory ? 560 : 460;
      ctx.drawImage(logoImg, cx - wmSz / 2, H * 0.48 - wmSz / 2, wmSz, wmSz);
      ctx.restore();
    }

    ctx.direction = 'rtl';
    ctx.textAlign = 'center';
    const topY = isStory ? 165 : 118;
    ctx.font = '800 34px Cairo, Tahoma, sans-serif';
    ctx.fillStyle = pal.gold;
    ctx.fillText(info.hdr || 'تذكرة إيمانية', cx, topY);

    const availTop = topY + 48;
    const availBot = H - (isStory ? 235 : 185);
    const availH = availBot - availTop - (info.grade ? 70 : 0);
    const maxW = W - 150;

    let fs = (info.body.length < 75 ? (isStory ? 82 : 74) : (info.body.length < 160 ? (isStory ? 66 : 58) : (isStory ? 52 : 45))) + v12ShareSt.fontDelta * 5;
    fs = Math.max(30, Math.min(94, fs));
    let lines = wrapQuoteLines(ctx, info.body, fs, maxW);
    while (lines.length * (fs * 1.72) > availH && fs > 30) {
      fs -= 3;
      lines = wrapQuoteLines(ctx, info.body, fs, maxW);
    }

    const lineH = Math.round(fs * 1.72);
    const totalH = lines.length * lineH;
    const startY = availTop + Math.max(20, (availH - totalH) / 2) + fs * 0.85;

    ctx.save();
    ctx.font = `700 ${fs}px Amiri, "Traditional Arabic", serif`;
    ctx.shadowColor = pal.isLight ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.72)';
    ctx.shadowBlur = 12;
    lines.forEach((ln, idx) => {
      ctx.fillStyle = pal.text;
      ctx.fillText(ln, cx, startY + idx * lineH);
    });
    ctx.restore();

    if (info.grade) {
      ctx.font = '800 26px Cairo, Tahoma, sans-serif';
      ctx.fillStyle = pal.gold;
      ctx.fillText(info.grade, cx, startY + totalH + 14);
    }

    const botY = H - (isStory ? 130 : 98);
    if (info.foot) {
      ctx.textAlign = 'right';
      ctx.fillStyle = pal.muted;
      ctx.font = '800 28px Cairo, Tahoma, sans-serif';
      ctx.fillText(info.foot, W - 82, botY);
    }
    if (v12ShareSt.showWatermark) {
      const stSz = 68;
      const sx = 82 + stSz / 2;
      if (logoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(sx, botY - 10, stSz / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(logoImg, sx - stSz / 2, botY - 10 - stSz / 2, stSz, stSz);
        ctx.restore();
      }
      ctx.textAlign = 'left';
      ctx.fillStyle = pal.gold;
      ctx.font = '900 24px Cairo, Tahoma, sans-serif';
      ctx.fillText('يونس راديو', sx + stSz / 2 + 12, botY - 2);
    }
  }

  function drawV12Card(payload, logoImg) {
    const isStory = v12ShareSt.ratio === '9:16';
    const W = 1080, H = isStory ? 1920 : 1080;
    const pal = pickPal(v12ShareSt.pal);
    const info = parseShareContent(payload || {});
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, pal.bg1);
    bg.addColorStop(0.5, pal.bg2);
    bg.addColorStop(1, pal.bg1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawOctagonPattern(ctx, W, H, pal.gold, pal.isLight ? 0.055 : 0.05);

    if (v12ShareSt.styleIdea === 'idea3') {
      drawIdea3Card(ctx, W, H, isStory, pal, info, logoImg);
    } else {
      drawIdea1Card(ctx, W, H, isStory, pal, info, logoImg);
    }
    return canvas;
  }

  function ensureIdeaSwitcherButton() {
    const ctrls = document.getElementById('v112ShareControls');
    if (!ctrls || document.getElementById('v114IdeaSwitchBtn')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v114IdeaSwitchBtn';
    btn.className = 'btn btn-sm v114-idea-btn';
    const syncLbl = () => {
      btn.textContent = v12ShareSt.styleIdea === 'idea1'
        ? '✨ نمط 1: ميدالية علوية (تبديل لـ 3)'
        : '🏷️ نمط 3: ختم بالزاوية (تبديل لـ 1)';
    };
    syncLbl();
    btn.onclick = () => {
      v12ShareSt.styleIdea = v12ShareSt.styleIdea === 'idea1' ? 'idea3' : 'idea1';
      syncLbl();
      refreshV12SharePreview();
    };
    ctrls.appendChild(btn);
  }

  function refreshV12SharePreview() {
    if (!v12ShareSt.payload) return;
    ensureIdeaSwitcherButton();
    const isCard = v12ShareSt.mode === 'card';
    const stage = document.getElementById('v112ShareCardStage');
    const txtBox = document.getElementById('sharePreviewBox');
    const ctrls = document.getElementById('v112ShareControls');
    const mainLbl = document.getElementById('v112SharePrimaryLabel');
    const tabCard = document.getElementById('v112ShareTabCard');
    const tabText = document.getElementById('v112ShareTabText');
    const saveBtn = document.getElementById('shareSavePngOptBtn');
    if (tabCard) tabCard.classList.toggle('active', isCard);
    if (tabText) tabText.classList.toggle('active', !isCard);
    if (stage) stage.style.display = isCard ? 'flex' : 'none';
    if (ctrls) ctrls.style.display = isCard ? 'flex' : 'none';
    if (txtBox) txtBox.style.display = isCard ? 'none' : 'block';
    if (saveBtn) saveBtn.style.display = isCard ? 'inline-flex' : 'none';
    if (mainLbl) mainLbl.textContent = isCard ? 'مشاركة البطاقة الآن' : 'مشاركة النص الآن';

    if (isCard) {
      loadLogoOnce((im) => {
        const c = drawV12Card(v12ShareSt.payload, im);
        const imgEl = document.getElementById('v112SharePreviewImg');
        if (imgEl) {
          imgEl.src = c.toDataURL('image/png');
          imgEl.className = v12ShareSt.ratio === '9:16' ? 'is-story' : 'is-square';
        }
      });
    }
  }

  async function doV12Share(forceSave = false) {
    const p = v12ShareSt.payload; if (!p) return;
    const plain = p.plainText || `${p.body || ''}\n— ${p.footer || 'يونس راديو'}`;
    if (v12ShareSt.mode === 'text' && !forceSave) {
      if (typeof closeModal === 'function') closeModal('shareSheetModal');
      if (window.AndroidBridge && window.AndroidBridge.shareText) { try { window.AndroidBridge.shareText(plain); return; } catch {} }
      if (navigator.share) { try { await navigator.share({ title: p.header || 'يونس راديو', text: plain }); return; } catch (e) { if (e && e.name === 'AbortError') return; } }
      try { await navigator.clipboard.writeText(plain); showToast('تم نسخ النص 📋'); } catch {}
      return;
    }
    const c = await new Promise(res => loadLogoOnce(im => res(drawV12Card(p, im))));
    const fname = (p.filename || 'younis-card.png').replace(/\.png$/i, '') + `-${v12ShareSt.styleIdea}` + (v12ShareSt.ratio === '9:16' ? '-story.png' : '.png');
    if (typeof closeModal === 'function') closeModal('shareSheetModal');
    if (forceSave) {
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = fname; a.click();
      if (typeof showToast === 'function') showToast('💾 تم حفظ البطاقة بجودة عالية');
      return;
    }
    if (window.AndroidBridge && window.AndroidBridge.shareImageBase64) {
      try { window.AndroidBridge.shareImageBase64(c.toDataURL('image/png').split(',')[1], plain); return; } catch {}
    }
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    if (blob && navigator.share && typeof File !== 'undefined') {
      try {
        const f = new File([blob], fname, { type: 'image/png' });
        if (!navigator.canShare || navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: p.header || 'يونس راديو', text: plain }); return; }
      } catch (e) { if (e && e.name === 'AbortError') return; }
    }
    const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = fname; a.click();
  }

  window.v8OpenShareSheet = function v12OpenShareStudio(payload) {
    v12ShareSt.payload = payload || {};
    v12ShareSt.fontDelta = 0;
    const prev = document.getElementById('sharePreviewBox');
    if (prev) prev.textContent = payload.plainText || payload.body || '';
    const lbl = document.querySelector('.v112-sign-toggle span');
    if (lbl) lbl.textContent = 'إظهار شعار يونس راديو';
    document.getElementById('shareSheetModal')?.classList.add('open');
    ensureIdeaSwitcherButton();
    refreshV12SharePreview();
  };

  // --------------------------------------------------------------------------
  // 2. STATION & QURRA ARTWORK (FULL-BLEED COVER FIT + RICH UNIQUE BADGES)
  // --------------------------------------------------------------------------
  const STATION_ART_CACHE_KEY = 'younis_v12_station_art_cache';
  let stationArtCache = {};
  try { stationArtCache = JSON.parse(localStorage.getItem(STATION_ART_CACHE_KEY) || '{}') || {}; } catch {}

  const DISTINCT_GRADS = [
    'linear-gradient(135deg,#0f766e,#064e3b)',
    'linear-gradient(135deg,#1d4ed8,#1e3a8a)',
    'linear-gradient(135deg,#b45309,#78350f)',
    'linear-gradient(135deg,#7c2d12,#431407)',
    'linear-gradient(135deg,#6d28d9,#3b0764)',
    'linear-gradient(135deg,#0369a1,#0c4a6e)',
    'linear-gradient(135deg,#be185d,#831843)',
    'linear-gradient(135deg,#15803d,#14532d)',
    'linear-gradient(135deg,#991b1b,#450a0a)',
    'linear-gradient(135deg,#0e7490,#164e63)',
    'linear-gradient(135deg,#854d0e,#422006)',
    'linear-gradient(135deg,#334155,#0f172a)'
  ];

  const KNOWN_STATION_ART = [
    { rx: /nogoum|نجوم/i, url: 'https://www.nogoumfm.net/wp-content/uploads/2020/03/Nogoum-FM-Logo.png' },
    { rx: /9090|٩٠٩٠/i, url: 'https://www.elradio9090.com/favicon.ico' },
    { rx: /مشاري|العفاسي|alafasy|mishary/i, term: 'Mishary Rashid Alafasy' },
    { rx: /ياسر\s*الدوسري|dosari/i, term: 'Yasser Al Dosari' },
    { rx: /مصطفى\s*إسماعيل|mustafa\s*ismail/i, term: 'Mustafa Ismail Quran' },
    { rx: /المنشاوي|minshawi/i, term: 'Mohamed Siddiq El-Minshawi' },
    { rx: /عبد\s*الباسط|abdul\s*basit/i, term: 'Abdul Basit Abdus Samad' },
    { rx: /الحصري|husary/i, term: 'Mahmoud Khalil Al-Husary' },
    { rx: /الشاطري|shatri/i, term: 'Abu Bakr Al Shatri' },
    { rx: /عبد\s*الرشيد\s*صوفي|soufi/i, term: 'Abdul Rashid Sufi' },
    { rx: /عادل\s*ريان|adel\s*rayan/i, term: 'Adel Rayan Quran' },
    { rx: /ماهر\s*المعيقلي|muaiqly/i, term: 'Maher Al Muaiqly' },
    { rx: /سعد\s*الغامدي|ghamdi/i, term: 'Saad Al Ghamdi' },
    { rx: /السديس|sudais/i, term: 'Abdul Rahman Al Sudais' },
    { rx: /إدريس\s*أبكر|idrees\s*abkar/i, term: 'Idrees Abkar' },
    { rx: /أحمد\s*العجمي|ajmi/i, term: 'Ahmed Al Ajmi' },
    { rx: /بندر\s*بليلة/i, term: 'Bandar Baleela' },
    { rx: /توفيق\s*الصائغ/i, term: 'Tawfeeq As Sayegh' },
    { rx: /إبراهيم\s*الأخضر/i, term: 'Ibrahim Al Akhdar' },
    { rx: /العيون\s*الكوشي/i, term: 'Laayoune El Kouchi' },
    { rx: /حاتم\s*فريد/i, term: 'Hatem Farid' },
    { rx: /القرآن\s*الكريم\s*من\s*القاهرة|quran.*cairo/i, term: 'إذاعة القرآن الكريم من القاهرة' },
    { rx: /راديو\s*مصر|radio\s*masr/i, term: 'راديو مصر' },
    { rx: /أم\s*كلثوم|kalthom|kalthoum/i, term: 'Umm Kulthum' },
    { rx: /الجزيرة|jazeera/i, term: 'Al Jazeera Arabic' },
    { rx: /العربية|alarabiya/i, term: 'Al Arabiya' },
    { rx: /سكاي\s*نيوز|sky\s*news/i, term: 'Sky News Arabia' }
  ];

  function hashStr(s) {
    let h = 0; for (let i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return Math.abs(h);
  }

  function buildRichStationBadgeDataUrl(stName) {
    const h = hashStr(stName);
    const palPairs = [
      ['#064e3b', '#10b981', '#fde68a'],
      ['#1e3a8a', '#3b82f6', '#bae6fd'],
      ['#78350f', '#d97706', '#fef08a'],
      ['#4c1d95', '#8b5cf6', '#ddd6fe'],
      ['#831843', '#db2777', '#fbcfe8'],
      ['#0f766e', '#14b8a6', '#ccfbf1'],
      ['#7c2d12', '#ea580c', '#fed7aa'],
      ['#1e293b', '#0284c7', '#e0f2fe']
    ];
    const [c1, c2, acc] = palPairs[h % palPairs.length];

    let emblem = '🎙️';
    let pill = 'إذاعة مباشرة';
    const trMatch = stName.match(/باللغة\s+([^\s(]+)/);
    if (/ترجمة\s+معاني/.test(stName)) {
      emblem = '🌍';
      pill = trMatch ? ('ترجمة ' + trMatch[1].slice(0, 9)) : 'ترجمة معاني';
    } else if (/سورة\s+الملك/.test(stName)) {
      emblem = '📖'; pill = 'سورة الملك';
    } else if (/سورة\s+البقرة/.test(stName)) {
      emblem = '📗'; pill = 'سورة البقرة';
    } else if (/تراتيل\s+قصيرة/.test(stName)) {
      emblem = '✨'; pill = 'تراتيل قصيرة';
    } else if (/تلاوات\s+خاشعة/.test(stName)) {
      emblem = '🕊️'; pill = 'تلاوات خاشعة';
    } else if (/السعودية/.test(stName) && /القرآن/.test(stName)) {
      emblem = '🕋'; pill = 'القرآن • السعودية';
    } else if (/القاهرة/.test(stName) && /القرآن/.test(stName)) {
      emblem = '🕌'; pill = 'القرآن • القاهرة';
    } else if (/دولة\s+التلاوة/.test(stName)) {
      emblem = '👑'; pill = 'دولة التلاوة';
    }

    const shortTitle = stName.replace(/\(دولة التلاوة\)|ترجمة معاني القرآن\s*/g, '').trim().slice(0, 18);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <rect width="240" height="240" rx="28" fill="url(#g)"/>
      <circle cx="120" cy="84" r="42" fill="rgba(255,255,255,0.12)" stroke="${acc}" stroke-opacity="0.45" stroke-width="2"/>
      <text x="120" y="99" text-anchor="middle" font-size="38">${emblem}</text>
      <rect x="28" y="138" width="184" height="28" rx="14" fill="rgba(0,0,0,0.34)"/>
      <text x="120" y="157" text-anchor="middle" fill="${acc}" font-family="Cairo,Tahoma,sans-serif" font-size="13" font-weight="800">${pill.replace(/[<>&"]/g,'')}</text>
      <text x="120" y="194" text-anchor="middle" fill="#ffffff" font-family="Cairo,Tahoma,sans-serif" font-size="15" font-weight="800">${shortTitle.replace(/[<>&"]/g,'')}</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  let artFetchQueue = [];
  let artFetching = false;
  async function pumpStationArtQueue() {
    if (artFetching || !artFetchQueue.length) return;
    artFetching = true;
    while (artFetchQueue.length) {
      const job = artFetchQueue.shift();
      if (stationArtCache[job.key]) { job.apply(stationArtCache[job.key]); continue; }
      try {
        const r = await fetch(`https://itunes.apple.com/search?limit=1&term=${encodeURIComponent(job.term)}`);
        if (r.ok) {
          const j = await r.json();
          const art = j?.results?.[0]?.artworkUrl100?.replace('100x100', '300x300');
          if (art) {
            stationArtCache[job.key] = art;
            try { localStorage.setItem(STATION_ART_CACHE_KEY, JSON.stringify(stationArtCache)); } catch {}
            job.apply(art);
          } else {
            stationArtCache[job.key] = 'NONE';
          }
        }
      } catch {}
      await new Promise(res => setTimeout(res, 150));
    }
    artFetching = false;
  }

  function enhanceStationCoversNow() {
    document.querySelectorAll('#stationsContainer .station-card').forEach(card => {
      const nameEl = card.querySelector('.station-name');
      const fb = card.querySelector('.v11-cover-art-fallback');
      if (!nameEl || !fb) return;
      const stName = nameEl.textContent.trim();

      fb.style.background = DISTINCT_GRADS[hashStr(stName) % DISTINCT_GRADS.length];

      const existingImg = card.querySelector('img');
      const applyArtUrl = (url) => {
        if (!url || url === 'NONE') return;
        let im = card.querySelector('img.v113-auto-art');
        if (!im) {
          im = document.createElement('img');
          im.className = 'v113-auto-art';
          im.loading = 'lazy';
          im.referrerPolicy = 'no-referrer';
          im.onerror = () => { im.src = buildRichStationBadgeDataUrl(stName); };
          fb.parentElement.insertBefore(im, fb);
        }
        im.src = url;
        fb.style.display = 'none';
      };

      const needsArt = !existingImg || existingImg.style.display === 'none' || !existingImg.getAttribute('src');
      if (needsArt) {
        const rule = KNOWN_STATION_ART.find(r => r.rx.test(stName));
        const key = rule ? ('k_' + (rule.term || rule.url)) : ('s_' + stName.slice(0, 28));
        if (rule && rule.url) {
          applyArtUrl(rule.url);
        } else if (stationArtCache[key] && stationArtCache[key] !== 'NONE') {
          applyArtUrl(stationArtCache[key]);
        } else if (!stationArtCache[key] && rule && rule.term) {
          applyArtUrl(buildRichStationBadgeDataUrl(stName));
          artFetchQueue.push({ key, term: rule.term, apply: applyArtUrl });
        } else {
          applyArtUrl(buildRichStationBadgeDataUrl(stName));
        }
      }
    });

    document.querySelectorAll('.v10-dawlat-card').forEach(dCard => {
      const titleEl = dCard.querySelector('.v10-dawlat-title, h4, h3, strong');
      const icoEl = dCard.querySelector('.v10-dawlat-icon, .v10-dawlat-badge');
      if (!titleEl || !icoEl || icoEl.querySelector('img')) return;
      const nm = titleEl.textContent.trim();
      const im = document.createElement('img');
      im.src = buildRichStationBadgeDataUrl(nm);
      im.alt = '';
      im.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit;';
      icoEl.innerHTML = '';
      icoEl.appendChild(im);
    });

    pumpStationArtQueue();
  }

  const POD_ART_KEY = 'younis_v12_pod_art_cache';
  let podArtCache = {};
  try { podArtCache = JSON.parse(localStorage.getItem(POD_ART_KEY) || '{}') || {}; } catch {}

  let podArtBusy = false;
  async function enrichPodcastPosters() {
    const cards = document.querySelectorAll('#v11HeritageMount .v11-poster-card[data-pod-id]');
    if (!cards.length) return;
    const toFetch = [];
    cards.forEach(c => {
      const pid = c.getAttribute('data-pod-id');
      const title = c.querySelector('.v11-poster-title')?.textContent?.trim() || '';
      const artBox = c.querySelector('.v11-poster-art');
      const fb = c.querySelector('.v11-poster-fallback');
      if (!artBox || !fb) return;
      const hasImg = artBox.querySelector('img') && artBox.querySelector('img').style.display !== 'none';
      if (hasImg) return;

      const applyImg = (url) => {
        if (!url || url === 'NONE') return;
        let im = artBox.querySelector('img.v113-pod-art');
        if (!im) {
          im = document.createElement('img');
          im.className = 'v113-pod-art';
          im.loading = 'lazy';
          im.referrerPolicy = 'no-referrer';
          im.onerror = () => { im.remove(); fb.style.display = 'flex'; };
          artBox.insertBefore(im, fb);
        }
        im.src = url;
        fb.style.display = 'none';
      };

      if (podArtCache[pid] && podArtCache[pid] !== 'NONE') {
        applyImg(podArtCache[pid]);
      } else if (!podArtCache[pid] && title) {
        toFetch.push({ pid, term: title.replace(/\(.*?\)|—.*/g, '').trim(), applyImg });
      }
    });
    if (podArtBusy || !toFetch.length) return;
    podArtBusy = true;
    for (const job of toFetch) {
      if (podArtCache[job.pid]) continue;
      try {
        const r = await fetch(`https://itunes.apple.com/search?media=podcast&entity=podcast&limit=1&term=${encodeURIComponent(job.term)}`);
        if (r.ok) {
          const j = await r.json();
          const art = j?.results?.[0]?.artworkUrl600 || j?.results?.[0]?.artworkUrl100;
          if (art) {
            podArtCache[job.pid] = art;
            try { localStorage.setItem(POD_ART_KEY, JSON.stringify(podArtCache)); } catch {}
            job.applyImg(art);
          } else {
            podArtCache[job.pid] = 'NONE';
          }
        }
      } catch {}
      await new Promise(res => setTimeout(res, 150));
    }
    podArtBusy = false;
  }

  // --------------------------------------------------------------------------
  // 3. HOME QUICK-ACCESS BAR: "📖 المصحف الشريف" USING switchCategory('MUSHAF')
  // --------------------------------------------------------------------------
  function enhanceHomeQuickPills() {
    const row = document.querySelector('#homePanel .v8-calm-pills-row');
    if (!row || row.querySelector('#v113QuickMushafPill')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v113QuickMushafPill';
    btn.className = 'v8-calm-pill';
    btn.innerHTML = '📖 <span>المصحف الشريف</span>';
    btn.onclick = () => {
      if (typeof window.v8OpenLastMushaf === 'function') window.v8OpenLastMushaf();
      else if (typeof switchCategory === 'function') switchCategory('MUSHAF');
    };
    row.insertBefore(btn, row.firstChild);
  }

  // --------------------------------------------------------------------------
  // 4. DESKTOP TOPBAR: COMPACT TOGGLEABLE "⚡ سريع (1-9)" BAR
  // --------------------------------------------------------------------------
  function setupDesktopSpeedDialToggle() {
    const sd = document.getElementById('speedDialBar');
    if (!sd || document.getElementById('v113SpeedDialToggle')) return;
    const hdr = document.querySelector('.section-header');
    if (!hdr) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'v113SpeedDialToggle';
    btn.className = 'btn btn-sm v113-desktop-only';
    btn.textContent = '⚡ سريع (1-9)';
    btn.onclick = () => {
      const open = sd.classList.toggle('v113-sd-open');
      btn.classList.toggle('btn-gold', open);
    };
    hdr.appendChild(btn);
  }

  // --------------------------------------------------------------------------
  // 5. MUSHAF DUAL-PAGE SPREAD ("صفحتان متقابلتان") FOR DESKTOP / TV + TAFSIR + FULL-HEIGHT PAPER
  // --------------------------------------------------------------------------
  const DUAL_SPREAD_KEY = 'younis_v12_mushaf_dual_spread';
  const mushafCompanionCache = {};

  function isDualSpreadActive() {
    return localStorage.getItem(DUAL_SPREAD_KEY) === '1' && window.innerWidth >= 880;
  }

  function wireInstantAyahTafsirOnCanvas(canvas) {
    if (!canvas || canvas.dataset.v12TafsirBound) return;
    canvas.dataset.v12TafsirBound = '1';
    canvas.addEventListener('dblclick', (e) => {
      const span = e.target.closest ? e.target.closest('.ayah-clickable') : null;
      if (!span) return;
      const sNum = span.getAttribute('data-msurah');
      const aNum = span.getAttribute('data-mayah');
      if (typeof window.v7OpenMushafTafsir === 'function' && sNum && aNum) {
        window.v7OpenMushafTafsir(parseInt(sNum, 10), parseInt(aNum, 10));
      } else if (typeof openAyahTafsir === 'function') {
        openAyahTafsir(span);
      } else {
        span.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: e.clientX, clientY: e.clientY }));
      }
    });
  }

  async function renderCompanionPage(pageNum, targetBox) {
    if (!targetBox || pageNum < 1 || pageNum > 604) return;
    targetBox.innerHTML = `<div style="text-align:center;padding:30px;opacity:0.7;">⏳ جاري تحميل صفحة ${pageNum}...</div>`;
    try {
      let data = mushafCompanionCache[pageNum];
      if (!data) {
        const res = await fetch(`https://api.alquran.cloud/v1/page/${pageNum}/quran-uthmani`);
        if (!res.ok) throw new Error('HTTP');
        const json = await res.json();
        data = json?.data?.ayahs || [];
        mushafCompanionCache[pageNum] = data;
      }
      if (!data.length) { targetBox.innerHTML = ''; return; }
      const htmlAyahs = data.map(a => {
        const sNum = a.surah?.number || 1;
        const aNum = a.numberInSurah || 1;
        const txt = (a.text || '').replace(/بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/u, '');
        const surahBanner = aNum === 1
          ? `<div class="mushaf-surah-banner" style="margin:10px 0;padding:7px 14px;border-radius:10px;text-align:center;font-weight:800;font-size:0.72em;border:1px solid rgba(180,130,50,0.45);">سُورَةُ ${a.surah?.name || ''}</div>`
          : '';
        return `${surahBanner}<span class="ayah-clickable" data-msurah="${sNum}" data-mayah="${aNum}" title="انقر مرتين أو اضغط مطوّلاً للتفسير">${txt} <span class="ayah-num-badge">${aNum}</span></span>`;
      }).join(' ');
      targetBox.innerHTML = `
        <div class="v12-companion-header">صفحة ${pageNum} • ${data[0]?.surah?.name || ''}</div>
        <div class="v12-companion-ayahs">${htmlAyahs}</div>
        <div class="mushaf-page-footer-num">— صفحة ${pageNum} من 604 —</div>
      `;
      wireInstantAyahTafsirOnCanvas(targetBox);
    } catch {
      targetBox.innerHTML = `<div style="text-align:center;padding:20px;opacity:0.7;">تعذر تحميل صفحة ${pageNum}</div>`;
    }
  }

  function enhanceMushafV12() {
    const panel = document.getElementById('mushafPanel');
    const canvas = document.getElementById('mushafPageCanvas');
    const sheet = document.querySelector('#mushafPanel .v112-fs-hud-sheet');
    if (sheet && !sheet.querySelector('#v113FsHideHudBtn')) {
      const hideRow = document.createElement('div');
      hideRow.className = 'v113-fs-hide-row';
      hideRow.innerHTML = `<button type="button" class="btn btn-sm v113-fs-hide-btn" id="v113FsHideHudBtn">▲ إخفاء الأدوات والعودة للورقة</button>`;
      sheet.appendChild(hideRow);
      document.getElementById('v113FsHideHudBtn').onclick = () => {
        document.body.classList.add('mushaf-fs-hud-hidden');
      };
    }

    // Add "صفحتان متقابلتان" toggle button in Mushaf controls bar
    const mBar = document.querySelector('.mushaf-compact-bar');
    if (mBar && !document.getElementById('v12DualSpreadBtn')) {
      const dBtn = document.createElement('button');
      dBtn.type = 'button';
      dBtn.id = 'v12DualSpreadBtn';
      dBtn.className = 'btn btn-sm v12-dual-btn';
      const syncSpreadBtn = () => {
        const on = localStorage.getItem(DUAL_SPREAD_KEY) === '1';
        dBtn.textContent = on ? '📖 صفحتان (مفعّل)' : '📖 صفحتان';
        dBtn.classList.toggle('btn-gold', on);
      };
      syncSpreadBtn();
      dBtn.onclick = () => {
        const next = localStorage.getItem(DUAL_SPREAD_KEY) !== '1';
        localStorage.setItem(DUAL_SPREAD_KEY, next ? '1' : '0');
        syncSpreadBtn();
        enhanceMushafV12();
      };
      mBar.appendChild(dBtn);
    }

    if (!canvas || !panel) return;
    wireInstantAyahTafsirOnCanvas(canvas);

    const meta = document.getElementById('mushafPageMetaStrip')?.textContent || '';
    const pm = meta.match(/صفحة\s*(\d+)/);
    const pNum = pm ? parseInt(pm[1], 10) : 0;
    canvas.classList.toggle('v113-mushaf-opening-page', pNum === 1 || pNum === 2);

    const footerEl = canvas.querySelector('.mushaf-page-footer-num');
    if (footerEl && !canvas.querySelector('.v113-mushaf-text-body')) {
      const bodyDiv = document.createElement('div');
      bodyDiv.className = 'v113-mushaf-text-body';
      while (canvas.firstChild && canvas.firstChild !== footerEl) {
        bodyDiv.appendChild(canvas.firstChild);
      }
      canvas.insertBefore(bodyDiv, footerEl);
    }

    // Dual-page spread on wide/TV screens (when enabled & page < 604)
    let spreadWrap = panel.querySelector('.v12-mushaf-spread-wrap');
    if (isDualSpreadActive() && pNum >= 1 && pNum < 604) {
      panel.classList.add('v12-dual-spread-active');
      if (!spreadWrap) {
        spreadWrap = document.createElement('div');
        spreadWrap.className = 'v12-mushaf-spread-wrap';
        canvas.parentElement.insertBefore(spreadWrap, canvas);
      }
      let leftPane = spreadWrap.querySelector('.v12-spread-left');
      if (!leftPane) {
        leftPane = document.createElement('div');
        leftPane.className = 'v12-spread-left mushaf-page-canvas';
      }
      // Keep primary page on right (RTL) and next page on left
      if (spreadWrap.firstChild !== canvas) spreadWrap.appendChild(canvas);
      if (spreadWrap.children[1] !== leftPane) spreadWrap.appendChild(leftPane);
      renderCompanionPage(pNum + 1, leftPane);
    } else {
      panel.classList.remove('v12-dual-spread-active');
      if (spreadWrap) {
        const leftPane = spreadWrap.querySelector('.v12-spread-left');
        if (leftPane) leftPane.remove();
        if (canvas.parentElement === spreadWrap) {
          spreadWrap.parentElement.insertBefore(canvas, spreadWrap);
        }
        spreadWrap.remove();
      }
    }
  }

  function ensureSidebarToolsToggleWorks() {
    const tHead = document.getElementById('v11ToolsAccHead');
    const tBody = document.getElementById('v11SidebarTools');
    if (!tHead || !tBody || tHead.dataset.v115Bound) return;
    tHead.dataset.v115Bound = '1';
    tHead.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const willOpen = tBody.classList.contains('v11-tools-collapsed');
      tBody.classList.toggle('v11-tools-collapsed', !willOpen);
      tHead.classList.toggle('is-open', willOpen);
      tHead.setAttribute('aria-expanded', String(willOpen));
    }, true);
  }

  window.v113SetCutoutTop = function(px) {
    const val = Math.max(0, Math.round(Number(px) || 0));
    document.documentElement.style.setProperty('--android-cutout-top', val + 'px');
  };

  function wireV12All() {
    const tCard = document.getElementById('v112ShareTabCard');
    const tText = document.getElementById('v112ShareTabText');
    if (tCard) tCard.onclick = () => { v12ShareSt.mode = 'card'; refreshV12SharePreview(); };
    if (tText) tText.onclick = () => { v12ShareSt.mode = 'text'; refreshV12SharePreview(); };
    ['v112RatioSquare', 'v112RatioStory'].forEach(id => {
      const b = document.getElementById(id);
      if (b) b.onclick = () => {
        v12ShareSt.ratio = b.getAttribute('data-ratio') || '1:1';
        document.getElementById('v112RatioSquare')?.classList.toggle('active', v12ShareSt.ratio === '1:1');
        document.getElementById('v112RatioStory')?.classList.toggle('active', v12ShareSt.ratio === '9:16');
        refreshV12SharePreview();
      };
    });
    document.querySelectorAll('#v112ShareSwatches .v112-swatch').forEach(sw => {
      sw.onclick = () => {
        v12ShareSt.pal = sw.getAttribute('data-pal') || 'theme';
        document.querySelectorAll('#v112ShareSwatches .v112-swatch').forEach(x => x.classList.toggle('active', x === sw));
        refreshV12SharePreview();
      };
    });
    const wmChk = document.getElementById('v112ShareShowSign');
    if (wmChk) wmChk.onchange = () => { v12ShareSt.showWatermark = wmChk.checked; refreshV12SharePreview(); };
    const fDec = document.getElementById('v112ShareFontDec');
    const fInc = document.getElementById('v112ShareFontInc');
    if (fDec) fDec.onclick = () => { v12ShareSt.fontDelta = Math.max(-4, v12ShareSt.fontDelta - 1); refreshV12SharePreview(); };
    if (fInc) fInc.onclick = () => { v12ShareSt.fontDelta = Math.min(4, v12ShareSt.fontDelta + 1); refreshV12SharePreview(); };
    const prim = document.getElementById('v112SharePrimaryBtn');
    if (prim) prim.onclick = () => doV12Share(false);
    const sv = document.getElementById('shareSavePngOptBtn');
    if (sv) sv.onclick = () => doV12Share(true);

    ensureIdeaSwitcherButton();
    ensureSidebarToolsToggleWorks();

    if (typeof window.renderStations === 'function') {
      const prevRS = window.renderStations;
      window.renderStations = function() {
        prevRS();
        setTimeout(enhanceStationCoversNow, 30);
        setupDesktopSpeedDialToggle();
        ensureSidebarToolsToggleWorks();
      };
      renderStations = window.renderStations;
    }
    if (typeof window.v8RenderHomeView === 'function') {
      const prevH = window.v8RenderHomeView;
      window.v8RenderHomeView = function() { prevH(); enhanceHomeQuickPills(); ensureSidebarToolsToggleWorks(); };
    }
    if (typeof window.v7RenderMushafView === 'function') {
      const prevM = window.v7RenderMushafView;
      window.v7RenderMushafView = function(skip) {
        prevM(skip);
        setTimeout(enhanceMushafV12, 80);
        setTimeout(enhanceMushafV12, 500);
      };
    }

    const podMount = document.getElementById('v11HeritageMount');
    if (podMount && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => setTimeout(enrichPodcastPosters, 80)).observe(podMount, { childList: true });
    }
    const mPanel = document.getElementById('mushafPanel');
    if (mPanel && typeof MutationObserver !== 'undefined') {
      new MutationObserver(() => setTimeout(enhanceMushafV12, 60)).observe(mPanel, { childList: true, subtree: true });
    }

    enhanceHomeQuickPills();
    setupDesktopSpeedDialToggle();
    setTimeout(enhanceStationCoversNow, 250);
    setTimeout(enrichPodcastPosters, 400);
    setTimeout(enhanceMushafV12, 300);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireV12All);
  else wireV12All();
})();
