// Integritetspolicyn. Den svenska texten är godkänd av byrån 2026-12-29, de andra är översättningar av den.
// Ändras sajten (statistik, kakor, formulär, ny leverantör) ska policyn ändras samtidigt på alla språk.
import type { Lang } from './index';
type Block = string | [string, string] | { list: [string, string][] };
export const PRIVACY: Record<Lang, [string, Block[]][]> = {
  sv: [
    ['Vem ansvarar för dina uppgifter?', ['Kontra Law Firm, org.nr 556864-4974, är personuppgiftsansvarig. Du når oss på {email}, {phone} eller {address}.']],
    ['Vilka uppgifter behandlar vi och varför?', [
      ['När du kontaktar oss.', 'Vi behandlar ditt namn, dina kontaktuppgifter och det du berättar, för att kunna svara och bedöma om vi kan hjälpa dig. Den rättsliga grunden är vårt berättigade intresse av att besvara förfrågningar eller, om du vill anlita oss, åtgärder inför ett avtal.'],
      ['När du är klient.', 'Vi behandlar de uppgifter som behövs för att utföra uppdraget, kontrollera att det inte finns någon intressekonflikt och fakturera. Den rättsliga grunden är avtalet med dig, vårt berättigade intresse och våra skyldigheter enligt lag, till exempel om bokföring och i vissa fall om åtgärder mot penningtvätt.'],
      ['När du förekommer i ett ärende.', 'Vi kan behandla uppgifter om motparter, ombud, vittnen, anhöriga och kontaktpersoner. Uppgifterna kommer från klienten, andra inblandade, myndigheter, domstolar eller offentliga register. Den rättsliga grunden är vårt och klientens berättigade intresse av att klienten kan ta till vara sin rätt.'],
      ['Känsliga uppgifter.', 'Uppgifter om till exempel hälsa behandlar vi bara när det behövs för att fastställa, göra gällande eller försvara rättsliga anspråk, eller när någon annan grund i dataskyddsförordningen tillåter det. Skicka inte känsliga uppgifter eller patientuppgifter innan vi har kommit överens om hur de ska överlämnas.'],
    ]],
    ['Vilka får del av uppgifterna?', ['Vi lämnar bara ut uppgifter när det behövs. Mottagare kan vara domstolar, myndigheter, motparter och ombud i ärendet, samt leverantörer av IT, e-post och bokföring. Vi säljer aldrig personuppgifter.']],
    ['WhatsApp', ['Om du skriver till oss på WhatsApp behandlas dina uppgifter även av WhatsApp enligt deras egna villkor. Vill du inte använda WhatsApp kan du ringa eller skicka e-post.']],
    ['Webbplatsen', ['Webbplatsen använder inga kakor, ingen besöksstatistik och inga formulär. Den drivs hos GitHub, som registrerar besökares IP-adresser av säkerhetsskäl.']],
    ['Behandlas uppgifter utanför EU?', ['Vår e-post hanteras av Google. Google, GitHub och WhatsApp ingår i koncerner med säte i USA, så uppgifter kan behandlas där. När vi själva för över uppgifter till ett land utanför EU och EES ser vi till att det finns stöd för det i dataskyddsförordningen, till exempel ett beslut om adekvat skyddsnivå eller EU-kommissionens standardavtalsklausuler.']],
    ['Hur länge sparar vi uppgifterna?', [{ list: [
      ['Förfrågningar som inte leder till uppdrag:', 'högst tolv månader.'],
      ['Ärendehandlingar:', 'tio år efter att uppdraget har avslutats, för att kunna hantera eventuella rättsliga anspråk.'],
      ['Bokföringsunderlag:', 'till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades, enligt bokföringslagen.'],
    ] }, 'Uppgifter kan sparas längre om lagen kräver det eller om det behövs i en pågående tvist.']],
    ['Dina rättigheter', [
      'Du har rätt att begära tillgång till dina uppgifter och att få felaktiga uppgifter rättade. I vissa fall kan du få uppgifter raderade, få behandlingen begränsad, få ut uppgifter för att flytta dem eller invända mot behandlingen. Rättigheterna kan begränsas, till exempel när uppgifter behövs för rättsliga anspråk eller måste sparas enligt lag.',
      'Kontakta oss på {email} om du vill använda dina rättigheter. Är du missnöjd med hur vi behandlar dina uppgifter kan du klaga hos Integritetsskyddsmyndigheten, imy.se.',
    ]],
    ['Ändringar', ['Vi kan uppdatera policyn. Den senaste versionen finns alltid på den här sidan.']],
  ],
  en: [
    ['Who is responsible for your data?', ['Kontra Law Firm, company registration number 556864-4974, is the data controller. You can reach us at {email}, {phone} or {address}.']],
    ['What data do we process and why?', [
      ['When you contact us.', 'We process your name, your contact details and what you tell us, so that we can reply and assess whether we can help you. The legal basis is our legitimate interest in answering enquiries or, if you wish to instruct us, steps taken before entering into a contract.'],
      ['When you are a client.', 'We process the data needed to carry out the assignment, check for conflicts of interest and issue invoices. The legal basis is our contract with you, our legitimate interest and our legal obligations, for example on accounting and, in some cases, on measures against money laundering.'],
      ['When you appear in a matter.', 'We may process data about opposing parties, representatives, witnesses, relatives and contact persons. The data comes from the client, others involved, public authorities, courts or public registers. The legal basis is our and the client’s legitimate interest in enabling the client to protect their rights.'],
      ['Sensitive data.', 'We process data about, for example, health only when it is necessary to establish, exercise or defend legal claims, or when another ground in the General Data Protection Regulation (GDPR) allows it. Please do not send sensitive data or patient data until we have agreed on how it should be transferred.'],
    ]],
    ['Who receives the data?', ['We only share data when it is necessary. Recipients may be courts, public authorities, opposing parties and representatives in the matter, as well as providers of IT, email and accounting services. We never sell personal data.']],
    ['WhatsApp', ['If you write to us on WhatsApp, your data is also processed by WhatsApp under its own terms. If you prefer not to use WhatsApp, you can call or email us.']],
    ['The website', ['The website uses no cookies, no visitor statistics and no forms. It is hosted by GitHub, which logs visitors’ IP addresses for security purposes.']],
    ['Is data processed outside the EU?', ['Our email is handled by Google. Google, GitHub and WhatsApp belong to groups based in the United States, so data may be processed there. When we ourselves transfer data to a country outside the EU and the EEA, we make sure that the transfer is permitted under the GDPR, for example through an adequacy decision or the European Commission’s standard contractual clauses.']],
    ['How long do we keep the data?', [{ list: [
      ['Enquiries that do not lead to an assignment:', 'no more than twelve months.'],
      ['Case documents:', 'ten years after the assignment has ended, so that we can deal with any legal claims.'],
      ['Accounting records:', 'until the end of the seventh year after the calendar year in which the financial year ended, under the Swedish Accounting Act.'],
    ] }, 'Data may be kept longer if the law requires it or if it is needed in an ongoing dispute.']],
    ['Your rights', [
      'You have the right to request access to your data and to have incorrect data corrected. In some cases you can have data erased, have the processing restricted, receive your data in order to move it, or object to the processing. These rights may be limited, for example when data is needed for legal claims or must be kept by law.',
      'Contact us at {email} if you wish to exercise your rights. If you are dissatisfied with how we process your data, you can complain to the Swedish Authority for Privacy Protection (Integritetsskyddsmyndigheten), imy.se.',
    ]],
    ['Changes', ['We may update this policy. The latest version is always available on this page. If the language versions differ, the Swedish version applies.']],
  ],
  ar: [
    ['من المسؤول عن بياناتك؟', ['Kontra Law Firm، رقم التسجيل \u2066556864-4974\u2069، هو المسؤول عن معالجة البيانات الشخصية. يمكنك التواصل معنا عبر {email} أو {phone} أو على العنوان {address}.']],
    ['ما البيانات التي نعالجها ولماذا؟', [
      ['عندما تتواصل معنا.', 'نعالج اسمك وبيانات الاتصال الخاصة بك وما تخبرنا به، لكي نتمكن من الرد وتقييم ما إذا كان بإمكاننا مساعدتك. الأساس القانوني هو مصلحتنا المشروعة في الرد على الاستفسارات، أو اتخاذ خطوات تمهيدية قبل إبرام عقد إذا رغبت في توكيلنا.'],
      ['عندما تكون موكلًا لدينا.', 'نعالج البيانات اللازمة لتنفيذ المهمة والتحقق من عدم وجود تضارب في المصالح وإصدار الفواتير. الأساس القانوني هو العقد المبرم معك ومصلحتنا المشروعة والتزاماتنا القانونية، مثل قواعد المحاسبة، وفي بعض الحالات تدابير مكافحة غسل الأموال.'],
      ['عندما يرد اسمك في قضية.', 'قد نعالج بيانات عن الأطراف المقابلة والممثلين والشهود والأقارب وجهات الاتصال. تأتي البيانات من الموكل أو من أشخاص آخرين معنيين أو من السلطات أو المحاكم أو السجلات العامة. الأساس القانوني هو مصلحتنا المشروعة ومصلحة الموكل المشروعة في أن يتمكن من حماية حقوقه.'],
      ['البيانات الحساسة.', 'لا نعالج بيانات مثل البيانات الصحية إلا عندما يكون ذلك ضروريًا لإثبات مطالبات قانونية أو ممارستها أو الدفاع عنها، أو عندما يسمح بذلك أساس آخر في اللائحة العامة لحماية البيانات (GDPR). يُرجى عدم إرسال بيانات حساسة أو بيانات مرضى قبل أن نتفق على طريقة تسليمها.'],
    ]],
    ['من يطّلع على البيانات؟', ['لا نشارك البيانات إلا عند الضرورة. قد يكون المتلقون محاكم أو سلطات أو أطرافًا مقابلة وممثلين في القضية، وكذلك مزودي خدمات تقنية المعلومات والبريد الإلكتروني والمحاسبة. لا نبيع البيانات الشخصية أبدًا.']],
    ['واتساب', ['إذا كتبت إلينا عبر واتساب، فإن واتساب تعالج بياناتك أيضًا وفقًا لشروطها الخاصة. إذا كنت لا ترغب في استخدام واتساب، يمكنك الاتصال بنا هاتفيًا أو إرسال بريد إلكتروني.']],
    ['الموقع الإلكتروني', ['لا يستخدم الموقع ملفات تعريف الارتباط ولا إحصاءات الزوار ولا النماذج. يُستضاف الموقع لدى GitHub التي تسجل عناوين IP الخاصة بالزوار لأسباب أمنية.']],
    ['هل تُعالج البيانات خارج الاتحاد الأوروبي؟', ['تتولى Google تشغيل بريدنا الإلكتروني. تنتمي Google وGitHub وواتساب إلى مجموعات مقرها الولايات المتحدة، ولذلك قد تُعالج البيانات هناك. عندما ننقل نحن بيانات إلى بلد خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية، نتأكد من وجود أساس لذلك في اللائحة العامة لحماية البيانات، مثل قرار بشأن كفاية مستوى الحماية أو البنود التعاقدية القياسية للمفوضية الأوروبية.']],
    ['كم من الوقت نحتفظ بالبيانات؟', [{ list: [
      ['الاستفسارات التي لا تؤدي إلى توكيل:', 'اثنا عشر شهرًا كحد أقصى.'],
      ['وثائق القضايا:', 'عشر سنوات بعد انتهاء المهمة، لكي نتمكن من التعامل مع أي مطالبات قانونية.'],
      ['المستندات المحاسبية:', 'حتى نهاية السنة السابعة بعد انتهاء السنة التقويمية التي اختُتمت فيها السنة المالية، وفقًا لقانون المحاسبة السويدي.'],
    ] }, 'قد نحتفظ بالبيانات مدة أطول إذا اقتضى القانون ذلك أو إذا كانت لازمة في نزاع قائم.']],
    ['حقوقك', [
      'يحق لك طلب الاطلاع على بياناتك وتصحيح البيانات غير الصحيحة. وفي بعض الحالات يمكنك طلب حذف البيانات أو تقييد معالجتها أو الحصول عليها لنقلها أو الاعتراض على المعالجة. قد تكون هذه الحقوق محدودة، مثلًا عندما تكون البيانات لازمة لمطالبات قانونية أو يجب حفظها بموجب القانون.',
      'تواصل معنا عبر {email} إذا أردت ممارسة حقوقك. وإذا لم تكن راضيًا عن طريقة معالجتنا لبياناتك، يمكنك تقديم شكوى إلى الهيئة السويدية لحماية الخصوصية (\u2066Integritetsskyddsmyndigheten\u2069)، imy.se.',
    ]],
    ['التغييرات', ['قد نحدّث هذه السياسة. تجد دائمًا أحدث نسخة في هذه الصفحة. إذا اختلفت النسخ اللغوية، تسري النسخة السويدية.']],
  ],
  fa: [
    ['چه کسی مسئول داده‌های شماست؟', ['Kontra Law Firm با شماره ثبت \u2066556864-4974\u2069 مسئول پردازش داده‌های شخصی است. می‌توانید از طریق {email}، {phone} یا نشانی {address} با ما تماس بگیرید.']],
    ['چه داده‌هایی را پردازش می‌کنیم و چرا؟', [
      ['وقتی با ما تماس می‌گیرید.', 'نام، اطلاعات تماس و آنچه را برای ما شرح می‌دهید پردازش می‌کنیم تا بتوانیم پاسخ دهیم و ارزیابی کنیم که آیا می‌توانیم به شما کمک کنیم. مبنای حقوقی آن منفعت مشروع ما در پاسخ به پرسش‌ها یا، اگر بخواهید کار را به ما بسپارید، اقدامات پیش از انعقاد قرارداد است.'],
      ['وقتی موکل ما هستید.', 'داده‌هایی را پردازش می‌کنیم که برای انجام کار، بررسی نبود تعارض منافع و صدور صورت‌حساب لازم است. مبنای حقوقی آن قرارداد با شما، منفعت مشروع ما و تکالیف قانونی ماست، برای نمونه درباره حسابداری و در برخی موارد اقدامات مقابله با پول‌شویی.'],
      ['وقتی نام شما در پرونده‌ای می‌آید.', 'ممکن است داده‌های طرف‌های مقابل، نمایندگان، شاهدان، بستگان و افراد رابط را پردازش کنیم. این داده‌ها از موکل، دیگر افراد مرتبط، مراجع دولتی، دادگاه‌ها یا ثبت‌های عمومی به دست می‌آید. مبنای حقوقی آن منفعت مشروع ما و موکل است تا موکل بتواند از حقوق خود دفاع کند.'],
      ['داده‌های حساس.', 'داده‌هایی مانند اطلاعات سلامت را فقط زمانی پردازش می‌کنیم که برای اثبات، اعمال یا دفاع از ادعاهای حقوقی لازم باشد یا مبنای دیگری در مقررات عمومی حفاظت از داده‌ها (GDPR) آن را مجاز بداند. لطفاً پیش از آنکه درباره شیوه تحویل توافق کنیم، داده‌های حساس یا اطلاعات بیماران را نفرستید.'],
    ]],
    ['چه کسانی داده‌ها را دریافت می‌کنند؟', ['داده‌ها را فقط در صورت لزوم در اختیار دیگران می‌گذاریم. دریافت‌کنندگان ممکن است دادگاه‌ها، مراجع دولتی، طرف‌های مقابل و نمایندگان در پرونده و همچنین ارائه‌دهندگان خدمات فناوری اطلاعات، ایمیل و حسابداری باشند. ما هرگز داده‌های شخصی را نمی‌فروشیم.']],
    ['واتساپ', ['اگر در واتساپ به ما پیام دهید، واتساپ نیز داده‌های شما را طبق شرایط خود پردازش می‌کند. اگر نمی‌خواهید از واتساپ استفاده کنید، می‌توانید تلفن بزنید یا ایمیل بفرستید.']],
    ['وب‌سایت', ['این وب‌سایت از کوکی، آمار بازدید و فرم استفاده نمی‌کند. میزبان آن GitHub است که نشانی IP بازدیدکنندگان را به دلایل امنیتی ثبت می‌کند.']],
    ['آیا داده‌ها خارج از اتحادیه اروپا پردازش می‌شوند؟', ['ایمیل ما را Google مدیریت می‌کند. Google، GitHub و واتساپ به گروه‌هایی تعلق دارند که مقر آن‌ها در ایالات متحده است، بنابراین ممکن است داده‌ها در آنجا پردازش شوند. هرگاه خود ما داده‌ها را به کشوری خارج از اتحادیه اروپا و منطقه اقتصادی اروپا منتقل کنیم، مطمئن می‌شویم که این کار بر پایه مقررات عمومی حفاظت از داده‌ها مجاز است، برای نمونه بر اساس تصمیم درباره کفایت سطح حفاظت یا شروط قراردادی استاندارد کمیسیون اروپا.']],
    ['داده‌ها را چه مدت نگه می‌داریم؟', [{ list: [
      ['پرسش‌هایی که به سپردن کار نمی‌انجامد:', 'حداکثر دوازده ماه.'],
      ['مدارک پرونده:', 'ده سال پس از پایان کار، تا بتوانیم به ادعاهای حقوقی احتمالی رسیدگی کنیم.'],
      ['اسناد حسابداری:', 'تا پایان هفتمین سال پس از پایان سال تقویمی‌ای که سال مالی در آن به پایان رسیده است، طبق قانون حسابداری سوئد.'],
    ] }, 'اگر قانون ایجاب کند یا در اختلافی جاری لازم باشد، ممکن است داده‌ها مدت بیشتری نگه داشته شوند.']],
    ['حقوق شما', [
      'حق دارید درخواست دسترسی به داده‌های خود و اصلاح داده‌های نادرست را بدهید. در برخی موارد می‌توانید درخواست حذف داده‌ها، محدود کردن پردازش یا دریافت داده‌ها برای انتقال آن‌ها را بدهید یا به پردازش اعتراض کنید. این حقوق ممکن است محدود باشد، برای نمونه وقتی داده‌ها برای ادعاهای حقوقی لازم است یا طبق قانون باید نگه داشته شود.',
      'اگر می‌خواهید از حقوق خود استفاده کنید، از طریق {email} با ما تماس بگیرید. اگر از شیوه پردازش داده‌های خود ناراضی هستید، می‌توانید به مرجع حفاظت از حریم خصوصی سوئد (\u2066Integritetsskyddsmyndigheten\u2069)، imy.se، شکایت کنید.',
    ]],
    ['تغییرات', ['ممکن است این سیاست را به‌روزرسانی کنیم. تازه‌ترین نسخه همیشه در همین صفحه در دسترس است. اگر نسخه‌های زبانی با هم تفاوت داشته باشند، نسخه سوئدی معتبر است.']],
  ],
  ru: [
    ['Кто отвечает за ваши данные?', ['Оператором персональных данных является Kontra Law Firm, регистрационный номер 556864-4974. С нами можно связаться по адресу {email}, по телефону {phone} или по почтовому адресу: {address}.']],
    ['Какие данные мы обрабатываем и зачем?', [
      ['Когда вы обращаетесь к нам.', 'Мы обрабатываем ваше имя, контактные данные и то, что вы сообщаете, чтобы ответить и оценить, можем ли мы вам помочь. Правовое основание: наш законный интерес отвечать на обращения или, если вы хотите поручить нам дело, действия перед заключением договора.'],
      ['Когда вы наш клиент.', 'Мы обрабатываем данные, необходимые для выполнения поручения, проверки на конфликт интересов и выставления счетов. Правовое основание: договор с вами, наш законный интерес и наши обязанности по закону, например по бухгалтерскому учёту и в некоторых случаях по противодействию отмыванию денег.'],
      ['Когда вы упоминаетесь в деле.', 'Мы можем обрабатывать данные о противоположных сторонах, представителях, свидетелях, родственниках и контактных лицах. Данные поступают от клиента, других участников, государственных органов, судов или из открытых реестров. Правовое основание: наш законный интерес и законный интерес клиента в защите его прав.'],
      ['Особые категории данных.', 'Данные, например, о здоровье мы обрабатываем, только когда это необходимо для установления, осуществления или защиты правовых требований либо когда это допускает другое основание Общего регламента по защите данных (GDPR). Пожалуйста, не отправляйте такие данные или данные пациентов, пока мы не договоримся о способе передачи.'],
    ]],
    ['Кто получает данные?', ['Мы передаём данные, только когда это необходимо. Получателями могут быть суды, государственные органы, противоположные стороны и представители по делу, а также поставщики ИТ-услуг, электронной почты и бухгалтерских услуг. Мы никогда не продаём персональные данные.']],
    ['WhatsApp', ['Если вы пишете нам в WhatsApp, ваши данные обрабатывает и WhatsApp на собственных условиях. Если вы не хотите пользоваться WhatsApp, можно позвонить или написать по электронной почте.']],
    ['Сайт', ['Сайт не использует файлы cookie, статистику посещений и формы. Он размещён на GitHub, который регистрирует IP-адреса посетителей в целях безопасности.']],
    ['Обрабатываются ли данные за пределами ЕС?', ['Нашу электронную почту обслуживает Google. Google, GitHub и WhatsApp входят в группы компаний с головными офисами в США, поэтому данные могут обрабатываться там. Когда мы сами передаём данные в страну за пределами ЕС и ЕЭЗ, мы следим за тем, чтобы для этого было основание в GDPR, например решение о достаточном уровне защиты или стандартные договорные условия Европейской комиссии.']],
    ['Как долго мы храним данные?', [{ list: [
      ['Обращения, которые не привели к поручению:', 'не более двенадцати месяцев.'],
      ['Материалы дел:', 'десять лет после завершения поручения, чтобы мы могли рассмотреть возможные правовые требования.'],
      ['Бухгалтерские документы:', 'до конца седьмого года после окончания календарного года, в котором завершился финансовый год, согласно шведскому закону о бухгалтерском учёте.'],
    ] }, 'Данные могут храниться дольше, если этого требует закон или если они нужны в текущем споре.']],
    ['Ваши права', [
      'Вы вправе запросить доступ к своим данным и исправление неверных данных. В некоторых случаях вы можете потребовать удалить данные, ограничить их обработку, получить данные для переноса или возразить против обработки. Эти права могут быть ограничены, например когда данные нужны для правовых требований или должны храниться по закону.',
      'Чтобы воспользоваться своими правами, напишите нам на {email}. Если вы недовольны тем, как мы обрабатываем ваши данные, вы можете подать жалобу в Шведское ведомство по защите конфиденциальности (Integritetsskyddsmyndigheten), imy.se.',
    ]],
    ['Изменения', ['Мы можем обновлять эту политику. Последняя версия всегда доступна на этой странице. При расхождениях между языковыми версиями применяется шведская версия.']],
  ],
};
