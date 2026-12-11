const languageToggle = document.getElementById("languageToggle");
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

const amharic = {'WELCOME TO BS TRADING PLC': 'እንኳን ወደ ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ በደህና መጡ', 'WHO WE ARE': 'ማን ነን', 'WHAT WE DO': 'ምን እንሰራለን', 'BUSINESS DOCUMENTATION': 'የንግድ ሰነዶች', 'GET IN TOUCH': 'ያግኙን', 'CAPABILITIES': 'የሥራ አቅሞች', 'PEOPLE & DELIVERY': 'ሰዎች እና የሥራ አፈጻጸም', 'SELECTED VISUAL RECORD': 'የተመረጡ የሥራ ምስሎች', 'COMMERCIAL ACTIVITIES': 'የንግድ እንቅስቃሴዎች', 'BUSINESS INQUIRIES': 'የንግድ ጥያቄዎች', 'OUR AGRICULTURE DIVISION': 'የግብርና ዘርፋችን', 'PRODUCTION WORKFLOW': 'የምርት ሂደት', 'EXPERIENCE & PARTNERSHIPS': 'ልምድ እና አጋርነት', 'COMPANY CONTACT': 'የድርጅቱ አድራሻ', 'SEND AN INQUIRY': 'ጥያቄ ይላኩ', 'Building Opportunities. Creating Value.': 'እድሎችን መፍጠር፤ እሴትን ማሳደግ።', 'A diversified Ethiopian business working across construction, import and export, entertainment, and agriculture.': 'በግንባታ፣ በአስመጪና ላኪ ንግድ፣ በመዝናኛ እና በግብርና ዘርፎች የሚሰራ የኢትዮጵያ የተለያየ የንግድ ድርጅት።', 'One Company. Multiple Sectors.': 'አንድ ድርጅት። በተለያዩ ዘርፎች።', 'Our Business Sectors': 'የንግድ ዘርፎቻችን', 'Explore each division to learn about its services, capabilities, current activities and selected work.': 'ስለ እያንዳንዱ ዘርፍ አገልግሎቶች፣ አቅሞች፣ እንቅስቃሴዎች እና የተመረጡ ሥራዎች ይወቁ።', 'Construction': 'ግንባታ', 'Import & Export': 'አስመጪ እና ላኪ', 'Meznagna / Entertainment': 'መዝናኛ', 'Agriculture': 'ግብርና', 'Explore Construction →': 'ግንባታን ይጎብኙ →', 'Explore Import & Export →': 'አስመጪና ላኪን ይጎብኙ →', 'Explore Entertainment →': 'መዝናኛን ይጎብኙ →', 'Explore Agriculture →': 'ግብርናን ይጎብኙ →', 'Company Credentials': 'የድርጅቱ ማረጋገጫ ሰነዶች', 'VAT Registration': 'የተ.እ.ታ ምዝገባ', 'Business License': 'የንግድ ፈቃድ', 'Commercial Registration': 'የንግድ ምዝገባ', 'TIN Certificate': 'የግብር ከፋይ መለያ ሰርተፍኬት', 'Details available upon request': 'ዝርዝሩን በጥያቄ ማግኘት ይቻላል', "Let's Start A Conversation.": 'ውይይት እንጀምር።', "Let's Start a Conversation.": 'ውይይት እንጀምር።', 'Contact the Company →': 'ድርጅቱን ያግኙ →', 'Contact Us →': 'ያግኙን →', 'Construction & Engineering Services': 'የግንባታ እና ምህንድስና አገልግሎቶች', 'Building Construction': 'የህንፃ ግንባታ', 'Earthworks & Excavation': 'የመሬት ሥራ እና ቁፋሮ', 'Civil Engineering': 'የሲቪል ምህንድስና', 'Demolition & Ground Works': 'ማፍረስ እና የመሬት ሥራ', 'Materials Processing': 'የግንባታ ቁሳቁስ ማቀነባበር', 'Additional Works': 'ተጨማሪ ሥራዎች', 'Operational Capacity': 'የሥራ አቅም', 'Construction Photographs': 'የግንባታ ፎቶዎች', 'Visit': 'ይጎብኙ', 'View Project': 'ፕሮጀክቱን ይመልከቱ', 'Project details coming soon': 'የፕሮጀክቱ ዝርዝር በቅርቡ ይጨመራል', 'Video showcase coming soon': 'የቪዲዮ ማሳያ በቅርቡ ይጨመራል', 'Home': 'መነሻ', 'About': 'ስለ እኛ', 'Sectors': 'ዘርፎች', 'Credentials': 'ሰነዶች', 'Contact': 'ያግኙን', 'Back to all sectors': 'ወደ ሁሉም ዘርፎች ተመለስ', 'Discuss a construction project →': 'ስለ ግንባታ ፕሮጀክት ይወያዩ →', 'Write to Our Team': 'ለቡድናችን ይጻፉ', 'Full Name': 'ሙሉ ስም', 'Email Address': 'የኢሜይል አድራሻ', 'Subject': 'ርዕስ', 'Your Message': 'መልዕክትዎ', 'Prepare Email →': 'ኢሜይል ያዘጋጁ →', 'Import Activities': 'የማስመጣት እንቅስቃሴዎች', 'Export Activities': 'የመላክ እንቅስቃሴዎች', 'Business Partnerships': 'የንግድ አጋርነቶች', 'Entertainment & Media Capabilities': 'የመዝናኛ እና ሚዲያ አቅሞች', 'Documentary Production': 'ዘጋቢ ፊልም ምርት', 'Feature Film Production': 'የፊቸር ፊልም ምርት', 'Series & Sitcoms': 'ተከታታይ ድራማዎች እና ሲትኮሞች', 'Videography & Photography': 'ቪዲዮግራፊ እና ፎቶግራፊ', 'Radio & TV Spots': 'የሬዲዮ እና ቴሌቪዥን ማስታወቂያዎች', 'Advertising & Events': 'ማስታወቂያ እና ዝግጅቶች', 'From Concept to Delivery': 'ከሃሳብ እስከ ማስረከብ', 'Concept & Research': 'ሃሳብ እና ጥናት', 'Planning': 'ዕቅድ ማውጣት', 'Filming': 'ቀረጻ', 'Finishing': 'የመጨረሻ ዝግጅት', 'Developing a Productive Agricultural Operation': 'ምርታማ የግብርና ሥራ ማሳደግ', 'Land Development': 'የመሬት ልማት', 'Farm Establishment': 'የእርሻ ማቋቋም', 'Crop Production': 'የሰብል ምርት', 'Machinery Coordination': 'የማሽነሪ ቅንጅት', 'People & Local Participation': 'የሰው ኃይል እና የአካባቢ ተሳትፎ', 'Responsible Operations': 'ኃላፊነት ያለው አሠራር', 'Project Development': 'የፕሮጀክት ልማት', 'South Ethiopia – Shko Zone': 'ደቡብ ኢትዮጵያ – ሽኮ ዞን', 'Resources and Leadership': 'ሀብቶች እና አመራር', '©': '©', 'Website Designed & Developed by': 'ድረ-ገጹን የነደፈ እና ያበለጸገ', 'Visit Developer Portfolio →': 'የገንቢውን ፖርትፎሊዮ ይጎብኙ →'};
Object.assign(amharic, {"Building and civil construction, excavation, earthworks, site preparation, roads, bridges, demolition and related engineering services.": "የህንፃ እና ሲቪል ግንባታ፣ ቁፋሮ፣ የመሬት ሥራ፣ የቦታ ዝግጅት፣ መንገዶች፣ ድልድዮች፣ ማፍረስ እና ተያያዥ የምህንድስና አገልግሎቶች።", "Import and export business activities within the company's diversified commercial operations. Contact the company for current product and market details.": "በድርጅቱ የተለያዩ የንግድ እንቅስቃሴዎች ውስጥ የማስመጣትና የመላክ ሥራዎች። ስለ አሁኑ ምርቶችና ገበያዎች ዝርዝር ድርጅቱን ያግኙ።", "Documentaries, films, series, sitcoms, videography, photography, radio and TV spots, commercials and event production.": "ዘጋቢ ፊልሞች፣ ፊልሞች፣ ተከታታይ ድራማዎች፣ ቪዲዮግራፊ፣ ፎቶግራፊ፣ የሬዲዮና ቴሌቪዥን ማስታወቂያዎች እና የዝግጅት ምርት።", "Commercial farming development, land preparation, crop cultivation, machinery coordination and responsible farm operations.": "የንግድ እርሻ ልማት፣ የመሬት ዝግጅት፣ የሰብል እርባታ፣ የማሽነሪ ቅንጅት እና ኃላፊነት ያለው የእርሻ አሠራር።", "Business registration and identification documents are maintained by the company. Further details may be requested directly.": "የንግድ ምዝገባና መለያ ሰነዶች በድርጅቱ ይጠበቃሉ። ተጨማሪ ዝርዝሮችን በቀጥታ መጠየቅ ይቻላል።", "For business inquiries, partnerships and further information, contact BS Trading PLC.": "ለንግድ ጥያቄዎች፣ ለአጋርነት እና ለተጨማሪ መረጃ ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማን ያግኙ።", "Building and civil construction, excavation, earthworks and infrastructure services.": "የህንፃና ሲቪል ግንባታ፣ ቁፋሮ፣ የመሬት ሥራ እና የመሠረተ ልማት አገልግሎቶች።", "BS Construction PLC was established in Addis Ababa in December 2018 (Hidar 2011 E.C.) and now continues as BS Trading PLC following the company's change of name. The construction division undertakes building and civil construction activities, including multi-storey building developments in Addis Ababa.": "ቢኤስ ኮንስትራክሽን ኃ.የተ.የግ.ማ በታህሳስ 2011 ዓ.ም. (ዲሴምበር 2018) በአዲስ አበባ ተመስርቶ በኋላ የድርጅቱን ስም በመቀየር እንደ ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ ቀጥሏል። የግንባታ ዘርፉ የህንፃና የሲቪል ግንባታ ሥራዎችን፣ በአዲስ አበባ የባለብዙ ፎቅ ህንፃ ግንባታዎችን ጨምሮ ያከናውናል።", "Building construction, general contracting and finishing works.": "የህንፃ ግንባታ፣ አጠቃላይ የኮንትራት ሥራዎች እና የማጠናቀቂያ ሥራዎች።", "Site preparation, building and industrial excavation, land clearing and related ground works.": "የግንባታ ቦታ ዝግጅት፣ የህንፃና የኢንዱስትሪ ቁፋሮ፣ መሬት ማጽዳት እና ተያያዥ የመሬት ሥራዎች።", "Roads, bridges, culverts, rock revetment and soil improvement works.": "መንገዶች፣ ድልድዮች፣ ቱቦ መሻገሪያዎች፣ የድንጋይ መከላከያ እና የአፈር ማሻሻያ ሥራዎች።", "Demolition, rock sawing, hammering and related site operations, subject to project requirements and applicable controls.": "በፕሮጀክቱ መስፈርቶችና ተፈጻሚ ቁጥጥሮች መሠረት ማፍረስ፣ ድንጋይ መቁረጥ፣ መዶሻ ሥራ እና ተያያዥ የቦታ እንቅስቃሴዎች።", "Aggregate crushing and sieving for construction requirements.": "ለግንባታ ፍላጎት የድንጋይ መፍጨትና ማጣራት።", "Landscaping, subdivision, tree and stump removal, and aluminium works.": "የመሬት ውበት ሥራ፣ መሬት ክፍፍል፣ ዛፍና ጉቶ ማስወገድ እና የአሉሚኒየም ሥራዎች።", "The company reports a workforce of more than 30 permanent and contract workers. Its construction operations are managed by Birhanu T/Haymanot under the leadership of Chief Executive Officer Sisay Ararsa. The company emphasizes quality-focused execution, professional personnel, appropriate equipment and responsible health, safety and environmental practices.": "ድርጅቱ ከ30 በላይ ቋሚና የኮንትራት ሠራተኞች እንዳሉት ይገልጻል። የግንባታ ሥራዎቹ በዋና ሥራ አስፈጻሚ ሲሳይ አራርሳ አመራር ሥር በብርሃኑ ተ/ሃይማኖት ይተዳደራሉ። ድርጅቱ ጥራት ያለው አፈጻጸም፣ ባለሙያ ሠራተኞች፣ ተስማሚ መሣሪያዎች እና ኃላፊነት ያለው የጤና፣ ደህንነትና አካባቢ አሠራር ላይ ትኩረት ያደርጋል።", "Explore the available construction photographs grouped into visual project collections. Use Visit to open the photographs for each building. Project names can be updated when the company supplies their official titles.": "ያሉትን የግንባታ ፎቶዎች በፕሮጀክት ስብስቦች ተደራጅተው ይመልከቱ። የእያንዳንዱን ህንፃ ፎቶዎች ለመክፈት “ይጎብኙ” የሚለውን ይጫኑ። ድርጅቱ ኦፊሴላዊ ስሞችን ሲያቀርብ የፕሮጀክት ስሞች ሊዘምኑ ይችላሉ።", "Import and export business activities and commercial partnerships.": "የማስመጣትና የመላክ የንግድ እንቅስቃሴዎች እና የንግድ አጋርነቶች።", "Import and export is one of the business sectors identified in the supplied BS Trading PLC company materials. It forms part of the company's diversified commercial activities and broader business development strategy.": "በቀረቡት የቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ የድርጅት ሰነዶች ውስጥ አስመጪና ላኪ ንግድ ከዘርፎቹ አንዱ ነው። ይህም የድርጅቱ የተለያዩ የንግድ እንቅስቃሴዎችና የልማት ስትራቴጂ ክፍል ነው።", "Commercial import activities undertaken as part of the company's trading operations.": "እንደ ድርጅቱ የንግድ ሥራ ክፍል የሚከናወኑ የንግድ ማስመጣት እንቅስቃሴዎች።", "Export-related business activities within the company's commercial portfolio.": "በድርጅቱ የንግድ እንቅስቃሴ ውስጥ ያሉ ከውጭ ሀገር ጋር የተያያዙ የመላክ ሥራዎች።", "Development of business relationships and market opportunities.": "የንግድ ግንኙነቶችንና የገበያ እድሎችን ማሳደግ።", "Film, documentary, television, photography, advertising and event production services.": "የፊልም፣ የዘጋቢ ፊልም፣ የቴሌቪዥን፣ የፎቶግራፊ፣ የማስታወቂያ እና የዝግጅት ምርት አገልግሎቶች።", "BS Trading's Entertainment Division develops and delivers audiovisual content and media services for institutional, corporate, commercial and public audiences. The division is led by Henok Mamo and reports a current team of 10 employees, with project-based creative and technical personnel engaged according to each production's scope.": "የቢኤስ ትሬዲንግ የመዝናኛ ዘርፍ ለተቋማት፣ ለኩባንያዎች፣ ለንግድ ድርጅቶችና ለሕዝብ የድምፅና ምስል ይዘቶችን እና የሚዲያ አገልግሎቶችን ያዘጋጃል። ዘርፉ በሄኖክ ማሞ ይመራል፤ በአሁኑ ጊዜ 10 ሠራተኞች እንዳሉት ይገልጻል። እንደ እያንዳንዱ ምርት ወሰን የፈጠራና የቴክኒክ ባለሙያዎችም ይሳተፋሉ።", "Research, concept development, interviews, field filming, editing and documentary finishing.": "ጥናት፣ የሃሳብ ማዳበር፣ ቃለ መጠይቆች፣ የመስክ ቀረጻ፣ ኤዲቲንግ እና የዘጋቢ ፊልም ማጠናቀቅ።", "Original story development, screenplay preparation, pre-production, filming and post-production.": "የመጀመሪያ ታሪክ ማዳበር፣ ስክሪፕት ማዘጋጀት፣ ቅድመ ምርት፣ ቀረጻ እና ድህረ ምርት።", "Episodic concepts, scripts, casting, studio or location production and episode delivery.": "የክፍል ሃሳቦች፣ ስክሪፕቶች፣ ተዋናዮችን መምረጥ፣ በስቱዲዮ ወይም በቦታ ምርት ማከናወን እና ክፍሎችን ማስረከብ።", "Corporate profiles, event coverage, portraits, product imagery, promotional videos and visual documentation.": "የድርጅት መገለጫዎች፣ የዝግጅት ቀረጻ፣ የሰው ፎቶዎች፣ የምርት ምስሎች፣ የማስተዋወቂያ ቪዲዮዎች እና የምስል ሰነዶች።", "Radio and television spots, public-awareness messages, voice-over, sound design and campaign content.": "የሬዲዮና የቴሌቪዥን ማስታወቂያዎች፣ የሕዝብ ግንዛቤ መልዕክቶች፣ ቮይስ ኦቨር፣ የድምፅ ዲዛይን እና የዘመቻ ይዘቶች።", "Commercial scripts, brand content, audiovisual advertising, event planning, screenings and corporate events.": "የንግድ ስክሪፕቶች፣ የብራንድ ይዘቶች፣ የድምፅና ምስል ማስታወቂያ፣ የዝግጅት ዕቅድ፣ የፊልም ማሳያዎች እና የድርጅት ዝግጅቶች።", "The division reports operating from an equipped office and a fully equipped studio. Specific equipment inventories and studio specifications were not included in the supplied profile.": "ዘርፉ የተዘጋጀ ቢሮና ሙሉ መሣሪያ ያለው ስቱዲዮ እንዳለው ይገልጻል። የመሣሪያዎች ዝርዝርና የስቱዲዮ መግለጫዎች በቀረበው መገለጫ ውስጥ አልተካተቱም።", "The division profile states that it has completed documentary productions and movie projects. Project titles, release information, commissioning clients and approved project stills were not supplied, so no unverified titles or client names are shown here.": "የዘርፉ መገለጫ ዘጋቢ ፊልሞችና የፊልም ፕሮጀክቶችን እንዳጠናቀቀ ይገልጻል። የፕሮጀክቶቹ ርዕሶች፣ የሚለቀቁበት መረጃ፣ ደንበኞችና የተፈቀዱ ፎቶዎች ስላልቀረቡ ያልተረጋገጡ ስሞች እዚህ አልተጠቀሱም።", "A feature film project is currently in pre-production. The division also works with several real estate partners, providing construction time-lapse filming, site photography, progress videos and project documentation.": "አንድ የፊቸር ፊልም ፕሮጀክት በአሁኑ ጊዜ በቅድመ ምርት ደረጃ ላይ ነው። ዘርፉ ከተለያዩ የሪል እስቴት አጋሮች ጋር በመስራት የግንባታ ታይም-ላፕስ ቀረጻ፣ የቦታ ፎቶግራፍ፣ የእድገት ቪዲዮዎችና የፕሮጀክት ሰነዶችን ያቀርባል።", "Commercial farming development, agricultural land preparation, crop production and mechanization.": "የንግድ እርሻ ልማት፣ የግብርና መሬት ዝግጅት፣ የሰብል ምርት እና ሜካናይዜሽን።", "BS Trading PLC is developing agriculture as a business division, with an initial focus on commercial farming and agricultural land development in South Ethiopia – Shko Zone, as identified in the supplied Agriculture Division profile. The division brings together project coordination, machinery, financial resources and local professional networks.": "ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ በቀረበው የግብርና ዘርፍ መገለጫ መሠረት በደቡብ ኢትዮጵያ – ሽኮ ዞን የንግድ እርሻና የግብርና መሬት ልማት ላይ በማተኮር የግብርና ዘርፉን እያሳደገ ነው። ዘርፉ የፕሮጀክት ቅንጅትን፣ ማሽነሪዎችን፣ የገንዘብ ሀብቶችንና የአካባቢ ባለሙያ ግንኙነቶችን ያጣምራል።", "Commercial farming and agricultural land development, including project preparation and site planning.": "የንግድ እርሻና የግብርና መሬት ልማት፣ የፕሮጀክት ዝግጅትና የቦታ ዕቅድን ጨምሮ።", "Farm setup, site preparation, field operations and farm administration.": "የእርሻ ማቋቋም፣ የቦታ ዝግጅት፣ የመስክ ሥራዎችና የእርሻ አስተዳደር።", "Crop cultivation, crop management and harvesting planning.": "የሰብል እርባታ፣ የሰብል አስተዳደርና የምርት መሰብሰብ ዕቅድ።", "Coordination of agricultural machinery for field preparation and harvesting.": "ለመስክ ዝግጅትና ለምርት መሰብሰብ የግብርና ማሽነሪዎችን ማስተባበር።", "Coordination of agricultural professionals, machinery operators and local workers.": "የግብርና ባለሙያዎችን፣ የማሽነሪ ኦፕሬተሮችንና የአካባቢ ሠራተኞችን ማስተባበር።", "Operational planning, logistics, partnerships and responsible land and resource management.": "የሥራ ዕቅድ፣ ሎጂስቲክስ፣ አጋርነት እና ኃላፊነት ያለው የመሬትና የሀብት አስተዳደር።", "The supplied profile describes a large-scale agricultural land development initiative with a target request of 5,000 hectares. The proposal is described as prepared/finalized subject to remaining technical and administrative requirements, with administrative engagement and land surveying reported.": "የቀረበው መገለጫ 5,000 ሄክታር መሬት ለማግኘት የታለመ ትልቅ የግብርና መሬት ልማት እቅድ ይገልጻል። ፕሮፖዛሉ የቀሩትን ቴክኒካዊና አስተዳደራዊ መስፈርቶች በመጠበቅ የተዘጋጀ መሆኑን፣ ከአስተዳደር አካላት ጋር ውይይትና የመሬት ልኬት መካሄዱን ይጠቅሳል።", "Land requested; not confirmed as allocated or secured": "የተጠየቀ መሬት፤ ተመድቦ ወይም ተረጋግጦ አልተገለጸም", "Initial cash-flow allocation reported": "የመጀመሪያ የገንዘብ ፍሰት መመደብ ተገልጿል", "Machinery types reported: tractor and combine harvester": "የተጠቀሱ ማሽነሪዎች፡ ትራክተር እና ኮምባይን ሃርቨስተር", "The 5,000-hectare figure is a request, not a statement that the land has been legally allocated or secured. The profile also notes that the ETB 6,000,000 cash-flow allocation is an initial resource, not the total cost of developing the requested area. Earlier correspondence references Gurafarda and Sheka Woredas; the exact administrative location should be confirmed against current government documents.": "የ5,000 ሄክታር መጠን ጥያቄ ነው፤ መሬቱ በሕጋዊ መንገድ ተመድቦ ወይም ተረጋግጧል ማለት አይደለም። መገለጫው የ6,000,000 ብር የገንዘብ ፍሰት መመደብ የመጀመሪያ ሀብት እንጂ የልማቱ ጠቅላላ ወጪ እንዳልሆነ ይጠቅሳል። ቀደም ያለ ደብዳቤ ጉራፈርዳና ሸካ ወረዳዎችን ይጠቅሳል፤ ትክክለኛው አስተዳደራዊ ቦታ ከአሁኑ የመንግሥት ሰነዶች ጋር መረጋገጥ አለበት።", "The profile identifies a tractor and a combine harvester as machinery reported for the Agriculture Division. Detailed make, model, capacity, ownership documentation, condition and availability were not supplied.": "መገለጫው ለግብርና ዘርፉ ትራክተርና ኮምባይን ሃርቨስተር መኖራቸውን ይጠቅሳል። የምርት ስም፣ ሞዴል፣ አቅም፣ የባለቤትነት ሰነድ፣ ሁኔታና ተገኝነት ዝርዝር አልቀረበም።", "Corporate management is led by Mr. Sisay Ararsa. The Agriculture Division is led by Mr. Gezahgen, with Mrs. Seble responsible for project coordination and local operational engagement, as stated in the supplied profile. Their official spellings and titles should be confirmed before publication.": "የድርጅቱ አመራር በአቶ ሲሳይ አራርሳ ይመራል። በቀረበው መገለጫ መሠረት የግብርና ዘርፉ በአቶ ገዛህኝ ይመራል፤ ወ/ሮ ሰብለ የፕሮጀክት ቅንጅትና የአካባቢ ሥራ ተሳትፎን ትቆጣጠራለች። ከህትመት በፊት ኦፊሴላዊ አጻጻፋቸውና ማዕረጋቸው መረጋገጥ አለበት።", "For business inquiries, partnerships and further information about our sectors, contact BS Trading PLC.": "ለንግድ ጥያቄዎች፣ ለአጋርነት እና ስለ ዘርፎቻችን ተጨማሪ መረጃ ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማን ያግኙ።", "Complete the form to prepare an email to the company. Your email application will open when you submit.": "ለድርጅቱ ኢሜይል ለማዘጋጀት ቅጹን ይሙሉ። ሲያስገቡ የኢሜይል መተግበሪያዎ ይከፈታል።", "This form uses your device's email application. It does not send messages directly from the website.": "ይህ ቅጽ የመሣሪያዎን የኢሜይል መተግበሪያ ይጠቀማል። መልዕክቶችን በቀጥታ ከድረ-ገጹ አይልክም።", "Office: Tigagat Building, Yeka Sub-City, Addis Ababa, Ethiopia": "ቢሮ፡ ጥጋጥ ህንፃ፣ የካ ክፍለ ከተማ፣ አዲስ አበባ፣ ኢትዮጵያ", "Phone:": "ስልክ፡", "Email:": "ኢሜይል፡", "Address:": "አድራሻ፡", "Office:": "ቢሮ፡", "Building Under Construction": "በግንባታ ላይ ያለ ህንፃ", "Curved Tower Building": "ጠመዝማዛ ቅርጽ ያለው ህንፃ", "Building Exterior": "የህንፃ ውጫዊ ክፍል", "Interior Finishing": "የውስጥ ማጠናቀቂያ", "Building Construction & Finishing": "የህንፃ ግንባታ እና ማጠናቀቂያ", "Construction Phase": "የግንባታ ደረጃ", "Night Project": "የሌሊት ፕሮጀክት", "Additional Building Views": "ተጨማሪ የህንፃ ምስሎች", "New Project Slot": "ለአዲስ ፕሮጀክት የተዘጋጀ ቦታ", "Project Videos": "የፕሮጀክት ቪዲዮዎች", "Ready for your new project": "ለአዲሱ ፕሮጀክትዎ ዝግጁ ነው", "Video gallery slot ready": "የቪዲዮ ማሳያ ቦታ ዝግጁ ነው", "Only the night photograph available in the previous website files is included. The new night-project files and videos have not yet been provided.": "በቀደሙት የድረ-ገጽ ፋይሎች ውስጥ የነበረው የሌሊት ፎቶ ብቻ ተካትቷል። አዲሶቹ የሌሊት ፕሮጀክት ፋይሎችና ቪዲዮዎች ገና አልቀረቡም።", "These photographs are kept together as an additional portfolio collection until the company confirms their project names and exact grouping.": "ድርጅቱ የፕሮጀክቶቹን ስሞችና ትክክለኛ ምድብ እስኪያረጋግጥ ድረስ እነዚህ ፎቶዎች እንደ ተጨማሪ የሥራ ስብስብ ተቀምጠዋል።", "Contact BS Trading PLC for further information and business inquiries.": "ለተጨማሪ መረጃና ለንግድ ጥያቄዎች ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማን ያግኙ።", "© 2026 BS Trading PLC. All Rights Reserved.": "© 2026 ቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ። መብቱ በሙሉ የተጠበቀ ነው።", "Original establishment · Addis Ababa": "መጀመሪያ የተመሰረተበት · አዲስ አበባ", "Business sectors": "የንግድ ዘርፎች", "Entertainment Division team members": "የመዝናኛ ዘርፍ ሠራተኞች", "HOME": "መነሻ", "BS TRADING PLC · BUSINESS DIVISION": "ቢኤስ ትሬዲንግ · የንግድ ዘርፍ", "Discuss a project or partnership.": "ስለ ፕሮጀክት ወይም አጋርነት ይወያዩ።", "← Back to all sectors": "← ወደ ሁሉም ዘርፎች ተመለስ", "← Back to Home": "← ወደ መነሻ ተመለስ", "Send a Business Inquiry →": "የንግድ ጥያቄ ይላኩ →"});

Object.assign(amharic, {
"Construction": "ግንባታ", "Building and civil construction, excavation, earthworks and infrastructure services.": "የህንፃና ሲቪል ግንባታ፣ ቁፋሮ፣ የመሬት ሥራዎች እና የመሠረተ ልማት አገልግሎቶች።",
"Construction & Engineering Services": "የግንባታ እና የምህንድስና አገልግሎቶች", "Building Construction": "የህንፃ ግንባታ", "Building construction, general contracting and finishing works.": "የህንፃ ግንባታ፣ አጠቃላይ የኮንትራት እና የማጠናቀቂያ ሥራዎች።",
"Earthworks & Excavation": "የመሬት ሥራዎች እና ቁፋሮ", "Site preparation, building and industrial excavation, land clearing and related ground works.": "የቦታ ዝግጅት፣ የህንፃና የኢንዱስትሪ ቁፋሮ፣ መሬት ማጽዳት እና ተያያዥ የመሬት ሥራዎች።",
"Civil Engineering": "ሲቪል ምህንድስና", "Roads, bridges, culverts, rock revetment and soil improvement works.": "የመንገድ፣ የድልድይ፣ የውሃ ማስተላለፊያ፣ የድንጋይ መከላከያ እና የአፈር ማሻሻያ ሥራዎች።",
"Demolition & Ground Works": "ማፍረስ እና የመሬት ሥራዎች", "Demolition, rock sawing, hammering and related site operations, subject to project requirements and applicable controls.": "በፕሮጀክቱ መስፈርቶችና ተፈጻሚ ቁጥጥሮች መሠረት ማፍረስ፣ ድንጋይ መቁረጥ፣ መዶሻ ሥራ እና ተያያዥ የቦታ ሥራዎች።",
"Materials Processing": "የግንባታ ቁሳቁሶች ማቀነባበር", "Aggregate crushing and sieving for construction requirements.": "ለግንባታ ፍላጎቶች የድንጋይ ንጥረ ነገሮችን መፍጨትና ማጣራት።",
"Additional Works": "ተጨማሪ ሥራዎች", "Landscaping, subdivision, tree and stump removal, and aluminium works.": "የመሬት ውበት ማሻሻል፣ መሬት ክፍፍል፣ ዛፍና ጉቶ ማስወገድ እና የአሉሚኒየም ሥራዎች።",
"Operational Capacity": "የሥራ አቅም", "The company reports a workforce of more than 30 permanent and contract workers. Its construction operations are managed by Birhanu T/Haymanot under the leadership of Chief Executive Officer Sisay Ararsa. The company emphasizes quality-focused execution, professional personnel, appropriate equipment and responsible health, safety and environmental practices.": "ድርጅቱ ከ30 በላይ ቋሚና የኮንትራት ሠራተኞች እንዳሉት ይገልጻል። የግንባታ ሥራዎቹ በዋና ሥራ አስፈጻሚ ሲሳይ አራርሳ አመራር ሥር በብርሃኑ ተ/ሃይማኖት ይተዳደራሉ። ድርጅቱ ጥራትን የሚያስቀድም አፈጻጸም፣ ባለሙያ ሠራተኞች፣ ተገቢ መሣሪያዎች እና ኃላፊነት ያለው የጤና፣ የደህንነትና የአካባቢ አሠራርን ያጎላል።",
"Permanent and contract workers reported": "የተገለጹ ቋሚና የኮንትራት ሠራተኞች", "Original establishment in Addis Ababa": "በአዲስ አበባ የመጀመሪያ መመስረት", "Building developments reported in Addis Ababa": "በአዲስ አበባ የተገለጹ የህንፃ ልማቶች",
"Equipment information:": "የመሣሪያ መረጃ፡", "The supplied profile confirms company-owned equipment categories but does not provide a verified inventory with quantities, models or capacities. Detailed equipment schedules can be added when confirmed.": "የቀረበው መገለጫ የድርጅቱ የሆኑ የመሣሪያ ዓይነቶችን ያረጋግጣል፤ ነገር ግን ብዛት፣ ሞዴል ወይም አቅም የተገለጸበት የተረጋገጠ ዝርዝር አልቀረበም። የመሣሪያ ዝርዝር ሲረጋገጥ ሊጨመር ይችላል።",
"SELECTED PROJECTS": "የተመረጡ ፕሮጀክቶች", "Construction Projects": "የግንባታ ፕሮጀክቶች",
"Explore the available construction photographs grouped into project collections. Select a project to view its photo gallery and any available video updates. Official project names can be added when confirmed by the company.": "ያሉትን የግንባታ ፎቶዎች በፕሮጀክት ስብስቦች ተከፋፍለው ይመልከቱ። የፎቶ ማሳያውንና ያሉ የቪዲዮ ዝማኔዎችን ለማየት ፕሮጀክት ይምረጡ። የድርጅቱ ኦፊሴላዊ ስሞች ሲረጋገጡ ሊጨመሩ ይችላሉ።",
"Two views of the same building during construction.": "በግንባታ ላይ ያለው ተመሳሳይ ህንፃ ሁለት እይታዎች።", "Exterior views of the same curved tower building.": "የተመሳሳይ ጠመዝማዛ ህንፃ ውጫዊ እይታዎች።", "Related exterior and finishing photographs.": "ተያያዥ የውጫዊ እና የማጠናቀቂያ ፎቶዎች።", "Interior finishing, staircase and room photographs.": "የውስጥ ማጠናቀቂያ፣ የደረጃ እና የክፍል ፎቶዎች።", "Construction and exterior progress photographs.": "የግንባታና የውጫዊ እድገት ፎቶዎች።", "Additional construction-stage photographs.": "ተጨማሪ የግንባታ ደረጃ ፎቶዎች።", "Night-time construction photograph in the supplied image collection.": "በቀረበው የምስል ስብስብ ውስጥ ያለ የሌሊት ግንባታ ፎቶ።", "Other building photographs awaiting official project names and grouping.": "ኦፊሴላዊ የፕሮጀክት ስምና ምድብ የሚጠብቁ ሌሎች የህንፃ ፎቶዎች።",
"View Photos & Videos": "ፎቶዎችን እና ቪዲዮዎችን ይመልከቱ", "PROJECT MEDIA": "የፕሮጀክት ሚዲያ", "Project Video Gallery": "የፕሮጀክት ቪዲዮ ማሳያ", "This space is ready for construction progress videos, site walkthroughs and project time-lapse footage.": "ይህ ቦታ ለግንባታ እድገት ቪዲዮዎች፣ ለግንባታ ቦታ ጉብኝት ቀረጻዎች እና ለፕሮጀክት ታይም-ላፕስ ቪዲዮዎች ዝግጁ ነው።", "Video collection area": "የቪዲዮ ስብስብ ቦታ", "Add the supplied MP4 or WebM files to the assets/videos folder, then connect them here. No video files were included in the current upload.": "የቀረቡትን MP4 ወይም WebM ፋይሎች በassets/videos አቃፊ ውስጥ ያስገቡ፣ ከዚያም እዚህ ያገናኙአቸው። በአሁኑ ፋይል ውስጥ የቪዲዮ ፋይሎች አልተካተቱም።", "View Project Videos": "የፕሮጀክት ቪዲዮዎችን ይመልከቱ",
"Contact Us →": "ያግኙን →", "Website Designed & Developed by": "ድረ-ገጹ የተነደፈውና የተገነባው በ", "Frontend Developer | Digital Creator": "የፊት ገጽ ገንቢ | ዲጂታል ፈጣሪ", "Visit Developer Portfolio →": "የገንቢውን ሥራዎች ይመልከቱ →"
});
Object.assign(amharic, {
"BS Construction PLC was established in Addis Ababa in December 2018 (Hidar 2011 E.C.) and now continues as BS Trading PLC following the company's change of name. The construction division undertakes building and civil construction activities, including multi-storey building developments in Addis Ababa.": "ቢኤስ ኮንስትራክሽን ኃ.የተ.የግ.ማ በታህሳስ 2018 (ህዳር 2011 ዓ.ም.) በአዲስ አበባ ተመስርቶ የድርጅቱን ስም ከቀየረ በኋላ አሁን በቢኤስ ትሬዲንግ ኃ.የተ.የግ.ማ ስም ይቀጥላል። የግንባታ ዘርፉ በአዲስ አበባ ባለብዙ ወለል ህንፃዎችን ጨምሮ የህንፃና የሲቪል ግንባታ ሥራዎችን ያከናውናል።",
"Only the night photograph available in the previous website files is included. The new night-project files and videos have not yet been provided.": "በቀደሙት የድረ-ገጽ ፋይሎች ውስጥ የነበረው የሌሊት ፎቶ ብቻ ተካትቷል። አዲሶቹ የሌሊት ፕሮጀክት ፋይሎችና ቪዲዮዎች ገና አልቀረቡም።",
"These photographs are kept together as an additional portfolio collection until the company confirms their project names and exact grouping.": "ድርጅቱ የፕሮጀክቶቹን ስሞችና ትክክለኛ ምድብ እስኪያረጋግጥ ድረስ እነዚህ ፎቶዎች እንደ ተጨማሪ የሥራ ስብስብ ተቀምጠዋል።",
"Additional Building Views": "ተጨማሪ የህንፃ እይታዎች", "Additional construction-stage photographs.": "ተጨማሪ የግንባታ ደረጃ ፎቶዎች።", "Building Construction & Finishing": "የህንፃ ግንባታ እና ማጠናቀቂያ", "Building Exterior": "የህንፃ ውጫዊ ክፍል", "Building Under Construction": "በግንባታ ላይ ያለ ህንፃ", "Construction Phase": "የግንባታ ደረጃ", "Curved Tower Building": "ጠመዝማዛ ቅርጽ ያለው ህንፃ", "Interior Finishing": "የውስጥ ማጠናቀቂያ", "Night Project": "የሌሊት ፕሮጀክት", "New Project Slot": "ለአዲስ ፕሮጀክት የተዘጋጀ ቦታ",
"Aggregate crushing and sieving for construction requirements.": "ለግንባታ ፍላጎቶች የድንጋይ ንጥረ ነገሮችን መፍጨትና ማጣራት።", "Demolition, rock sawing, hammering and related site operations, subject to project requirements and applicable controls.": "በፕሮጀክቱ መስፈርቶችና ተፈጻሚ ቁጥጥሮች መሠረት ማፍረስ፣ ድንጋይ መቁረጥ፣ መዶሻ ሥራ እና ተያያዥ የቦታ ሥራዎች።", "Equipment information:": "የመሣሪያ መረጃ፡", "Landscaping, subdivision, tree and stump removal, and aluminium works.": "የመሬት ውበት ማሻሻል፣ መሬት ክፍፍል፣ ዛፍና ጉቶ ማስወገድ እና የአሉሚኒየም ሥራዎች።", "Exterior views of the same curved tower building.": "የተመሳሳይ ጠመዝማዛ ህንፃ ውጫዊ እይታዎች።", "Interior finishing, staircase and room photographs.": "የውስጥ ማጠናቀቂያ፣ የደረጃ እና የክፍል ፎቶዎች።", "Multi-storey": "ባለብዙ ወለል", "Original establishment in Addis Ababa": "በአዲስ አበባ የመጀመሪያ መመስረት", "Building developments reported in Addis Ababa": "በአዲስ አበባ የተገለጹ የህንፃ ልማቶች", "Permanent and contract workers reported": "የተገለጹ ቋሚና የኮንትራት ሠራተኞች",
"The company reports a workforce of more than 30 permanent and contract workers. Its construction operations are managed by Birhanu T/Haymanot under the leadership of Chief Executive Officer Sisay Ararsa. The company emphasizes quality-focused execution, professional personnel, appropriate equipment and responsible health, safety and environmental practices.": "ድርጅቱ ከ30 በላይ ቋሚና የኮንትራት ሠራተኞች እንዳሉት ይገልጻል። የግንባታ ሥራዎቹ በዋና ሥራ አስፈጻሚ ሲሳይ አራርሳ አመራር ሥር በብርሃኑ ተ/ሃይማኖት ይተዳደራሉ። ድርጅቱ ጥራትን የሚያስቀድም አፈጻጸም፣ ባለሙያ ሠራተኞች፣ ተገቢ መሣሪያዎች እና ኃላፊነት ያለው የጤና፣ የደህንነትና የአካባቢ አሠራርን ያጎላል።",
"The supplied profile confirms company-owned equipment categories but does not provide a verified inventory with quantities, models or capacities. Detailed equipment schedules can be added when confirmed.": "የቀረበው መገለጫ የድርጅቱ የሆኑ የመሣሪያ ዓይነቶችን ያረጋግጣል፤ ነገር ግን ብዛት፣ ሞዴል ወይም አቅም የተገለጸበት የተረጋገጠ ዝርዝር አልቀረበም። የመሣሪያ ዝርዝር ሲረጋገጥ ሊጨመር ይችላልፍ።"
});


Object.assign(amharic, {
  "Videos": "ቪዲዮዎች", "Certificates": "ሰርተፍኬቶች", "Company Documentation": "የድርጅት ሰነዶች",
  "Certificates & Recognition": "ሰርተፍኬቶችና እውቅናዎች", "View Certificates & Recognition →": "ሰርተፍኬቶችንና እውቅናዎችን ይመልከቱ →",
  "View full image ↗": "ሙሉ ምስሉን ይመልከቱ ↗", "Back to Credentials": "ወደ የድርጅት ሰነዶች ተመለስ",
  "All Rights Reserved.": "መብቱ በሕግ የተጠበቀ ነው።", "Instagram": "ኢንስታግራም", "LinkedIn": "ሊንክድኢን",
  "Let's Start a Conversation.": "ውይይት እንጀምር።", "Let's Contact →": "እንገናኝ →", "Connect with us": "ከእኛ ጋር ይገናኙ",
  "Follow BS Trading PLC": "ቢኤስ ትሬዲንግን ይከተሉ", "Scan the QR code to open Instagram.": "ኢንስታግራምን ለመክፈት QR ኮዱን ይቃኙ።",
  "Project Videos": "የፕሮጀክት ቪዲዮዎች", "Construction Project Videos": "የግንባታ ፕሮጀክት ቪዲዮዎች",
  "A collection of available construction footage and project updates.": "ያሉትን የግንባታ ቀረጻዎችና የፕሮጀክት ዝማኔዎች የያዘ ስብስብ።",
  "All videos on this page have had their audio tracks removed.": "በዚህ ገጽ ላይ ያሉ ሁሉም ቪዲዮዎች የድምፅ ትራኮቻቸው ተወግደዋል።",
  "Open Video Library →": "የቪዲዮ ማህደሩን ይክፈቱ →", "Back to Projects": "ወደ ፕሮጀክቶች ተመለስ",
  "Electrical Materials": "የኤሌክትሪክ ቁሳቁሶች", "Black Electrical Wire": "ጥቁር የኤሌክትሪክ ሽቦ",
  "Farming & Machinery": "እርሻና ማሽነሪ", "Agricultural Visuals": "የግብርና ምስሎች",
  "Community Recognition": "የማህበረሰብ እውቅና", "Regional Recognition": "የክልል እውቅና",
  "25-Year Recognition": "የ25 ዓመት እውቅና", "OVID Group Appreciation": "የOVID ግሩፕ ምስጋና",
  "Company Registration & Recognition": "የድርጅት ምዝገባና እውቅና"
});

let currentLanguage = localStorage.getItem("bs-language") || "en";

// Preserve original text nodes once so language switching works in both directions.
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();
function captureOriginals() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
  }
  document.querySelectorAll("input, textarea, img").forEach((el) => {
    if (!originalAttributes.has(el)) originalAttributes.set(el, {placeholder: el.getAttribute("placeholder"), alt: el.getAttribute("alt")});
  });
}
function setLanguage(language) {
  currentLanguage = language;
  try { localStorage.setItem("bs-language", language); } catch (e) {}
  document.documentElement.lang = language;
  document.body.classList.toggle("am", language === "am");
  document.querySelectorAll("[data-en][data-am]").forEach((el) => {
    el.innerHTML = el.dataset[language];
  });
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || parent.closest("[data-en][data-am], script, style, textarea, input, option")) continue;
    const original = originalTextNodes.get(node) ?? node.nodeValue;
    const key = original.trim();
    if (!key) continue;
    if (language === "am" && Object.prototype.hasOwnProperty.call(amharic, key)) node.nodeValue = original.replace(key, amharic[key]);
    else node.nodeValue = original;
  }
  document.querySelectorAll("input[data-en-placeholder][data-am-placeholder], textarea[data-en-placeholder][data-am-placeholder]").forEach((el) => {
    el.placeholder = language === "am" ? el.dataset.amPlaceholder : el.dataset.enPlaceholder;
  });
  document.querySelectorAll("img[data-en-alt][data-am-alt]").forEach((el) => {
    el.alt = language === "am" ? el.dataset.amAlt : el.dataset.enAlt;
  });
  if (languageToggle) languageToggle.textContent = language === "en" ? "አማ" : "EN";
}
captureOriginals();
if (languageToggle) languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "am" : "en"));
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const open = navigation.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? (currentLanguage === "am" ? "ዝጋ ምናሌ" : "Close navigation") : (currentLanguage === "am" ? "ምናሌ ክፈት" : "Open navigation"));
  });
  navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navigation.classList.remove("open")));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
if (currentLanguage === "am") setLanguage("am");
const rotatingHeadline = document.getElementById("rotatingHeadline");

if (rotatingHeadline) {
    const phrases = {
        en: [
            "Building Opportunities.",
            "Creating Value.",
            "Growing Together."
        ],
        am: [
            "እድሎችን መፍጠር።",
            "እሴትን ማሳደግ።",
            "አብረን ማደግ።"
        ]
    };

    let index = 0;

    setInterval(() => {
        const language = document.body.classList.contains("am") ? "am" : "en";
        const words = phrases[language];

        rotatingHeadline.classList.add("is-changing");

        setTimeout(() => {
            index = (index + 1) % words.length;
            rotatingHeadline.textContent = words[index];
            rotatingHeadline.classList.remove("is-changing");
        }, 250);

    }, 2800);
}
const welcome = document.getElementById("rotatingWelcome");
const headline = document.getElementById("rotatingHeadline");

if (welcome && headline) {
    const slides = [
        ["WELCOME TO BS TRADING PLC", "Building Opportunities."],
        ["YOUR TRUSTED BUSINESS PARTNER", "Creating Value."],
        ["GROWING WITH CONFIDENCE", "Growing Together."]
    ];

    let current = 0;

    setInterval(() => {
        welcome.classList.add("is-changing");
        headline.classList.add("is-changing");

        setTimeout(() => {
            current = (current + 1) % slides.length;

            welcome.textContent = slides[current][0];
            headline.textContent = slides[current][1];

            welcome.classList.remove("is-changing");
            headline.classList.remove("is-changing");
        }, 300);

    }, 3000);
}
