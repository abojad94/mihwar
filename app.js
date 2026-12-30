(()=>{const D={
today:['اليوم','Bugün','Today'],next:['القادم','Yaklaşan','Upcoming'],orders:['الطلبيات','Siparişler','Orders'],docs:['أوراق الشركة','Şirket evrakı','Company papers'],sup:['الموردون','Tedarikçiler','Suppliers'],byr:['الزبائن','Alıcılar','Customers'],bySub:['كل شركة تبيعها، وبداخلها كل فواتيرها','Satış yaptığınız her firma, içinde bütün faturaları','Every company you sell to, with all its invoices inside'],finT:['الفواتير والبضائع والدفعات','Fatura, mal ve ödemeler','Invoices, goods and payments'],supS:['الموردون','Tedarikçi','Suppliers'],log:['السجل','Geçmiş','Log'],set:['الإعدادات','Ayarlar','Settings'],
morning:['صباح الخير','Günaydın','Good morning'],evening:['مساء الخير','İyi akşamlar','Good evening'],user:['صهيب','Suhaib','Suhaib'],
newTask:['متابعة جديدة','Yeni takip','New follow-up'],newOrder:['طلبية جديدة','Yeni sipariş','New order'],copySum:['نسخ ملخص اليوم','Günün özetini kopyala','Copy today’s summary'],
late:['متأخر','Gecikmiş','Overdue'],dueToday:['مطلوب اليوم','Bugün yapılacak','Due today'],openOrders:['طلبيات مفتوحة','Açık siparişler','Open orders'],payDue:['دفعات قريبة','Yaklaşan ödemeler','Payments due'],
lateFirst:['متأخر — يُنجز أولاً','Gecikmiş — önce bunlar','Overdue — do these first'],nothingToday:['لا شيء مطلوب اليوم','Bugün bir şey yok','Nothing due today'],nothingDay:['لا شيء في هذا اليوم','Bu gün bir şey yok','Nothing on this day'],withFilter:[' بهذا الفلتر',' bu filtreyle',' with this filter'],
quickPh:['إضافة سريعة: اكتب المهمة، اختر الشركة، ثم Enter','Hızlı ekle: görevi yaz, şirketi seç, Enter','Quick add: type the task, pick the company, press Enter'],pickCo:['اختر الشركة أولاً — لكي لا تختلط الحسابات','Önce şirketi seçin — hesaplar karışmasın','Pick the company first so accounts don’t mix'],noCo:['بلا شركة — حدّدها','Şirket yok — seçin','No company — set one'],
all:['الكل','Tümü','All'],search:['بحث…','Ara…','Search…'],
done:['تم','Tamam','Done'],tomorrow:['للغد','Yarına','Tomorrow'],edit:['تعديل','Düzenle','Edit'],call:['اتصال','Ara','Call'],whatsapp:['واتساب','WhatsApp','WhatsApp'],
whatHappened:['ماذا حدث؟ (اختياري)','Ne oldu? (isteğe bağlı)','What happened? (optional)'],record:['سجّل','Kaydet','Log it'],
doneOf:['من','/','of'],doneTodayTxt:['أُنجزت من مهام اليوم','bugünkü görev tamamlandı','of today’s tasks done'],
weekLoad:['عمل كل شركة هذا الأسبوع','Bu hafta şirket başına iş','Work per company this week'],
upOrders:['طلبيات تحتاج متابعة','Takip gereken siparişler','Orders needing attention'],noOpenOrders:['لا توجد طلبيات مفتوحة.','Açık sipariş yok.','No open orders.'],
docsNear:['الوثائق','Belgeler','Documents'],docsHint:['سجّل الرخص والشهادات لتنبيهك قبل انتهائها.','Ruhsat ve belgeleri kaydedin, süresi dolmadan uyarılsın.','Add licences to be warned before they expire.'],
allLink:['الكل','Tümü','All'],save:['حفظ','Kaydet','Save'],cancel:['إلغاء','İptal','Cancel'],del:['حذف','Sil','Delete'],sure:['متأكد؟ اضغط مرة أخرى','Emin misiniz? Tekrar basın','Sure? Press again'],saved:['حُفظ ✓','Kaydedildi ✓','Saved ✓'],deleted:['حُذف','Silindi','Deleted'],added:['أُضيفت','Eklendi','Added'],
nextDue:['تم ✓ — الموعد القادم','Tamam ✓ — sonraki','Done ✓ — next'],postponed:['أُجّلت للغد','Yarına ertelendi','Moved to tomorrow'],
upcomingSub:['كل المتابعات بعد اليوم','Bugünden sonraki tüm takipler','All follow-ups after today'],noUpcoming:['لا توجد متابعات قادمة.','Yaklaşan takip yok.','No upcoming follow-ups.'],
task:['مهمة','görev','task'],tasks:['مهمة','görev','tasks'],
fWhat:['المطلوب','Yapılacak','What'],fCo:['الشركة','Şirket','Company'],cosSep:['عند اختيار أكثر من شركة تُنشأ مهمة منفصلة لكل شركة.','Birden fazla şirket seçerseniz her şirkete ayrı görev açılır.','Picking several companies makes a separate task for each.'],fType:['النوع','Tür','Type'],fWho:['مع من؟','Kiminle?','With whom?'],fPhone:['الهاتف','Telefon','Phone'],fDate:['التاريخ','Tarih','Date'],fTime:['الساعة','Saat','Time'],fRep:['التكرار','Tekrar','Repeat'],fUrg:['عاجل','Acil','Urgent'],fDays:['في أي أيام؟','Hangi günler?','Which days?'],fMdays:['أي أيام من الشهر؟','Ayın hangi günleri?','Which days of the month?'],fDates:['اختر التواريخ','Tarihleri seçin','Pick dates'],fNote:['ملاحظات','Notlar','Notes'],add:['أضف','Ekle','Add'],noDates:['لم تُختر تواريخ بعد','Henüz tarih yok','No dates yet'],lastDayNote:['إن لم يوجد اليوم في الشهر (مثل 31) يكون آخر يوم','Ayda o gün yoksa (31 gibi) son gün','If the month lacks the day (e.g. 31) the last day is used'],
taskNew:['متابعة جديدة','Yeni takip','New follow-up'],taskEdit:['تعديل المتابعة','Takibi düzenle','Edit follow-up'],
docNew:['ورقة جديدة','Yeni evrak','New paper'],docEdit:['تعديل الورقة','Evrakı düzenle','Edit paper'],docName:['اسم الورقة','Evrak adı','Name of the paper'],docExp:['تاريخ الانتهاء','Bitiş tarihi','Expiry date'],docWho:['المسؤول / المكتب','Sorumlu / ofis','Responsible / office'],
docsSub:['أوراق الشركة مع ملفاتها وتواريخها، جاهزة للتحميل والمشاركة','Şirketin evrakı: dosyaları ve tarihleriyle, indirmeye ve paylaşmaya hazır','The papers of the company with their files and dates, ready to download and share'],docsEmpty:['سجّل هنا Teşvik Belgesi وDİİB والرخص، وتصلك تنبيهات قبل انتهائها بشهر.','Teşvik, DİİB ve ruhsatları buraya kaydedin; bir ay önceden uyarı alın.','Add Teşvik, DİİB and licences here; you’ll be warned a month ahead.'],
expired:['انتهت منذ','süresi doldu,','expired'],expToday:['تنتهي اليوم','bugün bitiyor','expires today'],left:['باقٍ','kaldı','left'],days:['يوم','gün','days'],expires:['تنتهي','bitiş','expires'],
supNew:['مورد / مصنع جديد','Yeni tedarikçi / üretici','New supplier / manufacturer'],supEdit:['تعديل المورد','Tedarikçiyi düzenle','Edit supplier'],supName:['الاسم','Ad','Name'],supWhat:['ماذا يورّد؟','Ne tedarik ediyor?','Supplies what?'],supMail:['البريد الإلكتروني (يمكن أكثر من عنوان، افصل بفاصلة)','E-posta (birden fazla olabilir, virgülle ayırın)','Email (several allowed, comma-separated)'],supNote:['ملاحظات (أسعار، مدة التوريد، تقييم)','Notlar (fiyat, termin, değerlendirme)','Notes (prices, lead time, rating)'],
supSub:['كل شركة تشتري منها، وبداخلها كل فواتيرها','Alış yaptığınız her firma, içinde bütün faturaları','Every company you buy from, with all its invoices inside'],supEmpty:['لا يوجد موردون بعد.','Henüz tedarikçi yok.','No suppliers yet.'],followUp:['متابعة','Takip','Follow-up'],order:['طلبية','Sipariş','Order'],followWith:['متابعة مع','Takip:','Follow up with'],
logSub:['كل ما أُنجز مع النتيجة','Yapılan her şey ve sonucu','Everything done, with the result'],logEmpty:['عند الضغط على دائرة «تم» في أي مهمة تُسجَّل هنا.','Bir görevde «Tamam»a basınca burada görünür.','Tasks you tick appear here.'],
stOk:['محفوظ في حسابك ✓','Hesabınıza kaydedildi ✓','Saved to your account ✓'],stSaving:['جارٍ الحفظ…','Kaydediliyor…','Saving…'],stLocal:['محفوظ على هذا الجهاز فقط','Yalnızca bu cihazda','Saved on this device only'],stErr:['تعذّر الحفظ — حاول مجدداً','Kaydedilemedi — tekrar deneyin','Couldn’t save — try again'],stFull:['امتلأت المساحة','Alan doldu','Storage full'],stSlow:['الاتصال بطيء','Bağlantı yavaş','Slow connection'],
ty_call:['اتصال','Arama','Call'],ty_order:['طلبية','Sipariş','Order'],ty_mail:['بريد','E-posta','Email'],ty_paper:['أوراق رسمية','Resmi evrak','Paperwork'],ty_pay:['دفعة / فاتورة','Ödeme','Payment'],ty_fix:['صيانة','Bakım','Maintenance'],ty_other:['أخرى','Diğer','Other'],
rep_:['مرة واحدة','Bir kez','Once'],rep_d:['كل يوم','Her gün','Every day'],rep_wd:['أيام الدوام (عدا الأحد)','İş günleri (Pazar hariç)','Work days (not Sunday)'],rep_wk:['من الاثنين إلى الجمعة','Pazartesi–Cuma','Mon–Fri'],rep_days:['أيام أختارها من الأسبوع','Seçtiğim günler','Chosen weekdays'],rep_mdays:['أيام محددة من كل شهر','Her ayın belirli günleri','Days of each month'],rep_dates:['تواريخ متفرقة','Seçili tarihler','Chosen dates'],rep_w:['كل أسبوع','Her hafta','Every week'],rep_w2:['كل 15 يوماً (أسبوعان)','15 günde bir (2 hafta)','Every 15 days (2 weeks)'],rep_m:['كل شهر','Her ay','Every month'],
everyMonthDay:['كل شهر يوم','Her ay','Monthly on'],datesP:['تواريخ:','Tarihler:','Dates:'],
ordersSub:['كل طلبية من الإرسال حتى الاستلام والدفع','Her sipariş gönderimden teslim ve ödemeye kadar','Every order from sending to delivery and payment'],ordersEmpty:['لا توجد طلبيات بعد. افتح أول طلبية من زر «طلبية جديدة».','Henüz sipariş yok. «Yeni sipariş» ile başlayın.','No orders yet. Start with “New order”.'],
fActive:['الجارية','Aktif','Active'],fPay:['بانتظار الدفع','Ödeme bekleyen','Awaiting payment'],fDone:['المنتهية','Biten','Finished'],
oName:['اسم الطلبية الكامل','Siparişin tam adı','Full order name'],oNo:['رقم الطلبية','Sipariş no','Order no'],oMf:['المصنع (الشركة المصنّعة)','Üretici firma','Manufacturer'],oTo:['يُرسل إلى (البريد)','Gönderilecek e-posta','Send to (email)'],
s1:['الطلبية والمصنع','Sipariş ve üretici','Order & manufacturer'],s2:['العرض والطول','En ve boy','Width & length'],s3:['الطبقات والسماكة','Katmanlar ve kalınlık','Layers & thickness'],s4:['الطباعة','Baskı','Printing'],s5:['الكمية والسعر','Miktar ve fiyat','Quantity & price'],s6:['التسليم والتغليف','Teslim ve ambalaj','Delivery & packing'],s7:['الشركة المشترية والفاتورة والدفع','Alıcı firma, fatura ve ödeme','Buyer, invoice & payment'],s8:['موعد التسليم والعنوان','Teslim tarihi ve adres','Delivery date & address'],s9:['الملاحظات والتصميم','Notlar ve tasarım','Notes & design'],
width:['العرض (مم)','En (mm)','Width (mm)'],count:['العدد','Adet','Count'],addWidth:['أضف صنف عرض','En ekle','Add a width'],totalW:['إجمالي العرض','Toplam en','Total width'],mm:['مم','mm','mm'],
length:['الطول (متر)','Boy (metre)','Length (m)'],endless:['بلا نهاية (بكرة مستمرة)','Sonsuz (bobin)','Endless (continuous roll)'],
layer:['الطبقة','Katman','Layer'],mat:['المادة','Malzeme','Material'],mic:['السماكة (ميكرون)','Kalınlık (mikron)','Thickness (µ)'],addLayer:['أضف طبقة','Katman ekle','Add layer'],structure:['التركيب','Yapı','Structure'],layersN:['عدد الطبقات','Katman sayısı','Layers'],totMic:['السماكة الكلية','Toplam kalınlık','Total thickness'],
ptype:['نوع الطباعة','Baskı tipi','Print type'],flexo:['فليكسو','Flekso','Flexo'],roto:['روتو','Rotogravür','Roto'],cliche:['الكليشيهات','Klişe','Clichés'],cyl:['السلندرات','Silindir','Cylinders'],plCount:['العدد','Adet','Count'],plPrice:['سعر الواحدة (0 إن كانت غير مأجورة)','Birim fiyat (ücretsizse 0)','Unit price (0 if free)'],plTotal:['قيمة الكليشيهات/السلندرات','Klişe/silindir toplamı','Plates/cylinders total'],
look:['الطباعة والألوان','Baskı ve renk','Print & colours'],printed:['مطبوع','Baskılı','Printed'],clear:['شفاف','Şeffaf','Transparent'],nocolor:['بدون ألوان','Renksiz','No colours'],colors:['عدد الألوان','Renk sayısı','Colours'],
qty:['الكمية','Miktar','Quantity'],unit:['الوحدة','Birim','Unit'],kg:['كغ','kg','kg'],pcs:['قطعة','adet','pcs'],price:['السعر للوحدة','Birim fiyat','Unit price'],cur:['العملة','Para birimi','Currency'],
df:['شكل التسليم','Teslim şekli','Delivery form'],df_roll:['بكرة','Bobin','Roll'],df_bag:['كيس','Torba','Bag'],df_gran:['حبيبات','Granül','Granules'],df_carton:['كراتين معبّأة','Kolili','Cartons'],cartonKg:['كم كغ في الكرتونة؟','Koli başına kg','kg per carton'],
coreIn:['قطر البكرة الداخلي (مم)','Bobin iç çapı (mm)','Core inner Ø (mm)'],coreOut:['قطر البكرة الخارجي (مم)','Bobin dış çapı (mm)','Roll outer Ø (mm)'],
buyer:['الشركة المشترية','Alıcı firma','Buyer company'],inv:['نوع الفاتورة','Fatura tipi','Invoice type'],inv_kdv:['داخلية + ضريبة 20%','Yurt içi + %20 KDV','Domestic + 20% VAT'],inv_ihr:['داخلية بشرط التصدير (إخراج قيد)','İhraç kayıtlı','Export-registered'],
term:['مدة الدفع','Vade','Payment term'],cash:['نقداً','Peşin','Cash'],dayN:['يوم','gün','days'],
ddate:['تاريخ التسليم','Teslim tarihi','Delivery date'],urgent:['عاجل — المصنع يرسل المدة','Acil — süreyi üretici bildirecek','Urgent — manufacturer will give the lead time'],agreed:['المدة المتفق عليها (أيام)','Anlaşılan süre (gün)','Agreed lead time (days)'],agreedFrom:['ابتداءً من','Başlangıç','Starting'],
addr:['مكان التسليم','Teslim adresi','Delivery address'],net:['الفاتورة بالوزن الصافي','Fatura net ağırlık üzerinden','Invoice on net weight'],onotes:['ملاحظات الطلبية (لوغو، إتيكيت باسم المصنع…)','Sipariş notları (logo, üretici etiketi…)','Order notes (logo, maker’s label…)'],
img:['صورة مبدئية للتصميم','Tasarım ön görseli','Design preview image'],imgPick:['اختر صورة','Görsel seç','Choose image'],imgUp:['جارٍ الرفع…','Yükleniyor…','Uploading…'],imgNo:['رفع الصور غير متاح هنا','Görsel yükleme burada yok','Image upload not available here'],wt:['رابط التصميم (WeTransfer)','Tasarım linki (WeTransfer)','Design link (WeTransfer)'],
saveOrder:['حفظ الطلبية','Siparişi kaydet','Save order'],needName:['اكتب اسم الطلبية','Sipariş adını yazın','Enter the order name'],needBuyer:['اختر الشركة المشترية','Alıcı firmayı seçin','Pick the buyer company'],
back:['رجوع','Geri','Back'],sendMail:['إرسال بالبريد','E-postayla gönder','Send by email'],copyText:['نسخ نص الطلبية','Sipariş metnini kopyala','Copy order text'],dup:['طلبية مكررة','Tekrar sipariş','Re-order'],copied:['نُسخ ✓','Kopyalandı ✓','Copied ✓'],copyFail:['تعذّر النسخ','Kopyalanamadı','Couldn’t copy'],
stagesT:['مراحل الطلبية','Sipariş aşamaları','Order stages'],us:['علينا','Bizde','Us'],them:['على المصنع','Üreticide','Manufacturer'],progress:['الإنجاز','İlerleme','Progress'],
nextStage:['المرحلة القادمة','Sonraki aşama','Next stage'],yourTurn:['مطلوب منك الآن','Şimdi sizde','Your move now'],waiting:['بانتظار','Bekleniyor','Waiting for'],since:['منذ','','for'],followMf:['تابع مع','takip edin:','follow up with'],theMf:['المصنع','üretici','the manufacturer'],
gap:['تقصير: لم تُسجّل','Eksik: kaydedilmedi','Missed: not recorded'],gapHint:['إن كنت أنجزتها اضغط «تم»','Yaptıysanız «Tamam»a basın','If done, press Done'],
skipConfirm:['طبقة واحدة: أكّد تخطي مرحلة الدمج','Tek katman: laminasyonu atlamayı onaylayın','Single layer: confirm skipping lamination'],
needAgreed:['عاجل: اكتب المدة التي اتفقتم عليها لكي نتابعها','Acil: anlaşılan süreyi yazın','Urgent: enter the agreed lead time'],dLate:['تأخّر التسليم','Teslim gecikti','Delivery late by'],dSoon:['التسليم بعد','Teslime','Delivery in'],dToday:['التسليم اليوم','Teslim bugün','Delivery today'],
pay:['الدفع','Ödeme','Payment'],rw:['الوزن / الكمية الواصلة','Gelen ağırlık / miktar','Received weight / qty'],needRw:['أدخل الوزن الواصل لحساب الدفعة','Ödeme için gelen ağırlığı girin','Enter received weight to compute payment'],
payIn:['باقٍ للدفع','ödemeye kalan','left to pay'],payLate:['الدفعة متأخرة','Ödeme gecikti','Payment overdue by'],payToday:['الدفعة اليوم','Ödeme bugün','Payment due today'],paid:['تم الدفع','Ödendi','Paid'],markPaid:['تأكيد الدفع','Ödendi olarak işaretle','Mark paid'],payDate:['تاريخ الاستحقاق','Vade tarihi','Due date'],
sub_:['المجموع','Ara toplam','Subtotal'],vat:['ضريبة 20%','KDV %20','VAT 20%'],total:['الإجمالي','Toplam','Total'],
invDate:['تاريخ الفاتورة','Fatura tarihi','Invoice date'],ihrDl:['مهلة إخراج القيد','İhracat son günü','Export deadline'],ihrLeft:['مهلة إخراج القيد: باقٍ','İhraç kayıt süresi: kalan','Export deadline: left'],ihrLate:['انتهت مهلة إخراج القيد منذ','İhraç süresi doldu,','Export deadline passed'],ihrNeed:['أدخل تاريخ الفاتورة لحساب مهلة الـ 3 أشهر','3 aylık süre için fatura tarihini girin','Enter the invoice date for the 3-month limit'],ihrDone:['تم الإخراج','İhraç edildi','Exported'],ihrNote:['3 أشهر كاملة تبدأ من أول الشهر التالي لتاريخ الفاتورة','Fatura tarihinden sonraki ayın 1’inden itibaren 3 tam ay','3 whole months from the 1st of the month after the invoice'],
finished:['اكتملت الطلبية ✓','Sipariş tamamlandı ✓','Order complete ✓'],
mailT:['إرسال الطلبية بالبريد','Siparişi e-postayla gönder','Send the order by email'],mailTo:['إلى','Kime','To'],mailCc:['نسخة إلى','Bilgi','Cc'],mailSub:['الموضوع','Konu','Subject'],mailBody:['نص الرسالة','Mesaj','Message'],mailLang:['لغة الرسالة','Mesaj dili','Message language'],mailAtt:['ستُرفق الصورة المبدئية','Ön görsel eklenecek','Preview image will be attached'],mailSend:['أرسل الآن','Şimdi gönder','Send now'],mailSent:['أُرسلت الرسالة ✓ وسُجّلت المرحلة','E-posta gönderildi ✓','Email sent ✓'],mailFail:['تعذّر الإرسال من هنا — انسخ النص وأرسله، أو اطلب الإرسال في المحادثة','Buradan gönderilemedi — metni kopyalayın','Couldn’t send from here — copy the text instead'],mailNo:['الإرسال المباشر غير متاح هنا — انسخ النص','Doğrudan gönderim yok — metni kopyalayın','Direct sending unavailable — copy the text'],mailNeedTo:['أضف بريد المصنع أولاً','Önce üretici e-postasını ekleyin','Add the manufacturer’s email first'],sending:['جارٍ الإرسال…','Gönderiliyor…','Sending…'],
st_sent:['أُرسلت الطلبية بالبريد','E-postayla gönderildi','Order emailed'],st_signed:['وُقّعت الطلبية','Sipariş imzalandı','Order signed'],st_dsent:['أُرسل التصميم من طرفنا','Tasarım gönderildi','Design sent by us'],st_dok:['اعتُمد التصميم الوارد من المصنع','Üretici tasarımı onaylandı','Maker’s design proof approved'],
st_plates_f:['الكليشيهات قيد التجهيز','Klişeler hazırlanıyor','Clichés in preparation'],st_plates_r:['السلندرات قيد التجهيز','Silindirler hazırlanıyor','Cylinders in preparation'],st_mat:['المواد الأولية قيد التصنيع','Hammadde üretimde','Raw film in production'],st_matok:['المواد الأولية جاهزة','Hammadde hazır','Raw film ready'],st_printed:['تمت الطباعة','Baskı tamam','Printed'],
st_lam12:['دُمجت الطبقة الأولى مع الثانية','1. ve 2. katman laminasyonu','Layers 1+2 laminated'],st_lam123:['دُمجت الأولى والثانية مع الثالثة','1+2 ile 3. katman laminasyonu','Layers 1+2 with 3 laminated'],st_lamskip:['تُخطّيت مرحلة الدمج (طبقة واحدة)','Laminasyon atlandı (tek katman)','Lamination skipped (single layer)'],
st_slit:['تم الفرز','Dilimleme / ayırma tamam','Slit & sorted'],st_shipping:['قيد الشحن','Sevkiyata hazırlanıyor','Being shipped'],st_shipped:['تم الشحن','Sevk edildi','Shipped'],st_dist:['قيد التوزيع','Dağıtımda','Out for delivery'],st_recv:['تم الاستلام','Teslim alındı','Received'],
st_new:['جديدة — لم تُرسل','Yeni — gönderilmedi','New — not sent'],
brandT:['اسم البرنامج وأيقونته','Program adı ve simgesi','App name and icon'],brandHint:['اختر الاسم الذي يعجبك؛ يتغيّر فوراً في كل الشاشات.','Beğendiğiniz adı seçin; her yerde hemen değişir.','Pick the name you like; it changes everywhere at once.'],
langT:['اللغة','Dil','Language'],pinT:['كلمة السر','Şifre','Password'],pinHint:['تُطلب عند فتح البرنامج. أرقام أو حروف، 4 خانات على الأقل.','Açılışta istenir. En az 4 karakter.','Asked when the app opens. At least 4 characters.'],pinSet:['تعيين كلمة السر','Şifre belirle','Set password'],pinChange:['تغيير كلمة السر','Şifreyi değiştir','Change password'],pinOff:['إلغاء كلمة السر','Şifreyi kaldır','Remove password'],pinOn:['كلمة السر مفعّلة ✓','Şifre etkin ✓','Password on ✓'],pinNew:['كلمة السر الجديدة','Yeni şifre','New password'],pinShort:['4 خانات على الأقل','En az 4 karakter','At least 4 characters'],lockNow:['قفل الآن','Şimdi kilitle','Lock now'],
unlock:['فتح','Aç','Unlock'],wrong:['كلمة السر غير صحيحة','Şifre yanlış','Wrong password'],enterPin:['أدخل كلمة السر','Şifreyi girin','Enter password'],
addrT:['عناوين التسليم الجاهزة','Hazır teslim adresleri','Saved delivery addresses'],addrAdd:['أضف عنواناً','Adres ekle','Add address'],ccT:['نسخة دائمة لكل رسائل الطلبيات (اختياري)','Tüm sipariş e-postalarına bilgi (isteğe bağlı)','Always Cc on order emails (optional)'],
notifT:['التنبيهات','Bildirimler','Notifications'],notifOn:['تعمل ✓ — تنبيه على وقت كل مهمة، وملخص كل صباح','Açık ✓ — her görev saatinde ve her sabah özet','On ✓ — at each task time and a morning summary'],notifOff:['يظهر التنبيه داخل الصفحة مع صوت. فعّل الإشعارات ليظهر على الشاشة أيضاً.','Uyarı sayfada sesle çıkar. Ekranda da görmek için bildirimleri açın.','Alerts show in the page with a sound. Turn on notifications to see them on screen.'],notifBtn:['فعّل الإشعارات','Bildirimleri aç','Turn on notifications'],notifTest:['جرّب التنبيه','Uyarıyı dene','Test alert'],before:['نبّهني قبل الموعد بـ','Şu kadar önce uyar','Remind me before'],onTime:['على الوقت تماماً','Tam zamanında','Exactly on time'],min:['دقيقة','dk','min'],install:['ثبّت كتطبيق على الكمبيوتر','Bilgisayara uygulama olarak kur','Install as a desktop app'],notifNote:['التنبيهات تعمل ما دام البرنامج مفتوحاً (ولو مصغّراً).','Program açıkken çalışır (küçültülmüş olsa da).','Works while the app is open (even minimised).'],
waitT:['التنبيه إذا تأخر المصنع في أي مرحلة أكثر من (أيام)','Üretici bir aşamada şu kadar gecikirse uyar (gün)','Warn if the manufacturer stalls a stage for (days)'],
testMsg:['هكذا سيظهر التنبيه ✓','Uyarı böyle görünecek ✓','This is how an alert looks ✓'],notifYes:['فُعّلت الإشعارات ✓','Bildirimler açık ✓','Notifications on ✓'],notifNo:['لم تُفعّل — ستظهر التنبيهات داخل الصفحة فقط','Açılmadı — uyarılar yalnızca sayfada','Not enabled — alerts stay in the page'],
sumHead:['متابعات','Takipler','Follow-ups'],noTasks:['لا متابعات','Takip yok','No follow-ups'],
morningSum:['عندك','Bugün:','You have'],
cred1:['تصميم وتطوير','Tasarım ve geliştirme','Designed & developed by'],cred2:['لأي تعديل أو إضافة خاصة تواصلوا معي','Özel değişiklik ve eklemeler için bana ulaşın','For custom changes or additions, contact me'],
menu:['القائمة','Menü','Menu'],cosT:['الشركات','Şirketler','Companies'],coAdd:['أضف شركة','Şirket ekle','Add company'],coAr:['الاسم بالعربية','Arapça ad','Arabic name'],coLa:['الاسم باللاتينية','Latin ad','Latin name'],coOff:['الاسم الرسمي','Resmi unvan','Official name'],coColor:['اللون','Renk','Colour'],coDelHint:['حذف الشركة يخفيها فقط؛ بياناتها تبقى محفوظة','Şirketi silmek yalnızca gizler; veriler kalır','Removing only hides it; its data is kept'],newShort:['جديد','Yeni','New'],
mails:['البريد الجاهز','Hazır e-postalar','Ready emails'],mailsSub:['تُجهَّز هنا رسائل الطلبيات؛ تختار المرسِل والمستلم ثم «افتح في البريد وأرسل»','Sipariş e-postaları burada hazırlanır; gönderen ve alıcıyı seçip «Postada aç ve gönder»','Order emails are prepared here; pick sender and recipient, then “Open in mail & send”'],mNew:['رسالة جديدة','Yeni e-posta','New email'],
mQueue:['قيد الإرسال','Gönderiliyor','Sending'],mDraft:['جاهزة (مسودات)','Hazır (taslak)','Ready (drafts)'],mSent:['أُرسلت','Gönderildi','Sent'],mQueueS:['قيد الإرسال','Gönderiliyor','Sending'],mDraftS:['جاهزة','Hazır','Ready'],mSentS:['أُرسلت','Gönderildi','Sent'],mNone:['لا شيء هنا.','Burada bir şey yok.','Nothing here.'],
mSendNow:['أرسل الآن','Şimdi gönder','Send now'],mSaveDraft:['احفظها جاهزة','Taslak kaydet','Save as ready'],mQueued:['أُرسلت إلى صندوق الإرسال ✓ وستخرج خلال دقائق من','Gönderim kuyruğunda ✓ birkaç dakika içinde gidecek:','Queued ✓ — goes out within minutes from'],mUnqueue:['إلغاء الإرسال','Gönderimi iptal et','Cancel sending'],
repBtn:['حدّث اليومية للمعلمين','Sahiplerin günlük raporunu güncelle','Update owners’ daily reports'],repLast:['آخر تحديث','Son güncelleme','Last update'],repGo:['بدأ التحديث ✓ — تجهز الصفحات خلال دقيقة أو دقيقتين','Güncelleme başladı ✓ — 1–2 dakikada hazır','Update started ✓ — ready in 1–2 minutes'],repNo:['التحديث من هنا غير متاح الآن — اطلبه في المحادثة','Buradan güncelleme şu an yok','Updating from here isn’t available now'],
gSub:['هذا البرنامج يعمل بكود تفعيل. اكتب اسمك والكود كما وصلاك.','Bu program aktivasyon koduyla çalışır. Adınızı ve kodu geldiği gibi yazın.','This app works with an activation code. Enter your name and the code exactly as sent.'],gName:['الاسم','Ad','Name'],gGo:['تفعيل','Etkinleştir','Activate'],gNeed:['اكتب الاسم والكود','Ad ve kodu yazın','Enter name and code'],codeBad:['الاسم أو الكود غير صحيح أو منتهٍ. تأكد أنك كتبتهما كما وصلاك.','Ad veya kod hatalı ya da süresi dolmuş.','Name or code is wrong or expired.'],codeOld:['انتهت مدة هذا الكود، اطلب كود تجديد.','Bu kodun süresi doldu, yenileme kodu isteyin.','This code has expired; ask for a renewal code.'],
trialOver:['انتهت فترة التجربة. اشترك واكتب كود الاشتراك هنا، وكل بياناتك محفوظة.','Deneme süresi bitti. Abone olun ve kodu buraya yazın; verileriniz duruyor.','Your trial ended. Subscribe and enter the code here; your data is kept.'],subOver:['انتهى اشتراكك. جدّده واكتب الكود الجديد هنا، وكل بياناتك محفوظة.','Aboneliğiniz bitti. Yenileyip yeni kodu yazın; verileriniz duruyor.','Your subscription ended. Renew and enter the new code; your data is kept.'],
plan1:['شهر واحد','1 ay','1 month'],plan3:['3 أشهر','3 ay','3 months'],offer:['عرض','Fırsat','Offer'],trialHint:['جرّبه 3 أيام مجاناً. اضغط الباقة لتطلبها على واتساب.','3 gün ücretsiz deneyin. Paketi WhatsApp’tan istemek için dokunun.','Try it free for 3 days. Tap a plan to request it on WhatsApp.'],gWa:['اطلب كود تفعيل على واتساب','WhatsApp’tan kod iste','Request a code on WhatsApp'],waAsk:['مرحباً، أريد كود تفعيل لبرنامج مِحوَر','Merhaba, Eksen programı için aktivasyon kodu istiyorum','Hello, I would like an activation code for Axis'],gRestore:['عندي نسخة احتياطية','Yedeğim var','I have a backup'],
gPwSub:['تم التفعيل ✓ اختر كلمة سر خاصة بك، وسيطلبها البرنامج كلما فتحته.','Etkinleştirildi ✓ Kendinize bir şifre seçin.','Activated ✓ Choose your own password.'],pinAgain:['أعد كتابتها','Tekrar yazın','Repeat it'],pinDiff:['الكلمتان غير متطابقتين','Şifreler aynı değil','Passwords do not match'],
trialBar:['نسخة تجربة · باقٍ','Deneme · kalan','Trial · left'],hours:['ساعة','saat','h'],priceTxt:['الاشتراك 12.90$ شهرياً أو 29.90$ لثلاثة أشهر (بدل 38.70$)','Abonelik aylık 12.90$ veya 3 ay 29.90$ (38.70$ yerine)','12.90$ a month or 29.90$ for 3 months (instead of 38.70$)'],subscribe:['اشترك','Abone ol','Subscribe'],renew:['جدّد','Yenile','Renew'],subEnds:['ينتهي اشتراكك بعد','Aboneliğiniz bitiyor:','Subscription ends in'],
cust:['العملاء','Müşteriler','Customers'],custSub:['أكواد التجربة والاشتراك ومتابعة كل عميل — تراها أنت فقط','Deneme ve abonelik kodları — yalnızca siz görürsünüz','Trial and subscription codes — only you see this'],cSubs:['مشتركون','Aboneler','Subscribed'],cTrials:['تجربة جارية','Denemede','On trial'],cPaid:['المدفوع','Ödenen','Paid'],cNew:['عميل جديد أو كود جديد','Yeni müşteri veya kod','New customer or code'],cAmt:['المبلغ المدفوع (اختياري)','Ödenen tutar (isteğe bağlı)','Amount paid (optional)'],cGenT:['كود تجربة 3 أيام','3 günlük deneme kodu','3-day trial code'],cNone:['لا عملاء بعد. أنشئ أول كود من الأعلى.','Henüz müşteri yok.','No customers yet.'],
cSoon:['قرب الانتهاء · باقٍ','Bitmek üzere ·','Ending ·'],cSub:['مشترك','Abone','Subscribed'],cSubOver:['اشتراك منتهٍ','Abonelik bitti','Subscription ended'],cTrial:['تجربة','Deneme','Trial'],cTrialOver:['تجربة منتهية','Deneme bitti','Trial ended'],cAdded:['أول تسجيل','İlk kayıt','Added'],cTrialEnd:['نهاية التجربة','Deneme sonu','Trial end'],cSubFrom:['بداية الاشتراك','Abonelik başı','Sub start'],cSubTo:['نهاية الاشتراك','Abonelik sonu','Sub end'],cSendT:['أرسل كود التجربة','Deneme kodunu gönder','Send trial code'],cSendS:['أرسل كود الاشتراك','Abonelik kodunu gönder','Send subscription code'],cPaidSub:['دفع ✓ اشتراك','Ödendi ✓ abonelik','Paid ✓ subscribe'],cNewTrial:['تجربة جديدة','Yeni deneme','New trial'],cCodeFor:['الكود لـ','Kod:','Code for'],
mHi:['أهلاً','Merhaba','Hello'],mTrial1:['هذا رابط برنامج','Programın bağlantısı','Here is the link to'],mTrial2:['لتجربته 3 أيام مجاناً:','— 3 gün ücretsiz deneyin:','— try it free for 3 days:'],mCode:['الكود','Kod','Code'],mThanks:['شكراً لاشتراكك في','Aboneliğiniz için teşekkürler:','Thanks for subscribing to'],mValid:['صالح حتى','Geçerlilik','Valid until'],
ownSum:['ملخص اليوم لصاحب الشركة','Şirket sahibine günlük özet','Daily summary to the owner'],ownDone:['أُنجز اليوم','Bugün yapılanlar','Done today'],ownHist:['المهام المنجزة','Tamamlanan görevler','Completed tasks'],ownHistS:['آخر 30 يوماً','Son 30 gün','Last 30 days'],ownRes:['ماذا حدث','Ne oldu','What happened'],ownPlan:['كان موعدها','Planlanan tarih','Was due'],ownWho:['مع','Kiminle','With'],ownOpen:['متابعات مفتوحة','Açık takipler','Open follow-ups'],ownPh:['هاتف صاحب الشركة (واتساب)','Şirket sahibinin telefonu (WhatsApp)','Owner’s phone (WhatsApp)'],
bkT:['النسخة الاحتياطية','Yedekleme','Backup'],bkHint:['بياناتك محفوظة على هذا الجهاز فقط. نزّل نسخة احتياطية كل أسبوع، وأرجعها عند تغيير الهاتف.','Verileriniz yalnızca bu cihazda. Her hafta yedek indirin.','Your data lives on this device only. Download a backup weekly.'],bkOut:['نزّل نسخة احتياطية','Yedek indir','Download backup'],bkInB:['أرجع نسخة','Yedeği geri yükle','Restore backup'],bkDone:['نزلت النسخة ✓','Yedek indirildi ✓','Backup saved ✓'],bkIn:['رجعت النسخة ✓','Yedek geri yüklendi ✓','Backup restored ✓'],bkBad:['هذا الملف ليس نسخة من مِحوَر','Bu dosya bir yedek değil','Not a backup file'],
cityT:['مدينة الطقس','Hava durumu şehri','Weather city'],cityNo:['لم أجد هذه المدينة','Şehir bulunamadı','City not found'],cityGo:['حفظ','Kaydet','Save'],mOpened:['فُتح تطبيق البريد ✓ اضغط إرسال هناك','E-posta uygulaması açıldı ✓ oradan gönderin','Mail app opened ✓ press send there'],mOpenApp:['افتح في البريد وأرسل','Postada aç ve gönder','Open in mail & send'],imgDl:['نزّل الصورة لإرفاقها','Görseli indir ve ekle','Download image to attach'],
pickT:['اختر الشركة التي تريد العمل عليها','Çalışacağınız şirketi seçin','Choose the company to work on'],switchCo:['تبديل الشركة','Şirket değiştir','Switch company'],pick:['الرئيسية','Ana sayfa','Home'],
olog:['سجل الطلبيات','Sipariş geçmişi','Order history'],ologSub:['كل طلبيات الشركة مع تواريخها وحالتها','Şirketin tüm siparişleri, tarih ve durumlarıyla','All the company’s orders with dates and status'],
diib:['DİİB','DİİB','DİİB'],diibSub:['شهادات التصدير المسجّل: المستحق، المُصدَّر، والمتبقي مع التواريخ','Dahilde işleme belgeleri: taahhüt, ihracat, kalan','Inward-processing certificates: commitment, exported, remaining'],diibNew:['شهادة جديدة','Yeni belge','New certificate'],diibEdit:['تعديل الشهادة','Belgeyi düzenle','Edit certificate'],
diibNo:['رقم الشهادة','Belge no','Certificate no'],diibStart:['تاريخ الصدور','Düzenleme tarihi','Issue date'],diibExt:['تاريخ التمديد','Süre uzatım tarihi','Extension date'],diibEnd:['تاريخ الانتهاء','Bitiş tarihi','Expiry date'],diibTotal:['إجمالي الالتزام (قيمة التصدير المطلوبة)','Toplam ihracat taahhüdü','Total export commitment'],
exported:['المُصدَّر','İhraç edilen','Exported'],remaining:['المتبقي','Kalan','Remaining'],addEx:['أضف تصديراً','İhracat ekle','Add export'],exDate:['التاريخ','Tarih','Date'],exAmt:['المبلغ','Tutar','Amount'],diibEmpty:['لا توجد شهادات بعد. أرسل الملف وسأدخل بياناتها، أو أضفها من الزر.','Henüz belge yok.','No certificates yet.'],
fCur:['العملة','Para birimi','Currency'],
upcoming14:['القادم (أسبوعان)','Yaklaşan (2 hafta)','Upcoming (2 weeks)'],openDetails:['التفاصيل','Detaylar','Details'],
mailFrom:['يُرسل من بريد','Gönderen hesap','Send from'],mailSugg:['اقتراحات محفوظة','Kayıtlı öneriler','Saved suggestions'],saveReq:['حفظ وطلب الإرسال','Kaydet ve gönderim iste','Save & request sending'],reqSaved:['حُفظ الإيميل ✓ — قل لي «أرسل الطلبية»','E-posta kaydedildi ✓','Email saved ✓ — ask me to send it'],direct:['إرسال مباشر (Gmail المرتبط)','Doğrudan gönder (bağlı Gmail)','Send directly (linked Gmail)'],mailWait:['الإيميل جاهز وينتظر الإرسال','E-posta hazır, gönderim bekliyor','Email ready, waiting to send'],
sendersT:['بريد كل شركة وتوقيعها','Şirket e-postaları ve imzaları','Company emails and signatures'],signT:['التوقيع','İmza','Signature'],rcptT:['عناوين المستلمين المحفوظة','Kayıtlı alıcılar','Saved recipients'],rcptNone:['تُحفظ العناوين تلقائياً عند أول إرسال','Adresler ilk gönderimde kaydedilir','Addresses are saved on first send'],
res:['المتابعة الرسمية','Resmi takip','Official follow-up'],rsDn:['خلصت','Kapandı','Closed'],rsNoD:['بلا موعد أخير','Son tarih yok','No last day'],rsLe:['باقي {n} يوم للرد','Cevap için {n} gün','{n} days left to answer'],rsL0:['اليوم آخر يوم للرد','Cevap için son gün bugün','Today is the last day to answer'],rsLt:['فات موعد الرد من {n} يوم','Süre {n} gün önce doldu','The time to answer ended {n} days ago'],
rsOpN:['{n} ورقة رسمية بدها رد','{n} resmî evrak cevap bekliyor','{n} official papers need an answer'],rsChk:['{n} مواقع بدها فحص','{n} site kontrol bekliyor','{n} sites need a check'],rsAll:['كل المواقع مفحوصة ✓','Bütün siteler kontrol edildi ✓','All sites are checked ✓'],rsRem:['افحص','Kontrol edin','Check'],rsLast:['آخر فحص','Son kontrol','Last check'],rsNoO:['ما في مخالفات ولا تبليغات ولا دعاوى مفتوحة','Açık ceza, tebligat veya dava yok','No open fine, notice or lawsuit'],rsLasts:['آخر فحص للمواقع الرسمية','Resmî sitelerin son kontrolü','Last check of the official sites'],rsLb:['النوع|من وين|وصلت يوم|آخر يوم للرد|رقم الورقة|المبلغ|ملاحظات|كيف خلصت|الملف','Türü|Nereden|Geldiği gün|Cevap için son gün|Evrak no|Tutar|Not|Nasıl kapandı|Dosya','Kind|From where|Day it came|Last day to answer|Number|Amount|Notes|How it ended|File'],rsNev:['ما انفحص بعد','Henüz bakılmadı','Not checked yet'],
opT:['أوراق الطلبيات','Sipariş evrakı','Order papers'],op1:['ورقة طلبية','Sipariş evrakı','Order paper'],opSig:['مختومة وموقّعة','Kaşeli ve imzalı','Stamped and signed'],opRaw:['كما وصلت','Geldiği gibi','As it came'],
wx_clear:['صافٍ','Açık','Clear'],wx_partly_cloudy:['غائم جزئياً','Parçalı bulutlu','Partly cloudy'],wx_cloudy:['غائم','Bulutlu','Cloudy'],wx_rain:['ماطر','Yağmurlu','Rain'],wx_drizzle:['رذاذ','Çisenti','Drizzle'],wx_heavy_rain:['مطر غزير','Sağanak','Heavy rain'],wx_snow:['ثلج','Kar','Snow'],wx_thunderstorm:['عاصفة رعدية','Gök gürültülü','Thunderstorm'],wx_fog:['ضباب','Sis','Fog'],
};
const LGS=['ar','tr','en'];let LG='ar';try{const v=localStorage.getItem('mt-lang');if(LGS.includes(v))LG=v}catch(e){}
const LI=()=>LGS.indexOf(LG);
const t=k=>{const v=D[k];return v?(v[LI()]??v[0]):esc(k)};
Object.assign(D,{
rcv:['استلام بضائع','Mal kabul','Goods received'],invs:['الفواتير','Faturalar','Invoices'],kdv:['مخزون الـ KDV','KDV stoğu','KDV stock'],acc:['أوراق المحاسب','Muhasebe evrakı','Accountant papers'],
xKg:['الوزن (كغ)','Ağırlık (kg)','Weight (kg)'],xKgP:['سعر الكيلو','Kilo fiyatı','Price per kg'],xSrc:['المصدر','Kaynak','Source'],xInv:['الفاتورة','Fatura','Invoice'],xWith:['بفاتورة','Faturalı','With invoice'],xNo:['بدون فاتورة','Faturasız','No invoice'],xArr:['وصلت','Geliş','Arrived'],xPrice:['السعر','Fiyat','Price'],xAll:['للمجموع','toplam','in total'],
xBuy:['شراء','Alış','Purchase'],xSell:['مبيع','Satış','Sale'],xNoT:['رقم الفاتورة','Fatura no','Invoice no'],xDesc:['البيان','Açıklama','Description'],xAmt:['المبلغ بلا ضريبة','Matrah','Without tax'],xFile:['الملف','Dosya','File'],xNow:['الرصيد الحالي','Güncel bakiye','Current balance'],xOpenB:['الرصيد الافتتاحي','Açılış bakiyesi','Opening balance'],xIn:['من المشتريات','Alışlardan','From purchases'],xOut:['من المبيعات','Satışlardan','From sales'],
xOpen:['افتح PDF','PDF’i aç','Open PDF'],xDl:['تحميل PDF','PDF indir','Download PDF'],xLoad:['جارٍ فتح الملف…','Dosya açılıyor…','Opening the file…'],xErr:['تعذّر فتح الملف. تأكد من الإنترنت أو جرّب «تحميل PDF».','Dosya açılamadı. İnterneti kontrol edin veya «PDF indir»i deneyin.','The file could not be opened. Check the internet or try “Download PDF”.'],xWait:['الملف قيد الإرسال…','Dosya gönderiliyor…','The file is on its way…'],xMore:['عرض المزيد','Daha fazla','Show more'],
xIrs:['الإرسالية','İrsaliye','Delivery note'],xIrsY:['بإرسالية','İrsaliyeli','With delivery note'],xIrsN:['بدون إرسالية','İrsaliyesiz','None'],xIrsB:['تم الاستلام بإرسالية','İrsaliye ile teslim alındı','Received with a delivery note'],xIrsS:['تم الشحن بإرسالية','İrsaliye ile sevk edildi','Shipped with a delivery note'],
cB:['الموردون','Tedarikçiler','Suppliers'],cS:['الزبائن','Alıcılar','Customers'],rd:['ارفع فاتورة أو ديكونت','Fatura veya dekont yükle','Upload an invoice or a bank receipt'],rdH:['ملفات PDF، وعدّة ملفات معاً. يقرؤها البرنامج ويضعها في مكانها وحده: الفاتورة مع ضريبتها، والديكونت دفعةً عند شركتها. الصورة تُقرأ أيضاً، وأنت تراجعها وتثبّتها.','PDF, birkaçı birden. Program okur ve yerine koyar: faturayı KDV’siyle, dekontu firmasına ödeme olarak. Fotoğraf da okunur; siz kontrol edip kaydedersiniz.','PDF files, several at once. The app reads them and puts them in their place: an invoice with its tax, a bank receipt as a payment of its company. A photo is read too; you check and save it.'],vkn:['الرقم الضريبي (لمعرفة فواتير الشركة)','Vergi no (faturaları tanımak için)','Tax number (to recognise its invoices)'],
wiped:['صُفّرت بيانات التجربة ✓ والنسخة السابقة موجودة في «النسخ التلقائية»','Deneme verileri sıfırlandı ✓ Önceki hali «Otomatik kopyalar»da','Test data cleared ✓ The previous copy is under “Automatic copies”'],
xRno:['رقم الوصل','Fiş no','Receipt no'],xRnoN:['وصل رقم {n}','Fiş no {n}','Receipt {n}'],
cI:['فواتير: {n}','Fatura: {n}','Invoices: {n}'],cN:['بدون فاتورة: {n}','Faturasız: {n}','No invoice: {n}'],cU:['فاتورتها لم تُضف بعد: {n}','Faturası eklenmedi: {n}','Invoice not added yet: {n}'],cU1:['فاتورتها لم تُضف بعد','Faturası eklenmedi','Invoice not added yet'],cByr:['الشاري','Alıcı','Buyer'],cOut:['تاريخ الوصل','Fiş tarihi','Receipt date'],
ihr:['إخراج قيد','İhraç kayıtlı','Export-registered'],iWarn:['فواتير إخراج قيد تحتاج متابعة: {n}','Takip bekleyen ihraç kayıtlı fatura: {n}','Export-registered invoices that need action: {n}'],
iGo:['باقي {n} يوم للتخريج','İhracat için {n} gün kaldı','{n} days left to export'],iAsk:['انتهت المدة. قدّم طلب التمديد 3 أشهر قبل {d} · باقي {n} يوم','Süre doldu. 3 ay ek süre için {d} tarihine kadar başvurun · {n} gün kaldı','Time is up. Apply for 3 more months before {d} · {n} days left'],iWait:['طلب التمديد مقدَّم، بانتظار الموافقة','Ek süre başvurusu yapıldı, onay bekleniyor','Extension requested, waiting for approval'],iLost:['انتهت مهلة طلب التمديد في {d}','Ek süre başvurusu için son gün geçti: {d}','The last day to ask for an extension has passed: {d}'],iExt:['مُدِّدت 3 أشهر · باقي {n} يوم','3 ay uzatıldı · {n} gün kaldı','Extended 3 months · {n} days left'],iOver:['انتهت المدة الإضافية في {d}','Ek süre doldu: {d}','The extra time ended on {d}'],iOk:['مسكّرة · خرجت كلها','Kapandı · tamamı ihraç edildi','Closed · all exported'],
iSel:['المورّد','Satıcı','Seller'],iItem:['المادة','Malzeme','Item'],iKg:['وزن الفاتورة','Fatura ağırlığı','Invoice weight'],iOut:['خرج منها','İhraç edilen','Exported'],iLeft:['الباقي','Kalan','Remaining'],iEnd:['انتهاء المهلة','Süre sonu','Deadline'],iEnd2:['المدة الإضافية','Ek süre','Extra time'],iOpen:['غير مسكّرة','Açık','Open'],iClosed:['مسكّرة','Kapalı','Closed'],
iN1:['إخراج قيد — انتهت مدة هذه الفواتير، قدّم طلب التمديد 3 أشهر: {l}','İhraç kayıtlı — süresi dolan faturalar, 3 ay ek süre için başvurun: {l}','Export-registered — time is up, apply for 3 more months: {l}'],iN2:['إخراج قيد — المدة الإضافية تقترب من نهايتها: {l}','İhraç kayıtlı — ek süre bitmek üzere: {l}','Export-registered — the extra time is ending: {l}'],iDay:['{n} يوم','{n} gün','{n} days'],
xEnd:['الرصيد آخر الشهر','Ay sonu bakiyesi','Balance at month end'],xEndY:['الرصيد آخر السنة','Yıl sonu bakiyesi','Balance at year end'],xMon:['اختر الشهر','Ay seçin','Choose the month'],xMonth:['شهر','Ay','Month'],xYear:['السنة','Yıl','Year'],xPer:['المدة','Dönem','Period'],cR:['إعادة: {n}','İade: {n}','Returns: {n}'],cJ:['مرفوضة: {n}','Reddedilen: {n}','Rejected: {n}'],cJ1:['مرفوضة','Reddedildi','Rejected'],xRj:['تاريخ الرفض','Ret tarihi','Rejected on'],xOrg:['المبلغ بعملة الفاتورة','Fatura dövizi','Amount in the money of the invoice'],xUr:['سعر الدولار (SATIŞ)','Dolar kuru (SATIŞ)','Dollar rate (SATIŞ)'],
ibs:['أرقام IBAN للشركة (يتعلّمها البرنامج من الديكونت)','Şirketin IBAN’ları (dekontlardan öğrenilir)','IBANs of the company (learned from the bank receipts)'],pays:['الدفعات','Ödemeler','Payments'],pI:['قبض','Tahsilat','Received'],pO:['دفع','Ödeme','Paid'],pIt:['المقبوض','Tahsil edilen','Received'],pOt:['المدفوع','Ödenen','Paid'],pCash:['باليد','Elden','By hand'],pBank:['بالبنك','Bankadan','By bank'],pAcc:['حساب شخصي','Şahsi hesap','Personal account'],pAccI:['على الحساب الشخصي','şahsi hesaba','to the personal account'],pAccO:['من الحساب الشخصي','şahsi hesaptan','from the personal account'],pPer:['بدون فاتورة','Faturasız','No invoice'],ibm:['أرقام IBAN لحساباتك الشخصية (يتعلّمها البرنامج من الديكونت)','Şahsi hesaplarınızın IBAN’ları (dekontlardan öğrenilir)','IBANs of your personal accounts (learned from the bank receipts)'],pNo:['رقم الديكونت','Dekont no','Bank receipt no'],pBk:['البنك','Banka','Bank'],pWho:['مِن / إلى','Kimden / kime','From / to'],pAmt:['المبلغ','Tutar','Amount'],pDek:['الديكونت','Dekont','Bank receipt'],pFile:['ورقة الدفعة','Ödeme belgesi','Paper of the payment'],cP:['دفعات: {n}','Ödeme: {n}','Payments: {n}'],pMon:['هذا الشهر','Bu ay','This month'],pNone:['لا دفعات هذا الشهر','Bu ay ödeme yok','No payments this month'],
seenS:['آخر دخول للمعلم','Sahibin son girişi','Owner last opened'],seenN:['المعلم لم يفتح صفحته بعد','Sahip sayfasını henüz açmadı','The owner has not opened his page yet'],yest:['أمس','Dün','Yesterday'],
gOwn:['افتح صفحة شركتي','Şirketimin sayfasını aç','Open my company page'],pinHintO:['غير مطلوبة: البرنامج يفتح بضغطة وحدة. إذا أردتها اكتب 4 خانات على الأقل.','Gerekli değil: uygulama tek dokunuşla açılır. İsterseniz en az 4 karakter yazın.','Not needed: the app opens with one tap. If you want one, type at least 4 characters.'],
dAll:['أوراق الشركات','Şirket evrakları','Company papers'],dN:['أوراق: {n}','Evrak: {n}','Papers: {n}'],dZ:['لا أوراق بعد، اضغط وأرفقها','Henüz evrak yok, dokunup ekleyin','No papers yet, tap to add them'],dInf:['غير محدودة المدة','Süresiz','No end date'],dFrom:['تاريخ البدء','Başlangıç tarihi','Start date'],dKind:['نوع الورقة','Evrak türü','Kind of paper'],dSoon:['تبدأ في','Başlangıç:','Starts on'],dGo:['افتح كل الأوراق','Tüm evrakı aç','Open all papers'],dSel:['محدّدة: {n}','Seçilen: {n}','Selected: {n}'],dHow:['حدّد الأوراق المطلوبة، ثم حمّلها أو شاركها معاً.','Gereken evrakları işaretleyin; birlikte indirin veya paylaşın.','Mark the papers you need, then download or share them together.'],dDl:['تحميل','İndir','Download'],dSh:['مشاركة','Paylaş','Share'],dRdy:['جاهزة، اضغط للمشاركة','Hazır, paylaşmak için dokunun','Ready, tap to share'],dClr:['إلغاء التحديد','Seçimi kaldır','Clear'],dEr:['ملف أحدها غير موجود على هذا الجهاز','Birinin dosyası bu cihazda yok','The file of one of them is not on this device'],
xSetK:['اضغط واكتب كم عندك KDV الآن','Dokunup mevcut KDV’nizi yazın','Tap and enter your current KDV'],xFeed:['آخر الفواتير والبضائع والدفعات','Son fatura, mal ve ödemeler','Latest invoices, goods and payments'],xAccOn:['لم تُرسل بعد · اليوم {d} من 10','Henüz gönderilmedi · 10 günün {d}. günü','Not sent yet · day {d} of 10'],xAccOk:['أُرسلت','Gönderildi','Sent'],xAccNo:['التذكير القادم:','Sonraki hatırlatma:','Next reminder:'],
xAccN:['أوراق المحاسب لشهر {m}: {c}. بعد إرسالها افتح «أوراق المحاسب» واضغط «تم، أُرسلت» ليتوقف التذكير.','{m} muhasebe evrakı: {c}. Gönderdikten sonra «Muhasebe evrakı»nı açıp «Tamam, gönderildi»ye basın, hatırlatma durur.','Accountant papers for {m}: {c}. After sending them, open “Accountant papers” and press “Done, sent” to stop the reminder.'],
bkFiles:['نزلت النسخة، لكن {n} من ملفات PDF غير موجودة على هذا الجهاز','Yedek indirildi, ama {n} PDF dosyası bu cihazda yok','Backup saved, but {n} PDF files are not on this device'],bkFilesIn:['رجعت البيانات، لكن تعذّر إرجاع {n} من ملفات PDF','Veriler geri yüklendi, ama {n} PDF dosyası yüklenemedi','Data restored, but {n} PDF files could not be restored']
});
Object.assign(D,{
stOk:['محفوظ على هذا الجهاز ✓','Bu cihaza kaydedildi ✓','Saved on this device ✓'],
stLocal:['محفوظ على هذا الجهاز ✓','Bu cihaza kaydedildi ✓','Saved on this device ✓'],
stErr:['⚠ لم يُحفظ آخر تعديل','⚠ Son değişiklik kaydedilmedi','⚠ Last change not saved'],
saveErrT:['⚠ تعذّر حفظ آخر تعديل على هذا الجهاز. نزّل نسخة احتياطية الآن حتى لا يضيع شيء.','⚠ Son değişiklik bu cihaza kaydedilemedi. Hiçbir şey kaybolmasın diye hemen yedek indirin.','⚠ The last change could not be saved on this device. Download a backup now so nothing is lost.'],
linkBlocked:['⚠ تحذير: فتحت رابطاً يحاول تغيير بياناتك أو استبدالها، وقد منعه البرنامج. لم يتغيّر شيء. لا تفتح هذا الرابط مرة أخرى إذا لم تكن أنت من أنشأه.','⚠ Uyarı: Verilerinizi değiştirmeye çalışan bir bağlantı açtınız; program engelledi. Hiçbir şey değişmedi. Bağlantıyı siz oluşturmadıysanız tekrar açmayın.','⚠ Warning: you opened a link that tries to change or replace your data. It was blocked and nothing changed. Don’t open it again unless you made it yourself.'],
viewErr:['تعذّر عرض هذه الصفحة. بياناتك محفوظة ولم يضِع منها شيء.','Bu sayfa gösterilemedi. Verileriniz kayıtlı, hiçbir şey kaybolmadı.','This page could not be shown. Your data is saved and nothing was lost.'],netErr:['تعذّر التحميل — تأكد من الإنترنت','Yüklenemedi — internet bağlantısını kontrol edin','Couldn’t load — check your internet'],
bkAskT:['استبدال كل البيانات؟','Tüm veriler değiştirilsin mi?','Replace all data?'],
bkAsk:['ستُستبدل كل بياناتك الحالية بمحتوى هذا الملف. قبل ذلك يحفظ البرنامج نسخة تلقائية من بياناتك الحالية لتستطيع الرجوع إليها.','Mevcut tüm verileriniz bu dosyadakilerle değiştirilecek. Önce mevcut verilerin otomatik bir kopyası alınır, geri dönebilirsiniz.','All your current data will be replaced with this file. An automatic copy of your current data is saved first so you can go back.'],
bkYes:['نعم، استبدل','Evet, değiştir','Yes, replace'],
bkLast:['آخر نسخة احتياطية نزّلتها:','Son indirilen yedek:','Last backup downloaded:'],bkNever:['لم تنزّل أي نسخة احتياطية بعد.','Henüz yedek indirmediniz.','You haven’t downloaded a backup yet.'],
bkRemind:['صار لك {n} يوم ما نزّلت نسخة احتياطية.','{n} gündür yedek indirmediniz.','No backup downloaded for {n} days.'],
snapT:['النسخ التلقائية','Otomatik kopyalar','Automatic copies'],
snapHint:['كل تعديل يُحفظ فوراً، ويحفظ البرنامج نسخة تلقائية كل 5 دقائق إذا تغيّر شيء: آخر ساعة كاملة، ونسخة لكل يوم من آخر 14 يوماً.','Her değişiklik anında kaydedilir; bir şey değiştiyse program her 5 dakikada otomatik kopya alır: son bir saat ve son 14 günün her günü için bir kopya.','Every change is saved at once, and a copy is taken automatically every 5 minutes when something changed: the last hour, plus one copy per day for 14 days.'],
snapNone:['لا توجد نسخ تلقائية بعد.','Henüz otomatik kopya yok.','No automatic copies yet.'],
snapNow:['احفظ نسخة الآن','Şimdi kopya al','Save a copy now'],snapSaved:['حُفظت نسخة ✓','Kopya alındı ✓','Copy saved ✓'],
snapRestore:['استرجاع','Geri yükle','Restore'],snapAskT:['استرجاع هذه النسخة؟','Bu kopya geri yüklensin mi?','Restore this copy?'],
snapAsk:['ستعود بياناتك كما كانت في ذلك الوقت. يحفظ البرنامج نسخة من وضعك الحالي قبل الاسترجاع.','Verileriniz o andaki haline döner. Önce mevcut durumun bir kopyası alınır.','Your data goes back to that moment. A copy of the current state is saved first.'],
snapDone:['تم الاسترجاع ✓','Geri yüklendi ✓','Restored ✓'],snapAuto:['رجعت بياناتك من آخر نسخة تلقائية ✓','Veriler son otomatik kopyadan geri yüklendi ✓','Your data was restored from the latest automatic copy ✓'],
perOn:['التخزين الدائم مفعّل ✓ — المتصفح لن يمسح بياناتك من تلقاء نفسه.','Kalıcı depolama açık ✓ — tarayıcı verilerinizi kendiliğinden silmez.','Persistent storage on ✓ — the browser won’t clear your data by itself.'],
perOff:['لحماية أكبر: أضف البرنامج إلى الشاشة الرئيسية، ونزّل نسخة احتياطية كل أسبوع.','Daha fazla koruma için programı ana ekrana ekleyin ve her hafta yedek indirin.','For extra safety, add the app to your home screen and download a backup every week.'],
gCodePh:['الصق الكود هنا','Kodu buraya yapıştırın','Paste the code here'],
actLink:['وصلك رابط تفعيل ✓ تأكد من الاسم ثم اضغط «تفعيل».','Aktivasyon bağlantısı geldi ✓ Adı kontrol edip «Etkinleştir»e basın.','Activation link received ✓ Check the name, then press “Activate”.'],
codeLegacy:['هذا كود من النظام القديم. اطلب كوداً جديداً على واتساب.','Bu kod eski sistemden. WhatsApp’tan yeni kod isteyin.','This code is from the old system. Ask for a new code on WhatsApp.'],
codeRev:['تم إلغاء هذا الكود. تواصل معنا على واتساب.','Bu kod iptal edildi. WhatsApp’tan bize ulaşın.','This code was cancelled. Contact us on WhatsApp.'],
legacyBar:['🔐 تحديث أمني: صار نظام الأكواد أقوى. اطلب كودك الجديد قبل {d} — كل بياناتك محفوظة.','🔐 Güvenlik güncellemesi: kod sistemi güçlendi. {d} tarihinden önce yeni kodunuzu isteyin — verileriniz duruyor.','🔐 Security update: codes are now stronger. Ask for your new code before {d} — all your data is kept.'],
legacyAsk:['اطلب الكود الجديد','Yeni kodu iste','Ask for the new code'],
waNew:['مرحباً، أريد كود التفعيل الجديد لبرنامج مِحوَر','Merhaba, Eksen programı için yeni aktivasyon kodunu istiyorum','Hello, I need the new activation code for Axis'],
pinWait:['محاولات خاطئة كثيرة. حاول بعد {s} ثانية.','Çok fazla yanlış deneme. {s} saniye sonra tekrar deneyin.','Too many wrong tries. Try again in {s} seconds.'],
keyT:['مفتاح المدير (لإصدار الأكواد)','Yönetici anahtarı (kod üretmek için)','Admin key (to issue codes)'],
keyOn:['مفعّل على هذا الجهاز ✓','Bu cihazda etkin ✓','Active on this device ✓'],
keyOff:['مفتاح المدير غير موجود على هذا الجهاز، لذلك لا يمكن إصدار أكواد. استورد ملف المفتاح من مجلد private.','Yönetici anahtarı bu cihazda yok, kod üretilemez. private klasöründeki anahtar dosyasını yükleyin.','The admin key isn’t on this device, so codes can’t be issued. Import the key file from the private folder.'],
keyImp:['استيراد ملف المفتاح','Anahtar dosyasını yükle','Import key file'],
keyOk:['تم تفعيل مفتاح المدير ✓','Yönetici anahtarı etkin ✓','Admin key activated ✓'],keyBad:['ملف المفتاح غير صالح لهذا البرنامج','Anahtar dosyası bu program için geçersiz','This key file isn’t valid for this app'],
cLife:['مدى الحياة','Ömür boyu','Lifetime'],cOld:['كود قديم','Eski kod','Old code'],cReissue:['أصدر الكود الجديد','Yeni kodu üret','Issue the new code'],cSendL:['أرسل كود مدى الحياة','Ömür boyu kodu gönder','Send lifetime code'],
mAct:['اضغط على الرابط لتفعيل البرنامج مباشرة:','Programı hemen etkinleştirmek için bağlantıya dokunun:','Tap the link to activate the app right away:'],
mOr:['أو افتح البرنامج واكتب الاسم والكود:','Ya da programı açıp adı ve kodu yazın:','Or open the app and type the name and code:'],
bkHint:['كل تعديل يُحفظ تلقائياً على هذا الجهاز. للأمان الكامل نزّل نسخة احتياطية كل أسبوع واحفظها خارج الهاتف (مثلاً أرسلها لنفسك)، وأرجعها عند تغيير الهاتف.','Her değişiklik bu cihaza otomatik kaydedilir. Tam güvenlik için her hafta yedek indirip telefon dışında saklayın; telefon değişince geri yükleyin.','Every change is saved on this device automatically. For full safety download a backup weekly, keep it off the phone, and restore it on a new phone.'],
cNeedName:['اكتب اسم العميل','Müşteri adını yazın','Enter the customer name'],
cMove:['انقل إلى شركة أخرى','Başka şirkete taşı','Move to another company'],cMoved:['نُقل إلى','Taşındı:','Moved to'],
lRotAsk:['سيتوقف الرابط القديم عن العمل، وعليك إرسال الرابط الجديد لصاحب الشركة. متابعة؟','Eski bağlantı çalışmayı bırakır; yenisini şirket sahibine göndermeniz gerekir. Devam edilsin mi?','The old link will stop working and you’ll need to send the new one to the owner. Continue?'],
lRot:['رابط جديد','Yeni bağlantı','New link'],lRotDone:['تغيّر الرابط ✓ أرسل الرابط الجديد لصاحب الشركة، والقديم لم يعد يعمل.','Bağlantı değişti ✓ Yenisini şirket sahibine gönderin; eskisi artık çalışmaz.','Link changed ✓ Send the new one to the owner; the old one no longer works.']
});
const tx=a=>Array.isArray(a)?(a[LI()]||a[0]):String(a??'');
const LOC=()=>({ar:'ar-u-nu-latn',tr:'tr-TR',en:'en-GB'})[LG];
const CO={sb:['شوا بروس','Shawabros','Shawabros'],on:['أون نومارا','On Numara','On Numara'],sg:['شوا غروب','Shawa Grup','Shawa Grup']};
const OFF={sb:'SHAWABROS',on:'ON NUMARA',sg:'SHAWA GRUP'};
const COK=Object.keys(CO);
const DEFCOS=[{k:'c1',ar:'شركتي',la:'My company',off:'',c:'#22a83a'}];
const cosList=()=>arr((S.cfg||{}).cos).length?S.cfg.cos:DEFCOS;
function syncCos(){const L=cosList();for(const k in CO)delete CO[k];for(const k in OFF)delete OFF[k];COK.length=0;
L.forEach(x=>{CO[x.k]=[x.ar||x.la||'?',x.la||x.ar||'?',x.la||x.ar||'?'];OFF[x.k]=x.off||x.la||x.ar||'';COK.push(x.k)});
const st=document.getElementById('costyle');if(st)st.textContent=':root{'+L.map(x=>'--'+x.k+':'+(/^#[0-9a-f]{6}$/i.test(x.c)?x.c:'#888')).join(';')+'}';
if(CUR&&!CO[CUR]){CUR=null;view='pick'}}
const TYC={call:'#2f6fed',order:'#d98a00',mail:'#8b5cf6',paper:'#e5383b',pay:'#1f9d55',fix:'#f06418',other:'#7a7f87'};
const REPK=['','d','wd','wk','days','w','w2','mdays','dates','m'];
const WDN=[['الأحد','Pazar','Sun'],['الاثنين','Pazartesi','Mon'],['الثلاثاء','Salı','Tue'],['الأربعاء','Çarşamba','Wed'],['الخميس','Perşembe','Thu'],['الجمعة','Cuma','Fri'],['السبت','Cumartesi','Sat']],WO=[1,2,3,4,5,6,0];
const MATS=['PET','PETMET','PE','PE Opak','OPP','CPP','MatOPP','MatCPP','MatPE','Metalize OPP','Alu'];
const MICS=[12,20,22,25,28,30,35];for(let m=40;m<=150;m+=5)MICS.push(m);
const TERMS=[0,15,30,45,60,75,90];
const CURS={USD:'$',EUR:'€',TRY:'₺'};
const DEFADDR=[];
const CITIES=['Gaziantep','İstanbul','Adana','Ankara','İzmir','Bursa','Konya','Kayseri','Hatay','Mersin'];
const BRANDS={
mihwar:{n:['مِحوَر','Eksen','Axis'],s:['كل أعمال شركاتك حول محور واحد','Tüm şirket işleriniz tek eksende','All your companies’ work on one axis'],c:'#19c3a6',p:'<circle cx="12" cy="12" r="3.4" fill="#0b0d0f"/><g stroke="#0b0d0f" stroke-width="2.2" stroke-linecap="round"><path d="M12 8.6V5M12 15.4V19M8.6 12H5M15.4 12H19"/></g><g fill="#0b0d0f"><circle cx="12" cy="3.6" r="2.1"/><circle cx="12" cy="20.4" r="2.1"/><circle cx="3.6" cy="12" r="2.1"/><circle cx="20.4" cy="12" r="2.1"/></g>'},
masar:{n:['مَسار','Mesar','Masar'],s:['متابعة وطلبيات المصانع','Fabrika takip ve sipariş','Factory follow-up & orders'],c:'#39d353',p:'<path d="M6 19c0-4 4-4 6-7s0-6 6-7" fill="none" stroke="#0b0d0f" stroke-width="2.6" stroke-linecap="round"/><circle cx="6" cy="19" r="2.4" fill="#0b0d0f"/><circle cx="18" cy="5" r="2.4" fill="#0b0d0f"/>'},
dafa:{n:['دَفّة','Dümen','Helm'],s:['قيادة العمل اليومي','Günlük işin dümeni','Steering the daily work'],c:'#f2b233',p:'<circle cx="12" cy="12" r="5" fill="none" stroke="#0b0d0f" stroke-width="2.4"/><path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" stroke="#0b0d0f" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="12" r="1.8" fill="#0b0d0f"/>'},
bawsala:{n:['بوصلة','Pusula','Compass'],s:['اتجاه واضح لكل طلبية','Her sipariş için yön','A clear heading for every order'],c:'#5aa9ff',p:'<circle cx="12" cy="12" r="8" fill="none" stroke="#0b0d0f" stroke-width="2.2"/><path d="m15.5 8.5-2.3 4.7-4.7 2.3 2.3-4.7z" fill="#0b0d0f"/>'},
injaz:{n:['إنجاز','Başarı','Injaz'],s:['من الطلب حتى الاستلام','Siparişten teslime','From order to delivery'],c:'#ff7a45',p:'<path d="M4 18h4v-5H4zM10 18h4V9h-4zM16 18h4V5h-4z" fill="#0b0d0f"/><path d="m4 9 5-4 4 3 6-5" fill="none" stroke="#0b0d0f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'}};
const SD={sent:['#2f6fed','us'],signed:['#1f9d55','mf'],dsent:['#8b5cf6','us'],dok:['#0e9f9a','mf'],plates:['#d98a00','mf'],mat:['#c2410c','mf'],matok:['#a16207','mf'],printed:['#db2777','mf'],lam12:['#7c3aed','mf'],lam123:['#6d28d9','mf'],lamskip:['#64748b','us'],slit:['#0891b2','mf'],shipping:['#ea580c','mf'],shipped:['#2563eb','mf'],dist:['#4f46e5','mf'],recv:['#15803d','us']};
const IC={shop:'<path d="M4 9v11h16V9M3 9l2-5h14l2 5M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M9 20v-5h6v5"/>',share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.700 10.500 6.600-4M8.700 13.500l6.600 4"/>',bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',scale:'<path d="M12 4v16M6 20h12M5 7h14M7 7l-3.5 7h7zM17 7l-3.5 7h7z"/>',bell:'<path d="M6 9a6 6 0 1 1 12 0c0 6 3 8 3 8H3s3-2 3-8M10 20a2 2 0 0 0 4 0"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',home:'<path d="m3 11 9-8 9 8M5 9.5V20h5v-6h4v6h5V9.5"/>',call:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',order:'<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',paper:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',pay:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',fix:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-2.5z"/>',other:'<circle cx="12" cy="12" r="7"/>',today:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',next:'<path d="M4 6h16M4 12h10M4 18h7"/>',docs:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',sup:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 21a6 6 0 0 0-4-5.6"/>',log:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 3"/>',check:'<path d="m5 12 5 5 9-10"/>',snz:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',wa:'<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/>',plus:'<path d="M12 5v14M5 12h14"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',truck:'<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',back:'<path d="M5 12h14M13 6l6 6-6 6"/>',set:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',send:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>'};
const ic=(k,s)=>`<svg class="i" viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||''}</svg>`;
const NAV=[['today','today'],['next','next'],['orders','truck'],['docs','docs'],['sup','sup'],['log','log'],['set','set']];
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const z=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());
const today=()=>ymd(new Date());
const addD=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return ymd(d)};
const diff=(a,b)=>Math.round((new Date(a+'T12:00')-new Date(b+'T12:00'))/864e5);
const uid=()=>Math.random().toString(36).slice(2,10);
const day=(s,o)=>s?new Date(s+'T12:00').toLocaleDateString(LOC(),o||{weekday:'long',day:'numeric',month:'long'}):'';
const sday=s=>day(s,{day:'numeric',month:'short'});
const fday=s=>day(s,{day:'numeric',month:'short',year:'numeric'});
const tel=p=>String(p||'').replace(/[^\d+]/g,'');
const wa=p=>{let d=String(p||'').replace(/\D/g,'');if(d.startsWith('00'))d=d.slice(2);else if(d.startsWith('0'))d='90'+d.slice(1);else if(d.length===10)d='90'+d;return d};
const arr=x=>Array.isArray(x)?x:[];
const num=v=>{const n=parseFloat(String(v??'').replace(',','.'));return isFinite(n)?n:0};
const fmt=(n,d)=>Number(n||0).toLocaleString(LG==='ar'?'en-US':LOC(),{maximumFractionDigits:d??2});
const money=(n,c)=>(CURS[c]||'')+fmt(n);
const coName=c=>CO[c]?tx(CO[c]):t('noCo');
const cosOf=x=>{const a=arr(x.cos).filter(c=>CO[c]);if(a.length)return a;return CO[x.co]?[x.co]:[]};
const coC=a=>a.length===1?`var(--${a[0]})`:a.length?'var(--ink)':'var(--none)';
const coPills=a=>a.length?a.map(c=>`<span class="pill" style="--cc:var(--${c})">${esc(coName(c))}</span>`).join(''):`<span class="pill" style="--cc:var(--red)">⚠ ${esc(t('noCo'))}</span>`;
const toast=m=>{const el=$('#toast');el.textContent=m;el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),2600)};
const dow=s=>new Date(s+'T12:00').getDay();
const wdn=i=>tx(WDN[i]);
let CUR=null,AT=null;try{localStorage.removeItem('mt-co');const a=JSON.parse(sessionStorage.getItem('mh-at')||'null');if(a&&/^[a-z0-9]{0,16}$/i.test(a.c)&&/^[a-z]{1,8}$/.test(a.v)){AT=a;CUR=a.c||null}}catch(e){}
function keepAt(){try{sessionStorage.setItem('mh-at',JSON.stringify({c:CUR||'',v:view,o:curO||'',y:Math.round(scrollY),...(view==='oedit'&&draft?{d:draft}:{})}))}catch(e){}}
const OPEN={};let WX=null;
let S={items:[],sup:[],log:[],orders:[],docs:[],diib:[],rc:[],sl:[],inv:[],ihr:[],pay:[],op:[],stm:[],res:[],rck:{},kdv:{},acc:{},cfg:{}},view=CUR?'today':'pick',fco=CUR||'sb',ofl='act',q='',sel=null,ref=null,openDone=null,form=null,stk='local',curO=null,draft=null,ASSETS=null,MCP=null;
const KEYOK=k=>typeof k==='string'&&/^[a-z0-9]{1,16}$/i.test(k);
const HEXC=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),oneOf=(v,L,d)=>L.includes(v)?v:d;
const okTxt=v=>typeof v==='string'?v:typeof v==='number'&&isFinite(v)?String(v):'',okVal=v=>typeof v==='number'&&isFinite(v)?v:okTxt(v);
const okId=v=>typeof v==='string'&&v?v.replace(/[^\w.-]/g,'_').slice(0,64):typeof v==='number'?String(v):uid();
const okDate=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&!isNaN(new Date(v+'T12:00'))?v:'';
const okCo=v=>KEYOK(v)?v:'',each=(s,o,f)=>s.split(' ').forEach(k=>{if(k&&own(o,k))o[k]=f(o[k])});
const ibL=v=>arr(v).filter(i=>/^TR\d{24}$/.test(i)).slice(0,40),ibIn=s=>(s.toUpperCase().replace(/[^A-Z0-9]/g,'').match(/TR\d{24}/g)||[]).slice(0,40);
const recs=(L,txt,dates)=>arr(L).filter(isObj).map(o=>{o.id=okId(o.id);each(txt,o,okTxt);each(dates||'',o,okDate);return o});
const mapOf=(m,ok)=>{const r={};if(isObj(m))for(const k of Object.keys(m))if(KEYOK(k)&&typeof m[k]==='string'&&(!ok||ok.test(m[k])))r[k]=m[k];return r};
function norm(d){d=JSON.parse(JSON.stringify(isObj(d)?d:{}));const o={cfg:isObj(d.cfg)?d.cfg:{}},c=o.cfg;
o.items=recs(d.items,'t who ph tm rep ty note','due doneAt').map(i=>{const a=arr(i.cos).filter(KEYOK);i.cos=a.length?a:KEYOK(i.co)?[i.co]:[];if(!i.due)i.due=today();
if(i.tm&&!/^\d\d:\d\d$/.test(i.tm))i.tm='';if(i.rep)i.rep=oneOf(i.rep,REPK,'');if(i.ty&&!own(TYC,i.ty))i.ty='other';
each('rd md',i,v=>arr(v).map(Number).filter(n=>n>=0&&n<=31));each('dl',i,v=>arr(v).filter(okDate));return i});
o.sup=recs(d.sup,'n what co ph mail note').map(s=>{each('co',s,okCo);return s});
o.log=arr(d.log).filter(isObj).map(l=>{l.d=okDate(l.d)||'2000-01-01';each('tm t ty r who note',l,okTxt);each('due',l,okDate);each('acc',l,okTxt);l.cos=Array.isArray(l.cos)?l.cos.filter(KEYOK):KEYOK(l.co)?[l.co]:[];return l});
o.diib=recs(d.diib,'no note co cur','start ext end').map(x=>{each('co',x,okCo);each('cur',x,v=>oneOf(v,Object.keys(CURS),'USD'));each('total',x,okVal);
x.ex=arr(x.ex).filter(isObj).map(e=>{e.id=okId(e.id);e.d=okDate(e.d);e.note=okTxt(e.note);e.amt=num(e.amt);return e});return x});
o.mails=recs(d.mails,'co from sub body lang st img qAt','at sentAt').map(m=>{each('co from',m,okCo);each('oid',m,v=>v?okId(v):'');each('to cc',m,v=>arr(v).filter(e=>typeof e==='string'));
m.st=oneOf(m.st,['draft','queue','sent'],'draft');if(m.lang)m.lang=oneOf(m.lang,LGS,'tr');return m});
const pos=v=>Math.max(0,typeof v==='number'?(isFinite(v)?v:0):num(v)),tmOk=v=>/^\d\d:\d\d$/.test(v||'')?v:'00:00';
const fileOk=(f,n)=>{f=isObj(f)?f:{};const id=FID.test(f.id)?f.id:'';return{id,n:id?okTxt(f.n).slice(-120)||n:'',s:id?pos(f.s):0}};
for(const k of['rc','sl'])o[k]=recs(d[k],'item src no rno note').map(r=>({id:r.id,co:okCo(r.co),item:r.item||'?',qty:pos(r.qty),unit:own(UNITS,r.unit)?r.unit:'pcs',kg:pos(r.kg),price:pos(r.price),basis:oneOf(r.basis,['kg','unit','total'],'total'),cur:oneOf(r.cur,Object.keys(CURS),'TRY'),src:r.src||'',inv:!!r.inv,no:r.no||'',rno:r.rno||'',irs:!!r.irs,ino:okTxt(r.ino),file:fileOk(r.file,'irsaliye.pdf'),d:okDate(r.d)||today(),tm:tmOk(r.tm),note:r.note||''}));
o.inv=recs(d.inv,'no party desc').map(i=>{return{id:i.id,co:okCo(i.co),ty:own(INVT,i.ty)?i.ty:'masraf',no:i.no||'',party:i.party||'?',desc:i.desc||'',d:okDate(i.d)||today(),tm:tmOk(i.tm),amt:pos(i.amt),rate:oneOf(+i.rate,[20,10,1,0],20),tax:pos(i.tax),kg:kg3(pos(i.kg)),pv:/^\d{10}$/.test(i.pv)?i.pv:'',...(k=>({cur:k?i.cur:'TRY',kr:k,fa:k?pos(i.fa):0}))(['USD','EUR'].includes(i.cur)&&pos(i.kr)<1e4?pos(i.kr):0),ur:pos(i.ur)<1e4?pos(i.ur):0,rj:okDate(i.rj)||'',ro:okDate(i.rj)?arr(i.ro).filter(isObj).slice(0,60).map(e=>({r:okId(e.r),kg:kg3(pos(e.kg))})):[],file:fileOk(i.file,'fatura.pdf')}});
o.docs=recs(d.docs,'t co who note','from exp').map(x=>{const n=x.t||'?';return{id:x.id,t:n,co:okCo(x.co),k:own(DOCK,x.k)?x.k:docK(n),from:x.from||'',exp:x.inf===true?'':x.exp||'',inf:x.inf===true||!x.exp,who:x.who||'',note:x.note||'',file:fileOk(x.file,'belge.pdf')}});
o.pay=recs(d.pay,'party no bank note').map(p=>({id:p.id,co:okCo(p.co),dir:p.dir==='in'?'in':'out',how:oneOf(p.how,['bank','acc'],'cash'),per:!!p.per,party:p.party||'?',d:okDate(p.d)||today(),tm:tmOk(p.tm),cur:oneOf(p.cur,Object.keys(CURS),'TRY'),amt:pos(p.amt),ur:pos(p.ur)<1e4?pos(p.ur):0,no:p.no||'',bank:p.bank||'',note:p.note||'',oid:p.oid?okId(p.oid):'',pib:/^TR\d{24}$/.test(p.pib)?p.pib:'',file:fileOk(p.file,'dekont.pdf')}));
const prt=v=>Math.min(2,Math.max(-1,+v||0));
o.op=recs(d.op,'t no note').map(p=>({id:p.id,co:okCo(p.co),oid:p.oid?okId(p.oid):'',t:p.t||'?',no:p.no||'',note:p.note||'',d:okDate(p.d)||today(),tm:tmOk(p.tm),file:fileOk(p.file,'siparis.pdf'),sf:fileOk(p.sf,'siparis.pdf'),
mk:arr(p.mk).filter(m=>isObj(m)&&['st','sg','tx','wh'].includes(m.k)).slice(0,200).map(m=>({k:m.k,p:Math.min(999,Math.max(0,m.p|0)),x:prt(m.x),y:prt(m.y),w:prt(m.w),h:prt(m.h),i:m.i?okId(m.i):'',t:okTxt(m.t).slice(0,2000),c:HEXC(m.c)}))}));
o.stm=recs(d.stm,'n').map(s=>({id:s.id,co:okCo(s.co),k:s.k==='sg'?'sg':'st',n:s.n||'',file:fileOk(s.file,'kase.png')}));
o.res=recs(d.res,'t no note st rs').map(r=>({id:r.id,co:okCo(r.co),k:own(RKD,r.k)?r.k:'tb',st:okId(r.st||'dvd'),how:r.how==='p'?'p':'e',t:r.t||'?',no:r.no||'',d:okDate(r.d)||today(),due:okDate(r.due),amt:pos(r.amt),note:r.note||'',done:okDate(r.done),rs:r.rs||'',file:fileOk(r.file,'tebligat.pdf')}));
o.rck={};if(isObj(d.rck))for(const k of Object.keys(d.rck))if(/^[a-z0-9]{1,16}@[a-z0-9]{1,16}$/i.test(k)&&+d.rck[k]>0&&+d.rck[k]<864e13)o.rck[k]=+d.rck[k];
if(own(c,'rsx'))c.rsx=arr(c.rsx).filter(s=>isObj(s)&&KEYOK(s.k)&&!own(RSV,s.k)&&/^https:\/\/[^\s"'<>\\]{3,300}$/.test(s.u)).slice(0,30).map(s=>({k:s.k,n:okTxt(s.n).slice(0,80)||'?',u:s.u}));
if(own(c,'rev')){const v={};if(isObj(c.rev))for(const k of Object.keys(c.rev))if(KEYOK(k)&&REV_D.includes(+c.rev[k]))v[k]=+c.rev[k];c.rev=v}
o.ihr=recs(d.ihr,'no party item note').map(x=>({id:x.id,co:okCo(x.co),no:x.no||'?',party:x.party||'',item:x.item||'',note:x.note||'',d:okDate(x.d)||today(),kg:pos(x.kg),ap:okDate(x.ap),ext:!!x.ext,n15:!!x.n15,iv:x.iv?okId(x.iv):'',out:recs(x.out,'no').map(e=>({id:e.id,d:okDate(e.d)||today(),kg:pos(e.kg),no:e.no||'',iv:e.iv?okId(e.iv):''}))}));
o.kdv={};if(isObj(d.kdv))for(const k of Object.keys(d.kdv)){const x=d.kdv[k];if(KEYOK(k)&&isObj(x)&&isFinite(x.v))o.kdv[k]={v:+x.v,d:okDate(x.d)||today()}}
o.acc={};if(isObj(d.acc))for(const k of Object.keys(d.acc))if(/^[a-z0-9]{1,16}@\d{4}-\d\d$/i.test(k)&&+d.acc[k]>0&&+d.acc[k]<864e13)o.acc[k]=+d.acc[k];
const v2=x=>isObj(x)&&x.v===2,ko=arr(d.oldOrders).concat(arr(d.orders).filter(x=>!v2(x)));if(ko.length)o.oldOrders=ko;
o.orders=recs(arr(d.orders).filter(v2),'name no mf to len pc pp colors qty price cartonKg coreIn coreOut term addr notes img wt rw agreed','dd agreedAt paidAt invDate created').map(x=>{x.buyer=okCo(x.buyer);
x.pt=oneOf(x.pt,['flexo','roto'],'flexo');x.look=oneOf(x.look,['printed','clear','none'],'printed');x.qunit=oneOf(x.qunit,['kg','pcs'],'kg');x.cur=oneOf(x.cur,Object.keys(CURS),'USD');x.df=oneOf(x.df,['roll','bag','gran','carton'],'roll');x.inv=oneOf(x.inv,['kdv','ihr'],'kdv');
x.widths=arr(x.widths).filter(isObj).map(w=>({w:okVal(w.w),n:okVal(w.n)}));if(!x.widths.length)x.widths=[{w:'',n:1}];
x.layers=arr(x.layers).filter(isObj).map(l=>({m:okTxt(l.m),t:okVal(l.t)}));if(!x.layers.length)x.layers=[{m:'',t:''}];
const sd={};if(isObj(x.sd))for(const k of Object.keys(x.sd))if(own(SD,k)&&x.sd[k])sd[k]=okDate(x.sd[k])||x.created||today();x.sd=sd;return x});
if(own(c,'mib'))c.mib=ibL(c.mib);
if(own(c,'cos'))c.cos=arr(c.cos).filter(x=>isObj(x)&&KEYOK(x.k)).map(x=>{each('ar la off ph vkn',x,okTxt);each('ib',x,ibL);return{...x,c:HEXC(x.c)}});
const allCo=(arr(c.cos).length?c.cos:DEFCOS).map(x=>x.k);o.items.forEach(i=>{if(!i.cos.length)i.cos=allCo.slice()});
const ids=new Set(o.items.map(i=>i.id));
o.items=o.items.flatMap(i=>[...new Set(i.cos)].map((k,n)=>{if(!n)return{...i,cos:[k]};let id=i.id.slice(0,40)+'-'+k;while(ids.has(id))id+='-2';ids.add(id);return{...JSON.parse(JSON.stringify(i)),id,cos:[k]}}));
each('addrs',c,v=>arr(v).filter(isObj).map(a=>({...a,n:okTxt(a.n),a:okTxt(a.a)})));each('senders sign',c,v=>mapOf(v));each('live',c,v=>mapOf(v,/^[A-Za-z0-9_-]{4,100}$/));
each('rcpt',c,v=>arr(v).filter(e=>typeof e==='string'));each('cc',c,okTxt);each('wait',c,v=>num(v)||3);each('lastBk',c,v=>+v||0);
each('customers',c,v=>recs(v,'n ph tIss tCode sCode lCode fp').map(x=>{each('co',x,okCo);each('tEnd subEnd subStart subM added',x,n=>+n||0);each('pays',x,p=>arr(p).filter(isObj).map(y=>({...y,amt:num(y.amt),cur:oneOf(y.cur,Object.keys(CURS),'USD')})));return x}));
if(own(c,'pin')&&typeof c.pin!=='string')delete c.pin;if(own(c,'brand')&&!own(BRANDS,c.brand))delete c.brand;
if(own(c,'license')){if(isObj(c.license))each('n c iss st',c.license,okTxt);else delete c.license}
if(own(c,'city')){if(isObj(c.city)&&isFinite(c.city.lat)&&isFinite(c.city.lon))each('n ctry',c.city,okTxt);else delete c.city}
return o}const safeImg=u=>/^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(u||'')?u:'';
const cfg=()=>S.cfg||(S.cfg={});
const brand=()=>BRANDS[own(BRANDS,cfg().brand)?cfg().brand:'mihwar'];
const STX={ok:'stOk',saving:'stSaving',local:'stLocal',err:'stErr',full:'stFull',slow:'stSlow'};
const status=k=>{stk=k;const s=t(STX[k]||'stLocal');const a=$('#side .st');if(a)a.textContent=s;$('#mst').textContent=s};
const contact=ph=>{const p=tel(ph);return p?`<a class="btn tl" href="tel:${esc(p)}">${ic('call',16)} ${t('call')}</a><a class="btn wa" href="https://wa.me/${esc(wa(ph))}" target="_blank" rel="noopener">${ic('wa',16)} ${t('whatsapp')}</a>`:''};
const mdOk=(it,d)=>{const x=new Date(d+'T12:00'),n=x.getDate(),last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate(),m=arr(it.md).map(Number);return m.includes(n)||(n===last&&m.some(v=>v>last))};
const okDay=(it,d)=>it.rep==='wd'?dow(d)!==0:it.rep==='wk'?dow(d)%6!==0:it.rep==='days'?arr(it.rd).map(Number).includes(dow(d)):it.rep==='mdays'?mdOk(it,d):it.rep==='dates'?arr(it.dl).includes(d):true;
const repTxt=it=>it.rep==='mdays'?t('everyMonthDay')+' '+arr(it.md).map(Number).sort((a,b)=>a-b).join('، '):it.rep==='dates'?t('datesP')+' '+arr(it.dl).filter(d=>d>=today()).sort().slice(0,4).map(sday).join('، '):it.rep==='days'?WO.filter(i=>arr(it.rd).map(Number).includes(i)).map(wdn).join('، '):it.rep==='w2'?t('rep_w2')+' · '+wdn(dow(it.due)):t('rep_'+it.rep);
function nextDue(it){let d=it.due;const tt=today();
if(it.rep==='dates'){const n=arr(it.dl).filter(x=>x>tt&&x>it.due).sort();return n[0]||null}
if(it.rep==='mdays'){if(!arr(it.md).length)return null;let g=0;do{d=addD(d,1);while(!mdOk(it,d)&&g++<400)d=addD(d,1)}while(d<=tt&&g<400);return d}
do{if(it.rep==='d')d=addD(d,1);
else if(it.rep==='wd'||it.rep==='wk'||it.rep==='days'){if(it.rep==='days'&&!arr(it.rd).length)break;d=addD(d,1);let g=0;while(!okDay(it,d)&&g++<8)d=addD(d,1)}
else if(it.rep==='w')d=addD(d,7);else if(it.rep==='w2')d=addD(d,14);
else if(it.rep==='m'){const x=new Date(d+'T12:00'),dd=x.getDate();x.setDate(1);x.setMonth(x.getMonth()+1);x.setDate(Math.min(dd,new Date(x.getFullYear(),x.getMonth()+1,0).getDate()));d=ymd(x)}
else break}while(d<=tt);return d}
const MOD={},PEND={};
const IDB=(()=>{let dbp=null;
const open=()=>dbp||(dbp=new Promise((res,rej)=>{try{const r=indexedDB.open('mihwar',1);
r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('kv'))d.createObjectStore('kv');if(!d.objectStoreNames.contains('snaps'))d.createObjectStore('snaps')};
r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{d.close();dbp=null};res(d)};
r.onerror=()=>{dbp=null;rej(r.error)};r.onblocked=()=>{dbp=null;rej(new Error('blocked'))}}catch(e){dbp=null;rej(e)}}));
const run=(st,mode,fn)=>open().then(d=>new Promise((res,rej)=>{let q;const x=d.transaction(st,mode);
x.oncomplete=()=>res(q&&'result'in q?q.result:undefined);x.onerror=()=>rej(x.error);x.onabort=()=>rej(x.error||new Error('abort'));
try{q=fn(x.objectStore(st))}catch(e){try{x.abort()}catch(_){}rej(e)}}));
return Object.freeze({
keys:()=>run('kv','readonly',s=>s.getAllKeys()),get:k=>run('kv','readonly',s=>s.get(k)),set:(k,v)=>run('kv','readwrite',s=>s.put(v,k)),del:k=>run('kv','readwrite',s=>s.delete(k)),
snapPut:(k,v)=>run('snaps','readwrite',s=>s.put(v,k)),snapGet:k=>run('snaps','readonly',s=>s.get(k)),
snapKeys:()=>run('snaps','readonly',s=>s.getAllKeys()),snapDel:k=>run('snaps','readwrite',s=>s.delete(k))})})();
let REV=0,SNAP_REV=0,saveT=null,lsOn=true,SAVE_ERR=false;
function persistNow(){clearTimeout(saveT);saveT=null;let json;try{json=JSON.stringify(S)}catch(e){saveFail(e);return Promise.resolve(false)}
const ts=Date.now();let lsOk=false;
if(lsOn){try{localStorage.setItem('mh-board',json);localStorage.setItem('mh-ts',String(ts));lsOk=true}catch(e){lsOn=false}}
return IDB.set('board',{ts,v:APP_VERSION,data:json}).then(()=>{saveOk();return true},e=>{if(lsOk){saveOk();return true}saveFail(e);return false})}
function saveOk(){if(SAVE_ERR){SAVE_ERR=false;$('#serr').hidden=true}status('ok')}
const serrTxt=()=>{$('#serrT').textContent=t('saveErrT');$('#serr button').textContent='💾 '+t('bkOut')};
function saveFail(e){console.error('save failed',e);SAVE_ERR=true;status('err');serrTxt();$('#serr').hidden=false}
function save(){REV++;status('saving');clearTimeout(saveT);saveT=setTimeout(persistNow,200);try{if(MOD.adm)MOD.adm.push()}catch(e){}}
const flushNow=()=>{if(saveT)persistNow()};
addEventListener('pagehide',flushNow);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushNow()});
async function snapList(){try{return(await IDB.snapKeys()).map(Number).sort((a,b)=>b-a)}catch(e){return[]}}
async function loadBoard(){let best=null;
try{const r=await IDB.get('board');if(r&&typeof r.data==='string')best={ts:+r.ts||0,json:r.data,src:'idb'}}catch(e){console.warn('IndexedDB',e)}
try{const j=localStorage.getItem('mh-board');if(j){const ts=+(localStorage.getItem('mh-ts')||0);if(!best||ts>best.ts)best={ts,json:j,src:'ls'}}}catch(e){}
if(best){try{S=norm(JSON.parse(best.json));if(best.src!=='idb')persistNow();return}catch(e){console.error('saved data damaged',e);IDB.set('damaged-'+Date.now(),best.json).catch(()=>{})}}
for(const k of await snapList()){try{const s=await IDB.snapGet(k);S=norm(JSON.parse(s.data));persistNow();setTimeout(()=>toast(t('snapAuto')),1500);return}catch(e){}}}
async function autoSnap(force){if(!force&&SNAP_REV===REV)return false;let json;try{json=JSON.stringify(S)}catch(e){return false}
const at=Date.now(),rev=REV;try{await IDB.snapPut(at,{at,v:APP_VERSION,n:json.length,data:json});SNAP_REV=rev;await pruneSnaps();return true}catch(e){console.warn('copy failed',e);return false}}
async function pruneSnaps(){const ks=await snapList(),keep=new Set(ks.slice(0,12)),days=new Set();
for(const k of ks){const d=ymd(new Date(k));if(!days.has(d)&&days.size<14){days.add(d);keep.add(k)}}
for(const k of ks)if(!keep.has(k))try{await IDB.snapDel(k)}catch(e){}}
async function fillSnaps(){if(!$('#snapl'))return;const ks=await snapList(),el=$('#snapl');if(!el)return;
el.innerHTML=ks.length?ks.slice(0,15).map(k=>`<div><span dir="auto">${esc(new Date(k).toLocaleString(LOC(),{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}))}</span><button type="button" data-snap="${k}">${t('snapRestore')}</button></div>`).join(''):`<p class="sub" style="margin:0">${t('snapNone')}</p>`}
async function snapRestore(k){if(!(await askConfirm(t('snapAskT'),t('snapAsk'),t('snapRestore'))))return;let s=null;try{s=await IDB.snapGet(+k)}catch(e){}
if(!s||!s.data){toast(t('bkBad'));return}let d;try{d=JSON.parse(s.data)}catch(e){toast(t('bkBad'));return}
await autoSnap(true);const keep=cfg().license,cur=LIC.get();S=norm(d);if(cur.ok&&keep)S.cfg.license=keep;REV++;await persistNow();syncCos();await runGate();render();toast(t('snapDone'))}
const WIPE='1.5.0',verN=v=>String(v||'').split('-')[0].split('.').reduce((s,n)=>s*1000+(+n||0),0);
async function savedVer(){try{const r=await IDB.get('board');return r&&r.v||''}catch(e){return''}}
async function testWipe(v){if(!v||verN(v)>=verN(WIPE)||!isAdmin()||!hasData())return;if(!(await autoSnap(true)))return;const tt=today();
S.items=S.items.filter(i=>i.rep).map(i=>{const n=diff(tt,i.due),wk=i.rep==='w'?7:i.rep==='w2'?14:0;if(n>0)i.due=(wk?n%wk===0:i.rep!=='m'&&okDay(i,tt))?tt:nextDue(i)||i.due;delete i.doneAt;return i});
for(const k of['log','orders','docs','diib','mails','sup','rc','sl','inv','ihr'])S[k]=[];delete S.oldOrders;S.kdv={};S.acc={};REV++;await persistNow();setTimeout(()=>toast(t('wiped')),1800)}
let PERSIST=null;
async function askPersist(){try{if(navigator.storage&&navigator.storage.persisted){PERSIST=await navigator.storage.persisted();if(!PERSIST&&navigator.storage.persist)PERSIST=await navigator.storage.persist()}}catch(e){}}
const bkDays=()=>{const l=+cfg().lastBk||0;return l?Math.floor((Date.now()-l)/864e5):null};
function bkNag(){if(view!=='today'||S.items.length+S.orders.length<5)return'';const d=bkDays();if(d!==null&&d<7)return'';
return`<div class="tbar bknag"><span>💾 ${d===null?t('bkNever'):t('bkRemind').replace('{n}',d)}</span><button data-bknow>${t('bkOut')}</button></div>`}
const logAdd=(txt,cos,ty,r,x)=>{const d=new Date();S.log.unshift({d:today(),tm:z(d.getHours())+':'+z(d.getMinutes()),t:txt,cos:arr(cos),ty:ty||'other',r:r||'',...(x||{})});S.log=S.log.slice(0,1500)};
const LAM=o=>{const n=arr(o.layers).filter(l=>l.m||l.t).length;return n<=1?['lamskip']:n===2?['lam12']:['lam12','lam123']};
const STG=o=>['sent','signed','dsent','dok','plates','mat','matok','printed',...LAM(o),'slit','shipping','shipped','dist','recv'];
const sdone=(o,k)=>!!(o.sd||{})[k];
const sLabel=(o,k)=>k==='plates'?t(o.pt==='roto'?'st_plates_r':'st_plates_f'):t('st_'+k);
const oNext=o=>STG(o).find(k=>!sdone(o,k))||null;
const oCur=o=>{const s=STG(o).filter(k=>sdone(o,k));return s[s.length-1]||null};
const oPct=o=>{const s=STG(o);return Math.round(s.filter(k=>sdone(o,k)).length/s.length*100)};
const lastDate=o=>Object.values(o.sd||{}).sort().pop()||o.created||today();
const oDue=o=>o.urgent?(num(o.agreed)>0?addD(o.agreedAt||o.created||today(),num(o.agreed)):null):(o.dd||null);
const payDue=o=>sdone(o,'recv')?addD(o.sd.recv,num(o.term)):null;
const ihrDl=o=>o.invDate?ihrEnd(o.invDate,3):null;
const totW=o=>arr(o.widths).reduce((s,w)=>s+num(w.w)*Math.max(1,num(w.n)||1),0);
const struct=o=>arr(o.layers).filter(l=>l.m||l.t).map(l=>(l.m||'?')+(l.t?' '+l.t+'µ':'')).join(' + ');
const plTot=o=>num(o.pc)*num(o.pp);
const amt=o=>{const q=num(o.rw)||num(o.qty),sub=q*num(o.price),pl=plTot(o),vat=o.inv==='kdv'?(sub+pl)*.2:0;return{q,sub,pl,vat,tot:sub+pl+vat,est:!num(o.rw)}};
const isDone=o=>sdone(o,'recv')&&(o.paidAt||num(o.term)===-1)&&(o.inv!=='ihr'||o.ihrDone);
const oState=o=>!sdone(o,'recv')?'act':o.paidAt&&(o.inv!=='ihr'||o.ihrDone)?'done':'pay';
function oAlerts(o){const A=[],tt=today(),W=num(cfg().wait)||3;
if(!sdone(o,'recv')){const S2=STG(o);
S2.forEach((k,i)=>{if(SD[k][1]==='us'&&k!=='recv'&&k!=='lamskip'&&!sdone(o,k)&&S2.slice(i+1).some(x=>sdone(o,x)))A.push({c:'var(--red)',m:t('gap')+': '+sLabel(o,k)+' — '+t('gapHint'),k})});
const n=oNext(o);
if(n==='lamskip')A.push({c:'var(--amber)',m:t('skipConfirm'),k:n});
else if(n&&SD[n][1]==='us'&&!A.some(a=>a.k===n))A.push({c:'var(--amber)',m:t('yourTurn')+': '+sLabel(o,n),k:n});
else if(n&&!A.some(a=>a.k===n)){const w=diff(tt,lastDate(o)),lim=n==='mat'||n==='matok'?W*2:W;
A.push(w>=lim&&oCur(o)?{c:'var(--amber)',m:t('waiting')+': '+sLabel(o,n)+' — '+t('since')+' '+w+' '+t('days')+'، '+t('followMf')+' '+(o.mf||t('theMf')),k:n}:{c:'var(--on)',m:t('nextStage')+': '+sLabel(o,n),k:n})}
if(o.urgent&&!num(o.agreed))A.push({c:'var(--amber)',m:t('needAgreed')});
const du=oDue(o);if(du){const d=diff(du,tt);if(d<0)A.unshift({c:'var(--red)',m:t('dLate')+' '+(-d)+' '+t('days')});else if(d===0)A.push({c:'var(--amber)',m:t('dToday')});else if(d<=3)A.push({c:'var(--amber)',m:t('dSoon')+' '+d+' '+t('days')})}}
else{if(!o.paidAt){if(!num(o.rw))A.push({c:'var(--amber)',m:t('needRw')});const pd=payDue(o),d=diff(pd,tt),a=amt(o);
const ms=money(a.tot,o.cur);if(d<0)A.unshift({c:'var(--red)',m:t('payLate')+' '+(-d)+' '+t('days')+' — '+ms});else if(d===0)A.unshift({c:'var(--red)',m:t('payToday')+' — '+ms});else if(d<=7)A.push({c:'var(--amber)',m:d+' '+t('days')+' '+t('payIn')+' — '+ms+' ('+sday(pd)+')'});else A.push({c:'var(--on)',m:d+' '+t('days')+' '+t('payIn')+' ('+sday(pd)+')'})}}
if(o.inv==='ihr'&&!o.ihrDone){const dl=ihrDl(o);if(!dl){if(sdone(o,'recv'))A.push({c:'var(--amber)',m:t('ihrNeed')})}else{const d=diff(dl,tt);if(d<0)A.unshift({c:'var(--red)',m:t('ihrLate')+' '+(-d)+' '+t('days')});else A.push({c:d<=30?(d<=10?'var(--red)':'var(--amber)'):'var(--on)',m:t('ihrLeft')+' '+d+' '+t('days')+' ('+fday(dl)+')'})}}
return A}
const urgentAlerts=o=>oAlerts(o).filter(a=>a.c!=='var(--on)');
const segBar=o=>`<div class="seg">${STG(o).map(k=>`<i title="${esc(sLabel(o,k))}" style="${sdone(o,k)?'background:'+SD[k][0]:''}"></i>`).join('')}</div>`;
const oBadge=o=>{const c=oCur(o);return c?`<span class="badge solid" style="--bc:${SD[c][0]}">${esc(sLabel(o,c))}</span>`:`<span class="badge" style="--bc:var(--none)">${esc(t('st_new'))}</span>`};
const setStage=(o,k,on)=>{o.sd=o.sd||{};if(on){o.sd[k]=today();logAdd(sLabel(o,k)+' — '+(o.name||''),[o.buyer],'order',o.mf||'')}else delete o.sd[k]};
const UNITS={roll:['رول','Rulo','rolls'],bag:['كيس','Torba','bags'],carton:['كرتونة','Koli','cartons'],pal:['طبلية','Palet','pallets'],pcs:['قطعة','Adet','pcs'],ton:['طن','Ton','tons'],m:['متر','Metre','metres']};
const INVT={masraf:{s:1,n:['مصروف','Masraf','Expense']},tma:{s:1,n:['شراء بضاعة تجارية','Ticari mal alışı','Trade goods purchase']},hym:{s:1,n:['شراء مواد خام أو نصف مصنّعة','Hammadde / yarı mamül alışı','Raw / semi-finished purchase']},ais:{s:-1,r:1,n:['إعادة بضاعة إلى المورّد','Alıştan iade','Return to the supplier']},tms:{s:-1,n:['بيع بضاعة تجارية','Ticari mal satışı','Trade goods sale']},ms:{s:-1,n:['بيع منتج مصنّع','Mamül satışı','Finished goods sale']},sis:{s:1,r:1,n:['إعادة بضاعة من الزبون','Satıştan iade','Return from the customer']}};
const tySide=k=>INVT[k].r?-INVT[k].s:INVT[k].s,invSide=i=>tySide(i.ty),invRet=i=>!!INVT[i.ty].r;
const FID=/^[a-f0-9]{32}$/;
const kg3=n=>Math.round(n*1000)/1000,kgT=n=>ltr(fmt(n,3))+' '+t('kg');
const ihrEnd=(d,n)=>ymd(new Date(+d.slice(0,4),+d.slice(5,7)+n,0,12));
function ihrSt(x){const e1=ihrEnd(x.d,3),end=x.ext?ihrEnd(x.d,6):e1,out=kg3(x.out.reduce((s,e)=>s+e.kg,0)),left=Math.max(0,kg3(x.kg-out)),n=diff(end,today()),last=addD(e1,15),q=diff(last,today());
const s=left<=0?'ok':x.ext?(n<0?'over':'ext'):n>=0?'go':x.ap?'wait':q>=0?'ask':'lost';
return{s,e1,end,out,left,last,n:s==='ask'?q:n,warn:['ask','lost','over'].includes(s)||(s==='ext'&&n<=15),
txt:t({ok:'iOk',over:'iOver',ext:'iExt',go:'iGo',wait:'iWait',ask:'iAsk',lost:'iLost'}[s]).replace('{n}',s==='ask'?q:n).replace('{d}',fday(s==='over'?end:last))}}
const rjIds=()=>new Set(S.inv.filter(i=>i.rj).map(i=>i.id));
const ihrIn=co=>{const J=rjIds();return S.ihr.filter(x=>x.co===co&&!J.has(x.iv))},ihrWarn=co=>ihrIn(co).filter(x=>ihrSt(x).warn).sort(ihrBy);
const ihrBy=(a,b)=>{const p=ihrSt(a),q=ihrSt(b),c=p.s==='ok',d=q.s==='ok';return c!==d?(c?1:-1):c?b.d.localeCompare(a.d):p.end.localeCompare(q.end)};
const ihrMot=s=>s==='ok'?'lock':s==='ask'||s==='lost'||s==='over'?'hour':s==='wait'?'paper':'exp';
const ihrL=()=>[t('xNoT'),t('invDate'),t('iSel'),t('iItem'),t('iKg'),t('iOut'),t('iLeft'),t('iEnd'),t('iEnd2'),t('fNote')];
const ihrV=x=>{const s=ihrSt(x);return[x.no,day(x.d,longD),x.party,x.item,kgT(x.kg),kgT(s.out),kgT(s.left),day(s.e1,longD),x.ext?fday(addD(s.e1,1))+(LG==='ar'?' ← ':' → ')+fday(s.end):'',x.note]};
const ihrSub=x=>[x.party,x.item,fday(x.d)].filter(Boolean).join(' · ');
const ihrPc=x=>x.kg>0?Math.min(100,Math.round(ihrSt(x).out/x.kg*100)):0;
const ihrCard=(co,home)=>{const W=ihrWarn(co);if(!W.length)return'';return`<button class="fx-r" data-fin="go"${home?` data-co="${co}"`:''} data-k="ihr">${mot('hour',46)}<span><b>${esc(t('iWarn').replace('{n}',W.length))}</b><small>${home?esc(coName(co))+' · ':''}${esc(W[0].no)} · ${esc(ihrSt(W[0]).txt)}</small></span></button>`};
function ihrRemind(){const J=rjIds(),A=S.ihr.filter(x=>CO[x.co]&&!J.has(x.iv)),ask=[],end=[];let ch=false;A.forEach(x=>{const s=ihrSt(x),nm=x.no+' ('+coName(x.co)+') ';if(s.s==='ask')ask.push(nm+t('iDay').replace('{n}',s.n));
else if(s.s==='ext'&&s.n<=15&&(s.n<=10||!x.n15)){if(!x.n15){x.n15=true;ch=true}end.push(nm+t('iDay').replace('{n}',s.n))}});
if(ch)save();const L=[];if(ask.length)L.push(t('iN1').replace('{l}',ask.join('، ')));if(end.length)L.push(t('iN2').replace('{l}',end.join('، ')));return L}
const tyL=k=>INVT[k].n[1]+(LG==='tr'?'':' — '+tx(INVT[k].n)),invSign=i=>INVT[i.ty].s,r2=n=>Math.round((n+Number.EPSILON)*100)/100;
const ltr=s=>'\u2066'+s+'\u2069',sgnd=n=>ltr((n<0?'−':n>0?'+':'')+fmt(Math.abs(n))),balT=n=>ltr((n<0?'−':'')+money(Math.abs(n),'TRY'));
const newF=(a,b)=>(b.d+b.tm).localeCompare(a.d+a.tm);
const mnT=(n,c)=>n<0?ltr('−'+money(-n,c)):money(n,c),usT=(n,u)=>u>0&&n?' '+ltr('('+(n<0?'−':'')+money(r2(Math.abs(n)/u),'USD')+')'):'',liT=(n,u)=>u>0&&n?ltr(mnT(r2(n),'TRY')+usT(n,u)):mnT(r2(n),'TRY'),amtT=i=>liT((invRet(i)?-1:1)*(i.amt+i.tax),i.ur);
const usSum=L=>{let s=0;for(const i of L){if(!i.ur)return'';s+=(invRet(i)?-1:1)*(i.amt+i.tax)/i.ur}return usT(s,1)};
const KU=window.KUR,usdOn=d=>{const r=KU&&KU.on('USD',d);return r&&!r.old?r.v:0};
async function loadKur(){if(!KU)return;const W=S.inv.concat(S.pay.filter(payO)),need=W.reduce((m,i)=>!i.ur&&(!m||i.d<m)?i.d:m,''),ch=await KU.load(need);let n=0;W.forEach(i=>{if(!i.ur){const v=usdOn(i.d);if(v){i.ur=v;n++}}});if(n)save();if((ch||n)&&!shut()&&['pick','today','invs','sup','byr','pays'].includes(view))render()}
const payO=p=>p.how==='bank'&&!p.per&&p.cur==='TRY';
const payA=p=>payO(p)?liT(p.amt,p.ur):money(p.amt,p.cur),payS=p=>ltr((p.dir==='in'?'+':'−')+payA(p));
const payT=p=>t(p.dir==='in'?'pI':'pO')+' '+t(p.how==='cash'?'pCash':p.how==='bank'?'pBank':p.dir==='in'?'pAccI':'pAccO'),payM=p=>p.how==='acc'?'pper':(p.how==='cash'?'c':'b')+p.dir,paySub=p=>[payT(p),p.per?t('pPer'):'',sday(p.d)].filter(Boolean).join(' · ');
const payL=()=>[t('fType'),t('pWho'),t('pAmt'),t('fDate'),t('pNo'),t('pBk'),t('order'),t('fNote'),t('xFile'),t('xUr')];
const payV=p=>[payT(p)+(p.per?' · '+t('pPer'):''),p.party,payA(p),day(p.d,longD),p.no,p.bank,p.oid?(S.orders.find(o=>o.id===p.oid)||{name:''}).name:'',p.note,p.file.id?p.file.n:'',payO(p)&&p.ur?ltr('1 $ = '+fmt(p.ur,4)+' ₺'):''];
const paySum=(L,dir)=>{const P=L.filter(p=>p.dir===dir),T=P.filter(p=>p.cur==='TRY'),m={};P.forEach(p=>{m[p.cur]=(m[p.cur]||0)+p.amt});
return Object.keys(m).map(c=>money(r2(m[c]),c)+(c==='TRY'&&T.every(p=>payO(p)&&p.ur)?usT(T.reduce((s,p)=>s+p.amt/p.ur,0),1):'')).join(' + ')};
const payTot=L=>[['out','pOt'],['in','pIt']].map(([d,k])=>[t(k),paySum(L,d)]).filter(q=>q[1]).map(q=>q[0]+' '+ltr(q[1])).join(' · ');
const payDueL=co=>S.orders.filter(o=>o.buyer===co&&sdone(o,'recv')&&!o.paidAt).sort((a,b)=>payDue(a).localeCompare(payDue(b)));
const payDueT=o=>{const n=diff(payDue(o),today());return n<0?t('payLate')+' '+-n+' '+t('days'):n?n+' '+t('days')+' '+t('payIn'):t('payToday')};
function paySide(co){const K={'1':new Set(),'-1':new Set()},add=(s,L,f)=>L.forEach(x=>{if(x.co===co)K[typeof s==='number'?s:s(x)].add(cKey(f(x)))});add(invSide,S.inv,i=>i.party);add(1,S.rc,r=>r.src);add(-1,S.sl,r=>r.src);add(1,S.ihr,x=>x.party);add(1,S.sup,x=>x.n);
return p=>{const k=cKey(p.party),s=p.dir==='in'?-1:1;return!K[s].has(k)&&K[-s].has(k)?-s:s}}
const DOCK={vl:['لوحة الضريبة','Vergi levhası','Tax plate'],ts:['السجل التجاري','Ticaret sicil gazetesi','Trade registry'],im:['توقيع المفوّضين','İmza sirküleri','Signature circular'],fa:['شهادة نشاط','Faaliyet belgesi','Activity certificate'],ka:['تقرير الطاقة الإنتاجية','Kapasite raporu','Capacity report'],tv:['شهادة التشجيع','Teşvik belgesi','Incentive certificate'],di:['إذن المعالجة الداخلية','DİİB','Inward processing permit'],ru:['رخصة','İşyeri açma ruhsatı','Licence'],si:['تأمين','Sigorta poliçesi','Insurance'],se:['شهادة جودة','ISO sertifikası','Quality certificate'],mr:['علامة تجارية','Marka tescil belgesi','Trademark'],ki:['هوية أو جواز','Kimlik / pasaport','Identity card'],so:['عقد','Sözleşme','Contract'],ve:['وكالة','Vekaletname','Power of attorney'],ot:['ورقة أخرى','Diğer evrak','Other paper']};
const DOCR=[['vl',/vergi lev|لوحه الضريب|الضريبي|tax plate/],['ts',/sicil|السجل|registry/],['im',/imza|توقيع|signature/],['ka',/kapasite|الطاقه|طاقه|capacity/],['fa',/faaliyet|نشاط|activity/],['tv',/tesvik|تشجيع|incentive/],['di',/di+b\b|dahilde|المعالجه|inward/],['si',/sigorta|police|kasko|تامين|insurance/],['se',/iso|sertifika|brc|gmp|helal|haccp|جوده|حلال|certificate/],['mr',/marka|patent|علامه|ماركه|trademark/],['ki',/kimlik|pasaport|ehliyet|هويه|جواز|identity|passport/],['ve',/vekalet|وكاله|attorney/],['so',/sozlesme|kira|kontrat|عقد|contract/],['ru',/ruhsat|izin|muayene|رخصه|ترخيص|licen/]];
const docK=n=>{const f=cKey(n).replace(/[أإآ]/g,'ا').replace(/ة/g,'ه');return(DOCR.find(r=>r[1].test(f))||['ot'])[0]},docM=d=>'d_'+(own(DOCK,d.k)?d.k:'ot');
function docSt(d){if(d.from&&d.from>today())return{n:null,c:'var(--none)',x:t('dSoon')+' '+fday(d.from)};if(!d.exp)return{n:null,c:'var(--green)',inf:1,x:'∞ '+t('dInf')};const n=docLeft(d);return{n,c:docC(n),x:docT(n)}}
const docsOf=co=>S.docs.filter(d=>d.co===co).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9')||a.t.localeCompare(b.t)),docWarn=d=>!!d.exp&&docLeft(d)<=30;
const docL=()=>[t('dKind'),t('dFrom'),t('docExp'),t('docWho'),t('fNote'),t('xFile')],docV=d=>[tx(DOCK[d.k]),d.from?day(d.from,longD):'',d.exp?day(d.exp,longD):'∞ '+t('dInf'),d.who,d.note,d.file.id?d.file.n:''];
const rcTot=r=>r2(num(r.price)*(r.basis==='kg'?num(r.kg):r.basis==='unit'?num(r.qty):1));
const invIn=(co,from)=>S.inv.filter(i=>i.co===co&&!i.rj&&(!from||i.d>=from));
function kdvBal(co,k){k=k||S.kdv[co]||{v:0,d:''};let i=0,u=0;invIn(co,k.d).forEach(x=>{if(invSign(x)>0)i+=x.tax;else u+=x.tax});return{o:k.v,d:k.d,i:r2(i),u:r2(u),v:r2(k.v+i-u)}}
function kdvMoves(co){const k=S.kdv[co]||{v:0,d:''},m={};let v=k.v;invIn(co,k.d).sort((a,b)=>newF(b,a)).forEach(x=>{v+=invSign(x)*x.tax;m[x.id]=r2(v)});return m}
function kdvMon(co,ym){const k=S.kdv[co]||{v:0,d:''};let i=0,u=0,v=k.v;invIn(co,k.d).forEach(x=>{const m=x.d.slice(0,ym.length),up=invSign(x)>0;if(m<=ym)v+=up?x.tax:-x.tax;if(m===ym){if(up)i+=x.tax;else u+=x.tax}});return{i:r2(i),u:r2(u),e:ym<k.d.slice(0,ym.length)?null:r2(v)}}
let MON='',MOP='';const MONV=['rcv','invs','kdv','ihr','sup','byr','pays'];
const monN=ym=>LG==='ar'?'شهر '+(+ym.slice(5)):new Date(ym+'-15T12:00').toLocaleDateString(LOC(),{month:'long'}),monY=ym=>LG==='ar'?ymName(ym):ym.slice(0,4);
const months=L=>[...new Set(L.map(x=>String(x.d||'').slice(0,7)).filter(m=>/^\d{4}-\d\d$/.test(m)).concat(today().slice(0,7),MON.length===7?MON:[]))].sort().reverse();
const perName=p=>p.length===4?t('xYear')+' '+p:ymName(p);
const finMonths=co=>months(S.rc.concat(S.sl,S.inv,S.ihr,S.pay).filter(x=>x.co===co).concat([...Array(new Date().getMonth()+1)].map((_,i)=>({d:today().slice(0,5)+z(i+1)}))));
function monBar(L){const Y=[...new Set(L.map(m=>m.slice(0,4)))],yr=MON.length===4,mo=MON.length===7,b=(m,l,s)=>`<button data-mon="${m}" aria-pressed="${MON===m}">${esc(l)}${s?`<small>${esc(s)}</small>`:''}</button>`,op=(k,on,l,s)=>`<button data-mop="${k}" aria-pressed="${on}" aria-expanded="${MOP===k}">${esc(l)}<small>${esc(s)} <i>▾</i></small></button>`;
return`<div class="mon" role="group" aria-label="${t('xPer')}"><div class="mn">${b('',t('all'))}${Y.length>1?op('y',yr,t('xYear'),yr?MON:Y[0]):b(Y[0],t('xYear'),Y[0])}${op('m',mo,mo?monN(MON):t('xMonth'),mo?monY(MON):t('xMon'))}</div>${Y.length>1?`<div class="ml"${MOP==='y'?'':' hidden'}>${Y.map(y=>b(y,y)).join('')}</div>`:''}<div class="ml"${MOP==='m'?'':' hidden'}>${L.map(m=>b(m,monN(m),monY(m))).join('')}</div></div>`}
const inMon=x=>!MON||String(x.d||'').startsWith(MON);
function setMon(m){MON=/^\d{4}(-\d\d)?$/.test(m)?m:'';MOP='';render()}
const accKey=(co,ym)=>co+'@'+ym,ymName=ym=>new Date(ym+'-15T12:00').toLocaleDateString(LOC(),{month:'long',year:'numeric'});
function accSt(co){const b=new Date(),m=new Date(b.getFullYear(),b.getMonth()-1,15),ym=ymd(m).slice(0,7),done=S.acc[accKey(co,ym)]||0;return{ym,day:b.getDate(),done,on:!done&&b.getDate()<=10}}
function accTxt(co){const a=accSt(co),n=new Date();if(a.done)return t('xAccOk')+' · '+new Date(a.done).toLocaleString(LOC(),{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
return a.on?t('xAccOn').replace('{d}',a.day):t('xAccNo')+' '+new Date(n.getFullYear(),n.getMonth()+1,1).toLocaleDateString(LOC(),{day:'numeric',month:'long'})}
const rcvL=sl=>[t('count'),t('xKg'),t('xPrice'),t('total'),t('xKgP'),t(sl?'cByr':'xSrc'),t('xInv'),t('xRno'),t(sl?'cOut':'xArr'),t('fNote')],longD={weekday:'long',day:'numeric',month:'long',year:'numeric'};
function rcvV(r){const T=rcTot(r);return[r.qty?fmt(r.qty,3)+' '+tx(UNITS[r.unit]):'',r.kg?fmt(r.kg,3)+' '+t('kg'):'',r.price?ltr((CURS[r.cur]||'')+fmt(r.price,4))+' / '+(r.basis==='kg'?t('kg'):r.basis==='unit'?tx(UNITS[r.unit]):t('xAll')):'',T?money(T,r.cur):'',T&&r.kg&&r.basis!=='kg'?money(T/r.kg,r.cur):'',r.src,(r.inv?t('xWith'):t('xNo'))+(r.no?' · '+r.no:''),r.rno,day(r.d,longD)+' · '+ltr(r.tm),r.note]}
const rcvSub=r=>[r.qty?fmt(r.qty,3)+' '+tx(UNITS[r.unit]):'',r.kg?fmt(r.kg,3)+' '+t('kg'):'',r.src,sday(r.d)].filter(Boolean).join(' · ');
const invL=()=>[t('fType'),t('xNoT'),t('invDate'),t('xDesc'),t('xKg'),t('xKgP'),t('xAmt'),'KDV',t('total'),t('xFile'),t('xRj'),t('xOrg'),t('xUr')];
const invV=i=>[tyL(i.ty),i.no,day(i.d,longD),i.desc,i.kg?kgT(i.kg):'',i.kg?liT(i.amt/i.kg,i.ur):'',liT(i.amt,i.ur),i.rate+'% · '+sgnd(invSign(i)*i.tax),liT(i.amt+i.tax,i.ur),i.file.id?i.file.n:'',i.rj?day(i.rj,longD):'',i.fa?ltr(money(i.fa,i.cur)+' · 1 '+CURS[i.cur]+' = '+fmt(i.kr,4)+' ₺'):'',i.ur?ltr('1 $ = '+fmt(i.ur,4)+' ₺'):''];
const invSub=i=>[INVT[i.ty].n[1],sday(i.d),i.kg?kgT(i.kg):''].filter(Boolean).join(' · ');
const pdfName=i=>(String(i.no||'').normalize('NFC').replace(/[^\p{L}\p{N}_.-]+/gu,'_').replace(/^[._]+|_+$/g,'').slice(0,90)||'fatura')+'.pdf';
const fileNm=x=>pdfName({no:'op'in x?x.t+' - '+coName(x.co):'due'in x?tx(RKD[x.k].n)+' '+(x.no||x.t):'dir'in x?t('pDek')+' '+(x.no||x.party+' '+x.d):'inf'in x?x.t+' - '+coName(x.co):'ino'in x?x.ino||'irsaliye':x.no});
const cKey=n=>String(n||'').normalize('NFD').replace(/\p{M}/gu,'').replace(/[ıI]/g,'i').toLowerCase().replace(/\s+/g,' ').trim();
function trade(co,s){const G=new Map(),N=new Map(),V=new Map(),add=(n,e)=>{const k=cKey(n);if(!G.has(k))G.set(k,{k,r:[]});e.p=String(n||'').trim();G.get(k).r.push(e)},hit=(n,no)=>no?N.get(cKey(n)+'|'+cKey(no)):null;
S.inv.filter(i=>i.co===co&&invSide(i)===s).forEach(i=>{const e={g:'i',o:i,d:i.d,tm:i.tm,w:[]};add(i.party,e);if(i.rj)return;V.set(i.id,e);if(i.no)N.set(cKey(i.party)+'|'+cKey(i.no),e)});
(s>0?S.rc:S.sl).filter(r=>r.co===co).forEach(r=>{const h=r.inv&&hit(r.src,r.no);if(h)h.w.push(r);else add(r.src,{g:r.inv?'u':'n',o:r,d:r.d,tm:r.tm})});
if(s>0)ihrIn(co).forEach(x=>{const h=(x.iv&&V.get(x.iv))||hit(x.party,x.no);if(h)h.h=(h.h||0)+x.kg;else add(x.party,{g:'h',o:x,d:x.d,tm:''})});
const sd=paySide(co);S.pay.forEach(p=>{if(p.co===co&&sd(p)===s)add(p.party,{g:'p',o:p,d:p.d,tm:p.tm})});
return[...G.values()].map(g=>{g.r.sort(newF);g.n=g.r[0].p||'—';return g})}
const kgE=e=>e.g==='i'?e.o.kg||e.w.reduce((s,r)=>s+r.kg,0)||e.h||0:e.o.kg||0;
function trSum(R0){const s={i:0,r:0,n:0,u:0,h:0,j:0,kg:0},m={TRY:0},T=(n,k)=>n?t(k).replace('{n}',n):'',P=R0.filter(e=>e.g==='p').map(e=>e.o),R=R0.filter(e=>e.g!=='p');s.p=P.length;s.pt=payTot(P);R.forEach(e=>{if(e.o.rj){s.j++;return}const b=e.g==='i'&&invRet(e.o),q=b?-1:1;s[b?'r':e.g]++;s.kg+=q*kgE(e);if(e.g==='i')m.TRY+=q*(e.o.amt+e.o.tax);else if(e.g==='n')m[e.o.cur]=(m[e.o.cur]||0)+rcTot(e.o)});
s.kg=kg3(s.kg);s.w=s.kg?s.kg<0?ltr('−'+fmt(-s.kg,3))+' '+t('kg'):kgT(s.kg):'';s.v=m.TRY;const us=R.some(e=>e.g==='n'&&e.o.cur==='TRY'&&rcTot(e.o))?'':usSum(R.filter(e=>e.g==='i'&&!e.o.rj).map(e=>e.o));s.a=Object.keys(m).filter(c=>r2(m[c])).map(c=>mnT(r2(m[c]),c)+(c==='TRY'?us:'')).join(' + ')||s.w;
s.x=[T(s.i,'cI'),T(s.r,'cR'),T(s.j,'cJ'),T(s.n,'cN'),T(s.u,'cU'),s.h?t('ihr')+': '+s.h:'',s.w,s.pt].filter(Boolean).join(' · ');return s}
const rnoT=r=>r.rno?t('xRnoN').replace('{n}',r.rno):'';
const goodsT=r=>[r.item,r.qty?fmt(r.qty,3)+' '+tx(UNITS[r.unit]):'',r.kg?fmt(r.kg,3)+' '+t('kg'):''].filter(Boolean).join(' · ');
const invCo=e=>[INVT[e.o.ty].n[1],fday(e.d),e.h?t('ihr'):'',!e.w.some(r=>r.kg)&&kgE(e)?kgT(kgE(e)):'',...e.w.map(goodsT)].filter(Boolean).join(' · ');
const irsT=(r,sl)=>r.irs?t(sl?'xIrsS':'xIrsB')+(r.ino?' · '+r.ino:''):'';
const irsW=(L,sl,ready)=>L.filter(r=>r.irs).map(r=>({z:irsT(r,sl),...(r.file.id?{f:{i:r.file.id,c:ready?ready(r.file):0,n:pdfName({no:r.ino||'irsaliye'})}}:{})}));
const opV=p=>({...p,file:p.sf.id?p.sf:p.file,op:1});
const filed=()=>S.inv.concat(S.rc,S.sl,S.pay,S.docs,S.op.map(opV),S.res).filter(x=>x.file&&x.file.id);
const kept=()=>filed().concat(S.op.filter(p=>p.sf.id).map(p=>({...p,id:p.id+'~0',op:1})),S.stm).filter(x=>x.file&&x.file.id);
const REV_D=[1,2,3,7,15,30],RSV={dvd:{n:'Dijital Vergi Dairesi',u:'https://dijital.gib.gov.tr/',e:3,m:'r_dvd',w:['المالية: تبليغات e-Tebligat وغرامات وديون الضريبة','Maliye: e-Tebligat, cezalar ve vergi borçları','Finance: e-Tebligat, fines and tax debts']},
uets:{n:'UETS e-Tebligat (PTT)',u:'https://www.etebligat.gov.tr/',e:3,m:'r_tb',w:['تبليغات المحاكم والبلديات وباقي الدوائر','Mahkeme, belediye ve diğer kurumların tebligatları','Notices of courts, municipalities and other offices']},
uyap:{n:'UYAP Vatandaş',u:'https://vatandas.uyap.gov.tr/',e:7,m:'r_da',w:['الدعاوى وملفات التنفيذ (icra)','Dava ve icra dosyaları','Lawsuits and enforcement files']},
sgk:{n:'SGK İşveren',u:'https://uyg.sgk.gov.tr/IsverenSistemi',e:7,m:'r_sgk',w:['التأمينات: ديون وغرامات العمال','İşveren: prim borcu ve cezalar','Social security: debts and fines']},
edev:{n:'e-Devlet',u:'https://www.turkiye.gov.tr/',e:7,m:'r_dev',w:['كل الدوائر بمكان واحد: مخالفات سير، ديون، دعاوى','Bütün kurumlar: trafik cezası, borç, dava','All offices in one place: traffic fines, debts, lawsuits']},
tic:{n:'Ticaret Bakanlığı',u:'https://www.ticaret.gov.tr/',e:15,m:'r_gum',w:['الجمارك والتصدير: غرامات وقرارات','Gümrük ve ihracat: cezalar ve kararlar','Customs and export: fines and decisions']},
mer:{n:'MERSİS',u:'https://mersis.ticaret.gov.tr/',e:30,m:'r_mer',w:['السجل التجاري: معلومات الشركة وتعديلاتها','Ticaret sicili: şirket bilgileri ve değişiklikler','Trade registry: data of the company and its changes']}};
const RKD={ce:{n:['مخالفة / غرامة','Ceza','Fine'],m:'r_ce',d:15},od:{n:['أمر دفع','Ödeme emri','Payment order'],m:'r_od',d:15},da:{n:['دعوى','Dava','Lawsuit'],m:'r_da',d:14},ic:{n:['تنفيذ (icra)','İcra takibi','Enforcement'],m:'r_ic',d:7},tb:{n:['تبليغ','Tebligat','Notice'],m:'r_tb',d:15},bo:{n:['دين','Borç','Debt'],m:'r_bo',d:0}};
const rsSites=()=>Object.keys(RSV).map(k=>({k,...RSV[k],w:tx(RSV[k].w)})).concat(arr(cfg().rsx).map(s=>({...s,w:'',e:7,m:'res',x:1}))).map(s=>({...s,e:(cfg().rev||{})[s.k]||s.e}));
const rsName=k=>(RSV[k]||arr(cfg().rsx).find(s=>s.k===k)||{n:'—'}).n;
const rkAt=(co,k)=>+S.rck[co+'@'+k]||0,rkDue=(co,s)=>{const a=rkAt(co,s.k);return!a||diff(today(),ymd(new Date(a)))>=s.e};
const rkT=a=>{const d=new Date(a),k=ymd(d);return(k===today()?t('today'):k===addD(today(),-1)?t('yest'):sday(k))+' '+z(d.getHours())+':'+z(d.getMinutes())};
const resOpen=co=>S.res.filter(x=>x.co===co&&!x.done).sort((a,b)=>(a.due||'9').localeCompare(b.due||'9')||b.d.localeCompare(a.d));
function resSt(x){if(x.done)return{n:null,c:'var(--green)',x:'✓ '+t('rsDn')+' '+fday(x.done)};if(!x.due)return{n:null,c:'var(--amber)',x:t('rsNoD')};const n=diff(x.due,today());return{n,c:n<=3?'var(--red)':n<=10?'var(--amber)':'var(--green)',x:n<0?t('rsLt').replace('{n}',-n):n?t('rsLe').replace('{n}',n):t('rsL0')}}
const resLine=co=>{const O=resOpen(co),D=rsSites().filter(s=>rkDue(co,s)).length;return O.length?{c:'red',n:O.length,x:t('rsOpN').replace('{n}',O.length)+' · '+resSt(O[0]).x}:D?{c:'amber',n:0,x:t('rsChk').replace('{n}',D)}:{c:'green',n:0,x:t('rsAll')}};
const resCard=(co,home)=>{const l=resLine(co);return`<button class="fx-r"${l.c==='amber'?'':` style="--amber:var(--${l.c})"`} data-fin="go"${home?` data-co="${co}"`:''} data-k="res">${mot(l.n?resOpen(co).length?RKD[resOpen(co)[0].k].m:'res':'res',46)}<span><b>${home?esc(coName(co))+' · ':''}${t('res')}</b><small class="${l.n?'fx-d':''}">${esc(l.x)}</small></span></button>`};
function resRemind(){return COK.flatMap(c=>resOpen(c).filter(x=>{const n=resSt(x).n;return n===null||n<=10}).map(x=>'⚠ '+coName(c)+': '+tx(RKD[x.k].n)+' — '+x.t+' · '+resSt(x).x)).concat(rsDueT())}
function rsDueT(){const G=new Map();for(const c of COK){const D=rsSites().filter(s=>rkDue(c,s));if(!D.length)continue;const x=D.length>2?t('rsChk').replace('{n}',D.length):t('rsRem')+' '+D.map(s=>s.n).join('، ');G.set(x,(G.get(x)||[]).concat(coName(c)))}return[...G].map(([x,L])=>L.join('، ')+': '+x)}
function resHome(){if(!COK.length)return['',''];const n=COK.reduce((a,c)=>a+resOpen(c).length,0),D=rsSites().filter(s=>COK.some(c=>rkDue(c,s))),G=rsDueT(),all=G.length===1&&COK.every(c=>rsSites().some(s=>rkDue(c,s))),
w=!D.length?[]:all?[G[0].slice(G[0].indexOf(': ')+2)]:G.length>2?[t('rsChk').replace('{n}',D.length)]:G,
h=sec('hr',`<span class="rsh">${mot('res',40)}<span>${t('res')}${n?`<small class="fx-d">${esc(t('rsOpN').replace('{n}',n))}</small>`:''}${w.map(x=>`<small class="rsd">${esc(x)}</small>`).join('')}${n||w.length?'':`<small class="fx-u">${esc(t('rsAll'))}</small>`}</span></span>`,n||D.length||null,COK.map(c=>{const l=resLine(c);return`<button class="fx-mv" data-fin="go" data-co="${c}" data-k="res">${mot('res',36)}<span><b style="color:var(--${c})">${esc(coName(c))}</b><small class="${l.c==='green'?'fx-u':l.n?'fx-d':'rsd'}">${esc(l.x)}</small></span></button>`}).join(''),false,n?'red':D.length?'amb':'');
return n||D.length?[h,'']:['',h]}
const resOwn=(co,ready)=>resOpen(co).concat(S.res.filter(x=>x.co===co&&x.done).sort((a,b)=>b.done.localeCompare(a.done)).slice(0,30)).map(x=>{const s=resSt(x);return{t:x.t,k:tx(RKD[x.k].n)+' · '+rsName(x.st),y:RKD[x.k].m,x:s.x+(x.due&&!x.done?' · '+fday(x.due):''),w:!x.done&&s.c.includes('red')?1:0,e:x.done?1:0,v:[tx(RKD[x.k].n),rsName(x.st),day(x.d,longD),x.due?day(x.due,longD):'',x.no,x.amt?money(x.amt,'TRY'):'',x.note,x.rs,x.file.id?x.file.n:''],...(x.file.id?fOf(x,ready):{})}});
const opsOwn=(co,ready)=>S.op.filter(p=>p.co===co).sort(newF).slice(0,60).map(opV).map(p=>{const o=S.orders.find(o=>o.id===p.oid);return{t:p.t,k:t('op1'),y:p.sf.id?'d_ops':'d_op',x:(p.sf.id?'✓ '+t('opSig'):t('opRaw'))+' · '+fday(p.d),w:0,z:0,v:[t('op1')+(p.no?' · '+p.no:''),day(p.d,longD),'','',[o?o.name:'',p.note].filter(Boolean).join(' · '),p.file.n],...(p.file.id?fOf(p,ready):{})}});
const payF=p=>!!p.file.id&&p.how!=='acc';
const fOf=(x,ready)=>({f:{i:x.file.id,c:ready?ready(x.file):0,n:fileNm(x)}});
function trOwn(co,lim,ready){const A=[1,-1].flatMap(s=>trade(co,s).map(g=>({n:g.n,s,r:g.r}))),sm=R=>{const q=trSum(R);return{c:R.length,a:q.a,x:q.x}},K=new Set(A.flatMap(g=>g.r).sort(newF).slice(0,lim));
return{c:A.map(g=>[trSum(g.r).v,g]).sort((a,b)=>b[0]-a[0]).map(([,g])=>({n:g.n,s:g.s,p:sm(g.r),q:[...new Set(g.r.map(e=>e.d.slice(0,7)))].slice(0,36).concat([...new Set(g.r.map(e=>e.d.slice(0,4)))].slice(0,8)).map(m=>({k:m,...sm(g.r.filter(e=>e.d.startsWith(m)))})),
r:g.r.filter(e=>K.has(e)).map(e=>{const o=e.o;return e.g==='i'?{d:e.d,t:o.no,m:invCo(e),a:amtT(o),...(o.rj?{y:'rej',j:t('cJ1')}:{y:o.ty}),f:o.file.id,w:irsW(e.w,g.s<0,ready)}:e.g==='h'?{d:e.d,t:o.no,m:[t('ihr'),o.item,fday(e.d)].filter(Boolean).join(' · '),a:kgT(o.kg),y:'exp'}:e.g==='p'?{d:e.d,t:payT(o),m:[fday(e.d),o.per?t('pPer'):'',o.note].filter(Boolean).join(' · '),a:payS(o),y:payM(o),w:payF(o)?[{z:t('pFile')+(o.no?' · '+o.no:''),y:'dek',...fOf(o,ready)}]:[]}:{d:e.d,t:rnoT(o)||o.item,m:goodsT(o.rno?o:{...o,item:''})+' · '+fday(e.d),a:rcTot(o)?money(rcTot(o),o.cur):'',y:g.s>0?'rcv':'shop',b:e.g,w:irsW([o],g.s<0,ready)}})}))}}
const FILES={get:id=>FID.test(id)?IDB.get('f:'+id):Promise.resolve(null),put:(id,r)=>IDB.set('f:'+id,r),del:id=>IDB.del('f:'+id)};
async function filesTidy(){try{const used=new Set(kept().map(i=>i.file.id)),L=(await IDB.keys()).filter(k=>typeof k==='string'&&k.startsWith('f:')).map(k=>k.slice(2)).filter(id=>!used.has(id));if(!L.length)return;
const left=new Set(L);for(const k of await snapList()){const s=await IDB.snapGet(k);for(const id of left)if(s&&String(s.data).includes(id))left.delete(id)}
for(const id of left){const r=await FILES.get(id);if(r&&r.at<Date.now()-864e5&&!kept().some(i=>i.file.id===id))await FILES.del(id)}}catch(e){console.warn('files',e)}}
const mot=(k,s)=>window.MOT?window.MOT(k,s):'';
const rdBtn=s=>`<label class="fx-rd">${mot('read',s?40:54)}<span><b>${t('rd')}</b>${s?'':`<small>${t('rdH')}</small>`}</span><input type="file" data-rd multiple accept="application/pdf,.pdf,image/*"></label>`;
function finBox(){const co=CUR,b=kdvBal(co),a=accSt(co),n=L=>L.filter(x=>x.co===co).length,set=S.kdv[co]||n(S.inv);
return`${a.on?`<button class="fx-r" data-fin="go" data-k="acc">${mot('accon',46)}<span><b>${t('acc')} — ${esc(ymName(a.ym))}</b><small>${esc(accTxt(co))}</small></span></button>`:''}${ihrCard(co)}${resCard(co)}${rdBtn(true)}${sec('fb',t('finT'),set?'KDV '+esc(balT(b.v)):null,`
  <button class="fx-k" data-fin="go" data-k="kdv" style="--cc:var(--${co})">${mot('kdv',54)}<span class="sub">${t('kdv')}</span>${set?`<b class="fx-big ${b.v<0?'fx-d':''}">${esc(balT(b.v))}</b><span class="fx-m">${t('xIn')} <b class="fx-u">${esc(sgnd(b.i))}</b> · ${t('xOut')} <b class="fx-d">${esc(sgnd(-b.u))}</b></span>`:`<b>${t('xSetK')}</b>`}</button>
  <div class="fx-2"><button class="kpi" data-fin="go" data-k="rcv">${mot('rcv',44)}<div><b>${n(S.rc)}</b><span>${t('rcv')}</span></div></button><button class="kpi" data-fin="go" data-k="invs">${mot('buy',44)}<div><b>${n(S.inv)}</b><span>${t('invs')}</span></div></button><button class="kpi fx-w" data-fin="go" data-k="ihr">${mot('exp',50)}<div><b>${esc(kgT(kg3(ihrIn(co).reduce((s,x)=>s+ihrSt(x).left,0))))}</b><span>${t('ihr')} — ${t('iLeft')}</span></div></button>${[['sup','fac',1],['byr','shop',-1]].map(([k,p,s])=>`<button class="kpi" data-fin="go" data-k="${k}">${mot(p,44)}<div><b>${trade(co,s).length}</b><span>${t(k)}</span></div></button>`).join('')}<button class="kpi fx-w" data-fin="go" data-k="pays">${mot('pays',50)}<div><b>${n(S.pay)}</b><span>${t('pays')}</span><small>${esc(payMon(co))}</small></div></button></div>`,false)}`}
const payMon=co=>{const m=today().slice(0,7);return payTot(S.pay.filter(p=>p.co===co&&p.d.startsWith(m)))};
function finHome(){const due=COK.filter(c=>accSt(c).on),K=COK.filter(c=>S.kdv[c]||S.inv.some(i=>i.co===c)),M=S.rc.map(r=>[r,'rcv',r.item,rcvSub(r),rcTot(r)?money(rcTot(r),r.cur):'','rcv']).concat(S.inv.map(i=>[i,'invs',i.party,(i.rj?t('cJ1')+' · ':'')+invSub(i),amtT(i),i.rj?'rej':i.ty]),S.pay.map(p=>[p,'pays',p.party,paySub(p),payS(p),payM(p)])).filter(m=>CO[m[0].co]).sort((a,b)=>newF(a[0],b[0])).slice(0,6);
return due.map(c=>`<button class="fx-r" data-fin="go" data-co="${c}" data-k="acc">${mot('accon',46)}<span><b>${t('acc')} — ${esc(ymName(accSt(c).ym))}</b><small>${esc(coName(c))} · ${esc(accTxt(c))}</small></span></button>`).join('')+COK.map(c=>ihrCard(c,true)).join('')+COK.filter(c=>resOpen(c).length).map(c=>resCard(c,true)).join('')+
resHome()[1]+
(K.length?sec('hk',t('kdv'),K.length,K.map(c=>{const b=kdvBal(c);return`<button class="fx-mv" data-fin="go" data-co="${c}" data-k="kdv"><span><b style="color:var(--${c})">${esc(coName(c))}</b><small>${esc(sgnd(b.i))} · ${esc(sgnd(-b.u))}</small></span><b class="${b.v<0?'fx-d':''}">${esc(balT(b.v))}</b></button>`}).join(''),false):'')+
(S.pay.length||COK.some(c=>payDueL(c).length)?sec('hp',t('pays'),COK.reduce((a,c)=>a+counts(c).pay,0)||null,COK.map(c=>{const D=payDueL(c),o=D[0],w=o&&diff(payDue(o),today())<=7;return`<button class="fx-mv" data-fin="go" data-co="${c}" data-k="pays">${mot(w?'late':'pays',36)}<span><b style="color:var(--${c})">${esc(coName(c))}</b><small>${esc(payMon(c)||t('pNone'))}</small>${o?`<small class="${w?'fx-d':''}">${t('payDue')}: ${D.length} · ${esc(payDueT(o))}</small>`:''}</span></button>`}).join(''),false,COK.some(c=>counts(c).pay)?'red':''):'')+
(COK.length?sec('hd',t('dAll'),COK.reduce((a,c)=>a+docsOf(c).length,0)||null,COK.map(c=>{const D=docsOf(c),W=D.filter(docWarn);return`<button class="fx-mv" data-fin="go" data-co="${c}" data-k="docs">${mot(W.length?'late':'docs',36)}<span><b style="color:var(--${c})">${esc(coName(c))}</b><small>${esc(D.length?t('dN').replace('{n}',D.length):t('dZ'))}</small>${W.slice(0,3).map(d=>`<small class="fx-d">${esc(d.t)} · ${esc(docSt(d).x)}</small>`).join('')}</span></button>`}).join(''),false,S.docs.some(d=>CO[d.co]&&docWarn(d))?'red':''):'')+
(M.length?sec('hf',t('xFeed'),M.length,M.map(([o,v,a,b,c,p])=>`<button class="fx-mv" data-fin="go" data-co="${esc(o.co)}" data-k="${v}">${mot(p,36)}<span>${esc(a)}<small>${esc(b)} · ${esc(coName(o.co))}</small></span><b>${esc(c)}</b></button>`).join(''),false):'')}
const open=()=>S.items.filter(i=>!i.done);
const mq=(...a)=>!q||a.join(' ').toLowerCase().includes(q);
const match=i=>(fco==='all'||cosOf(i).includes(fco))&&mq(i.t,i.who,i.note,i.ph);
const byT=(a,b)=>(a.due+(a.tm||'99')).localeCompare(b.due+(b.tm||'99'))||(b.pr?1:0)-(a.pr?1:0);
const docLeft=d=>diff(d.exp,today());
const docC=n=>n<=7?'var(--red)':n<=30?'var(--amber)':'var(--green)';
const docT=n=>n<0?`${t('expired')} ${-n} ${t('days')}`:n===0?t('expToday'):`${t('left')} ${n} ${t('days')}`;
function counts(co){co=co||fco;const tt=today(),o=open().filter(i=>cosOf(i).includes(co));const act=S.orders.filter(x=>x.buyer===co&&oState(x)!=='done');
const rsn=resOpen(co).length;
return{rsn,res:rsn+(rsSites().some(s=>rkDue(co,s))?1:0),acc:accSt(co).on?1:0,ihr:ihrWarn(co).length,late:o.filter(i=>i.due<tt).length,tod:o.filter(i=>i.due===tt).length,ord:act.length,ordWarn:act.filter(x=>urgentAlerts(x).length).length,
pay:S.orders.filter(x=>x.buyer===co&&sdone(x,'recv')&&!x.paidAt&&diff(payDue(x),tt)<=7).length,docs:S.docs.filter(d=>d.co===co&&d.exp&&docLeft(d)<=30).length,diib:arr(S.diib).filter(x=>x.co===co&&diibWarn(x)).length,mails:arr(S.mails).filter(m=>m.co===co&&m.st!=='sent').length,done:S.log.filter(l=>l.d===tt&&l.ty!=='order'&&arr(l.cos).includes(co)).length}}
const alertN=co=>{const n=counts(co);return n.acc+n.ihr+n.res+n.late+n.tod+(n.ordWarn||0)+n.pay+n.docs+n.diib+n.mails};
const diibEnd=x=>[x.end,x.ext].filter(Boolean).sort().pop()||'';const diibEx=x=>arr(x.ex).reduce((s,e)=>s+num(e.amt),0);const diibRem=x=>num(x.total)-diibEx(x);
const diibWarn=x=>diibEnd(x)&&diibRem(x)>0&&diff(diibEnd(x),today())<=60;
const logoSvg=(sz)=>{const b=brand();return`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="${b.c}"/>${b.p}</svg>`};
const NAVL=[['pick','home','#19c3a6'],['today','today','#2f6fed'],['orders','truck','#d98a00'],['olog','log','#8b5cf6'],['rcv','order','#14b8a6'],['invs','bill','#f97316'],['pays','pay','#10b981'],['sup','sup','#db2777'],['byr','shop','#16a34a'],['kdv','scale','#eab308'],['ihr','truck','#0284c7'],['acc','bell','#f43f5e'],['mails','mail','#0ea5e9'],['diib','paper','#e5383b'],['docs','docs','#0e9f9a'],['res','alert','#ef4444'],['log','next','#64748b'],['cust','sup','#25d366'],['set','set','#94a3b8']];
const langBtns=()=>`<div class="langs">${LGS.map(l=>`<button type="button" data-lang="${l}" aria-pressed="${LG===l}">${{ar:'عربي',tr:'TR',en:'EN'}[l]}</button>`).join('')}</div>`;
const PH='0530 866 8226',PHL='+905308668226',EM='suhaib.abojad.2628@gmail.com';
const credHtml=big=>big?`<div class="credc"><p>${t('cred1')} <b>Suhaib Ahmed</b><br><span class="sub">${t('cred2')}</span></p><p><a href="tel:${PHL}" dir="ltr">📞 ${PH}</a><br><a href="mailto:${EM}" dir="ltr">✉ ${EM}</a></p></div>`
:`${t('cred1')} <b>Suhaib Ahmed</b> · ${t('cred2')}: <a href="tel:${PHL}" dir="ltr">${PH}</a> · <a href="mailto:${EM}" dir="ltr">${EM}</a>`;
const isCur=k=>view===k||(k==='orders'&&(view==='oedit'||view==='odet'));
function side(){const b=brand(),logo=`<div class="logo">${logoSvg(38)}<div><b>${esc(tx(b.n))}</b><small>${esc(tx(b.s))}</small></div></div>`;
const foot=`<div class="foot">${langBtns()}<div class="st">${esc(t(STX[stk]))}</div><div class="cr">${t('cred1')} Suhaib Ahmed<br><a href="tel:${PHL}" dir="ltr">${PH}</a></div></div>`;
const c=CUR?counts():{},bd=CUR?{today:c.late+c.tod,orders:c.ordWarn||0,pays:c.pay,acc:c.acc,ihr:c.ihr,docs:c.docs,res:c.res,diib:c.diib,mails:c.mails}:{};
const nav=L=>L.map(([k,i,col])=>`<button class="nav" data-v="${k}" style="--nc:${col}" aria-current="${isCur(k)}"><span class="ni">${ic(i,18)}</span><span>${esc(t(k))}</span>${bd[k]?`<b class="${(k==='today'&&c.late)||k!=='today'?'r':''}">${bd[k]}</b>`:''}</button>`).join('');
if(!CUR){$('#side').innerHTML=logo+nav(NAVL.filter(([k])=>k==='pick'||k==='set'||(k==='cust'&&isAdmin())))+foot;return}
$('#side').innerHTML=logo+`<button class="cosw" id="cosw" style="--cc:var(--${CUR})"><span>${esc(coName(CUR))}<small>${t('switchCo')} ⇄</small></span>${(()=>{const o=COK.filter(k=>k!==CUR).reduce((a,k)=>a+alertN(k),0);return o?`<span class="wb sm" style="position:static;margin-inline-start:auto">${o}</span>`:''})()}</button>`+
`<button class="nav" id="ownsum" style="--nc:#25d366"><span class="ni">${ic('wa',18)}</span><span>${t('ownSum')}</span></button>`+nav(NAVL.filter(([k])=>k!=='cust'||isAdmin()))+foot}
function bar(){const b=brand(),c=CUR?counts():null;
$('#bar').innerHTML=`<button class="mb" id="menu" aria-label="${esc(t('menu'))}">${ic('next',24).replace('M4 12h10M4 18h7','M4 12h16M4 18h16')}</button><button class="bn" data-v="pick" title="${esc(t('pick'))}">${logoSvg(30)}<span>${esc(tx(b.n))}</span></button>${!CUR&&view!=='pick'?`<button class="cc" data-v="pick" style="--cc:var(--brand)">${ic('home',18)} ${t('pick')}</button>`:''}${CUR?(()=>{const o=COK.filter(k=>k!==CUR).reduce((a,k)=>a+alertN(k),0);return`<button class="cc" id="cosw2" style="--cc:var(--${CUR})">${esc(coName(CUR))} ⇄${o?`<span class="wb sm" title="${esc(t('switchCo'))}">${o}</span>`:''}</button>`})():''}<span class="sp"></span><button class="lgb" data-lang="${LGS[(LGS.indexOf(LG)+1)%LGS.length]}" aria-label="language">🌐 ${{ar:'عربي',tr:'TR',en:'EN'}[LG]}</button>`;
$('#bnav').innerHTML=CUR?`<button data-v="today" aria-current="${isCur('today')}">${ic('today',22)}<span>${t('today')}</span>${c.late+c.tod?`<b>${c.late+c.tod}</b>`:''}</button><button data-v="orders" aria-current="${isCur('orders')}">${ic('truck',22)}<span>${t('orders')}</span>${c.ordWarn?`<b>${c.ordWarn}</b>`:''}</button><button class="ad" data-v="oedit">${ic('plus',22)}<span>${t('order')}</span></button><button data-new="item">${ic('check',22)}<span>${t('followUp')}</span></button><button id="menu2">${ic('next',22).replace('M4 12h10M4 18h7','M4 12h16M4 18h16')}<span>${t('menu')}</span></button>`:'';if(dockX!==null)dockMag(dockX)}
let dockX=null;
function dockMag(x){dockX=x;for(const b of $('#bnav').children){if(x===null){b.style.removeProperty('--m');continue}const r=b.getBoundingClientRect(),c=r.left+r.width/2,m=Math.max(0,1-Math.abs(x-c)/($('#bnav').clientWidth/$('#bnav').children.length*1.55));b.style.setProperty('--m',(m*m*(3-2*m)).toFixed(3))}}
['pointerdown','pointermove','pointerover'].forEach(n=>$('#bnav').addEventListener(n,e=>dockMag(e.clientX)));
$('#bnav').addEventListener('pointerleave',()=>dockMag(null));['pointerup','pointercancel'].forEach(n=>addEventListener(n,e=>{if(dockX!==null&&e.pointerType!=='mouse')setTimeout(()=>dockMag(null),180)}));
const drawer=on=>{$('#side').classList.toggle('on',on);$('#scrim').classList.toggle('on',on)};
function goTo(v){if(v==='pick')CUR=null;if(v==='odet')draft=null;if(!(MONV.includes(v)&&MONV.includes(view)))MON='';MOP='';view=v;openDone=null;sel=null;render();scrollTo(0,0);const el=$('#view');el.classList.remove('vin');void el.offsetWidth;el.classList.add('vin')}
function chips(extra){return`<div class="tool">${extra||''}<input id="q" type="search" placeholder="${esc(t('search'))}" value="${esc(q)}"></div>`}
const coPick=(name,on,multi)=>`<span class="cop">${COK.map(c=>`<label class="cob" style="--cc:var(--${c})"><input type="${multi?'checkbox':'radio'}" name="${name}" value="${c}"${arr(on).includes(c)?' checked':''}><span>${esc(coName(c))}</span></label>`).join('')}</span>`;
const isOpen=(k,d)=>k in OPEN?OPEN[k]:!!d;
const sec=(k,title,n,body,d,cls)=>`<details class="sx ${cls||''}" data-k="${k}"${isOpen(k,d)?' open':''}><summary><span>${title}</span>${n!==null&&n!==undefined?`<span class="n">${n}</span>`:''}<i class="chev"></i></summary><div class="sxb">${body}</div></details>`;
const PLACE={Mersin:['مرسين','Mersin','Mersin']},CTRY={'Türkiye':['تركيا','Türkiye','Türkiye']};
const hhmm=()=>{const d=new Date();return z(d.getHours())+':'+z(d.getMinutes())};
const SK=window.SKY||{phase:()=>'day',scene:()=>'',icon:()=>'',day:()=>({id:''}),chips:()=>'',key:()=>'',url:()=>'',wx:()=>null},wIcon=SK.icon;
const wxPhase=(dw,cur)=>SK.phase(dw,cur,hhmm()),wxScene=(c,ph,hi)=>SK.scene(c,ph,LG==='ar',SK.day(today(),LG),hi);
const wxNow=()=>{const td=today(),w=WX,dw=w&&arr(w.days).find(x=>x.d===td),cur=w&&w.cur&&w.cur.d===td?w.cur:null;return{dw,cur,cond:cur?cur.c:dw?dw.c:'',ph:wxPhase(dw,cur)}};
const hdT=()=>day(today(),{weekday:'long',day:'numeric',month:'long',year:'numeric'});
function skyTick(){const e=$('.wx');if(!e)return;const{cond,ph}=wxNow(),h=$('.hero');if(e.dataset.wx!==SK.key(cond,ph,SK.day(today(),LG)))e.outerHTML=wxScene(cond,ph,!!$('.hero .fc'));
if(h&&h.dataset.d!==today()){h.dataset.d=today();const c=$('.hero .wev'),n=SK.chips(today(),LG);$('.hero .hd').textContent=hdT();if(c)c.outerHTML=n||'<div class="wev"></div>'}}
function hero(big){const td=today(),h=new Date().getHours(),w=WX,{dw,cur,cond,ph}=wxNow(),night=ph==='night';
const temp=cur?Math.round(num(cur.t)):dw?Math.round(num(dw.hi)):null;
const city=w?tx(PLACE[w.city]||w.city):tx(PLACE.Mersin),ctry=w?tx(CTRY[w.country]||w.country):tx(CTRY['Türkiye']);
const fc=w?arr(w.days).filter(x=>x.d>td).slice(0,4):[];
return`<div class="hero" data-d="${td}" style="--cc:${CUR?`var(--${CUR})`:'var(--brand)'}">${wxScene(cond,ph,!!(big&&fc.length))}<div><p class="hco">${CUR?esc(coName(CUR)):esc(tx(brand().n))}</p><h1>${t(h<12?'morning':'evening')} ${esc(userName())}</h1><p class="hd">${esc(hdT())}</p></div>
   <div class="hc"><b id="clock">${hhmm()}</b><span>${esc(city)}، ${esc(ctry)}</span></div>
   ${SK.chips(td,LG)||'<div class="wev"></div>'}
   ${temp!==null?`<div class="hw">${wIcon(cond,night,62)}<div><b>${temp}°</b><span>${esc(t('wx_'+cond))}</span>${dw?`<small>↑${Math.round(num(dw.hi))}° ↓${Math.round(num(dw.lo))}° · ☔ ${num(dw.p)}%</small>`:''}</div></div>`:''}
   ${big&&fc.length?`<div class="fc">${fc.map(x=>`<div>${wIcon(x.c,false,20)}<span>${esc(day(x.d,{weekday:'short'}))}</span><b>${Math.round(num(x.hi))}°</b>/${Math.round(num(x.lo))}°</div>`).join('')}</div>`:''}</div>`}
const kuBox=()=>KU?KU.box(LG,isOpen('ku',false)):'';
const SEEN=(()=>{try{const j=JSON.parse(localStorage.getItem('mh-seen')||'{}');return isObj(j)?j:{}}catch(e){return{}}})();
function seenT(co){const a=own(SEEN,co)?+SEEN[co]:0;if(!(a>0))return'';const d=new Date(a),k=ymd(d);return(k===today()?t('today'):k===addD(today(),-1)?t('yest'):sday(k))+' '+z(d.getHours())+':'+z(d.getMinutes())}
const seenBar=co=>isAdmin()&&seenT(co)?`<p class="seen">${mot('seen',30)}<span>${t('seenS')}: <b>${esc(seenT(co))}</b></span></p>`:'';
function vPick(){return hero(true)+kuBox()+resHome()[0]+`<h2 style="font-size:20px">${t('pickT')}</h2><div class="picks" style="grid-template-columns:repeat(${Math.min(COK.length,3)||1},minmax(0,1fr))">${COK.map(c=>{const n=counts(c);const an=alertN(c);return`<button class="pick" data-pick="${c}" style="--cc:var(--${c})">${an?`<span class="wb">${an>99?'99+':an}</span>`:''}<b>${esc(coName(c))}</b><small>${esc(OFF[c])}</small><span class="n">${n.late?`<span class="badge" style="--bc:var(--red)">${n.late} ${t('late')}</span>`:''}<span class="badge" style="--bc:var(--on)">${n.tod} ${t('dueToday')}</span><span class="badge" style="--bc:var(--amber)">${n.ord} ${t('openOrders')}</span>${n.diib?`<span class="badge" style="--bc:var(--red)">DİİB ${n.diib}</span>`:''}${n.rsn?`<span class="badge" style="--bc:var(--red)">⚠ ${t('res')} ${n.rsn}</span>`:''}</span>${isAdmin()&&seenT(c)?`<small class="seen">${mot('seen',24)}<span>${t('seenS')}<b>${esc(seenT(c))}</b></span></small>`:''}</button>`}).join('')}</div>`+finHome()+credHtml(true)}
function task(it,late){const k=TYC[it.ty]?it.ty:'other',key='t'+it.id;
return`<details class="task${late?' late':''}" data-id="${esc(it.id)}" data-k="${key}" style="--cc:var(--${CUR})"${isOpen(key,openDone===it.id)?' open':''}>
  <summary><button class="ck" data-a="done" aria-label="${esc(t('done'))}">${openDone===it.id?ic('check',16):''}</button><span class="tm">${it.tm?esc(it.tm):'—'}</span><span class="tt">${esc(it.t)}${it.who?`<small>${esc(it.who)}</small>`:''}</span>${it.pr?`<span class="urg">${esc(t('fUrg'))}</span>`:''}${late||view!=='today'?`<span class="dd">${esc(sday(it.due))}</span>`:''}<span class="tile sm" style="--c:${TYC[k]}">${ic(k,16)}</span><i class="chev"></i></summary>
  <div class="tb"><div class="meta"><span>${esc(t('ty_'+k))}</span>${it.rep?`<span>↻ ${esc(repTxt(it))}</span>`:''}${it.ph?`<span dir="ltr">${esc(it.ph)}</span>`:''}</div>
   ${it.note?`<p class="note">${esc(it.note)}</p>`:''}
   <div class="acts">${contact(it.ph)}<button data-a="snz">${ic('snz',16)} ${t('tomorrow')}</button><button data-a="edit">${ic('edit',16)} ${t('edit')}</button></div>
   ${openDone===it.id?`<form class="res" data-id="${esc(it.id)}"><input name="r" placeholder="${esc(t('whatHappened'))}" autocomplete="off"><button class="pri">${ic('check',16)} ${t('record')}</button></form>`:''}</div></details>`}
const tlist=L=>`<div class="list">${L.map(i=>task(i,i.due<today())).join('')}</div>`;
function vToday(){const tt=today(),s=sel||tt,o=open(),c=counts();
const late=s===tt?o.filter(i=>i.due<tt&&match(i)).sort(byT):[],L=o.filter(i=>i.due===s&&match(i)).sort(byT),N=o.filter(i=>i.due>tt&&i.due<=addD(tt,14)&&match(i)).sort(byT);
const tot=c.done+c.tod,pct=tot?c.done/tot:0,C=2*Math.PI*44;
const kp=[['late','alert','var(--red)',c.late,'today'],['dueToday','today','var(--on)',c.tod,'today'],['openOrders','truck','var(--amber)',c.ord,'orders'],['payDue','pay','var(--green)',c.pay,'pays']];
const week=[...Array(7)].map((_,i)=>{const d=addD(tt,i),n=o.filter(x=>x.due===d&&match(x)).length;return`<button class="day" data-day="${d}" aria-pressed="${d===s}"><small>${i===0?t('today'):esc(day(d,{weekday:'short'}))}</small><strong>${new Date(d+'T12:00').getDate()}</strong><em>${n?n+' '+t('tasks'):''}</em></button>`}).join('');
const ow=S.orders.filter(x=>x.buyer===CUR&&oState(x)!=='done').map(x=>[x,urgentAlerts(x)[0]||oAlerts(x)[0]]).filter(p=>p[1]).sort((a,b)=>(a[1].c==='var(--red)'?0:a[1].c==='var(--amber)'?1:2)-(b[1].c==='var(--red)'?0:b[1].c==='var(--amber)'?1:2));
const dcs=docsOf(CUR);
const dx=arr(S.diib).filter(x=>x.co===CUR&&diibWarn(x));
const g={};N.forEach(i=>(g[i.due]=g[i.due]||[]).push(i));
return hero(true)+seenBar(CUR)+kuBox()+`
  <div class="kpis">${kp.map(([l,i,col,n,v])=>`<button class="kpi" data-v="${v}"><div class="t" style="--c:${col}">${ic(i,22)}</div><div><b style="${l==='late'&&n?'color:var(--red)':''}">${n}</b><span>${t(l)}</span></div></button>`).join('')}</div>
  ${finBox()}${ofBox('stmBox')}
  <div class="week">${week}</div>
  <div class="cols"><section>
   <div class="btns" style="margin-bottom:10px"><button id="copy">${ic('copy',16)} ${t('copySum')}</button></div><form class="quick" id="quick"><input name="t" placeholder="${esc(t('quickPh').split(/[،,:]/)[0])}" autocomplete="off"><button class="pri" aria-label="${esc(t('add'))}">${ic('plus',18)}</button></form>
   ${late.length?sec('late',`${ic('alert',16)} ${t('lateFirst')}`,late.length,tlist(late),true,'red'):''}
   ${sec('tod',s===tt?t('today'):esc(day(s)),L.length,L.length?tlist(L):`<div class="empty">${t(s===tt?'nothingToday':'nothingDay')}</div>`,true)}
   ${sec('nx',t('upcoming14'),N.length,N.length?Object.keys(g).map(d=>`<h2 style="font-size:14px;margin:10px 0 6px">${esc(day(d))}</h2>${tlist(g[d])}`).join(''):`<div class="empty">${t('noUpcoming')}</div>`,false)}
  </section><aside>
   ${sec('ow',t('upOrders'),ow.length,ow.length?`<div class="mini">${ow.map(([x,a])=>`<div data-open="${esc(x.id)}" style="display:grid;gap:4px;justify-content:stretch"><span style="display:flex;justify-content:space-between;gap:8px"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(x.name)}</b>${oBadge(x)}</span><span class="al" style="--ac:${a.c}"><span>${esc(a.m)}</span></span></div>`).join('')}</div>`:`<p class="sub">${t('noOpenOrders')}</p>`,false,ow.some(p=>p[1].c==='var(--red)')?'red':'')}
   ${dx.length?sec('dx','DİİB',dx.length,`<div class="mini">${dx.map(x=>{const n=diff(diibEnd(x),tt);return`<div data-v="diib"><span>${esc(x.no)}</span><span class="badge" style="--bc:${n<=15?'var(--red)':'var(--amber)'}">${esc(docT(n))}</span></div>`}).join('')}</div>`,false,'red'):''}
   ${sec('dc',t('docs'),dcs.length||null,(dcs.length?`<div class="mini">${dcs.slice(0,6).map(d=>{const s=docSt(d);return`<div data-v="docs"><span class="hm">${mot(docM(d),30)}${esc(d.t)}</span><span class="badge" style="--bc:${s.c}">${esc(s.inf?'∞':s.x)}</span></div>`}).join('')}</div>`:`<p class="sub">${t('docsHint')}</p>`)+`<div class="acts"><button data-v="docs">${mot('docs',26)} ${t(dcs.length?'dGo':'docNew')}</button></div>`,false,dcs.some(docWarn)?'red':'')}
   ${sec('rg',t('doneTodayTxt'),Math.round(pct*100)+'%',`<div class="ring"><svg width="96" height="96" viewBox="0 0 104 104"><circle cx="52" cy="52" r="44" fill="none" stroke="var(--soft)" stroke-width="10"/><circle cx="52" cy="52" r="44" fill="none" stroke="var(--${CUR})" stroke-width="10" stroke-linecap="round" stroke-dasharray="${(pct*C).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 52 52)"/><text x="52" y="58" text-anchor="middle" font-size="20" font-weight="700" fill="var(--ink)">${Math.round(pct*100)}%</text></svg><p><b>${c.done} ${t('doneOf')} ${tot}</b>${t('doneTodayTxt')}</p></div>`,false)}
   ${sec('nt','🔔 '+t('notifT'),null,nPanel().replace('<div class="panel">','<div>'),false)}
  </aside></div>`}
function vNext(){view='today';return vToday()}
function oRow(o){const al=oAlerts(o),a0=urgentAlerts(o)[0],k='o'+o.id,p=oPct(o),du=oDue(o),pd=payDue(o),cu=oCur(o);
return`<details class="orow" data-k="${k}" style="--cc:${cu?SD[cu][0]:'var(--none)'}"${isOpen(k,false)?' open':''}><summary>${a0?`<span class="adot" style="background:${a0.c}" title="${esc(a0.m)}"></span>`:''}<span class="tt">${esc(o.name||'—')}<small dir="auto">${esc([o.no,o.mf,fday(o.created)].filter(Boolean).join(' · '))}</small></span>${oBadge(o)}<span class="mp">${segBar(o)}<b>${p}%</b></span><i class="chev"></i></summary>
   <div class="tb">${al.map(a=>`<div class="al" style="--ac:${a.c};margin-bottom:6px" data-oid="${esc(o.id)}"><span>${esc(a.m)}</span>${a.k?`<button data-st="${a.k}">${t('done')}</button>`:''}</div>`).join('')}
   <p class="meta">${struct(o)?`<span dir="ltr">${esc(struct(o))}</span>`:''}${o.qty?`<span>${fmt(num(o.qty))} ${t(o.qunit)}</span>`:''}${du&&!sdone(o,'recv')?`<span>${t('ddate')}: ${esc(sday(du))}</span>`:''}${pd&&!o.paidAt?`<span>${t('payDate')}: ${esc(sday(pd))}</span>`:''}${o.paidAt?`<span style="color:var(--green)">✓ ${t('paid')}</span>`:''}</p>
   <div class="acts"><button class="pri" data-open="${esc(o.id)}">${t('openDetails')}</button>${arr(S.mails).some(m=>m.oid===o.id&&m.st!=='sent')?`<span class="badge" style="--bc:var(--amber);align-self:center">📧 ${t('mailWait')}</span>`:''}</div></div></details>`}
function vOrders(){const mine=S.orders.filter(o=>o.buyer===CUR),L=mine.filter(o=>oState(o)===ofl&&mq(o.name,o.mf,o.no,o.notes,struct(o))).sort((a,b)=>(b.created||'').localeCompare(a.created||''));
const n=k=>mine.filter(o=>oState(o)===k).length;
const fl=`<span class="cop">${[['act','fActive'],['pay','fPay'],['done','fDone']].map(([k,l])=>`<button class="chip" data-ofl="${k}" aria-pressed="${ofl===k}" style="--cc:var(--ink)">${t(l)} (${n(k)})</button>`).join('')}</span>`;
return`<div class="top"><div><h1>${t('orders')}</h1><p class="sub">${esc(coName(CUR))} · ${t('ordersSub')}</p></div><button class="pri" data-v="oedit">${ic('plus',18)} ${t('newOrder')}</button></div>`+ofBox('opBox','')+chips(fl)+
(L.length?L.map(oRow).join(''):`<div class="empty">${t('ordersEmpty')}</div>`)}
function vOLog(){const L=S.orders.filter(o=>o.buyer===CUR&&mq(o.name,o.mf,o.no)).sort((a,b)=>(b.created||'').localeCompare(a.created||'')),g={};
L.forEach(o=>{const m=(o.created||today()).slice(0,7);(g[m]=g[m]||[]).push(o)});
const row=o=>{const a=amt(o),cu=oCur(o);return`<tr data-open="${esc(o.id)}"><td data-l="${esc(t('fDate'))}" style="white-space:nowrap">${esc(sday(o.created))}</td><td data-l="${esc(t('oNo'))}" dir="ltr">${esc(o.no)}</td><td data-l="${esc(t('oName'))}"><b>${esc(o.name)}</b></td><td data-l="${esc(t('oMf'))}">${esc(o.mf)}</td><td data-l="${esc(t('progress'))}">${cu?`<span class="badge solid" style="--bc:${SD[cu][0]}">${esc(sLabel(o,cu))}</span>`:esc(t('st_new'))} ${oPct(o)}%</td><td data-l="${esc(t('total'))}" style="white-space:nowrap">${num(o.price)?money(a.tot,o.cur):''}</td><td data-l="${esc(t('pay'))}">${o.paidAt?'✓ '+esc(sday(o.paidAt)):sdone(o,'recv')?esc(sday(payDue(o))):''}</td></tr>`};
return`<div class="top"><div><h1>${t('olog')}</h1><p class="sub">${esc(coName(CUR))} · ${t('ologSub')}</p></div></div>`+chips()+
(L.length?Object.keys(g).map((m,i)=>sec('m'+m,esc(new Date(m+'-15T12:00').toLocaleDateString(LOC(),{month:'long',year:'numeric'})),g[m].length,`<div class="tw"><table class="olt stack"><thead><tr><th>${t('fDate')}</th><th>${t('oNo')}</th><th>${t('oName')}</th><th>${t('oMf')}</th><th>${t('progress')}</th><th>${t('total')}</th><th>${t('pay')}</th></tr></thead><tbody>${g[m].map(row).join('')}</tbody></table></div>`,i===0)).join(''):`<div class="empty">${t('ordersEmpty')}</div>`)}
function vDiib(){const L=arr(S.diib).filter(x=>x.co===CUR).sort((a,b)=>diibEnd(a).localeCompare(diibEnd(b))),tt=today();
return`<div class="top"><div><h1>DİİB</h1><p class="sub">${esc(coName(CUR))} · ${t('diibSub')}</p></div><button class="pri" data-new="diib">${ic('plus',18)} ${t('diibNew')}</button></div>`+
(L.length?L.map(x=>{const e=diibEnd(x),n=e?diff(e,tt):null,ex=diibEx(x),tot=num(x.total),pc=tot?Math.min(100,Math.round(ex/tot*100)):0,k='dx'+x.id;
return`<details class="orow" data-k="${k}" data-xid="${esc(x.id)}" style="--cc:var(--${CUR})"${isOpen(k,false)?' open':''}><summary><span class="tt" dir="auto">${esc(x.no)}<small>${t('remaining')}: ${money(diibRem(x),x.cur)}</small></span>${n!==null?`<span class="badge" style="--bc:${n<0||n<=15?'var(--red)':n<=60?'var(--amber)':'var(--green)'}">${esc(docT(n))}</span>`:''}<span class="mp"><span class="dbar" style="flex:1"><i style="width:${pc}%"></i></span><b>${pc}%</b></span><i class="chev"></i></summary>
   <div class="tb"><div class="facts">${[[t('diibStart'),fday(x.start)],[t('diibExt'),fday(x.ext)],[t('diibEnd'),fday(x.end)],[t('diibTotal'),money(tot,x.cur)],[t('exported'),money(ex,x.cur)],[t('remaining'),money(diibRem(x),x.cur)]].filter(r=>r[1]).map(([a,b])=>`<div><small>${esc(a)}</small><b><bdi>${esc(b)}</bdi></b></div>`).join('')}</div>
   ${x.note?`<p class="note">${esc(x.note)}</p>`:''}
   ${arr(x.ex).length?`<table class="tbl" style="margin-top:10px">${arr(x.ex).slice().sort((a,b)=>(a.d||'').localeCompare(b.d||'')).map(e=>`<tr><td>${esc(fday(e.d))}${e.note?' · '+esc(e.note):''}</td><td>${money(num(e.amt),x.cur)} <button data-exrm="${esc(e.id)}" aria-label="${esc(t('del'))}" style="min-height:28px;padding:0 6px;border:0;color:var(--red)">✕</button></td></tr>`).join('')}</table>`:''}
   <form class="exf grid3" data-xid="${esc(x.id)}" style="margin-top:10px"><label>${t('exDate')}<input name="d" type="date" value="${tt}"></label><label>${t('exAmt')}<input name="amt" inputmode="decimal" required></label><label>${t('fNote')}<input name="note"></label><div class="acts full" style="margin:0"><button class="pri">${ic('plus',16)} ${t('addEx')}</button><button type="button" data-dxe="${esc(x.id)}">${ic('edit',16)} ${t('edit')}</button></div></form></div></details>`}).join(''):`<div class="empty">${t('diibEmpty')}</div>`)}
const blankOrder=()=>({v:2,id:uid(),name:'',no:'',mf:'',to:'',widths:[{w:'',n:1}],len:'',endless:false,layers:[{m:'',t:''}],pt:'flexo',pc:'',pp:'',look:'printed',colors:'',qty:'',qunit:'kg',price:'',cur:'USD',df:'roll',cartonKg:'',coreIn:'',coreOut:'',buyer:'',inv:'kdv',term:'',dd:'',urgent:false,agreed:'',agreedAt:'',addr:'',net:true,notes:'',img:'',wt:'',sd:{}});
const segBtns=(name,opts,val)=>`<div class="seg2">${opts.map(([v,l])=>`<label class="dchip"><input type="radio" name="${name}" value="${esc(v)}"${String(val)===String(v)?' checked':''}><span>${esc(l)}</span></label>`).join('')}</div>`;
const inp=(k,l,v,type,extra)=>`<label>${l}<input id="o_${k}" name="${k}" value="${esc(v??'')}" type="${type||'text'}"${extra||''}></label>`;
function vOEdit(){const o=draft;
const wr=arr(o.widths).map((w,i)=>`<div class="rl"><label>${t('width')}<input data-w="${i}" data-f="w" value="${esc(w.w)}" inputmode="decimal"></label><label>${t('count')}<input data-w="${i}" data-f="n" value="${esc(w.n)}" inputmode="numeric"></label><button type="button" class="x" data-wrm="${i}" aria-label="${esc(t('del'))}"${o.widths.length<2?' disabled':''}>${ic('x',18)}</button></div>`).join('');
const lr=arr(o.layers).map((l,i)=>`<div class="rl"><label>${t('layer')} ${i+1} — ${t('mat')}<input data-l="${i}" data-f="m" value="${esc(l.m)}" list="dl-mat" dir="ltr"></label><label>${t('mic')}<input data-l="${i}" data-f="t" value="${esc(l.t)}" list="dl-mic" inputmode="numeric"></label><button type="button" class="x" data-lrm="${i}" aria-label="${esc(t('del'))}"${o.layers.length<2?' disabled':''}>${ic('x',18)}</button></div><div class="sugg">${MATS.map(m=>`<button type="button" data-lm="${i}" data-v2="${esc(m)}" aria-pressed="${l.m===m}">${esc(m)}</button>`).join('')}</div><div class="sugg">${MICS.map(m=>`<button type="button" data-lt="${i}" data-v2="${m}" aria-pressed="${String(l.t)===String(m)}">${m}</button>`).join('')}</div>`).join('');
const addrs=arr(cfg().addrs).length?cfg().addrs:DEFADDR;
return`<div class="top"><div><h1>${o._edit?t('edit')+': '+esc(o.name):t('newOrder')}</h1></div><button data-v="${o._edit?'odet':'orders'}">${ic('back',18)} ${t('back')}</button></div>
  <form id="oform" autocomplete="off">
  <details class="sec" data-k="e1"${isOpen('e1',true)?' open':''}><summary><h3><em>1</em>${t('s1')}<i class="chev"></i></h3></summary><div class="grid">${inp('name',t('oName'),o.name,'text',' required')}${inp('no',t('oNo'),o.no,'text',' dir="ltr"')}${inp('mf',t('oMf'),o.mf,'text',' list="dl-sup"')}${inp('to',t('oTo'),o.to,'text',' dir="ltr" placeholder="info@…"')}</div></details>
  <details class="sec" data-k="e2"${isOpen('e2',false)?' open':''}><summary><h3><em>2</em>${t('s2')}<i class="chev"></i></h3></summary><div class="rowl" id="wrows">${wr}</div><button type="button" id="wadd" style="margin-top:8px">${ic('plus',16)} ${t('addWidth')}</button>
   <p class="sum" id="wsum"></p><div class="grid" style="margin-top:10px">${inp('len',t('length'),o.len,'text',' inputmode="numeric"'+(o.endless?' disabled':''))}<label class="chk"><input type="checkbox" name="endless"${o.endless?' checked':''}> ${t('endless')}</label></div></details>
  <details class="sec" data-k="e3"${isOpen('e3',false)?' open':''}><summary><h3><em>3</em>${t('s3')}<i class="chev"></i></h3></summary><div class="rowl">${lr}</div><button type="button" id="ladd" style="margin-top:8px"${o.layers.length>=4?' disabled':''}>${ic('plus',16)} ${t('addLayer')}</button><p class="sum" id="lsum"></p></details>
  <details class="sec" data-k="e4"${isOpen('e4',false)?' open':''}><summary><h3><em>4</em>${t('s4')}<i class="chev"></i></h3></summary><label>${t('ptype')}</label>${segBtns('pt',[['flexo',t('flexo')+' — '+t('cliche')],['roto',t('roto')+' — '+t('cyl')]],o.pt)}
   <div class="grid3" style="margin-top:10px">${inp('pc',(o.pt==='roto'?t('cyl'):t('cliche'))+' — '+t('plCount'),o.pc,'text',' inputmode="numeric"')}${inp('pp',t('plPrice'),o.pp,'text',' inputmode="decimal"')}<div><label>${t('plTotal')}</label><p class="sum" id="plsum" style="font-size:18px"></p></div></div>
   <label style="margin-top:12px">${t('look')}</label>${segBtns('look',[['printed',t('printed')],['clear',t('clear')],['none',t('nocolor')]],o.look)}
   <div class="grid" style="margin-top:10px">${inp('colors',t('colors'),o.colors,'number',' min="1" max="12"'+(o.look!=='printed'?' disabled':''))}</div></details>
  <details class="sec" data-k="e5"${isOpen('e5',false)?' open':''}><summary><h3><em>5</em>${t('s5')}<i class="chev"></i></h3></summary><div class="grid">${inp('qty',t('qty'),o.qty,'text',' inputmode="decimal"')}<div><label>${t('unit')}</label>${segBtns('qunit',[['kg',t('kg')],['pcs',t('pcs')]],o.qunit)}</div>${inp('price',t('price'),o.price,'text',' inputmode="decimal"')}<div><label>${t('cur')}</label>${segBtns('cur',[['USD','$ USD'],['EUR','€ EUR'],['TRY','₺ TL']],o.cur)}</div></div><p class="sum" id="qsum"></p></details>
  <details class="sec" data-k="e6"${isOpen('e6',false)?' open':''}><summary><h3><em>6</em>${t('s6')}<i class="chev"></i></h3></summary><label>${t('df')}</label>${segBtns('df',['roll','bag','gran','carton'].map(k=>[k,t('df_'+k)]),o.df)}
   <div class="grid3" style="margin-top:10px">${inp('cartonKg',t('cartonKg'),o.cartonKg,'text',' inputmode="decimal"'+(o.df!=='carton'?' disabled':''))}${inp('coreIn',t('coreIn'),o.coreIn,'text',' inputmode="numeric"')}${inp('coreOut',t('coreOut'),o.coreOut,'text',' inputmode="numeric"')}</div></details>
  <details class="sec" data-k="e7"${isOpen('e7',false)?' open':''}><summary><h3><em>7</em>${t('s7')}<i class="chev"></i></h3></summary><label>${t('buyer')} *</label><div style="margin-top:6px">${coPick('buyer',[o.buyer],false)}</div>
   <label style="margin-top:12px">${t('inv')}</label>${segBtns('inv',[['kdv',t('inv_kdv')],['ihr',t('inv_ihr')]],o.inv)}
   <label style="margin-top:12px">${t('term')}</label>${segBtns('term',TERMS.map(d=>[d,d?d+' '+t('dayN'):t('cash')]),o.term)}</details>
  <details class="sec" data-k="e8"${isOpen('e8',false)?' open':''}><summary><h3><em>8</em>${t('s8')}<i class="chev"></i></h3></summary><div class="grid">${inp('dd',t('ddate'),o.dd,'date',o.urgent?' disabled':'')}<label class="chk"><input type="checkbox" name="urgent"${o.urgent?' checked':''}> ${t('urgent')}</label>
   ${o.urgent?inp('agreed',t('agreed'),o.agreed,'number',' min="1"')+inp('agreedAt',t('agreedFrom'),o.agreedAt||today(),'date'):''}
   <label class="full">${t('addr')}<input id="o_addr" name="addr" value="${esc(o.addr)}" list="dl-addr" dir="ltr"></label></div>
   <div class="sugg">${addrs.map((a,i)=>`<button type="button" data-addr="${i}" aria-pressed="${o.addr===a.a}">${esc(a.n)}</button>`).join('')}${CITIES.map(c=>`<button type="button" data-city="${esc(c)}">${esc(c)}</button>`).join('')}</div></details>
  <details class="sec" data-k="e9"${isOpen('e9',false)?' open':''}><summary><h3><em>9</em>${t('s9')}<i class="chev"></i></h3></summary><label class="chk"><input type="checkbox" name="net"${o.net?' checked':''}> ${t('net')}</label>
   <label>${t('onotes')}<textarea name="notes" rows="3">${esc(o.notes)}</textarea></label>
   <div class="grid" style="margin-top:12px"><div><label>${t('img')}</label><input type="file" id="imgf" accept="image/*" style="margin-top:4px">${safeImg(o.img)?`<img class="thumb" src="${esc(safeImg(o.img))}" alt="">`:''}</div>${inp('wt',t('wt'),o.wt,'url',' dir="ltr" placeholder="https://we.tl/…"')}</div></details>
  <div class="sticky"><button class="pri">${ic('check',18)} ${t('saveOrder')}</button><button type="button" data-v="${o._edit?'odet':'orders'}">${t('cancel')}</button></div>
  </form>`}
function oSums(){const o=draft;if(!o||!$('#oform'))return;
const ws=arr(o.widths).filter(w=>num(w.w));$('#wsum').innerHTML=ws.length?`${t('totalW')}: <bdi dir="ltr">${esc(ws.map(w=>(num(w.n)||1)+' × '+w.w).join(' + '))} = <b>${fmt(totW(o))} mm</b></bdi>`:'';
const ls=arr(o.layers).filter(l=>l.m||l.t);$('#lsum').innerHTML=ls.length?`${t('structure')}: <b dir="ltr">${esc(struct(o))}</b> · ${t('layersN')}: <b>${ls.length}</b> · ${t('totMic')}: <b>${ls.reduce((s,l)=>s+num(l.t),0)}µ</b>`:'';
$('#plsum').innerHTML=`<b>${money(plTot(o),o.cur)}</b>`;
const a=amt(o);$('#qsum').innerHTML=num(o.qty)&&num(o.price)?`${fmt(num(o.qty))} ${t(o.qunit)} × ${money(num(o.price),o.cur)} = <b>${money(a.sub,o.cur)}</b>${o.inv==='kdv'?` · ${t('vat')}: ${money(a.vat,o.cur)} · ${t('total')}: <b>${money(a.tot,o.cur)}</b>`:''}`:''}
function readOForm(){const f=$('#oform');if(!f)return;const o=draft,g=n=>f.elements[n];
['name','no','mf','to','len','pc','pp','colors','qty','price','cartonKg','coreIn','coreOut','dd','agreed','agreedAt','addr','notes','wt'].forEach(k=>{if(g(k))o[k]=g(k).value.trim()});
['pt','look','qunit','cur','df','inv','term'].forEach(k=>{const c=f.querySelector(`[name=${k}]:checked`);if(c)o[k]=c.value});
const b=f.querySelector('[name=buyer]:checked');o.buyer=b?b.value:'';
o.endless=g('endless').checked;o.urgent=g('urgent').checked;o.net=g('net').checked}
function openOEdit(o){draft=o?JSON.parse(JSON.stringify(o)):blankOrder();if(o)draft._edit=true;
if(!o&&fco!=='all')draft.buyer=fco;view='oedit';render();scrollTo(0,0)}
function saveOrder(){readOForm();const o=draft;
if(!o.name){toast(t('needName'));$('#o_name').focus();return}
if(!CO[o.buyer]){toast(t('needBuyer'));return}
o.widths=arr(o.widths).filter(w=>num(w.w));if(!o.widths.length)o.widths=[{w:'',n:1}];o.layers=arr(o.layers).filter(l=>l.m||l.t);if(!o.layers.length)o.layers=[{m:'',t:''}];
if(o.urgent&&num(o.agreed)&&!o.agreedAt)o.agreedAt=today();
if(!o.no){const p=o.buyer.toUpperCase()+'-'+today().slice(2,7).replace('-','');o.no=p+'-'+z(S.orders.filter(x=>(x.no||'').startsWith(p)).length+1)}
if(o.mf&&o.to){const s=S.sup.find(x=>x.n===o.mf);if(s&&!s.mail)s.mail=o.to}
const ed=o._edit;delete o._edit;
if(ed){const i=S.orders.findIndex(x=>x.id===o.id);if(i>=0)S.orders[i]=o}else{o.created=today();S.orders.unshift(o);logAdd(t('newOrder')+': '+o.name,[o.buyer],'order',o.mf)}
curO=o.id;draft=null;view='odet';save();render();scrollTo(0,0);toast(t('saved'))}
function vODet(){const o=S.orders.find(x=>x.id===curO);if(!o){view='orders';return vOrders()}
const al=oAlerts(o),p=oPct(o),a=amt(o),du=oDue(o),pd=payDue(o),cur=oCur(o),nx=oNext(o);
const F=[[t('oNo'),o.no],[t('oMf'),o.mf],[t('buyer'),coName(o.buyer)],[t('totalW'),totW(o)?arr(o.widths).filter(w=>num(w.w)).map(w=>(num(w.n)||1)+'×'+w.w).join(' + ')+' = '+fmt(totW(o))+' '+t('mm'):''],[t('length'),o.endless?t('endless'):o.len],[t('structure'),struct(o)],[t('ptype'),o.pt==='roto'?t('roto'):t('flexo')],[o.pt==='roto'?t('cyl'):t('cliche'),num(o.pc)?fmt(num(o.pc))+' × '+money(num(o.pp),o.cur)+' = '+money(plTot(o),o.cur):''],[t('look'),o.look==='printed'?t('printed')+(o.colors?' — '+o.colors+' '+t('colors'):''):t(o.look==='clear'?'clear':'nocolor')],[t('qty'),o.qty?fmt(num(o.qty))+' '+t(o.qunit):''],[t('price'),o.price?money(num(o.price),o.cur)+' / '+t(o.qunit):''],[t('df'),t('df_'+o.df)+(o.df==='carton'&&o.cartonKg?' — '+o.cartonKg+' '+t('kg'):'')],[t('coreIn')+' / '+t('coreOut'),[o.coreIn,o.coreOut].filter(Boolean).join(' / ')],[t('inv'),t('inv_'+o.inv)],[t('term'),o.term===''?'':num(o.term)?o.term+' '+t('dayN'):t('cash')],[t('ddate'),o.urgent?t('fUrg')+(num(o.agreed)?' — '+o.agreed+' '+t('dayN')+' → '+fday(du):''):fday(o.dd)],[t('addr'),o.addr],[t('oTo'),o.to]].filter(r=>r[1]);
return`<div class="top"><div><h1>${esc(o.name)}</h1><p class="sub">${oBadge(o)} <span dir="ltr">${esc(o.no||'')}</span></p></div>
   <div class="btns"><button data-v="orders">${ic('back',18)} ${t('back')}</button><button class="pri" id="omail">${ic('send',18)} ${t('sendMail')}</button><button id="ocopy">${ic('copy',18)} ${t('copyText')}</button><button id="oedit">${ic('edit',18)} ${t('edit')}</button><button id="odup">${ic('plus',18)} ${t('dup')}</button></div></div>
  <div class="dgrid"><section>
   <div class="panel"><div class="big"><b>${p}%</b>${segBar(o)}</div>${al.map(x=>`<div class="al" style="--ac:${x.c};margin-top:6px"><span>${esc(x.m)}</span>${x.k?`<button data-st="${x.k}">${t('done')}</button>`:''}</div>`).join('')}${!al.length&&isDone(o)?`<div class="al" style="--ac:var(--green)"><span>${t('finished')}</span></div>`:''}</div>
   ${sec('df',t('s1'),null,`<div class="facts">${F.map(([k,v])=>`<div><small>${esc(k)}</small><b>${/^[\d$€₺A-Za-z]/.test(String(v))?`<bdi dir="ltr">${esc(v)}</bdi>`:esc(v)}</b></div>`).join('')}</div>`,false)}
   ${ofBox('opBox',o.id)}
   ${o.notes||o.net?`<div class="panel" style="margin-top:12px">${o.net?`<p style="margin:0 0 6px;font-weight:600">✓ ${t('net')}</p>`:''}${o.notes?`<p class="note" style="margin:0">${esc(o.notes)}</p>`:''}</div>`:''}
   ${safeImg(o.img)||o.wt?`<div class="panel" style="margin-top:12px"><h3>${t('s9')}</h3>${o.wt&&/^https:\/\//.test(o.wt)?`<a href="${esc(o.wt)}" target="_blank" rel="noopener noreferrer" dir="ltr">${esc(o.wt)}</a>`:esc(o.wt)}${safeImg(o.img)?`<img class="thumb" src="${esc(safeImg(o.img))}" alt="">`:''}</div>`:''}
   ${sdone(o,'recv')||o.inv==='ihr'?sec('dp',t('pay'),null,`<div class="grid">
     ${sdone(o,'recv')?`<label>${t('rw')} (${t(o.qunit)})<input id="rw" value="${esc(o.rw||'')}" inputmode="decimal"></label><div><label>${t('payDate')}</label><p class="sum" style="font-size:17px"><b>${esc(fday(pd))}</b></p></div>`:''}
     ${o.inv==='ihr'?`<label>${t('invDate')}<input id="invDate" type="date" value="${esc(o.invDate||'')}"></label><div><label>${t('ihrDl')}</label><p class="sum" style="font-size:17px"><b>${o.invDate?esc(fday(ihrDl(o))):'—'}</b></p><small class="sub">${t('ihrNote')}</small></div>`:''}</div>
     ${sdone(o,'recv')?`<table class="tbl" style="margin-top:10px"><tr><td>${fmt(a.q)} ${t(o.qunit)} × ${money(num(o.price),o.cur)}${a.est?' *':''}</td><td>${money(a.sub,o.cur)}</td></tr>${a.pl?`<tr><td>${o.pt==='roto'?t('cyl'):t('cliche')}</td><td>${money(a.pl,o.cur)}</td></tr>`:''}${a.vat?`<tr><td>${t('vat')}</td><td>${money(a.vat,o.cur)}</td></tr>`:''}<tr><td><b>${t('total')}</b></td><td style="font-size:17px">${money(a.tot,o.cur)}</td></tr></table>`:''}
     <div class="acts">${sdone(o,'recv')?(o.paidAt?`<button id="unpay">✓ ${t('paid')} ${esc(sday(o.paidAt))}</button>${S.pay.some(p=>p.oid===o.id)?`<button data-v="pays">${ic('pay',16)} ${t('pays')}</button>`:''}`:`<button class="pri" id="paid">${t('markPaid')}</button>`):''}${o.inv==='ihr'?`<button id="ihr" ${o.ihrDone?'':'class="pri"'}>${o.ihrDone?'✓ ':''}${t('ihrDone')}</button>`:''}</div>`,true):''}
  </section><aside>${sec('ds',t('stagesT'),p+'%',`<ol class="tl2">${STG(o).map(k=>`<li class="${sdone(o,k)?'on':''}${k===nx?' cur':''}" style="--sc:${SD[k][0]}"><button class="dot" data-tg="${k}" aria-pressed="${sdone(o,k)}" aria-label="${esc(sLabel(o,k))}">${sdone(o,k)?ic('check',14):''}</button><div><div style="font-weight:${k===nx||k===cur?700:500}">${esc(sLabel(o,k))}</div><div class="who">${SD[k][1]==='us'?t('us'):t('them')}</div></div><time>${sdone(o,k)?esc(sday(o.sd[k])):''}</time></li>`).join('')}</ol>`,true)}
   ${(()=>{const m=arr(S.mails).filter(x=>x.oid===o.id).pop();const ms=MST[m&&m.st]||MST.draft;return m?`<div class="al" style="--ac:${ms[1]}"><span>📧 ${t(ms[0])}</span><button data-v="mails">${t('mails')}</button></div>`:''})()}
   <button class="del" id="odel" style="margin-top:10px">${t('del')}</button></aside></div>`}
const ML={tr:{h:'Sipariş',name:'Sipariş adı',no:'Sipariş no',w:'En',len:'Boy',endless:'Sonsuz (bobin)',st:'Yapı',pt:'Baskı tipi',fl:'Flekso',ro:'Rotogravür',cl:'Klişe',cy:'Silindir',look:'Baskı',pr:'Baskılı',cr:'Şeffaf',nc:'Renksiz',col:'renk',q:'Miktar',p:'Birim fiyat',df:'Teslim şekli',dfs:{roll:'Bobin',bag:'Torba',gran:'Granül',carton:'Kolili'},ck:'kg/koli',core:'Bobin iç / dış çap',buyer:'Alıcı firma',inv:'Fatura',kdv:'Yurt içi, %20 KDV dahil',ihr:'İhraç kayıtlı',term:'Vade',cash:'Peşin',days:'gün',dd:'Teslim tarihi',urg:'Acil — lütfen termin bildiriniz',addr:'Teslim adresi',notes:'Notlar',net:'Fatura net ağırlık üzerinden kesilecektir.',wt:'Tasarım dosyası',greet:'Merhaba,\n\nAşağıdaki siparişimizi bilgilerinize sunarız. Siparişin imzalı onayını rica ederiz.',bye:'Saygılarımızla,',free:'ücretsiz',kg:'kg',pcs:'adet',img:'Tasarım ön görseli ektedir.'},
en:{h:'Order',name:'Order name',no:'Order no',w:'Width',len:'Length',endless:'Endless (roll)',st:'Structure',pt:'Print type',fl:'Flexo',ro:'Rotogravure',cl:'Clichés',cy:'Cylinders',look:'Print',pr:'Printed',cr:'Transparent',nc:'No colours',col:'colours',q:'Quantity',p:'Unit price',df:'Delivery form',dfs:{roll:'Roll',bag:'Bag',gran:'Granules',carton:'Cartons'},ck:'kg/carton',core:'Core inner / outer Ø',buyer:'Buyer',inv:'Invoice',kdv:'Domestic, incl. 20% VAT',ihr:'Export-registered',term:'Payment term',cash:'Cash',days:'days',dd:'Delivery date',urg:'Urgent — please confirm lead time',addr:'Delivery address',notes:'Notes',net:'Invoice to be issued on net weight.',wt:'Design file',greet:'Hello,\n\nPlease find our order below. We kindly ask for your signed confirmation.',bye:'Best regards,',free:'free',kg:'kg',pcs:'pcs',img:'Design preview attached.'},
ar:{h:'طلبية',name:'اسم الطلبية',no:'رقم الطلبية',w:'العرض',len:'الطول',endless:'بلا نهاية (بكرة)',st:'التركيب',pt:'نوع الطباعة',fl:'فليكسو',ro:'روتو',cl:'كليشيهات',cy:'سلندرات',look:'الطباعة',pr:'مطبوع',cr:'شفاف',nc:'بدون ألوان',col:'ألوان',q:'الكمية',p:'سعر الوحدة',df:'شكل التسليم',dfs:{roll:'بكرة',bag:'كيس',gran:'حبيبات',carton:'كراتين'},ck:'كغ/كرتونة',core:'قطر البكرة الداخلي / الخارجي',buyer:'الشركة المشترية',inv:'الفاتورة',kdv:'داخلية شاملة ضريبة 20%',ihr:'بشرط التصدير (إخراج قيد)',term:'مدة الدفع',cash:'نقداً',days:'يوماً',dd:'تاريخ التسليم',urg:'عاجل — يرجى إعلامنا بالمدة',addr:'عنوان التسليم',notes:'ملاحظات',net:'تُصدر الفاتورة بالوزن الصافي.',wt:'ملف التصميم',greet:'مرحباً،\n\nنرفق لكم تفاصيل طلبيتنا أدناه، ونرجو تأكيدها موقّعة.',bye:'مع التحية،',free:'مجاناً',kg:'كغ',pcs:'قطعة',img:'مرفق صورة مبدئية للتصميم.'}};
const DEFSEND0={};
const DEFSIGN={},DEFSEND=DEFSEND0;
const sigOf=c=>{const v=(cfg().sign||{})[c];return v!=null&&v!==''?v:DEFSIGN[c]||''};const sendOf=c=>{const v=(cfg().senders||{})[c];return v!=null&&v!==''?v:DEFSEND[c]||''};
let mailFrom='sb';
function mailText(o,lg,from){from=from||o.buyer;const m=ML[lg]||ML.tr,L=[],ad=(k,v)=>{if(v!==''&&v!=null)L.push(k+': '+v)};
ad(m.name,o.name);ad(m.no,o.no);
const ws=arr(o.widths).filter(w=>num(w.w));if(ws.length)ad(m.w,ws.map(w=>(num(w.n)||1)+' × '+w.w+' mm').join(' + ')+(ws.length>1||num(ws[0].n)>1?' = '+totW(o)+' mm':''));
ad(m.len,o.endless?m.endless:(o.len?o.len+' m':''));ad(m.st,struct(o));
ad(m.pt,(o.pt==='roto'?m.ro:m.fl)+(num(o.pc)?' — '+(o.pt==='roto'?m.cy:m.cl)+': '+o.pc+' × '+(num(o.pp)?money(num(o.pp),o.cur):m.free):''));
ad(m.look,o.look==='printed'?m.pr+(o.colors?', '+o.colors+' '+m.col:''):o.look==='clear'?m.cr:m.nc);
ad(m.q,o.qty?fmt(num(o.qty))+' '+(o.qunit==='kg'?m.kg:m.pcs):'');ad(m.p,o.price?money(num(o.price),o.cur)+' / '+(o.qunit==='kg'?m.kg:m.pcs):'');
ad(m.df,m.dfs[o.df]+(o.df==='carton'&&o.cartonKg?' ('+o.cartonKg+' '+m.ck+')':''));ad(m.core,[o.coreIn,o.coreOut].filter(Boolean).map(x=>x+' mm').join(' / '));
ad(m.buyer,OFF[o.buyer]||'');ad(m.inv,o.inv==='ihr'?m.ihr:m.kdv);ad(m.term,o.term===''?'':num(o.term)?o.term+' '+m.days:m.cash);
ad(m.dd,o.urgent?m.urg:(o.dd?o.dd.split('-').reverse().join('.'):''));ad(m.addr,o.addr);
let s=m.greet+'\n\n'+L.join('\n');if(o.notes)s+='\n\n'+m.notes+': '+o.notes;if(o.net)s+='\n\n'+m.net;if(o.wt)s+='\n'+m.wt+': '+o.wt;if(o.img)s+='\n'+m.img;const sg=sigOf(from);s+='\n\n'+(/sayg|regard|تحية/i.test(sg)?'':m.bye+'\n')+sg;
return{sub:m.h+': '+o.name+(o.no?' ('+o.no+')':'')+' — '+(OFF[o.buyer]||''),body:s}}
let mailLg='tr';
const rcptAll=x=>{const L=arr(cfg().rcpt).slice();S.sup.forEach(s2=>splitMails(s2.mail).forEach(e=>L.push(e)));arr(x.to).forEach(e=>L.push(e));return[...new Set(L.map(e=>e.toLowerCase()))]};
const rcBtns=(x,tg,cur)=>{const on=splitMails(cur).map(e=>e.toLowerCase());return`<div class="rc">${rcptAll(x).map(e=>`<button type="button" data-rc="${tg}" data-e="${esc(e)}" aria-pressed="${on.includes(e)}" dir="ltr">${esc(e)}</button>`).join('')}</div>`};
const mailsOf=()=>arr(S.mails).filter(m=>m.co===CUR);
function draftFor(o){let m=arr(S.mails).find(x=>x.oid===o.id&&x.st!=='sent');
if(!m){const tx2=mailText(o,mailLg,o.buyer);m={id:uid(),oid:o.id,co:o.buyer,from:o.buyer,to:splitMails(o.to||((S.sup.find(x=>x.n===o.mf)||{}).mail||'')),cc:splitMails(cfg().cc||''),sub:tx2.sub,body:tx2.body,lang:mailLg,img:o.img||'',st:'draft',at:today()};S.mails=arr(S.mails).concat(m)}
return m}
function openMail(m){mailFrom=m.from||m.co;if(m.lang)mailLg=m.lang;form={kind:'mail',m};const to=arr(m.to).join(', '),cc=arr(m.cc).join(', ');
$('#frm').innerHTML=`<h2>${t('mailT')}</h2><div class="grid">
   <div class="full"><label>${t('mailFrom')}</label><div class="seg2">${COK.map(c=>`<label class="dchip"><input type="radio" name="mfrom" value="${c}"${mailFrom===c?' checked':''}><span>${esc(coName(c))}${sendOf(c)?` · <bdi dir="ltr">${esc(sendOf(c))}</bdi>`:''}</span></label>`).join('')}</div></div>
   <label class="full">${t('mailTo')}<input id="m_to" value="${esc(to)}" dir="ltr" placeholder="info@…">${rcBtns(m,'to',to)}</label>
   <label class="full">${t('mailCc')}<input id="m_cc" value="${esc(cc)}" dir="ltr">${rcBtns(m,'cc',cc)}</label>
   ${m.oid?`<div class="full"><label>${t('mailLang')}</label>${segBtns('mlg',[['tr','Türkçe'],['en','English'],['ar','العربية']],mailLg)}</div>`:''}
   <label class="full">${t('mailSub')}<input id="m_sub" value="${esc(m.sub)}"></label><label class="full">${t('mailBody')}<textarea id="m_body" rows="12" dir="${mailLg==='ar'?'rtl':'ltr'}">${esc(m.body)}</textarea></label>${safeImg(m.img)?`<p class="sum full">📎 <a download="design.jpg" href="${esc(safeImg(m.img))}">${t('imgDl')}</a></p>`:''}</div>
   <div class="dact"><button type="button" class="pri" id="mq">${ic('send',18)} ${t('mOpenApp')}</button><button type="submit">${ic('check',18)} ${t('mSaveDraft')}</button><button type="button" id="mcopy">${ic('copy',18)} ${t('copyText')}</button><button type="button" data-x>${t('cancel')}</button></div>`;
$('#ov').classList.add('on')}
function mailVals(){return{from:mailFrom,to:splitMails($('#m_to').value),cc:splitMails($('#m_cc').value),sub:$('#m_sub').value,body:$('#m_body').value,lang:mailLg}}
function keepRcpt(v){cfg().rcpt=[...new Set(arr(cfg().rcpt).concat(v.to,v.cc).map(e=>e.toLowerCase()))].slice(0,80)}
function saveMail(queue){const m=form.m,v=mailVals();if(queue&&!v.to.length){toast(t('mailNeedTo'));return}
keepRcpt(v);Object.assign(m,v);if(m.oid){const o=S.orders.find(x=>x.id===m.oid);if(o&&v.to.length)o.to=v.to.join(', ')}
closeF();if(queue){openMailApp(m);return}save();render();toast(t('saved'))}
const splitMails=s=>String(s||'').split(/[,;\s]+/).filter(x=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
const MST={draft:['mDraftS','var(--none)'],queue:['mQueueS','var(--amber)'],sent:['mSentS','var(--green)']};
function mRow(m){const k='m'+m.id,s=MST[m.st]||MST.draft;
return`<details class="orow" data-k="${k}" data-mid="${esc(m.id)}" style="--cc:${s[1]}"${isOpen(k,false)?' open':''}><summary><span class="badge" style="--bc:${s[1]}">${t(s[0])}</span><span class="tt">${esc(m.sub||'—')}<small dir="ltr">${esc(sendOf(m.from)||coName(m.from))} → ${esc(arr(m.to).join(', ')||'?')}</small></span><span class="dd" style="color:var(--mut)">${esc(sday(m.sentAt||(m.qAt||'').slice(0,10)||m.at))}</span><i class="chev"></i></summary>
   <div class="tb"><p class="note" dir="auto" style="max-height:220px;overflow:auto">${esc(m.body)}</p>${m.img?`<p class="sum">📎 ${t('mailAtt')}</p>`:''}
   <div class="acts">${m.st!=='sent'?`<button class="pri" data-mq="${esc(m.id)}">${ic('send',16)} ${t('mOpenApp')}</button>`:''}${m.st==='queue'?`<button data-munq="${esc(m.id)}">${t('mUnqueue')}</button>`:''}${m.st!=='sent'?`<button data-med="${esc(m.id)}">${ic('edit',16)} ${t('edit')}</button>`:''}${m.oid?`<button data-open="${esc(m.oid)}">${ic('order',16)} ${t('order')}</button>`:''}${m.st!=='queue'?`<button class="del" data-mdel="${esc(m.id)}">${t('del')}</button>`:''}</div></div></details>`}
function vMails(){const L=mailsOf(),Q=L.filter(m=>m.st==='queue'),Dr=L.filter(m=>m.st!=='sent'),Se=L.filter(m=>m.st==='sent').sort((a,b)=>(b.sentAt||'').localeCompare(a.sentAt||''));
return`<div class="top"><div><h1>${t('mails')}</h1><p class="sub">${esc(coName(CUR))} · ${t('mailsSub')}</p></div><button class="pri" id="mnew">${ic('plus',18)} ${t('mNew')}</button></div>
  ${sec('md1',t('mDraft'),Dr.length,Dr.length?Dr.map(mRow).join(''):`<p class="sub">${t('mNone')}</p>`,true)}
  ${sec('ms1',t('mSent'),Se.length,Se.length?Se.slice(0,60).map(mRow).join(''):`<p class="sub">${t('mNone')}</p>`,false)}`}
async function copyTxt(s){try{await navigator.clipboard.writeText(s);toast(t('copied'))}catch(e){toast(t('copyFail'))}}
const supCard=s=>`<div class="fx-ct" data-sid="${esc(s.id)}">${s.what?`<p class="sub">${esc(s.what)}</p>`:''}${s.ph?`<p class="meta"><span dir="ltr">${esc(s.ph)}</span></p>`:''}${s.mail?`<p dir="ltr" style="text-align:start;overflow-wrap:anywhere">${esc(s.mail)}</p>`:''}${s.note?`<p class="note">${esc(s.note)}</p>`:''}
   <div class="acts">${contact(s.ph)}<button data-s="fu">${ic('plus',16)} ${t('followUp')}</button><button data-s="ord">${ic('order',16)} ${t('order')}</button><button data-s="edit" aria-label="${esc(t('edit'))}">${ic('edit',16)}</button></div></div>`;
function vLog(){const all=S.log.filter(l=>fco==='all'||arr(l.cos).includes(fco)),L=all.filter(l=>inMon(l)&&mq(l.t,l.r)).slice(0,200),g={};L.forEach(l=>(g[l.d]=g[l.d]||[]).push(l));
let h=`<div class="top"><div><h1>${t('log')}</h1><p class="sub">${t('logSub')}</p></div></div>`+monBar(months(all))+chips();
if(!L.length)h+=`<div class="empty">${t('logEmpty')}</div>`;
let n0=0;for(const d in g)h+=sec('lg'+d,esc(day(d)),g[d].length,`<ul class="list log">${g[d].map(l=>`<li style="--cc:${coC(arr(l.cos))}"><span class="tile" style="--c:${TYC[l.ty]||TYC.other}">${ic(TYC[l.ty]?l.ty:'other',18)}</span><div>${l.tm?`<span dir="ltr">${esc(l.tm)}</span> · `:''}<b>${esc(l.t)}</b> <span>· ${esc(arr(l.cos).map(coName).join('، '))}${l.r?' — '+esc(l.r):''}${l.who?`<br>${esc(t('ownWho'))}: ${esc(l.who)}`:''}${l.note?`<br>${esc(t('fNote'))}: ${esc(l.note)}`:''}${l.due&&l.due!==l.d?`<br>${esc(t('ownPlan'))}: ${esc(day(l.due))}`:''}</span></div></li>`).join('')}</ul>`,!!q||!n0++);return h}
function foldSet(){$('#view').querySelectorAll('div.panel').forEach(p=>{const h=p.firstElementChild;if(!h||h.tagName!=='H3')return;const d=document.createElement('details'),s=document.createElement('summary'),b=document.createElement('div'),k='st:'+h.textContent.trim(),c=document.createElement('i');
d.className='sx';d.dataset.k=k;d.open=isOpen(k,false);c.className='chev';b.className='sxb';if(p.id)d.id=p.id;const w=document.createElement('span');w.append(...h.childNodes);s.append(w,c);h.remove();b.append(...p.childNodes);d.append(s,b);p.replaceWith(d)})}
function vSet(){const c=cfg(),addrs=arr(c.addrs).length?c.addrs:DEFADDR;
return`<div class="top"><div><h1>${t('set')}</h1></div></div>
  <div class="cols"><section>
  <div class="panel"><h3>${t('cosT')}</h3>${cosList().map(x=>`<div class="cos-ed"><label>${t('coColor')}<input type="color" data-cok="${x.k}" data-f="c" value="${esc(x.c)}"></label><label>${t('coAr')}<input data-cok="${x.k}" data-f="ar" value="${esc(x.ar)}"></label><label class="hm">${t('coLa')}<input data-cok="${x.k}" data-f="la" value="${esc(x.la)}" dir="ltr"></label><label class="hm">${t('coOff')}<input data-cok="${x.k}" data-f="off" value="${esc(x.off)}" dir="ltr"></label><label class="hm">${t('ownPh')}<input data-cok="${x.k}" data-f="ph" value="${esc(x.ph||'')}" dir="ltr" inputmode="tel"></label><label class="hm">${t('vkn')}<input data-cok="${x.k}" data-f="vkn" value="${esc(x.vkn||'')}" dir="ltr" inputmode="numeric" maxlength="14"></label><label class="hm">${t('ibs')}<input data-cok="${x.k}" data-f="ib" value="${esc(arr(x.ib).join(' , '))}" dir="ltr" autocomplete="off"></label><button class="x del" data-codel="${x.k}" aria-label="${esc(t('del'))}"${cosList().length<2?' disabled':''}>${ic('x',18)}</button></div>`).join('')}<label style="display:block;margin:4px 0 12px">${t('ibm')}<input id="mibIn" value="${esc(arr(c.mib).join(' , '))}" dir="ltr" autocomplete="off"></label><button id="coadd">${ic('plus',16)} ${t('coAdd')}</button><p class="sub" style="font-size:12.5px">${t('coDelHint')}</p></div>
  <div class="panel"><h3>${t('brandT')}</h3><p class="sub" style="margin:0 0 10px">${t('brandHint')}</p><div class="brandc">${Object.entries(BRANDS).map(([k,b])=>`<button data-brand="${k}" aria-pressed="${(c.brand||'mihwar')===k}"><svg width="48" height="48" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="${b.c}"/>${b.p}</svg><b>${esc(tx(b.n))}</b><small>${esc(tx(b.s))}</small></button>`).join('')}</div></div>
  <div class="panel"><h3>${t('langT')}</h3><div class="seg2">${LGS.map(l=>`<button data-lang="${l}" class="chip" aria-pressed="${LG===l}" style="--cc:var(--ink)">${{ar:'العربية',tr:'Türkçe',en:'English'}[l]}</button>`).join('')}</div></div>
  <div class="panel"><h3>${t('addrT')}</h3><div class="rowl">${addrs.map((a,i)=>`<div class="rl"><label>${t('supName')}<input data-ad="${i}" data-f="n" value="${esc(a.n)}"></label><label>${t('addr')}<input data-ad="${i}" data-f="a" value="${esc(a.a)}" dir="ltr"></label><button class="x" data-adrm="${i}" aria-label="${esc(t('del'))}">${ic('x',18)}</button></div>`).join('')}</div><button id="adadd" style="margin-top:8px">${ic('plus',16)} ${t('addrAdd')}</button>
   <label style="margin-top:14px">${t('ccT')}<input id="ccIn" value="${esc(c.cc||'')}" dir="ltr"></label>
   <label style="margin-top:14px">${t('waitT')}<input id="waitIn" type="number" min="1" max="30" value="${esc(c.wait||3)}"></label></div>
  <div class="panel"><h3>${t('sendersT')}</h3>${COK.map(k=>`<div class="grid" style="margin-bottom:12px;border-inline-start:4px solid var(--${k});padding-inline-start:10px"><label>${esc(coName(k))} — E-mail<input data-snd="${k}" value="${esc(sendOf(k))}" dir="ltr"></label><label>${t('signT')}<textarea data-sig="${k}" rows="3" dir="ltr">${esc(sigOf(k))}</textarea></label></div>`).join('')}
   <h3 style="margin-top:14px">${t('rcptT')}</h3>${arr(c.rcpt).length?`<div class="rc">${c.rcpt.map(e=>`<button data-rcrm="${esc(e)}" dir="ltr">${esc(e)} ✕</button>`).join('')}</div>`:`<p class="sub">${t('rcptNone')}</p>`}</div>
  </section><aside>
  <div class="panel"><h3>${t('cityT')}</h3><form id="cityf" class="acts" style="margin:0"><input id="cityIn" value="${esc((c.city&&c.city.n)||'Mersin')}" style="flex:1;width:auto"><button class="pri">${t('cityGo')}</button></form></div>
  ${isAdmin()?(MOD.adm?MOD.adm.panel():lazyView('adm')):''}
  <div class="panel"><h3>💾 ${t('bkT')}</h3><p class="sub" style="margin:0 0 8px">${t('bkHint')}</p><p class="sub" style="margin:0 0 8px;font-size:12.5px">${c.lastBk?t('bkLast')+' '+esc(fmtD(c.lastBk)):t('bkNever')}</p><div class="acts"><button id="bkOutB" class="pri">${t('bkOut')}</button><button id="bkInB">${t('bkInB')}</button></div></div>
  <div class="panel"><h3>🕒 ${t('snapT')}</h3><p class="sub" style="margin:0 0 8px">${t('snapHint')}</p><div class="snapl" id="snapl"><p class="sub" style="margin:0">…</p></div><div class="acts"><button id="snapNow">${t('snapNow')}</button></div><p class="sub" style="margin:8px 0 0;font-size:12px">${PERSIST?t('perOn'):t('perOff')}</p></div>
  <div class="panel"><h3>${ic('lock',18)} ${t('pinT')}</h3><p class="sub" style="margin:0 0 10px">${c.pin?t('pinOn'):t(isAdmin()?'pinHint':'pinHintO')}</p><form id="pinf" class="grid" style="grid-template-columns:minmax(0,1fr)"><label>${t('pinNew')}<input id="pinNew" type="password" autocomplete="new-password"></label><div class="acts"><button class="pri">${c.pin?t('pinChange'):t('pinSet')}</button>${c.pin?`<button type="button" id="lockNow">${t('lockNow')}</button>${isAdmin()?'':`<button type="button" id="pinOff" class="del">${t('pinOff')}</button>`}`:''}</div></form></div>
  ${nPanel()}</aside></div>`}
const vFin=()=>MOD.fin?MOD.fin.view(view):lazyView('fin');
const ofBox=(f,...a)=>{if(MOD.of)return MOD.of[f](...a);if(!OFW){OFW=1;need('of').then(ofShow).catch(()=>{}).then(()=>{OFW=0})}return''};let OFW=0;
const ofShow=()=>{if(!['today','orders','odet'].includes(view)||shut())return;const a=document.activeElement;if(a&&a.matches('#view input,#view textarea'))setTimeout(ofShow,500);else render()};
function render(){document.documentElement.lang=LG;document.documentElement.dir=LG==='ar'?'rtl':'ltr';document.title=tx(brand().n);
syncCos();document.documentElement.style.setProperty('--glow',CUR?`var(--${CUR})`:'var(--brand)');
if(shut()){['side','bar','bnav','cred','dl-sup','dl-addr'].forEach(k=>{$('#'+k).innerHTML=''});$('#view').innerHTML=skel();return}
if(view==='cust'&&!isAdmin())view='today';if(!CUR&&view!=='set'&&view!=='cust')view='pick';
let h;try{side();bar();h=topBars()+({pick:vPick,rcv:vFin,invs:vFin,kdv:vFin,ihr:vFin,acc:vFin,cust:()=>MOD.adm?MOD.adm.view():lazyView('adm'),mails:vMails,olog:vOLog,diib:vDiib,today:vToday,next:vNext,orders:vOrders,oedit:vOEdit,odet:vODet,docs:vFin,pays:vFin,sup:vFin,byr:vFin,res:()=>MOD.of?MOD.of.view():lazyView('of'),log:vLog,set:vSet}[view]||vToday)()}
catch(e){console.error(e);h=`<div class="empty">${t('viewErr')}<div class="acts" style="justify-content:center;margin-top:12px"><button data-v="today">${t('today')}</button><button class="pri" data-bknow>${t('bkOut')}</button></div></div>`}
$('#view').innerHTML=h;if(view==='set')foldSet();if(MOD.of)MOD.of.after();keepAt();
$('#dl-sup').innerHTML=S.sup.map(s=>`<option value="${esc(s.n)}">`).join('');
$('#dl-mat').innerHTML=MATS.map(m=>`<option value="${m}">`).join('');$('#dl-mic').innerHTML=MICS.map(m=>`<option value="${m}">`).join('');
$('#dl-addr').innerHTML=(arr(cfg().addrs).length?cfg().addrs:DEFADDR).map(a=>`<option value="${esc(a.a)}">`).join('')+CITIES.map(c=>`<option value="${esc(c)}">`).join('');
$('#cred').innerHTML=view==='pick'?'':credHtml(false);if(view==='oedit')oSums();if(view==='set')fillSnaps();const r=$('.res input');if(r)r.focus();trail()}
const F={
item:{col:'items',h:['taskNew','taskEdit'],f:[['t','fWhat','text',1,1],['cos','fCo','cos',1,1],['ty','fType','ty'],['who','fWho'],['ph','fPhone','tel'],['due','fDate','date',1],['tm','fTime','time'],['rep','fRep','rep'],['pr','fUrg','chk'],['rd','fDays','days',0,1],['md','fMdays','mdays',0,1],['dl','fDates','dates',0,1],['note','fNote','area',0,1]]},
diib:{col:'diib',h:['diibNew','diibEdit'],f:[['no','diibNo','text',1,1],['start','diibStart','date'],['ext','diibExt','date'],['end','diibEnd','date',1],['total','diibTotal','text',1],['cur','fCur','cur'],['note','fNote','area',0,1]]},
sup:{col:'sup',h:['supNew','supEdit'],f:[['n','supName','text',1,1],['what','supWhat','text'],['co','fCo','co1',0,1],['ph','fPhone','tel'],['mail','supMail','text',0,1],['note','supNote','area',0,1]]}};
let fDates=[];
const drawDates=()=>{const b=$('#dlist');if(b)b.innerHTML=fDates.length?fDates.map(d=>`<span class="dchip"><span>${esc(day(d,{weekday:'short',day:'numeric',month:'short'}))} <button type="button" data-rm="${esc(d)}" aria-label="x" style="min-height:28px;padding:0 6px;border:0;background:none;color:inherit">✕</button></span></span>`).join(''):`<small class="sub">${t('noDates')}</small>`};
function field([k,lk,ty,req,full],v){const l=t(lk),val=esc(v??''),r=req?' required':'';
if(ty==='cos')return`<div class="full"><label>${l} *</label><div style="margin-top:6px">${coPick('cos',arr(v),true)}</div>${COK.length>1?`<small class="sub">${t('cosSep')}</small>`:''}</div>`;
if(ty==='co1')return`<div class="full"><label>${l}${req?' *':''}</label><div style="margin-top:6px">${coPick('co',[v],false)}</div></div>`;
if(ty==='ty')return`<label>${l}<select name="${k}">${Object.keys(TYC).map(x=>`<option value="${x}"${x===v?' selected':''}>${esc(t('ty_'+x))}</option>`).join('')}</select></label>`;
if(ty==='rep')return`<label>${l}<select name="${k}">${REPK.map(x=>`<option value="${x}"${x===(v||'')?' selected':''}>${esc(t('rep_'+x))}</option>`).join('')}</select></label>`;
if(ty==='days'){const on=arr(v).map(Number);return`<fieldset class="full dsel" id="dsel"><legend>${l}</legend>${WO.map(i=>`<label class="dchip"><input type="checkbox" name="rd" value="${i}"${on.includes(i)?' checked':''}><span>${esc(wdn(i))}</span></label>`).join('')}</fieldset>`}
if(ty==='mdays'){const on=arr(v).map(Number);return`<fieldset class="full dsel" id="msel"><legend>${l}</legend>${[...Array(31)].map((_,i)=>`<label class="dchip"><input type="checkbox" name="md" value="${i+1}"${on.includes(i+1)?' checked':''}><span>${i+1}</span></label>`).join('')}<small class="sub" style="width:100%">${t('lastDayNote')}</small></fieldset>`}
if(ty==='dates'){fDates=arr(v).slice().sort();return`<fieldset class="full dsel" id="tsel"><legend>${l}</legend><div style="display:flex;gap:8px;width:100%"><input type="date" id="dpick"><button type="button" id="dadd">${ic('plus',16)} ${t('add')}</button></div><div id="dlist" style="display:flex;flex-wrap:wrap;gap:6px;width:100%"></div></fieldset>`}
if(ty==='cur')return`<label>${l}<select name="${k}">${Object.keys(CURS).map(x=>`<option value="${x}"${x===(v||'USD')?' selected':''}>${x}</option>`).join('')}</select></label>`;
if(ty==='chk')return`<label class="chk"><input type="checkbox" name="${k}"${v?' checked':''}> ${l}</label>`;
if(ty==='area')return`<label class="full">${l}<textarea name="${k}" rows="2">${val}</textarea></label>`;
return`<label class="${full?'full':''}">${l}<input name="${k}" value="${val}"${r} type="${ty==='date'||ty==='time'?ty:ty==='tel'?'tel':'text'}"${ty==='tel'||k==='mail'?' dir="ltr"':''}></label>`}
function openForm(kind,obj,pre){const d=F[kind],tt=today();
const v=obj||Object.assign({cos:fco!=='all'?[fco]:[],co:fco!=='all'?fco:'',ty:'call',due:sel||tt,rep:''},pre||{});
form={kind,obj};
$('#frm').innerHTML=`<h2>${t(d.h[obj?1:0])}</h2><div class="grid">${d.f.map(f=>field(f,v[f[0]])).join('')}</div>
   <p id="ferr" style="color:var(--red);margin:10px 0 0;min-height:1em"></p><div class="dact"><button class="pri">${t('save')}</button><button type="button" data-x>${t('cancel')}</button><span class="sp"></span>${obj?`<button type="button" class="del" id="del">${t('del')}</button>`:''}</div>`;
const rs=$('#frm [name=rep]');if(rs){const tg=()=>{$('#dsel').hidden=rs.value!=='days';$('#msel').hidden=rs.value!=='mdays';$('#tsel').hidden=rs.value!=='dates'};drawDates();rs.addEventListener('change',tg);tg()}
$('#ov').classList.add('on');setTimeout(()=>{const x=$('#frm').querySelector('input:not([type=checkbox]):not([type=radio]),select');if(x)x.focus()},30)}
const closeF=()=>{$('#ov').classList.remove('on');form=null};
function openDlg(f,h){form=f;$('#frm').innerHTML=h;$('#ov').classList.add('on');$('#ov').scrollTop=0}
$('#frm').addEventListener('submit',e=>{e.preventDefault();if(!form||shut())return;if(form.mod){MOD[form.mod].save(form);return}if(form.fin){MOD.fin.save(form);return}if(form.kind==='mail'){saveMail(false);return}
const d=F[form.kind],fm=e.target,v={};
d.f.forEach(([k,,ty])=>{v[k]=ty==='cos'?[...fm.querySelectorAll('[name=cos]:checked')].map(x=>x.value):ty==='co1'?((fm.querySelector('[name=co]:checked')||{}).value||''):ty==='days'?[...fm.querySelectorAll('[name=rd]:checked')].map(x=>+x.value):ty==='mdays'?[...fm.querySelectorAll('[name=md]:checked')].map(x=>+x.value):ty==='dates'?fDates.slice():ty==='chk'?fm[k].checked:fm[k].value.trim()});
if(form.kind==='item'&&!v.cos.length){$('#ferr').textContent=t('pickCo');return}
if(form.kind==='item'){if((v.rep==='days'&&!v.rd.length)||(v.rep==='mdays'&&!v.md.length)||(v.rep==='dates'&&!v.dl.length))v.rep='';if(v.rep!=='days')v.rd=[];if(v.rep!=='mdays')v.md=[];if(v.rep!=='dates')v.dl=[];
if(v.rep==='dates'){const up=v.dl.filter(x=>x>=today());v.due=up[0]||v.dl[v.dl.length-1]}if(v.rep==='mdays'){let g=0;while(!mdOk(v,v.due)&&g++<400)v.due=addD(v.due,1)}
if(['wd','wk','days'].includes(v.rep)){let g=0;while(!okDay(v,v.due)&&g++<8)v.due=addD(v.due,1)}delete v.co}
if(form.kind==='diib'&&!form.obj){v.co=CUR;v.ex=[]}if(!S[d.col])S[d.col]=[];
if(form.kind==='item'){const ob=form.obj,keep=ob&&v.cos.includes(ob.cos[0])?ob.cos[0]:v.cos[0],mk=c=>({...JSON.parse(JSON.stringify(v)),id:uid(),done:false,cos:[c]});
if(ob)Object.assign(ob,v,{cos:[keep]});else S.items.push(mk(keep));v.cos.filter(c=>c!==keep).forEach(c=>S.items.push(mk(c)))}
else if(form.obj)Object.assign(form.obj,v);else S[d.col].push(Object.assign({id:uid()},v));
closeF();save();render();toast(t('saved'))});
$('#frm').addEventListener('click',e=>{if(e.target.closest('[data-x]')){closeF();return}
if(e.target.closest('#mq')){saveMail(true);return}
const rc=e.target.closest('[data-rc]');if(rc){const inp=$(rc.dataset.rc==='to'?'#m_to':'#m_cc'),L=splitMails(inp.value),em=rc.dataset.e,i=L.map(x=>x.toLowerCase()).indexOf(em);if(i>=0)L.splice(i,1);else L.push(em);inp.value=L.join(', ');rc.setAttribute('aria-pressed',i<0);return}
if(e.target.closest('#mcopy')){copyTxt($('#m_sub').value+'\n\n'+$('#m_body').value);return}
if(e.target.closest('#dadd')){const d=$('#dpick').value;if(d&&!fDates.includes(d)){fDates.push(d);fDates.sort()}$('#dpick').value='';drawDates();return}
const rm=e.target.closest('[data-rm]');if(rm){fDates=fDates.filter(x=>x!==rm.dataset.rm);drawDates();return}
const b=e.target.closest('#del');if(b&&form&&form.obj){if(b.dataset.c==='1'){const c=F[form.kind].col;S[c]=S[c].filter(x=>x!==form.obj);closeF();save();render();toast(t('deleted'))}else{b.dataset.c='1';b.textContent=t('sure')}}});
$('#frm').addEventListener('change',e=>{if((e.target.name==='mlg'||e.target.name==='mfrom')&&form&&form.kind==='mail'){if(e.target.name==='mlg')mailLg=e.target.value;else mailFrom=e.target.value;const o=S.orders.find(x=>x.id===form.m.oid);if(!o){if(e.target.name==='mfrom'){const b=$('#m_body');const old=sigOf(form.m.from);b.value=b.value.replace(old,sigOf(mailFrom));form.m.from=mailFrom}return}const m=mailText(o,mailLg,mailFrom);$('#m_sub').value=m.sub;$('#m_body').value=m.body;$('#m_body').dir=mailLg==='ar'?'rtl':'ltr'}});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeF()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#cfm').classList.contains('on')){$('#cfmN').click();return}closeF();drawer(false);hist()}
else if(e.key==='Enter'&&e.target&&e.target.id==='gCode'&&!e.shiftKey){e.preventDefault();gateActivate()}});
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.k)OPEN[d.dataset.k]=d.open},true);
function finish(id,res){const it=S.items.find(i=>i.id===id);if(!it)return;
logAdd(it.t,cosOf(it),it.ty,res,{who:it.who||'',note:it.note||'',due:it.due});
const nd=it.rep?nextDue(it):null;if(nd){it.due=nd;toast(t('nextDue')+': '+day(it.due))}
else{it.done=true;it.doneAt=today();S.items=S.items.filter(i=>!i.done||i.doneAt>=addD(today(),-30));toast(t('done')+' ✓')}
openDone=null;save();render()}
document.addEventListener('click',e=>{const T=e.target;if(barred(T))return;
if(T.closest('#menu,#menu2')){drawer(!$('#side').classList.contains('on'));return}
if(T.id==='scrim'){drawer(false);return}
if(T.closest('#cosw,#cosw2')){drawer(false);goTo('pick');return}
if(T.closest('#side [data-v],#side [data-lang]'))setTimeout(()=>drawer(false),0);
const cdel=T.closest('[data-codel]');if(cdel){if(cdel.dataset.c==='1'){cfg().cos=cosList().filter(x=>x.k!==cdel.dataset.codel);save();render()}else{cdel.dataset.c='1';cdel.textContent='✓?';toast(t('coDelHint'))}return}
if(T.closest('#coadd')){const L=cosList().map(x=>({...x}));const pal=['#8b5cf6','#e5383b','#0e9f9a','#db2777','#d98a00'];L.push({k:'c'+uid().slice(0,5),ar:'',la:'',off:'',c:pal[L.length%pal.length]});cfg().cos=L;save();render();return}
if(T.closest('#mnew')){const m={id:uid(),co:CUR,from:CUR,to:[],cc:splitMails(cfg().cc||''),sub:'',body:'\n\n'+sigOf(CUR),st:'draft',at:today()};S.mails=arr(S.mails).concat(m);openMail(m);return}
const mf=T.closest('[data-mq],[data-munq],[data-med],[data-mdel]');if(mf){const id=mf.dataset.mq||mf.dataset.munq||mf.dataset.med||mf.dataset.mdel,m=arr(S.mails).find(x=>x.id===id);if(!m)return;
if(mf.dataset.mq){if(!arr(m.to).length){openMail(m);toast(t('mailNeedTo'));return}openMailApp(m)}
else if(mf.dataset.munq){m.st='draft';save();render()}
else if(mf.dataset.med)openMail(m);
else if(mf.dataset.c==='1'){S.mails=S.mails.filter(x=>x!==m);save();render();toast(t('deleted'))}else{mf.dataset.c='1';mf.textContent=t('sure')}return}
if(T.closest('#ownsum')){drawer(false);const ph=(cosList().find(x=>x.k===CUR)||{}).ph,w=window.open('about:blank','_blank');ownerLink(CUR).then(u=>{const m=ownerSummary(CUR)+'\n\n🔗 '+u;if(w)w.location=waTo(phoneIntl(ph),m);else location.href=waTo(phoneIntl(ph),m)});return}
const mb=T.closest('[data-mon]');if(mb){setMon(mb.dataset.mon);return}const mo=T.closest('[data-mop]');if(mo){MOP=MOP===mo.dataset.mop?'':mo.dataset.mop;render();return}
if(T.closest('[data-fin]')){need('fin').then(m=>{m.click(T);hist()}).catch(er=>{if(!er||er.message!=='version')toast(t('netErr'))});return}
if(T.closest('[data-of]')){need('of').then(m=>{m.click(T);hist()}).catch(er=>{if(!er||er.message!=='version')toast(t('netErr'))});return}
if(MOD.adm&&isAdmin()&&MOD.adm.click(T))return;
if(T.closest('#bkOutB,[data-bknow]')){backupOut();return}
if(T.closest('#bkInB,#gRestore')){$('#bkFile').click();return}
if(T.closest('#snapNow')){autoSnap(true).then(ok=>{toast(ok?t('snapSaved'):t('stErr'));fillSnaps()});return}
const sn=T.closest('[data-snap]');if(sn){snapRestore(sn.dataset.snap);return}
if(T.closest('[data-updgo]')){doUpdate();return}
if(T.closest('[data-renew]')){$('#gName').value=(lic()&&lic().n)||'';$('#gCode').value='';showGate('act');return}
if(T.closest('#gBack')){hideGate();return}
if(T.closest('#gPwGo')){const a=$('#gP1').value,b2=$('#gP2').value;if(a.length<4){$('#gErr2').textContent=t('pinShort');return}if(a!==b2){$('#gErr2').textContent=t('pinDiff');return}pinHash(a).then(h=>{cfg().pin=h;try{sessionStorage.setItem('mt-un',h)}catch(x){}save();hideGate();render()});return}
const pl=T.closest('[data-plan]');if(pl){const n=$('#gName').value.trim()||(lic()&&lic().n)||'';window.open(`https://wa.me/${DEV.phone}?text=${encodeURIComponent(t('waAsk')+' — '+(pl.dataset.plan==='3'?t('plan3')+' 29.90$':t('plan1')+' 12.90$')+(n?' — '+n:''))}`,'_blank','noopener');return}
if(T.closest('#botb')){const b=$('#bot');if(!b.hidden){b.hidden=true;return}b.hidden=false;if(!MOD.bot)$('#botm').innerHTML='<p>…</p>';
need('bot').then(m=>{m.draw();setTimeout(()=>$('#boti').focus(),30)}).catch(er=>{b.hidden=true;if(!er||er.message!=='version')toast(t('netErr'))});return}
if(T.closest('#botx')){$('#bot').hidden=true;return}
const kb=T.closest('[data-kb]');if(kb){if(MOD.bot)MOD.bot.kb(kb.dataset.kb);return}
const pk=T.closest('[data-pick]');if(pk){CUR=fco=pk.dataset.pick;view='today';sel=null;render();scrollTo(0,0);return}
const op=T.closest('[data-open]');if(op&&!T.closest('[data-st]')){curO=op.dataset.open;view='odet';render();scrollTo(0,0);return}
const exr=T.closest('[data-exrm]');if(exr){const x=arr(S.diib).find(r=>r.id===exr.closest('[data-xid]').dataset.xid);if(x){x.ex=arr(x.ex).filter(q2=>q2.id!==exr.dataset.exrm);save();render()}return}
const dxe=T.closest('[data-dxe]');if(dxe){const x=arr(S.diib).find(r=>r.id===dxe.dataset.dxe);if(x)openForm('diib',x);return}
const rcr=T.closest('[data-rcrm]');if(rcr){cfg().rcpt=arr(cfg().rcpt).filter(x=>x!==rcr.dataset.rcrm);save();render();return}
const lg=T.closest('[data-lang]');if(lg){LG=lg.dataset.lang;try{localStorage.setItem('mt-lang',LG)}catch(x){}render();status(stk);if(SAVE_ERR)serrTxt();drawBot();if(gateMode)showGate(gateMode,$('#gErr').textContent);if($('#lock').classList.contains('on'))showLock();return}
const nv=T.closest('[data-v]');if(nv&&!T.closest('#frm')){const v=nv.dataset.v;if(v==='oedit')openOEdit(null);else goTo(v);return}
const nw=T.closest('[data-new]');if(nw){openForm(nw.dataset.new);return}
const dy=T.closest('[data-day]');if(dy){sel=dy.dataset.day===today()?null:dy.dataset.day;render();return}
const co=T.closest('[data-co]');if(co){fco=co.dataset.co;render();return}
const of=T.closest('[data-ofl]');if(of){ofl=of.dataset.ofl;render();return}
const st=T.closest('[data-st]');if(st){const id=(st.closest('[data-oid]')||{}).dataset?.oid||curO,o=S.orders.find(x=>x.id===id);if(o){setStage(o,st.dataset.st,true);save();render();toast(sLabel(o,st.dataset.st)+' ✓')}return}
const tg=T.closest('[data-tg]');if(tg){const o=S.orders.find(x=>x.id===curO);if(o){const k=tg.dataset.tg;setStage(o,k,!sdone(o,k));save();render()}return}
const oc=T.closest('.card[data-oid],.mini [data-oid]');if(oc&&!T.closest('a,button')){curO=oc.dataset.oid;view='odet';render();scrollTo(0,0);return}
const a=T.closest('[data-a]');if(a){e.preventDefault();const id=a.closest('[data-id]').dataset.id,it=S.items.find(i=>i.id===id);if(!it)return;
if(a.dataset.a==='done'){openDone=openDone===id?null:id;OPEN['t'+id]=!!openDone;render()}else if(a.dataset.a==='snz'){it.due=addD(today(),1);save();render();toast(t('postponed'))}else openForm('item',it);return}
const s=T.closest('[data-s]');if(s){const x=S.sup.find(r=>r.id===s.closest('[data-sid]').dataset.sid);if(!x)return;
if(s.dataset.s==='edit')openForm('sup',x);else if(s.dataset.s==='ord'){openOEdit(null);draft.mf=x.n;draft.to=x.mail||'';render()}
else openForm('item',null,{who:x.n,ph:x.ph,cos:CO[x.co]?[x.co]:[],ty:'call',t:t('followWith')+' '+x.n});return}
if(view==='oedit'&&draft){
if(T.closest('#wadd')){readOForm();draft.widths.push({w:'',n:1});render();return}
if(T.closest('#ladd')){readOForm();draft.layers.push({m:'',t:''});render();return}
const wr=T.closest('[data-wrm]');if(wr){readOForm();draft.widths.splice(+wr.dataset.wrm,1);render();return}
const lr=T.closest('[data-lrm]');if(lr){readOForm();draft.layers.splice(+lr.dataset.lrm,1);render();return}
const lm=T.closest('[data-lm]');if(lm){readOForm();draft.layers[+lm.dataset.lm].m=lm.dataset.v2;render();return}
const lt=T.closest('[data-lt]');if(lt){readOForm();draft.layers[+lt.dataset.lt].t=lt.dataset.v2;render();return}
const ad=T.closest('[data-addr]');if(ad){readOForm();const L=arr(cfg().addrs).length?cfg().addrs:DEFADDR;draft.addr=L[+ad.dataset.addr].a;render();return}
const ci=T.closest('[data-city]');if(ci){$('#o_addr').value=ci.dataset.city+' — ';$('#o_addr').focus();return}}
if(view==='odet'){const o=S.orders.find(x=>x.id===curO);if(o){
if(T.closest('#omail')){const m=draftFor(o);save();openMail(m);return}
if(T.closest('#ocopy')){const m=mailText(o,'tr');copyTxt(m.sub+'\n\n'+m.body);return}
if(T.closest('#oedit')){openOEdit(o);return}
if(T.closest('#odup')){const c=JSON.parse(JSON.stringify(o));Object.assign(c,{id:uid(),no:'',sd:{},rw:'',paidAt:'',invDate:'',ihrDone:false,dd:'',agreed:'',agreedAt:''});delete c.created;draft=c;view='oedit';render();scrollTo(0,0);return}
if(T.closest('#paid')){need('fin').then(m=>{m.payOrder(o);TAP=true;hist()}).catch(er=>{if(!er||er.message!=='version')toast(t('netErr'))});return}
const up=T.closest('#unpay');if(up){if(up.dataset.c==='1'){o.paidAt='';S.pay=S.pay.filter(p=>p.oid!==o.id||p.file.id);S.pay.forEach(p=>{if(p.oid===o.id)p.oid=''});save();render()}else{up.dataset.c='1';up.textContent=t('sure')}return}
if(T.closest('#ihr')){o.ihrDone=!o.ihrDone;save();render();return}
const b=T.closest('#odel');if(b){if(b.dataset.c==='1'){S.orders=S.orders.filter(x=>x!==o);view='orders';save();render();toast(t('deleted'))}else{b.dataset.c='1';b.textContent=t('sure')}return}}}
const br=T.closest('[data-brand]');if(br){cfg().brand=br.dataset.brand;save();render();return}
if(T.closest('#adadd')){cfg().addrs=(arr(cfg().addrs).length?cfg().addrs:DEFADDR.map(x=>({...x}))).concat({n:'',a:''});save();render();return}
const adr=T.closest('[data-adrm]');if(adr){cfg().addrs=(arr(cfg().addrs).length?cfg().addrs:DEFADDR.map(x=>({...x})));cfg().addrs.splice(+adr.dataset.adrm,1);save();render();return}
if(T.closest('#pinOff')&&!isAdmin()){delete cfg().pin;save();render();toast(t('saved'));return}
if(T.closest('#lockNow')){showLock();return}
if(T.closest('#copy'))copySum();
if(T.closest('#alarmOk')){alarmOk();return}
if(T.closest('#nTest')){notify(t('testMsg'));return}
if(T.closest('#inst')){if(DK&&DK.install)DK.install.request().catch(()=>{});return}
if(T.closest('#nOn')){(async()=>{if(DK&&DK.notification&&DK.permissions){try{const r=await DK.permissions.request(['notifications']);NST=r.notifications}catch(err){}}
if(!nOn()&&typeof Notification!=='undefined'){try{await Notification.requestPermission()}catch(err){}}render();toast(t(nOn()?'notifYes':'notifNo'))})();return}
});
document.addEventListener('submit',e=>{const f=e.target;if(shut()&&f.id!=='gatef'&&f.id!=='lockf'){e.preventDefault();return}
if(MOD.fin&&MOD.fin.submit(f)){e.preventDefault();return}
if(f.classList.contains('res')){e.preventDefault();finish(f.dataset.id,f.r.value.trim())}
else if(f.id==='quick'){e.preventDefault();const tt=f.t.value.trim();if(!tt)return;const cs=[CUR];
S.items.push({id:uid(),done:false,t:tt,cos:cs.length?cs:[CUR],ty:'call',who:'',ph:'',due:sel||today(),tm:'',rep:'',pr:false,note:''});save();render();toast(t('added'));const n=$('#quick input[name=t]');if(n)n.focus()}
else if(f.id==='gatef'){e.preventDefault();if(gateMode==='act')gateActivate();else $('#gPwGo').click()}
else if(f.id==='cityf'){e.preventDefault();setCity($('#cityIn').value.trim())}
else if(f.id==='botf'){e.preventDefault();const v=$('#boti').value;$('#boti').value='';if(MOD.bot)MOD.bot.ask(v)}
else if(f.id==='oform'){e.preventDefault();saveOrder()}
else if(f.classList.contains('exf')){e.preventDefault();const x=arr(S.diib).find(r=>r.id===f.dataset.xid);if(!x)return;const amt2=num(f.amt.value);if(!amt2)return;x.ex=arr(x.ex).concat({id:uid(),d:f.d.value||today(),amt:amt2,note:f.note.value.trim()});logAdd('DİİB '+x.no+': +'+money(amt2,x.cur),[x.co],'paper','');save();render();toast(t('saved'))}
else if(f.id==='pinf'){e.preventDefault();const v=$('#pinNew').value;if(v.length<4){toast(t('pinShort'));return}pinHash(v).then(h=>{cfg().pin=h;try{sessionStorage.setItem('mt-un',h)}catch(x){}save();render();toast(t('pinOn'))})}
else if(f.id==='lockf'){e.preventDefault();unlock()}});
const TR=[{v:'pick',co:null,o:''}],sameP=(a,b)=>a.v===b.v&&a.co===b.co&&a.o===b.o;
let HD=0,TAP=false,CW=null,GT=null;
function trail(){const p={v:view,co:view==='pick'?null:CUR,o:view==='odet'?curO:''},T=TR[TR.length-1];if(sameP(p,T))return;
if(p.v==='pick')TR.length=1;
else{if(T.v==='oedit'||(T.v==='odet'&&p.v==='orders'))TR.pop();const i=TR.findIndex(e=>sameP(e,p));if(i>0)TR.splice(i,1);TR.push(p);if(TR.length>30)TR.splice(1,1)}
if(TAP)setTimeout(hist,0);clearTimeout(GT);GT=setTimeout(guard,80)}
function openP(p){const y=p.y||0;if(p.co!==CUR){CUR=p.co;if(CUR)fco=CUR}if(p.v==='odet')curO=p.o;goTo(p.v);scrollTo(0,y)}
function back(n){const l=topLayer();if(l){l[1]();TAP=false;n--}if(n<1)return;const gone=p=>p.co&&!CO[p.co];
TR.length=Math.max(1,TR.length-n);while(TR.length>1&&gone(TR[TR.length-1]))TR.pop();openP(TR[TR.length-1])}
function guard(){const on=!HGO&&!shut()&&depth()>HD;if(!on){if(CW){CW.destroy();CW=null}return}
if(CW||!window.CloseWatcher||!matchMedia('(pointer:coarse)').matches)return;
try{CW=new CloseWatcher();CW.onclose=()=>{CW=null;if(!shut())back(1);setTimeout(guard,0)}}catch(e){CW=null}}
const LAYERS=[[()=>$('#cfm').classList.contains('on'),()=>$('#cfmN').click()],[()=>gateMode==='act'&&licOk,()=>hideGate()],
[()=>$('#side').classList.contains('on'),()=>drawer(false)],[()=>!$('#bot').hidden,()=>{$('#bot').hidden=true}],[()=>$('#ov').classList.contains('on'),()=>closeF()],[()=>!!$('#ofed'),()=>MOD.of.shutEd()]];
const topLayer=()=>LAYERS.find(l=>l[0]());
const depth=()=>TR.length-1+(topLayer()?1:0);
let HGO=0;
const hgo=n=>{HGO=1;setTimeout(()=>{HGO=0},800);history.go(n)};
function hist(){if(HGO||shut())return;const n=depth();
try{if(n<HD){hgo(n-HD);HD=n}else if(TAP)while(HD<n)history.pushState({d:++HD},'')}catch(e){}guard()}
function onBack(e){const d=(e.state&&e.state.d)||0,n=HD-d,own=HGO;HGO=0;HD=d;TAP=false;
if(own||shut()||location.hash.includes('=')){guard();return}
if(n>0)back(n);else if(n<0){HD+=n;hgo(n)}
setTimeout(guard,0)}
document.addEventListener('click',()=>{TR[TR.length-1].y=scrollY},true);
['click','submit'].forEach(k=>document.addEventListener(k,()=>{TAP=true;setTimeout(hist,0)}));
document.addEventListener('input',e=>{const T=e.target;if(shut())return;if(form&&form.mod&&T.closest('#frm')){MOD[form.mod].input(T);return}if(MOD.fin&&MOD.fin.input(T))return;
if(T.id==='q'){q=T.value.trim().toLowerCase();const p=T.selectionStart;render();const n=$('#q');n.focus();n.setSelectionRange(p,p);return}
if(view==='oedit'&&draft){if(T.dataset.w!==undefined)draft.widths[+T.dataset.w][T.dataset.f]=T.value;else if(T.dataset.l!==undefined)draft.layers[+T.dataset.l][T.dataset.f]=T.value;else readOForm();oSums()}
if(T.dataset.ad!==undefined){cfg().addrs=(arr(cfg().addrs).length?cfg().addrs:DEFADDR.map(x=>({...x})));cfg().addrs[+T.dataset.ad][T.dataset.f]=T.value;save()}
if(T.dataset.snd){cfg().senders=cfg().senders||{};cfg().senders[T.dataset.snd]=T.value.trim();save()}
if(T.dataset.sig){cfg().sign=cfg().sign||{};cfg().sign[T.dataset.sig]=T.value;save()}
if(T.id==='ccIn'){cfg().cc=T.value.trim();save()}if(T.id==='waitIn'){cfg().wait=num(T.value)||3;save()}
if(view==='odet'){const o=S.orders.find(x=>x.id===curO);if(o&&T.id==='rw'){o.rw=T.value.trim();save();clearTimeout(rwT);rwT=setTimeout(()=>{render();const r=$('#rw');if(r){r.focus();r.setSelectionRange(r.value.length,r.value.length)}},900)}}});
let rwT;
document.addEventListener('change',e=>{const T=e.target;if(shut()&&T.id!=='bkFile')return;
if(T.dataset.ofu!==undefined||(T.dataset.ofc!==undefined)||(form&&form.mod&&T.closest('#frm'))){need('of').then(m=>m.change(T)).catch(e=>{if(!e||e.message!=='version')toast(t('netErr'))});return}
if(T.dataset.rd!==undefined){const L=[...T.files];T.value='';if(L.length)need('fin').then(m=>m.read(L)).catch(e=>{if(!e||e.message!=='version')toast(t('netErr'))});return}if(MOD.fin&&!shut()&&MOD.fin.change(T))return;
if(T.dataset.cok){const L=cosList().map(x=>({...x})),x=L.find(y=>y.k===T.dataset.cok);if(x){x[T.dataset.f]=T.dataset.f==='ib'?ibIn(T.value):T.value.trim();cfg().cos=L;save();render()}return}
if(T.id==='mibIn'){cfg().mib=ibIn(T.value);save();render();return}
if(T.name==='qco')T.closest('form').classList.remove('need');
if(view==='oedit'&&draft&&['pt','look','df','endless','urgent','inv','buyer'].includes(T.name)){readOForm();render()}
if(view==='odet'&&T.id==='invDate'){const o=S.orders.find(x=>x.id===curO);if(o){o.invDate=T.value;save();render()}}
if(view==='oedit'&&draft&&T.id==='imgf'&&T.files[0]){readOForm();toast(t('imgUp'));shrinkImg(T.files[0]).then(u=>{draft.img=u;render()}).catch(()=>toast(t('copyFail')))}
if(T.id==='bkFile'&&T.files[0]){backupIn(T.files[0]);T.value=''}
if(T.id==='lead'){lead=+T.value;try{localStorage.setItem('mt-lead',String(lead))}catch(x){}toast(t('saved'))}});
async function copySum(){const tt=today(),o=open().filter(i=>i.due<=tt).sort(byT);
let txt=t('sumHead')+' — '+day(tt)+'\n'+(o.length?o.map(i=>`${i.due<tt?'⚠ ':''}${i.tm?i.tm+' ':''}- ${i.t} [${cosOf(i).map(coName).join('/')}]${i.who?' — '+i.who:''}${i.ph?' '+i.ph:''}`).join('\n'):t('noTasks'));
const oa=S.orders.filter(x=>oState(x)!=='done').map(x=>[x,urgentAlerts(x)[0]]).filter(p=>p[1]);if(oa.length)txt+='\n\n'+t('orders')+':\n'+oa.map(([x,a])=>`- ${x.name}: ${a.m}`).join('\n');
copyTxt(txt)}
const BOTL=['مساعد البرنامج','Program yardımcısı','App assistant'];
const robotSvg=s=>`<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="4" r="2" fill="#fff"/><path d="M16 6v3" stroke="#fff" stroke-width="2"/><rect x="5" y="9" width="22" height="17" rx="6" fill="#fff"/><rect x="8" y="13" width="16" height="8" rx="4" fill="#121417"/><circle cx="12.5" cy="17" r="1.8" fill="#39d353"/><circle cx="19.5" cy="17" r="1.8" fill="#39d353"/><path d="M3 15v5M29 15v5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
function drawBot(){$('#botb').innerHTML=robotSvg(30);$('#botb').setAttribute('aria-label',tx(BOTL));if(MOD.bot)MOD.bot.draw()}
async function hash(s){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('mt|'+s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=0;for(const c of'mt|'+s)h=(h*31+c.charCodeAt(0))|0;return'x'+h}}
const PBK=100000,b64e=u=>btoa(String.fromCharCode(...u)),b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pbk(pin,salt,it){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt,iterations:it},k,256))}
async function pinHash(pin){const s=crypto.getRandomValues(new Uint8Array(16));return'p2$'+PBK+'$'+b64e(s)+'$'+b64e(await pbk(pin,s,PBK))}
async function pinMatch(pin,st){if(!st)return false;st=String(st);
if(st.startsWith('p2$')){const p=st.split('$');if(p.length!==4)return false;try{return b64e(await pbk(pin,b64d(p[2]),Math.min(1e6,+p[1]||PBK)))===p[3]}catch(e){return false}}
return(await hash(pin))===st}
const PINF=()=>{try{return JSON.parse(localStorage.getItem('mh-pinf')||'{}')||{}}catch(e){return{}}};
const pinWait=()=>Math.max(0,Math.ceil(((+PINF().u||0)-Date.now())/1000));
function pinFail(){const n=(+PINF().n||0)+1,o={n};if(n>=5)o.u=Date.now()+Math.min(900,30*2**(n-5))*1000;try{localStorage.setItem('mh-pinf',JSON.stringify(o))}catch(e){}return!!o.u}
const pinGood=()=>{try{localStorage.removeItem('mh-pinf')}catch(e){}};
function showLock(){const was=LOCKED;LOCKED=true;if(!was)render();$('#lockLogo').innerHTML=logoSvg(64);$('#lockT').textContent=tx(brand().n);$('#pin').placeholder=t('enterPin');$('#lockB').textContent=t('unlock');$('#lockSub').textContent=t('enterPin');$('#lockBy').innerHTML=`${t('cred1')} <b>Suhaib Ahmed</b> ©`;$('#lockLang').innerHTML=langBtns();$('#lockE').textContent='';try{sessionStorage.removeItem('mt-un')}catch(e){}$('#lock').classList.add('on');lockTick();setTimeout(()=>$('#pin').focus(),50)}
function lockTick(){clearTimeout(lockTick.h);if(!$('#lock').classList.contains('on'))return;const w=pinWait(),b=$('#lockB'),e=$('#lockE');
if(w>0){b.disabled=true;e.textContent=t('pinWait').replace('{s}',w);e.dataset.w='1';lockTick.h=setTimeout(lockTick,1000)}
else{b.disabled=false;if(e.dataset.w){e.textContent='';delete e.dataset.w}}}
async function unlock(){if(pinWait()>0){lockTick();return}const v=$('#pin').value,b=$('#lockB');if(!v)return;b.disabled=true;
try{const st=cfg().pin;
if(await pinMatch(v,st)){pinGood();if(!String(st).startsWith('p2$')){cfg().pin=await pinHash(v);save()}
try{sessionStorage.setItem('mt-un',cfg().pin)}catch(x){}LOCKED=false;$('#lock').classList.remove('on');$('#pin').value='';$('#lockE').textContent='';render()}
else{$('#pin').value='';$('#lockE').textContent=t('wrong');if(pinFail())lockTick()}}
finally{if(pinWait()<=0)b.disabled=false}}
function checkLock(){const p=cfg().pin;if(!p){LOCKED=false;$('#lock').classList.remove('on');return}let u=null;try{u=sessionStorage.getItem('mt-un')}catch(e){}if(u!==p)showLock()}
let DK=null,NST='prompt',INS='unavailable',lead=10;
try{const v=localStorage.getItem('mt-lead');if(v!==null)lead=+v}catch(e){}
const nOn=()=>!!((DK&&DK.notification&&NST==='granted')||(typeof Notification!=='undefined'&&Notification.permission==='granted'));
let SENT={};try{SENT=JSON.parse(localStorage.getItem('mt-sent')||'{}')}catch(e){}
const sent=k=>!!(SENT[today()]&&SENT[today()].includes(k));
const mark=k=>{const tt=today();SENT={[tt]:(SENT[tt]||[]).concat(k)};try{localStorage.setItem('mt-sent',JSON.stringify(SENT))}catch(e){}};
function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=880;g.gain.setValueAtTime(.15,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.7);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+.7)}catch(e){}}
let ALQ=null;
function alarm(body){const el=$('#alarm');beep();if(el.classList.contains('warn')){ALQ=body;return}el.querySelector('p').textContent=body;el.classList.add('on')}
function alarmOk(){const el=$('#alarm');el.classList.remove('on','warn');if(ALQ){const b=ALQ;ALQ=null;alarm(b)}}
async function notify(body){alarm(body);
if(DK&&DK.notification&&NST==='granted'){try{await DK.notification.show({body:body.slice(0,300)});return}catch(e){}}
try{if(typeof Notification!=='undefined'&&Notification.permission==='granted'){const r=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();if(r)r.showNotification(tx(brand().n),{body,icon:'icon-192.png',badge:'icon-192.png'});else new Notification(tx(brand().n),{body})}}catch(e){}}
const hm=()=>{const d=new Date();return d.getHours()*60+d.getMinutes()};
const toMin=s=>{const p=String(s).split(':').map(Number);return p[0]*60+(p[1]||0)};
function tick(){if(!licOk)return;const tt=today(),now=hm();
for(const it of open()){if(it.due!==tt||!it.tm)continue;const k=it.id+'@'+tt+'@'+it.tm,lf=toMin(it.tm)-now;
if(sent(k))continue;if(lf<-30){mark(k);continue}
if(lf<=lead){mark(k);notify((lf>0?lf+' '+t('min'):'⏰')+' ('+it.tm+'): '+it.t+(it.who?' — '+it.who:''))}}
if(!sent('sum')&&now>=8*60+30){mark('sum');const c=COK.map(k=>counts(k)).reduce((a,b)=>{for(const k in b)a[k]=(a[k]||0)+b[k];return a},{}),p=[];
if(c.tod)p.push(c.tod+' '+t('dueToday'));if(c.late)p.push(c.late+' '+t('late'));if(c.ordWarn)p.push(c.ordWarn+' '+t('upOrders'));if(c.pay)p.push(c.pay+' '+t('payDue'));
if(p.length)notify(t(now<720?'morning':'evening')+' '+userName()+': '+p.join('، '))}
if(now>=9*60&&!sent('ihr')&&S.ihr.length){mark('ihr');const L=ihrRemind();if(L.length)notify(L.join('\n'))}
if(now>=9*60+30&&!sent('res')){mark('res');const L=resRemind();if(L.length)notify(L.join('\n'))}
if(now>=9*60&&!sent('acc')){const L=COK.filter(c=>accSt(c).on);if(L.length){mark('acc');notify(t('xAccN').replace('{m}',ymName(accSt(L[0]).ym)).replace('{c}',L.map(coName).join('، ')))}}
if(DK&&DK.app&&DK.app.dock){const c={late:COK.reduce((a,k)=>a+alertN(k),0),tod:0};DK.app.dock.setBadge(c.late+c.tod?String(c.late+c.tod):'').catch(()=>{})}}
function drawIcon(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),b=brand();x.fillStyle=b.c;x.beginPath();x.roundRect?x.roundRect(0,0,256,256,64):x.rect(0,0,256,256);x.fill();
const img=new Image();img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="256" height="256">${b.p}</svg>`);return new Promise(r=>{img.onload=()=>{x.drawImage(img,0,0);r(c.toDataURL('image/png'))};img.onerror=()=>r(c.toDataURL('image/png'))})}
function nPanel(){const on=nOn();return`<div class="panel"><h3>🔔 ${t('notifT')}</h3><p class="sub" style="margin:0 0 8px">${on?t('notifOn'):t('notifOff')}</p><label>${t('before')}<select id="lead">${[0,5,10,15,30,60].map(m=>`<option value="${m}"${m===lead?' selected':''}>${m?m+' '+t('min'):t('onTime')}</option>`).join('')}</select></label><div class="acts">${on?'':`<button class="pri" id="nOn">${t('notifBtn')}</button>`}${INS==='available'?`<button id="inst">${t('install')}</button>`:''}<button id="nTest">${t('notifTest')}</button></div><p class="sub" style="margin:8px 0 0;font-size:12px">${t('notifNote')}</p></div>`}
const APP_URL='https://abojad94.github.io/mihwar',APP_VERSION='1.7.1-eb000f',DEV={phone:'905308668226'};
const userName=()=>{const n=(lic()&&lic().n)||'';return n.trim().split(/\s+/)[0]||''};
const cityOf=()=>cfg().city||{n:'Mersin',ctry:'Türkiye',lat:36.8121,lon:34.6415};
async function loadWx(force){const c=cityOf(),key=c.lat+','+c.lon;
try{const k=JSON.parse(localStorage.getItem('mh-wx')||'null');if(k&&k.key===key){WX=k.w;if(!force&&Date.now()-k.ts<36e5)return}}catch(e){}
try{const r=await fetch(SK.url(c.lat,c.lon));const j=await r.json();if(!j.current)return;
const wt=Date.parse(j.current.time+'Z')-(+j.utc_offset_seconds||0)*1000;if(wt>TM.now()+72e5){TM.server(wt);licRecheck()}
WX={city:c.n,country:c.ctry,at:'',...SK.wx(j,today())};
try{localStorage.setItem('mh-wx',JSON.stringify({key,ts:Date.now(),w:WX}))}catch(e){}if(view==='today'||view==='pick')render()}catch(e){}}
async function setCity(name){if(!name)return;try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(name)}&count=1&language=${LG}`);const j=await r.json(),x=j.results&&j.results[0];if(!x){toast(t('cityNo'));return}
cfg().city={n:x.name,ctry:x.country||'',lat:x.latitude,lon:x.longitude};save();await loadWx(true);render();toast(t('saved'))}catch(e){toast(t('cityNo'))}}
function MHreg(n,v,fn){const P=PEND[n];if(!P)return;if(v!==APP_VERSION){updBanner();P.rej(new Error('version'));return}try{MOD[n]=fn(api())}catch(e){console.error(e)}}
window.MHreg=MHreg;
const api=()=>({payO,payF,SEEN,seenT,$,t,tx,esc,ic,num,money,sec,isOpen,OPEN,uid,toast,coName,coPills,cosList,cfg,save,brand,leftDays,fmtD,dayStr,dayStart,render,askConfirm,copyTxt,isAdmin,ownerData,waTo,phoneIntl,robotSvg,
IDB,B32,LIC_EPOCH,TRIAL_DAYS,PLAN,APP_URL,normName,hexU,codeFmt,codeKey,codeVerify,licFp,addMonthsUTC,isOldCode,fmt,chips,mq,CURS,segBtns,openDlg,closeF,FILES,need,today,hhmm,day,sday,fday,ymName,logAdd,goTo,LOC,UNITS,INVT,tyL,invSign,tySide,invSide,invRet,amtT,usT,liT,usSum,usdOn,loadKur,perName,rcTot,rcvL,rcvV,rcvSub,invL,invV,invSub,kdvBal,kdvMoves,accSt,accTxt,accKey,newF,sgnd,balT,r2,pdfName,kdvMon,monBar,finMonths,inMon,setMon,monN,monY,mot,ihrSt,ihrIn,ihrBy,ihrMot,ihrL,ihrV,ihrSub,ihrPc,kg3,kgT,okDate,supCard,cKey,rnoT,rdBtn,addD,trade,trSum,invCo,goodsT,irsT,filed,fileNm,diff,ltr,liT,paySide,payA,payS,payT,payM,paySub,payL,payV,paySum,payTot,payDue,payDueL,payDueT,amt,DOCK,docK,docM,docSt,docsOf,docWarn,docL,docV,kept,opV,RSV,RKD,REV_D,rsSites,rsName,rkAt,rkDue,rkT,resOpen,resSt,resLine,shut,oState,OFF,ymd,HEXC,step(){TAP=true;hist()},
newOrder(v){openOEdit(null);Object.assign(draft,v);render();return draft.id},get MON(){return MON},
setCo(k){if(CO[k])CUR=fco=k},clearQ(){q=''},get q(){return q},get S(){return S},get form(){return form},get CUR(){return CUR},get view(){return view},get LG(){return LG}});
const PART={adm:'admin.js',bot:'bot.js',fin:'fin.js',pdf:'pdfv.js',rd:'read.js',oc:'ocr.js',of:'ofis.js'};
function need(n){if(MOD[n])return Promise.resolve(MOD[n]);if(PEND[n])return PEND[n].p;let res,rej;const p=new Promise((a,b)=>{res=a;rej=b});PEND[n]={p,res,rej};
const s=document.createElement('script');s.src=PART[n]+'?v='+APP_VERSION;
s.onload=()=>{delete PEND[n];if(MOD[n])res(MOD[n]);else rej(new Error('load'))};s.onerror=()=>{delete PEND[n];s.remove();rej(new Error('net'))};document.head.appendChild(s);return p}
const skel=()=>`<div class="skw" aria-hidden="true"><div class="sk" style="height:64px"></div><div class="sk" style="height:120px"></div><div class="sk" style="height:220px"></div></div>`;
function lazyView(n){need(n).then(()=>render()).catch(e=>{if(e&&e.message!=='version')toast(t('netErr'))});return skel()}
const updBanner=()=>document.querySelectorAll('[data-upd]').forEach(el=>{el.hidden=false});
const TM={l:0,sk:0,b:0,p:0,has:false,rd:false,
init(){try{const j=JSON.parse(localStorage.getItem('mh-t')||'{}');this.set(j)}catch(e){this.set({})}},
set(j){this.l=+j.l||0;this.sk=+j.s||0;this.has=this.l>0;this.b=Math.max(Date.now()+this.sk,this.l);this.p=performance.now()},
async more(){if(!this.has)try{const j=await IDB.get('t');if(j)this.set(j)}catch(e){}this.rd=true},
now(){const n=Math.max(this.b+performance.now()-this.p,Date.now()+this.sk);if(n>this.l+6e4){this.l=n;this.keep()}return n},
server(ms){if(!(ms>16e11))return;this.sk=ms-Date.now();this.b=ms;this.p=performance.now();this.l=ms;this.keep()},
keep(){const j={l:Math.round(this.l),s:Math.round(this.sk)};try{localStorage.setItem('mh-t',JSON.stringify(j))}catch(e){}if(this.rd)IDB.set('t',j).catch(()=>{})}};
const LIC_PUB={kty:'EC',crv:'P-256',x:'FeXVCIPMTDE8aqWPXAU912XPtfxxdpjiONsPlqYGJZs',y:'q9ctT0XEoRScA5uUchh9vcXnGtctHPbE3kWZTYTa1IA'};
const LIC_EPOCH=Date.UTC(2024,0,1),DAYMS=864e5,LEGACY_UNTIL=Date.UTC(2027,2,1),TRIAL_DAYS=3,PLAN={1:12.9,3:29.9};
const B32='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
async function sha(s){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const normName=s=>String(s||'').normalize('NFKC').replace(/İ/g,'i').toLowerCase().replace(/[​-‏‪-‮⁦-⁩﻿­]/g,'').replace(/[ً-ٰٟـ̇]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ı/g,'i').replace(/\s+/g,' ').trim();
const codeKey=s=>String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
const codeFmt=s=>{const k=codeKey(s);return k.slice(0,2)+'-'+(k.slice(2).match(/.{1,5}/g)||[]).join('-')};
const hexU=u=>[...u].map(x=>x.toString(16).padStart(2,'0')).join('');
function b32dec(s){const o=[];let bits=0,val=0;for(const ch of s){const v=B32.indexOf(ch);if(v<0)return null;val=(val<<5)|v;bits+=5;if(bits>=8){bits-=8;o.push((val>>bits)&255);val&=(1<<bits)-1}}return val?null:new Uint8Array(o)}
function codeParse(s){const m=/^M([HTS])([A-Z2-9]{109})$/.exec(codeKey(s));if(!m)return null;const u=b32dec(m[2]);if(!u||u.length<68)return null;
const p=u.slice(0,4),ty=p[0]&15;if((p[0]>>4)!==1||ty>3||'HHTS'[ty]!==m[1])return null;return{p,sig:u.slice(4,68),ty,day:(p[1]<<8)|p[2],dur:p[3]}}
let PUBK=null;
const pubKey=()=>PUBK||(PUBK=crypto.subtle.importKey('jwk',LIC_PUB,{name:'ECDSA',namedCurve:'P-256'},false,['verify']));
async function codeVerify(n,s){const c=codeParse(s);if(!c||!normName(n))return null;
try{const k=await pubKey(),m=new TextEncoder().encode('MHL1|'+normName(n)+'|'+hexU(c.p)),chk=x=>crypto.subtle.verify({name:'ECDSA',hash:'SHA-256'},k,x,m);
const bad=c.sig.slice();bad[Math.random()*64|0]^=1+(Math.random()*255|0);
const[a,b]=Math.random()<.5?[await chk(c.sig),await chk(bad)]:[await chk(bad),await chk(c.sig)].reverse();
return a===true&&b===false?c:null}catch(e){return null}}
const addMonthsUTC=(ts,m)=>{const d=new Date(ts);d.setUTCMonth(d.getUTCMonth()+m);return d.getTime()};
const licFp=s=>{const c=codeParse(s);return sha(c?'fp|'+hexU(c.p)+hexU(c.sig.slice(0,32)):codeKey(s)).then(h=>h.slice(0,10))};
let RV=[];try{RV=JSON.parse(localStorage.getItem('mh-rv')||'[]');if(!Array.isArray(RV))RV=[]}catch(e){RV=[]}
const revoked=fp=>!!fp&&RV.includes(fp);
const dayStr=(off=0)=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+off);return ymd(d).replace(/-/g,'')};
const dayStart=ds=>new Date(+ds.slice(0,4),+ds.slice(4,6)-1,+ds.slice(6,8)).getTime();
const leftDays=ms=>Math.max(0,Math.ceil(ms/864e5));
const fmtD=ts=>ts?new Date(ts).toLocaleDateString(LOC(),{day:'numeric',month:'short',year:'numeric'}):'—';
const lic=()=>(S.cfg||{}).license||null;
const _K=['mH7','-qZ2x','Lr9-T','wPk4e','-81'].join('');
const isOldCode=c=>/^M[HTS][A-Z2-9]{10}$/.test(codeKey(c));
const oldNorm=s=>String(s||'').trim().replace(/\s+/g,' ').toLowerCase();
async function oldCode(key,pre){const h=await sha(_K+'|'+key);let c='';for(let i=0;i<10;i++)c+=B32[parseInt(h.substr(i*2,2),16)%32];return pre+c}
async function oldCheck(L){const k=codeKey(L.c);if(!isOldCode(k))return null;const n=oldNorm(L.n);
if(L.t){if(!/^\d{8}$/.test(L.iss||'')||await oldCode('T|'+n+'|'+L.iss,'MT')!==k)return null;return{ty:2,exp:dayStart(L.iss)+TRIAL_DAYS*DAYMS}}
if(L.s){const m=+L.m;if(!(m===1||m===3)||!/^\d{8}$/.test(L.st||'')||await oldCode('S|'+n+'|'+m+'|'+L.st,'MS')!==k)return null;const d=new Date(dayStart(L.st));d.setMonth(d.getMonth()+m);return{ty:3,exp:d.getTime()}}
if(await oldCode('U|'+n,'MH')===k||await oldCode('A|'+n,'MH')===k)return{ty:0,exp:LEGACY_UNTIL};return null}
const legacyFp=L=>sha('old|'+codeKey(L.c)+'|'+oldNorm(L.n)).then(h=>h.slice(0,16));
let LEGREC=null;
async function legacyInit(){let r=null;try{r=localStorage.getItem('mh-lm')}catch(e){}if(r==null)try{r=await IDB.get('legacy')}catch(e){}
if(r==null){const L=lic();r=L&&L.c&&isOldCode(L.c)?await legacyFp(L):'-'}
LEGREC=r;try{localStorage.setItem('mh-lm',r)}catch(e){}IDB.set('legacy',r).catch(()=>{})}
async function licCheck(L){if(!L||!L.n||!L.c)return{ok:false};
const fp=await licFp(L.c),c=await codeVerify(L.n,L.c),o=c?null:await oldCheck(L);
if((c||o)&&revoked(fp))return{ok:false,why:'rev',fp};
if(c){const start=LIC_EPOCH+c.day*DAYMS,exp=c.ty===2?start+c.dur*DAYMS:c.ty===3?addMonthsUTC(start,c.dur):0;
return{ok:true,ty:c.ty,admin:c.ty===1,start,exp,fp}}
if(o)return LEGREC&&LEGREC===await legacyFp(L)?{ok:true,ty:o.ty,legacy:true,exp:Math.min(o.exp,LEGACY_UNTIL),fp}:{ok:false,why:'legacy'};
return{ok:false}}
const LIC={st:{ok:false},get(){return this.st}};
const isAdmin=()=>!!(LIC.st.ok&&LIC.st.admin);
const licRank=s=>!s||!s.ok||(s.exp&&TM.now()>=s.exp)?0:s.admin?5:s.legacy?1:s.ty===0?4:s.ty===3?3:2;
let gateMode=null,licOk=false,ACT=null,LOCKED=false;
const shut=()=>LOCKED||!licOk;
const barred=T=>shut()&&!T.closest('#gate,#alarm,#cfm,[data-upd]'+(LOCKED?',#lock':',#serr'));
function showGate(mode,msg){gateMode=mode;$('#gate').classList.add('on');$('#gLogo').innerHTML=logoSvg(64);$('#gT').textContent=tx(brand().n);
$('#gAct').hidden=mode!=='act';$('#gPw').hidden=mode!=='pw';
$('#gSub').textContent=t('gSub');$('#gName').placeholder=t('gName');$('#gCode').placeholder=t('gCodePh');$('#gGo').textContent=t('gGo');$('#gErr').textContent=msg||'';
$('#gPlans').innerHTML=`<button type="button" data-plan="1"><b>${t('plan1')}</b><span>12.90$</span></button><button type="button" data-plan="3" class="best"><i>${t('offer')}</i><b>${t('plan3')}</b><span>29.90$ <s>38.70$</s></span></button><p>${t('trialHint')}</p>`;
$('#gWa').href=`https://wa.me/${DEV.phone}?text=${encodeURIComponent(t('waAsk'))}`;$('#gWa').textContent=t('gWa');$('#gRestore').textContent=t('gRestore');
let ok='';try{ok=localStorage.getItem('mh-owner-k')||''}catch(e){}$('#gOwn').hidden=!ok||mode!=='act'||licOk;$('#gOwn').innerHTML=mot('addh',34)+' '+t('gOwn');
$('#gBack').hidden=!licOk;$('#gBack').textContent=t('back');
$('#gPwSub').textContent=t('gPwSub');$('#gP1').placeholder=t('pinNew');$('#gP2').placeholder=t('pinAgain');$('#gPwGo').textContent=t('save');
$('#gby').innerHTML=`${t('cred1')} <b>Suhaib Ahmed</b> ©`;$('#glang').innerHTML=langBtns();
setTimeout(()=>{const x=mode==='act'?($('#gName').value?$('#gCode'):$('#gName')):$('#gP1');if(x)x.focus()},80)}
const hideGate=()=>{$('#gate').classList.remove('on');gateMode=null};
async function runGate(){const L=lic();let st;try{st=await licCheck(L)}catch(e){st={ok:false}}
const ask=m=>{showGate('act',m);if(L&&L.n&&!$('#gName').value)$('#gName').value=L.n;return false};
if(st.ok&&st.exp&&TM.now()>=st.exp){LIC.st={...st,ok:false,expired:true};licOk=false;return ask(t(st.legacy&&st.ty===0?'codeLegacy':st.ty===2?'trialOver':'subOver'))}
LIC.st=st;licOk=st.ok;
if(!st.ok)return ask(st.why==='rev'?t('codeRev'):st.why==='legacy'?t('codeLegacy'):'');
try{if(isAdmin())localStorage.setItem('mh-adm','1');else localStorage.removeItem('mh-adm')}catch(e){}
if(!cfg().pin&&isAdmin()){showGate('pw');return true}
hideGate();checkLock();if(isAdmin())need('adm').then(m=>m.boot()).catch(()=>{});return true}
function licRecheck(){const st=LIC.st,now=TM.now(),over=!!st.exp&&now>=st.exp;
if(st.ok?over||revoked(st.fp):(st.expired&&!over)||(st.why==='rev'&&!revoked(st.fp)))runGate().then(()=>render())}
async function gateActivate(){const n=$('#gName').value.trim(),c=$('#gCode').value;if(!n||!codeKey(c)){$('#gErr').textContent=t('gNeed');return}
const b=$('#gGo');b.disabled=true;b.textContent='…';
try{if(isOldCode(c)){$('#gErr').textContent=t('codeLegacy');return}
const v=await codeVerify(n,c);if(!v){$('#gErr').textContent=t('codeBad');return}
if(revoked(await licFp(c))){$('#gErr').textContent=t('codeRev');return}
const start=LIC_EPOCH+v.day*DAYMS,exp=v.ty===2?start+v.dur*DAYMS:v.ty===3?addMonthsUTC(start,v.dur):0;
if(exp&&TM.now()>=exp){$('#gErr').textContent=t('codeOld');return}
cfg().license={n,c:codeFmt(c)};save();$('#gCode').value='';if(await runGate())render()}
finally{b.disabled=false;b.textContent=t('gGo')}}
function actParse(s){const m=String(s||'').replace(/\s+/g,'').match(/#act=([A-Za-z0-9_-]{1,240})\.(M[HTS][A-Z2-9]{109})/);if(!m)return null;
try{const n=new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)));return{n:n.trim().slice(0,80),c:codeFmt(m[2])}}catch(e){return null}}
function codeFromText(s){const a=actParse(s);if(a)return a;const f=String(s||'').replace(/\s+/g,'').toUpperCase().match(/M[HTS](?:-?[A-HJ-NP-Z2-9]){109}/);if(!f)return null;
const nm=String(s).match(/(?:الاسم|Ad|Name)\s*[:：]\s*([^\n\r]+)/i);return{n:nm?nm[1].trim().slice(0,80):'',c:codeFmt(f[0])}}
function trialBar(){const st=LIC.st;if(!st.ok)return'';const now=TM.now();
if(st.ty===2){const ms=Math.max(0,st.exp-now),d=Math.floor(ms/864e5),h=Math.ceil((ms%864e5)/36e5);return`<div class="tbar"><span>${t('trialBar')} · ${d>0?d+' '+t('days')+' ':''}${h} ${t('hours')}<small>${t('priceTxt')}</small></span><button data-renew>${t('subscribe')}</button></div>`}
if(st.ty===3&&st.exp-now<5*864e5)return`<div class="tbar"><span>${t('subEnds')} ${leftDays(st.exp-now)} ${t('days')}<small>${t('priceTxt')}</small></span><button data-renew>${t('renew')}</button></div>`;
return''}
function legacyBar(){const st=LIC.st;if(!st.ok||!st.legacy)return'';
return`<div class="tbar"><span>${esc(t('legacyBar').replace('{d}',fmtD(LEGACY_UNTIL-DAYMS)))}</span><a class="btn" href="https://wa.me/${DEV.phone}?text=${encodeURIComponent(t('waNew')+(lic()&&lic().n?' — '+lic().n:''))}" target="_blank" rel="noopener">${t('legacyAsk')}</a></div>`}
const topBars=()=>legacyBar()+trialBar()+bkNag();
async function adminKeyImport(j){try{const k=j.jwk||{};if(k.x!==LIC_PUB.x||k.y!==LIC_PUB.y||!k.d)throw new Error('mismatch');
const key=await crypto.subtle.importKey('jwk',{kty:'EC',crv:'P-256',x:k.x,y:k.y,d:k.d},{name:'ECDSA',namedCurve:'P-256'},false,['sign']);
const probe=new TextEncoder().encode('mihwar-key-check|'+Date.now()),A={name:'ECDSA',hash:'SHA-256'};
if(!(await crypto.subtle.verify(A,await pubKey(),await crypto.subtle.sign(A,key,probe),probe)))throw new Error('mismatch');
await IDB.set('adminKey',key);
if(j.n&&j.code&&await codeVerify(j.n,j.code)){cfg().license={n:j.n,c:codeFmt(j.code)};save()}
if(MOD.adm)MOD.adm.keyReset();toast(t('keyOk'));if(await runGate())render()}catch(e){console.warn(e);toast(t('keyBad'))}}
const phoneIntl=s=>{let d=String(s||'').replace(/\D/g,'');if(!d)return'';if(d.startsWith('00'))d=d.slice(2);if(d.startsWith('0'))d='90'+d.slice(1);else if(d.length===10&&d.startsWith('5'))d='90'+d;return d};
const waTo=(ph,msg)=>`https://wa.me/${ph||''}?text=${encodeURIComponent(msg)}`;
function ownerSummary(co){const tt=today(),L=S.log.filter(l=>l.d===tt&&arr(l.cos).includes(co)),I=open().filter(i=>cosOf(i).includes(co)&&i.due<=tt).sort(byT),O=S.orders.filter(o=>o.buyer===co&&oState(o)!=='done');
let s=`📋 ${OFF[co]||coName(co)} — ${day(tt)}\n\n✅ ${t('ownDone')}:\n`+(L.length?L.map(l=>`- ${l.tm?l.tm+' ':''}${l.t}${l.r?' ('+l.r+')':''}`).join('\n'):'—');
s+=`\n\n⏳ ${t('ownOpen')}:\n`+(I.length?I.map(i=>`- ${i.t}${i.due<tt?' ⚠':''}`).join('\n'):'—');
if(O.length)s+=`\n\n📦 ${t('orders')}:\n`+O.map(o=>{const c=oCur(o),n=oNext(o);return`- ${o.name} (${oPct(o)}%): ${c?sLabel(o,c):t('st_new')}${n?' → '+sLabel(o,n):''}`}).join('\n');
const P=S.pay.filter(p=>p.co===co&&p.d===tt),D=payDueL(co).filter(o=>diff(payDue(o),tt)<=7);
const R=resOpen(co);if(R.length)s+=`\n\n⚠ ${t('res')}:\n`+R.map(x=>`- ${tx(RKD[x.k].n)}: ${x.t} (${resSt(x).x})`).join('\n');
if(P.length)s+=`\n\n💰 ${t('pays')}:\n`+P.map(p=>`- ${payT(p)}: ${p.party} — ${payA(p)}`).join('\n');
if(D.length)s+=`\n\n⏰ ${t('payDue')}:\n`+D.map(o=>`- ${o.name} — ${money(amt(o).tot,o.cur)} (${payDueT(o)})`).join('\n');
return s+`\n\n— ${tx(brand().n)}`}
function ownerHist(co,from){const g={};S.log.filter(l=>l.d>=from&&l.d<=today()&&arr(l.cos).includes(co)).slice(0,400).forEach(l=>(g[l.d]=g[l.d]||[]).push(l));
return Object.keys(g).sort().reverse().map(d=>({d,n:day(d,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),x:g[d].map(l=>({k:own(TYC,l.ty)?l.ty:'',h:l.tm||'',t:l.t||'',y:own(TYC,l.ty)?t('ty_'+l.ty):'',r:l.r||'',rl:l.r&&(l.due||!['order','pay'].includes(l.ty))?1:0,w:l.who||'',o:l.note||'',p:l.due&&l.due!==d?day(l.due):''}))}))}
function finData(co,days,ready,lim){const from=days?'':today(),b=kdvBal(co),mv=kdvMoves(co),a=accSt(co),mine=L=>L.filter(x=>x.co===co&&x.d>=from).sort(newF).slice(0,lim);
return{k:{v:balT(b.v),g:b.v<0?1:0,o:balT(b.o),d:b.d?fday(b.d):'',i:sgnd(b.i),u:sgnd(-b.u)},a:{s:a.done?'ok':a.on?'on':'no',m:ymName(a.ym),t:accTxt(co)},
ms:days?finMonths(co).slice(0,36).map(m=>{const x=kdvMon(co,m);return{k:m,n:monN(m),y:monY(m),i:sgnd(x.i),u:sgnd(-x.u),e:x.e===null?'':balT(x.e)}}):[],
ys:days?[...new Set(finMonths(co).map(m=>m.slice(0,4)))].slice(0,8).map(y=>{const x=kdvMon(co,y);return{k:y,i:sgnd(x.i),u:sgnd(-x.u),e:x.e===null?'':balT(x.e)}}):[],
...(days?{...trOwn(co,lim,ready),xl:ihrL(),x:ihrIn(co).sort(ihrBy).slice(0,Math.min(lim,300)).map(x=>{const s=ihrSt(x);return{p:x.d.slice(0,7),t:x.no,m:ihrSub(x),a:kgT(s.left),s:s.s,w:s.warn?1:0,y:ihrMot(s.s),x:s.txt,c:ihrPc(x),v:ihrV(x),o:x.out.slice(-30).map(e=>({d:fday(e.d),k:kgT(e.kg),n:e.no}))}})}:{}),
rl:rcvL(),r:mine(S.rc).map(r=>({p:r.d.slice(0,7),t:r.item,a:rcTot(r)?money(rcTot(r),r.cur):'',m:rcvSub(r),n:r.inv?1:0,v:rcvV(r),...(days?{w:irsW([r],false,ready)}:{})})),
il:invL(),i:mine(S.inv).map(i=>({...(i.rj?{y:'rej',j:t('cJ1')}:{y:i.ty}),p:i.d.slice(0,7),t:i.party,a:amtT(i),m:invSub(i),x:i.rj?t('cJ1'):sgnd(invSign(i)*i.tax),u:!i.rj&&invSign(i)>0?1:0,g:invSide(i)>0?1:0,b:i.id in mv?balT(mv[i.id]):'',v:invV(i),...(days&&i.file.id?{f:{i:i.file.id,c:ready?ready(i.file):0,n:pdfName(i)}}:{})})),
pl:payL(),p:mine(S.pay).map(p=>({p:p.d.slice(0,7),t:p.party,m:paySub(p),a:payS(p),g:p.dir==='in'?1:0,y:payM(p),v:payV(payF(p)?p:{...p,file:{id:''}}),...(days&&payF(p)?fOf(p,ready):{})})),
ps:(P=>(days?['',...finMonths(co).slice(0,36),...new Set(finMonths(co).map(m=>m.slice(0,4)))]:['']).map(k=>{const L=P.filter(p=>p.d.startsWith(k));return{k,n:L.length,i:paySum(L,'in'),o:paySum(L,'out')}}).filter(m=>m.n))(S.pay.filter(p=>p.co===co&&p.d>=from)),
pd:payDueL(co).slice(0,60).map(o=>({t:o.name,m:[o.mf,fday(payDue(o))].filter(Boolean).join(' · '),a:money(amt(o).tot,o.cur),x:payDueT(o),l:diff(payDue(o),today())<=7?1:0})),
...(days?{dl:docL(),d:docsOf(co).slice(0,200).map(d=>{const s=docSt(d);return{t:d.t,k:tx(DOCK[d.k]),y:docM(d),x:s.x,w:docWarn(d)?1:0,z:s.inf?1:0,v:docV(d),...(d.file.id?fOf(d,ready):{})}}).concat(opsOwn(co,ready)).sort((a,b)=>b.w-a.w),rsl:t('rsLb').split('|'),rs:resOwn(co,ready),rc:rsSites().filter(s=>rkAt(co,s.k)).map(s=>({n:s.n,y:s.m,x:rkT(rkAt(co,s.k))}))}:{}),
L:{res:t('res'),rsn:t('rsNoO'),rsc:t('rsLasts'),rsd:t('rsDn'),pays:t('pays'),pin:t('pIt'),pou:t('pOt'),pdu:t('payDue'),docs:t('docs'),how:t('dHow'),sel:t('dSel'),ddl:t('dDl'),dsh:t('dSh'),rdy:t('dRdy'),clr:t('dClr'),kdv:t('kdv'),op:t('xOpenB'),in:t('xIn'),out:t('xOut'),acc:t('acc'),rcv:t('rcv'),inv:t('invs'),all:t('all'),buy:t('xBuy'),sell:t('xSell'),wi:t('xWith'),wo:t('xNo'),open:t('xOpen'),dl:t('xDl'),load:t('xLoad'),err:t('xErr'),wait:t('xWait'),more:t('xMore'),now:t('xNow'),sup:t('sup'),cb:t('cB'),cs:t('cS'),un:t('cU1'),ihr:t('ihr'),iop:t('iOpen'),icl:t('iClosed'),ile:t('iLeft'),iou:t('iOut'),end:t('xEnd'),mon:t('xMon'),endy:t('xEndY'),yr:t('xYear'),mo:t('xMonth')}}}
function ownerData(co,days=30,ready=null,lim=400){const tt=today(),L=S.log.filter(l=>l.d===tt&&arr(l.cos).includes(co)),I=open().filter(i=>cosOf(i).includes(co)&&i.due<=tt).sort(byT),O=S.orders.filter(o=>o.buyer===co&&oState(o)!=='done');
return{v:2,co,lg:LG,at:tt+' '+hhmm(),b:tx(brand().n),cos:cosList().filter(x=>x.k===co).map(x=>({k:x.k,n:coName(x.k),c:x.c})),wx:{n:tx(PLACE[cityOf().n]||cityOf().n),y:tx(CTRY[cityOf().ctry]||cityOf().ctry),lat:+cityOf().lat,lon:+cityOf().lon},
done:L.map(l=>[l.tm||'',l.t+(l.r?' ('+l.r+')':'')]),
open:I.map(i=>[i.tm||'',i.t,i.due<tt?sday(i.due):'']),
hist:ownerHist(co,addD(tt,-days)),
opn:I.map(i=>({k:own(TYC,i.ty)?i.ty:'',h:i.tm||'',t:i.t||'',y:own(TYC,i.ty)?t('ty_'+i.ty):'',w:i.who||'',o:i.note||'',rp:i.rep?repTxt(i):'',p:day(i.due),l:i.due<tt?1:0})),
ord:O.map(o=>{const c=oCur(o),n=oNext(o),du=oDue(o);return{n:o.name,no:o.no||'',p:oPct(o),c:c?sLabel(o,c):t('st_new'),x:n?sLabel(o,n):'',d:du?sday(du):'',s:STG(o).map(k=>sdone(o,k)?SD[k][0]:'')}}),
fin:finData(co,days,ready,lim),
L:{hist:t('ownHist'),hs:days?t('ownHistS'):'',res:t('ownRes'),plan:t('ownPlan'),who:t('ownWho'),note:t('fNote'),rep:t('fRep'),done:t('ownDone'),open:t('ownOpen'),ord:t('orders'),late:t('late'),none:'—',next:'→'}}}
async function ownerLink(co){const raw=new TextEncoder().encode(JSON.stringify(ownerData(co,0)));const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer());let b='';z.forEach(x=>b+=String.fromCharCode(x));
return APP_URL+'/owner.html#d='+btoa(b).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
const hasData=()=>S.op.length+S.stm.length+S.res.length+Object.keys(S.rck).length+S.ihr.length+S.pay.length+S.rc.length+S.sl.length+S.inv.length+Object.keys(S.kdv).length+S.items.length+S.orders.length+S.docs.length+S.sup.length+S.log.length+arr(S.diib).length+arr(S.mails).length>0;
function askConfirm(title,msg,yes){return new Promise(res=>{const o=$('#cfm'),y=$('#cfmY'),n=$('#cfmN');$('#cfmT').textContent=title;$('#cfmM').textContent=msg;y.textContent=yes||t('save');n.textContent=t('cancel');o.classList.add('on');
const done=v=>{o.classList.remove('on');y.onclick=n.onclick=null;res(v)};y.onclick=()=>done(true);n.onclick=()=>done(false);setTimeout(()=>n.focus(),30)})}
const toB64=b=>new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(String(f.result).split(',')[1]||'');f.onerror=()=>rej(f.error);f.readAsDataURL(new Blob([b]))});
const isPng=b=>[137,80,78,71,13,10,26,10].every((v,i)=>b[i]===v);
const unB64=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function filesOut(){const L=[];let miss=0;for(const id of new Set(kept().map(i=>i.file.id))){let r=null;try{r=await FILES.get(id)}catch(e){}if(!r||!r.b){miss++;continue}L.push((L.length?',':'')+JSON.stringify(id)+':'+JSON.stringify({n:r.n,b:await toB64(r.b)}))}return{L,miss}}
async function filesIn(fs){let bad=0;for(const id of Object.keys(fs)){const f=fs[id];try{if(!FID.test(id)||!isObj(f)||typeof f.b!=='string'||f.b.length>15e6)throw new Error('file');const b=unB64(f.b);if(String.fromCharCode(...b.slice(0,5))!=='%PDF-'&&!isPng(b))throw new Error('pdf');await FILES.put(id,{at:Date.now(),n:okTxt(f.n).slice(-120),b})}catch(e){console.warn('file',e);bad++}}return bad}
async function backupOut(){flushNow();try{const F=await filesOut(),b=new Blob([JSON.stringify({app:'mihwar',v:APP_VERSION,at:new Date().toISOString(),data:S}).slice(0,-1),',"files":{',...F.L,'}}'],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='mihwar-backup-'+today()+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500);
cfg().lastBk=Date.now();save();toast(F.miss?t('bkFiles').replace('{n}',F.miss):t('bkDone'));if(view==='today'||view==='set')render()}catch(e){toast(t('copyFail'))}}
function backupIn(file){if(LOCKED&&licOk)return;const fr=new FileReader();fr.onload=async()=>{let j;try{j=JSON.parse(fr.result)}catch(e){toast(t('bkBad'));return}
if(j&&j.kind==='admin-key'){await adminKeyImport(j);return}
const d=j&&(j.data||j);if(!d||typeof d!=='object'||!Array.isArray(d.items)){toast(t('bkBad'));return}
if(hasData()&&!(await askConfirm(t('bkAskT'),t('bkAsk'),t('bkYes'))))return;
await autoSnap(true);
const curL=cfg().license,curSt=LIC.st;let nd;try{nd=norm(d)}catch(e){toast(t('bkBad'));return}
if(curL&&licRank(curSt)>0){let ns={ok:false};try{ns=await licCheck(nd.cfg.license)}catch(e){}if(licRank(ns)<licRank(curSt))nd.cfg.license=curL}
const fb=isObj(j.files)&&j.data?await filesIn(j.files):0;
S=nd;REV++;await persistNow();syncCos();toast(fb?t('bkFilesIn').replace('{n}',fb):t('bkIn'));await runGate();render()};fr.readAsText(file)}
function warn(m){const el=$('#alarm');el.querySelector('p').textContent=m;el.classList.add('on','warn')}
function linkBlock(){let h=location.hash;try{h=decodeURIComponent(h)}catch(e){}if(!h.includes('=')||h.startsWith('#act='))return false;history.replaceState(null,'',location.pathname+location.search);setTimeout(()=>warn(t('linkBlocked')),400);return true}
function actLink(){const h=location.hash;if(!h.startsWith('#act='))return;history.replaceState(null,'',location.pathname+location.search);ACT=actParse(h)}
function actShow(){if(!ACT)return;$('#gName').value=ACT.n;$('#gCode').value=ACT.c;showGate('act');$('#gSub').textContent=t('actLink');ACT=null}
let NEWV=null;
async function checkUpdate(){if(!location.protocol.startsWith('http'))return;try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
const dh=Date.parse(r.headers.get('date')||'');if(dh)TM.server(dh);
const v=await r.json();
if(v&&Array.isArray(v.rv)){const n=v.rv.filter(x=>/^[0-9a-f]{10}$/.test(x));if(n.join()!==RV.join()){RV=n;try{localStorage.setItem('mh-rv',JSON.stringify(RV))}catch(e){}}}
licRecheck();
if(v&&v.v&&v.v!==APP_VERSION){NEWV=v.v;updBanner()}}catch(e){}}
async function doUpdate(){flushNow();document.querySelectorAll('[data-updgo]').forEach(b=>{b.disabled=true;b.textContent='…'});await new Promise(r=>setTimeout(r,150));
try{const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();
if(reg){await reg.update().catch(()=>{});const w=reg.installing||reg.waiting;if(w)await new Promise(res=>{const f=()=>{if(w.state==='activated'||w.state==='redundant')res()};w.addEventListener('statechange',f);f();setTimeout(res,20000)})}}catch(e){}
location.reload()}
function shrinkImg(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,900/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.72))};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}
function mailtoOf(m){const q=[];if(arr(m.cc).length)q.push('cc='+encodeURIComponent(m.cc.join(',')));q.push('subject='+encodeURIComponent(m.sub||''));q.push('body='+encodeURIComponent(m.body||''));return'mailto:'+arr(m.to).join(',')+'?'+q.join('&')}
function markSent(m){m.st='sent';m.sentAt=today();if(m.oid){const o=S.orders.find(x=>x.id===m.oid);if(o&&!sdone(o,'sent'))setStage(o,'sent',true)}logAdd('📧 '+(m.sub||'')+' → '+arr(m.to).join(', '),[m.co],'mail','')}
function openMailApp(m){const a=document.createElement('a');a.href=mailtoOf(m);document.body.appendChild(a);a.click();a.remove();markSent(m);save();render();toast(t('mOpened'))}
if(/netlify\.app$/.test(location.hostname))document.documentElement.classList.add('nf');
(()=>{const l=document.createElement('link');l.rel='stylesheet';l.crossOrigin='anonymous';l.href='https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';document.head.appendChild(l)})();
TM.init();
document.addEventListener('paste',e=>{const T=e.target;if(!T||(T.id!=='gCode'&&T.id!=='gName'))return;const s=(e.clipboardData||window.clipboardData).getData('text')||'';const a=codeFromText(s);if(!a)return;
e.preventDefault();$('#gCode').value=a.c;if(a.n)$('#gName').value=a.n;$('#gErr').textContent=''});
async function boot(){
if(window.top!==window.self){document.body.textContent='';return}
linkBlock();actLink();
const oldV=await savedVer();await loadBoard();syncCos();await TM.more();
try{await legacyInit()}catch(e){}
if(cfg().pin)checkLock();
await runGate();await testWipe(oldV);
actShow();
addEventListener('hashchange',()=>{if(!linkBlock()){actLink();actShow()}});
try{history.scrollRestoration='manual'}catch(e){}HD=(history.state&&history.state.d)||0;addEventListener('popstate',onBack);
if(AT&&(AT.c?CO[AT.c]:['set','cust'].includes(AT.v))){view=AT.v;if(view==='odet')curO=okTxt(AT.o);if(view==='oedit'){const d=isObj(AT.d)?norm({orders:[AT.d]}).orders[0]:null;if(d){draft=d;if(S.orders.some(o=>o.id===d.id)){draft._edit=true;curO=d.id}}else view='orders'}}else{CUR=null;view='pick'}
status('ok');render();if(AT&&view!=='pick')scrollTo(0,+AT.y||0);['pagehide','visibilitychange'].forEach(n=>addEventListener(n,()=>{if(!shut())keepAt()},true));if(HD>depth())hist();drawBot();document.documentElement.classList.add('ready');
setInterval(()=>{const c=$('#clock');if(c)c.textContent=hhmm();skyTick()},15000);
let lastDay=today();setInterval(()=>{if(today()!==lastDay){lastDay=today();if(view!=='oedit')render()}},60000);
setInterval(tick,30000);setTimeout(tick,3000);
loadWx();setInterval(()=>loadWx(),36e5);loadKur();setInterval(loadKur,30*60*1000);window.addEventListener('online',loadKur);
checkUpdate();setInterval(checkUpdate,10*60*1000);window.addEventListener('focus',checkUpdate);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){checkUpdate();loadKur()}});
setInterval(()=>autoSnap(),5*60*1000);setInterval(()=>licRecheck(),10*60*1000);
askPersist();setTimeout(filesTidy,60000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
try{const lv=localStorage.getItem('mh-ver');if(lv&&lv!==APP_VERSION)setTimeout(()=>toast('✓ '+APP_VERSION.split('-')[0]),1500);localStorage.setItem('mh-ver',APP_VERSION)}catch(e){}
if(location.protocol==='file:')window.__ol=ownerLink}
boot().catch(e=>{console.error(e);try{if(!licOk)showGate('act');render()}catch(x){}});
})();