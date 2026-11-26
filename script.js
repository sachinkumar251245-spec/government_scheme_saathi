/* =========================================================
   SCHEME SAATHI - script.js
   All the code. Read STEP 1 to STEP 9 in order.
   ========================================================= */

/* =========================================================
   THE CODE STARTS HERE

   STEP 1  data
   STEP 2  small helper functions
   STEP 3  filter + search
   STEP 4  building the cards
   STEP 5  category buttons and dropdowns
   STEP 6  details popup
   STEP 7  eligibility quiz
   STEP 8  sign in
   STEP 9  page start
   ========================================================= */


/* ---------------------------------------------------------
   STEP 1: DATA
   Each scheme is one { } object.
     name        -> the scheme name
     cat         -> category (the buttons are built from this)
     level       -> "Central" or "State"
     state       -> "All India" or a state name
     who         -> which people it is for (a list)
     benefit     -> what you get, in one line
     eligibility -> who can apply (a list)
     docs        -> which documents you need (a list)
     apply       -> how to apply
     url         -> the official website
   --------------------------------------------------------- */

var schemes = [
  {
    id:"pm-kisan", name:"PM-KISAN", full:"Pradhan Mantri Kisan Samman Nidhi",
    cat:"Agriculture", level:"Central", state:"All India", who:["farmer"],
    area:"both", maxIncome:99,
    benefit:"₹6,000 a year to farmer families, in three instalments of ₹2,000",
    desc:"Direct income support paid straight into the bank account of landholding farmer families, to help with input costs before each crop season.",
    eligibility:[
      "Small and marginal landholding farmer family",
      "Land records in the applicant's name",
      "Aadhaar-linked bank account",
      "Institutional landholders, income-tax payers and government employees are excluded"
    ],
    docs:["Aadhaar card","Land ownership records (khatauni / 7-12 extract)","Bank account passbook","Mobile number linked to Aadhaar"],
    apply:"Self-register on the PM-KISAN portal, or visit your nearest Common Service Centre (CSC) or village-level entrepreneur with your land papers.",
    url:"https://pmkisan.gov.in/"
  },
  {
    id:"pmjay", name:"Ayushman Bharat (PM-JAY)", full:"Pradhan Mantri Jan Arogya Yojana",
    cat:"Health", level:"Central", state:"All India", who:["family","senior","worker"],
    area:"both", maxIncome:2.5,
    benefit:"₹5 lakh a year per family for hospital treatment, cashless",
    desc:"Health cover for secondary and tertiary hospitalisation at empanelled public and private hospitals, with no cap on family size or age.",
    eligibility:[
      "Household listed in the SECC 2011 deprivation data, or holding an Ayushman card",
      "No cap on family size or the age of members",
      "Also extended to all citizens aged 70 and above under the Ayushman Vay Vandana card",
      "Treatment must be at an empanelled hospital"
    ],
    docs:["Aadhaar card","Ration card or family ID","Ayushman card (generated at the hospital or CSC)"],
    apply:"Check your name on the PM-JAY portal or call 14555. Get the Ayushman card made at a CSC, then show it at an empanelled hospital.",
    url:"https://pmjay.gov.in/"
  },
  {
    id:"pmayg", name:"PMAY-Gramin", full:"Pradhan Mantri Awas Yojana — Gramin",
    cat:"Housing", level:"Central", state:"All India", who:["family","woman"],
    area:"rural", maxIncome:3,
    benefit:"Financial assistance to build a pucca house with basic amenities",
    desc:"Assistance in instalments for houseless families and those living in kutcha or dilapidated houses in rural areas, with toilet, electricity and water connections.",
    eligibility:[
      "Houseless family, or living in a kutcha or one-room dilapidated house",
      "Household appears in the SECC 2011 housing deprivation list, or is verified by the gram sabha",
      "Should not own a pucca house anywhere in India",
      "Preference to women, SC/ST households, minorities and the disabled"
    ],
    docs:["Aadhaar card","Job card / MGNREGA registration","Bank account details","Land documents, if any"],
    apply:"Apply through your gram panchayat. The gram sabha verifies the list and the block office sanctions the instalments.",
    url:"https://pmayg.nic.in/"
  },
  {
    id:"pmayu", name:"PMAY-Urban 2.0", full:"Pradhan Mantri Awas Yojana — Urban",
    cat:"Housing", level:"Central", state:"All India", who:["family","woman"],
    area:"urban", maxIncome:9,
    benefit:"Interest subsidy of up to ₹1.80 lakh on a home loan",
    desc:"Support for urban households to buy or build their first pucca house, through interest subsidy on home loans and assistance for affordable rental housing.",
    eligibility:[
      "Urban household with annual income up to ₹9 lakh (₹12 lakh for some categories)",
      "Should not own a pucca house in India",
      "First-time home buyer",
      "Women ownership or co-ownership is encouraged"
    ],
    docs:["Aadhaar card","Income certificate or ITR","Property documents","Bank sanction letter"],
    apply:"Apply through the PMAY-U portal or your bank / housing finance company at the time of the loan application.",
    url:"https://pmaymis.gov.in/"
  },
  {
    id:"vishwakarma", name:"PM Vishwakarma", full:"PM Vishwakarma Yojana",
    cat:"Business", level:"Central", state:"All India", who:["artisan","worker"],
    area:"both", maxIncome:99,
    benefit:"₹15,000 toolkit grant, free training with ₹500/day stipend, and collateral-free loans up to ₹3 lakh",
    desc:"End-to-end support for artisans and craftspeople in 18 traditional trades: recognition, skill training, modern tools, cheap credit and market linkage.",
    eligibility:[
      "Artisan or craftsperson working with hands and tools in one of the 18 listed trades",
      "Engaged in the unorganised sector or self-employed",
      "At least 18 years old on the date of registration",
      "No similar government loan taken in the last 5 years; one member per family; not a government employee"
    ],
    docs:["Aadhaar card","Bank account details","Mobile number","Proof of trade (self-declaration or certificate)"],
    apply:"Register through the PM Vishwakarma portal or at a Common Service Centre with Aadhaar-based verification.",
    url:"https://pmvishwakarma.gov.in/"
  },
  {
    id:"mudra", name:"PMMY (Mudra Loan)", full:"Pradhan Mantri MUDRA Yojana",
    cat:"Business", level:"Central", state:"All India", who:["artisan","vendor","worker"],
    area:"both", maxIncome:99,
    benefit:"Collateral-free business loans up to ₹10 lakh",
    desc:"Working capital and term loans for non-farm micro enterprises, in three bands — Shishu, Kishor and Tarun — with no security required.",
    eligibility:[
      "Indian citizen with a business plan for a non-farm micro enterprise",
      "Small trader, shopkeeper, artisan, or service provider",
      "Should not be a defaulter with any bank",
      "Loan amount fits the Shishu / Kishor / Tarun band"
    ],
    docs:["Aadhaar card","PAN card","Business address proof","Bank statement","Quotation for machinery or stock"],
    apply:"Apply at any bank, NBFC or MFI, or on the Udyam Mitra / Jan Samarth portal.",
    url:"https://www.mudra.org.in/"
  },
  {
    id:"standup", name:"Stand-Up India", full:"Stand-Up India Scheme",
    cat:"Business", level:"Central", state:"All India", who:["woman","artisan","worker"],
    area:"both", maxIncome:99,
    benefit:"Bank loans of ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs",
    desc:"Composite loans for setting up a greenfield enterprise in manufacturing, services or trading, with handholding support through the portal.",
    eligibility:[
      "SC/ST category or woman entrepreneur",
      "At least 18 years old",
      "Greenfield project — first-time venture in that activity",
      "For non-individual entities, at least 51% shareholding by SC/ST or women"
    ],
    docs:["Aadhaar card","Caste certificate (for SC/ST)","Business plan","PAN and GST details","Bank statements"],
    apply:"Register on the Stand-Up India portal and submit the application to a scheduled commercial bank branch.",
    url:"https://www.standupmitra.in/"
  },
  {
    id:"svanidhi", name:"PM SVANidhi", full:"PM Street Vendor's AtmaNirbhar Nidhi",
    cat:"Business", level:"Central", state:"All India", who:["vendor"],
    area:"urban", maxIncome:99,
    benefit:"Working capital loans starting at ₹10,000, with 7% interest subsidy",
    desc:"Micro-credit for street vendors to restart their livelihoods after the pandemic, with higher loan tiers on timely repayment and cashback for digital payments.",
    eligibility:[
      "Street vendor with a certificate of vending or letter of recommendation from the urban local body",
      "Vending activity before 24 March 2020, or identified in a subsequent survey",
      "No existing loan under the scheme"
    ],
    docs:["Aadhaar card","Certificate of vending / ULB recommendation","Bank account details"],
    apply:"Apply on the PM SVANidhi portal or through your urban local body / CSC.",
    url:"https://pmsvanidhi.mohua.gov.in/"
  },
  {
    id:"sukanya", name:"Sukanya Samriddhi Yojana", full:"Sukanya Samriddhi Account",
    cat:"Women & Child", level:"Central", state:"All India", who:["woman","family"],
    area:"both", maxIncome:99,
    benefit:"A small-savings account for a girl child with the highest interest among government schemes",
    desc:"A long-term tax-free savings account opened in the name of a girl under 10, meant for her education and marriage expenses.",
    eligibility:[
      "Girl child below 10 years of age",
      "Maximum two accounts per family (three in case of twins or triplets)",
      "Account opened by a parent or legal guardian",
      "Deposits from ₹250 to ₹1.5 lakh a year"
    ],
    docs:["Birth certificate of the girl","Aadhaar of the girl and guardian","Address proof","Photograph"],
    apply:"Open at any post office or authorised bank branch, or through internet banking where available.",
    url:"https://www.indiapost.gov.in/"
  },
  {
    id:"apy", name:"Atal Pension Yojana", full:"Atal Pension Yojana",
    cat:"Social Security", level:"Central", state:"All India", who:["worker","artisan","vendor","family"],
    area:"both", maxIncome:99,
    benefit:"Guaranteed pension of ₹1,000 to ₹5,000 a month after age 60",
    desc:"A government-backed pension scheme for workers in the unorganised sector, with the corpus returning to the spouse and nominee.",
    eligibility:[
      "Indian citizen aged 18 to 40",
      "Should have a savings bank account",
      "Should not be an income-tax payer (as per current rules)",
      "Contribution continues until age 60"
    ],
    docs:["Aadhaar card","Savings bank account","Mobile number"],
    apply:"Join through your bank's net banking or app, or at the bank branch by submitting the APY form.",
    url:"https://www.npscra.nsdl.co.in/"
  },
  {
    id:"maandhan", name:"PM Kisan Maandhan", full:"Pradhan Mantri Kisan Maandhan Yojana",
    cat:"Social Security", level:"Central", state:"All India", who:["farmer","senior"],
    area:"rural", maxIncome:99,
    benefit:"₹3,000 a month pension after age 60 for small and marginal farmers",
    desc:"A voluntary contributory pension scheme for small and marginal farmers, with a matching government contribution.",
    eligibility:[
      "Small or marginal farmer with cultivable land up to 2 hectares",
      "Age between 18 and 40",
      "Not covered by EPFO, ESIC or NPS",
      "Not an income-tax payer in the previous year"
    ],
    docs:["Aadhaar card","Land records","Savings bank account","Mobile number"],
    apply:"Enrol at the nearest Common Service Centre or through the Maandhan portal.",
    url:"https://maandhan.in/"
  },
  {
    id:"pmjjby", name:"PM Jeevan Jyoti Bima", full:"Pradhan Mantri Jeevan Jyoti Bima Yojana",
    cat:"Social Security", level:"Central", state:"All India", who:["worker","family","farmer"],
    area:"both", maxIncome:99,
    benefit:"₹2 lakh life cover at a low annual premium, auto-debited from your account",
    desc:"A one-year renewable term life insurance cover for bank account holders, with the premium debited annually and no medical test.",
    eligibility:[
      "Age 18 to 50 years",
      "Savings bank account with the participating bank",
      "Consent for auto-debit of the annual premium",
      "Cover continues until age 55 while premiums are paid"
    ],
    docs:["Aadhaar card","Savings bank account","Nominee details"],
    apply:"Enable through your bank's app, net banking, or by submitting the enrolment form at the branch.",
    url:"https://www.jansuraksha.gov.in/"
  },
  {
    id:"pmsby", name:"PM Suraksha Bima", full:"Pradhan Mantri Suraksha Bima Yojana",
    cat:"Social Security", level:"Central", state:"All India", who:["worker","family","student"],
    area:"both", maxIncome:99,
    benefit:"₹2 lakh accidental death or disability cover for a very small yearly premium",
    desc:"A one-year renewable personal accident insurance cover, auto-debited annually from the bank account, with no medical test.",
    eligibility:[
      "Age 18 to 70 years",
      "Savings bank account with a participating bank",
      "Consent for auto-debit of the annual premium"
    ],
    docs:["Aadhaar card","Savings bank account","Nominee details"],
    apply:"Enable through your bank's app or net banking, or submit the form at the branch.",
    url:"https://www.jansuraksha.gov.in/"
  },
  {
    id:"mgnrega", name:"MGNREGA", full:"Mahatma Gandhi National Rural Employment Guarantee Act",
    cat:"Employment", level:"Central", state:"All India", who:["worker","farmer","family"],
    area:"rural", maxIncome:99,
    benefit:"100 days of guaranteed wage employment per rural household every year",
    desc:"A legal guarantee of unskilled manual work within 15 days of demand, with unemployment allowance if work is not provided.",
    eligibility:[
      "Adult member of a rural household",
      "Willing to do unskilled manual work",
      "Job card issued by the gram panchayat",
      "One job card per household"
    ],
    docs:["Aadhaar card","Photograph","Bank or post office account details","Residence proof"],
    apply:"Apply for a job card at your gram panchayat, then submit a written demand for work — the muster roll is opened within 15 days.",
    url:"https://nrega.nic.in/"
  },
  {
    id:"pmkvy", name:"PMKVY 4.0", full:"Pradhan Mantri Kaushal Vikas Yojana",
    cat:"Employment", level:"Central", state:"All India", who:["student","worker","artisan"],
    area:"both", maxIncome:99,
    benefit:"Free short-term skill training with certification and placement support",
    desc:"Industry-aligned skill courses run through empanelled training centres, with assessment and a government-recognised certificate at the end.",
    eligibility:[
      "Indian citizen aged 15 to 45 (varies by course)",
      "School or college dropout, or looking to upskill",
      "Aadhaar and bank account for stipend where applicable",
      "Not enrolled in a similar government training scheme"
    ],
    docs:["Aadhaar card","Educational certificates (if any)","Bank account details","Photograph"],
    apply:"Find a course and centre on the Skill India Digital portal, then walk in with your documents to enrol.",
    url:"https://www.skillindiadigital.gov.in/"
  },
  {
    id:"nsp", name:"National Scholarship Portal", full:"NSP — Central & State Scholarships",
    cat:"Education", level:"Central", state:"All India", who:["student"],
    area:"both", maxIncome:8,
    benefit:"One application for 80+ central and state scholarships",
    desc:"A single window for pre-matric, post-matric and merit scholarships, with direct benefit transfer to the student's bank account.",
    eligibility:[
      "Enrolled in a recognised school, college or institution",
      "Family income within the limit of the chosen scholarship (commonly ₹2.5 lakh)",
      "Attendance and marks as required by that scholarship",
      "Aadhaar-linked bank account in the student's name"
    ],
    docs:["Aadhaar card","Income certificate","Previous marksheet","Bonafide certificate from institution","Bank passbook"],
    apply:"Register on the National Scholarship Portal, complete the OTR (one-time registration) and submit before the scheme deadline.",
    url:"https://scholarships.gov.in/"
  },
  {
    id:"pmsc", name:"Post-Matric Scholarship (SC)", full:"Post-Matric Scholarship for SC Students",
    cat:"Education", level:"Central", state:"All India", who:["student"],
    area:"both", maxIncome:2.5,
    benefit:"Tuition fees plus a monthly maintenance allowance through college",
    desc:"Financial support for Scheduled Caste students studying after Class 10, covering course fees and living costs for the academic year.",
    eligibility:[
      "Scheduled Caste student studying post-matriculation (Class 11 onwards)",
      "Family income within the prescribed limit (commonly ₹2.5 lakh a year)",
      "Studying in a recognised institution",
      "Not receiving another centrally funded scholarship for the same course"
    ],
    docs:["Caste certificate","Income certificate","Aadhaar card","Fee receipt","Bank passbook","Marksheet"],
    apply:"Apply through the National Scholarship Portal or your state's scholarship portal within the announced window.",
    url:"https://socialjustice.gov.in/"
  },
  {
    id:"suryaghar", name:"PM Surya Ghar", full:"PM Surya Ghar: Muft Bijli Yojana",
    cat:"Utility", level:"Central", state:"All India", who:["family"],
    area:"both", maxIncome:99,
    benefit:"Subsidy of up to ₹78,000 for a rooftop solar system, plus 300 free units a month",
    desc:"Subsidy for residential rooftop solar installations, with net metering so surplus power is credited against your bill.",
    eligibility:[
      "Indian household with its own roof",
      "Valid electricity connection in the applicant's name",
      "No existing solar rooftop subsidy availed",
      "Installation through a registered vendor"
    ],
    docs:["Aadhaar card","Electricity bill","Property ownership proof","Bank account details","Cancelled cheque"],
    apply:"Register on the PM Surya Ghar portal, choose a registered vendor, and apply for net metering through your discom.",
    url:"https://pmsuryaghar.gov.in/"
  },
  {
    id:"ujjwala", name:"PM Ujjwala 2.0", full:"Pradhan Mantri Ujjwala Yojana",
    cat:"Utility", level:"Central", state:"All India", who:["woman","family"],
    area:"both", maxIncome:2.5,
    benefit:"A free LPG connection with the first refill and stove at no cost",
    desc:"Clean cooking fuel for women from below-poverty-line and other eligible households, replacing firewood and coal with LPG.",
    eligibility:[
      "Adult woman from a BPL or eligible poor household",
      "No existing LPG connection in the household",
      "Aadhaar and bank account in the woman's name",
      "Belongs to a category listed by the oil marketing company"
    ],
    docs:["Aadhaar card","Ration card or BPL certificate","Bank account details","Address proof"],
    apply:"Apply at the nearest LPG distributor or on the PM Ujjwala portal; e-KYC is done with Aadhaar at the counter.",
    url:"https://www.pmuy.gov.in/"
  },
  {
    id:"pmgkay", name:"Free Foodgrain (NFSA)", full:"National Food Security Act — PMGKAY",
    cat:"Utility", level:"Central", state:"All India", who:["family","woman"],
    area:"both", maxIncome:2.5,
    benefit:"5 kg of free foodgrain per person per month",
    desc:"Subsidised and, under the extended PMGKAY, free foodgrain for priority households and Antyodaya families through the fair price shop.",
    eligibility:[
      "Household covered under NFSA as priority household or Antyodaya Anna Yojana",
      "Ration card issued by the state",
      "Aadhaar seeding of the ration card for e-KYC",
      "Portability lets you collect from any fair price shop in the country"
    ],
    docs:["Ration card","Aadhaar card of family members","Residence proof for a new card"],
    apply:"Check or apply for a ration card at your state food and civil supplies office or the state e-district portal.",
    url:"https://dfpd.gov.in/"
  },
  {
    id:"pmjdy", name:"PM Jan Dhan Yojana", full:"Pradhan Mantri Jan Dhan Yojana",
    cat:"Business", level:"Central", state:"All India", who:["family","worker","woman"],
    area:"both", maxIncome:99,
    benefit:"A zero-balance bank account with a RuPay card and ₹2 lakh accident cover",
    desc:"Financial inclusion for every household — a basic savings account, overdraft facility after satisfactory operation, and bundled insurance.",
    eligibility:[
      "Indian citizen aged 10 years and above",
      "No existing bank account",
      "Aadhaar for e-KYC (alternate documents accepted)",
      "Overdraft of up to ₹10,000 after six months of satisfactory use"
    ],
    docs:["Aadhaar card or voter ID","Photograph","Address proof"],
    apply:"Walk into any bank branch or Bank Mitra outlet with your Aadhaar and open the account the same day.",
    url:"https://pmjdy.gov.in/"
  },
  {
    id:"internship", name:"PM Internship Scheme", full:"Prime Minister's Internship Scheme",
    cat:"Employment", level:"Central", state:"All India", who:["student","worker"],
    area:"both", maxIncome:8,
    benefit:"12-month paid internship with ₹5,000 a month stipend and ₹6,000 one-time grant",
    desc:"Internships in the country's top companies for youth aged 21 to 24, with most of the stipend funded by the government.",
    eligibility:[
      "Age 21 to 24 years",
      "Not employed full-time and not enrolled in full-time education",
      "Qualification between Class 10 (with a certificate/diploma) and a degree such as BA, BSc, BCom, BCA, BBA",
      "Family income below ₹8 lakh; no family member in permanent government employment"
    ],
    docs:["Aadhaar card","Educational certificates","Bank account details","Resume"],
    apply:"Register on the PM Internship Scheme portal, build your profile and apply to up to five internships per cycle.",
    url:"https://pminternship.mca.gov.in/"
  },
  {
    id:"pmfby", name:"PM Fasal Bima", full:"Pradhan Mantri Fasal Bima Yojana",
    cat:"Agriculture", level:"Central", state:"All India", who:["farmer"],
    area:"rural", maxIncome:99,
    benefit:"Crop insurance with premiums of just 1.5–2% for the farmer",
    desc:"Insurance against yield loss from natural calamities, pests and disease, with claims settled through remote sensing and field surveys.",
    eligibility:[
      "Farmer growing a notified crop in a notified area",
      "Loanee farmers are enrolled automatically; non-loanee farmers enrol voluntarily",
      "Land records or tenancy agreement",
      "Enrolment before the cut-off date for each season"
    ],
    docs:["Aadhaar card","Land records / tenancy agreement","Bank account details","Sowing certificate"],
    apply:"Enrol through your bank, the crop insurance portal, or a CSC before the season cut-off date.",
    url:"https://pmfby.gov.in/"
  },
  {
    id:"kcc", name:"Kisan Credit Card", full:"Kisan Credit Card Scheme",
    cat:"Agriculture", level:"Central", state:"All India", who:["farmer"],
    area:"rural", maxIncome:99,
    benefit:"Crop loan up to ₹3 lakh at 7%, effectively 4% on prompt repayment",
    desc:"A revolving credit facility for crop production, allied activities and consumption needs, with interest subvention for timely repayment.",
    eligibility:[
      "Farmer — owner cultivator, tenant, oral lessee or sharecropper",
      "Self-help groups and joint liability groups of farmers",
      "Dairy, fishery and poultry farmers also eligible",
      "Satisfactory credit history"
    ],
    docs:["Aadhaar card","Land documents","Passport-size photograph","Bank account details"],
    apply:"Apply at your bank branch or on the PM Kisan / bank portal; the card is issued after a simple appraisal.",
    url:"https://www.nabard.org/"
  },
  {
    id:"ladki-bahin", name:"Mukhyamantri Majhi Ladki Bahin", full:"Majhi Ladki Bahin Yojana",
    cat:"Women & Child", level:"State", state:"Maharashtra", who:["woman"],
    area:"both", maxIncome:2.5,
    benefit:"₹1,500 a month directly to eligible women",
    desc:"Monthly financial assistance for women in Maharashtra aged 21 to 65, aimed at improving household nutrition and financial independence.",
    eligibility:[
      "Woman resident of Maharashtra aged 21 to 65",
      "Family annual income up to ₹2.5 lakh",
      "Aadhaar-linked bank account in her own name",
      "Not an income-tax payer; family not holding a government job or a four-wheeler (except tractor)"
    ],
    docs:["Aadhaar card","Domicile / residence proof","Income certificate","Ration card","Bank passbook"],
    apply:"Apply through the Anganwadi / Ladki Bahin camp or the state's Aaple Sarkar portal.",
    url:"https://ladakibahin.maharashtra.gov.in/"
  },
  {
    id:"gruha-lakshmi", name:"Gruha Lakshmi", full:"Gruha Lakshmi Scheme",
    cat:"Women & Child", level:"State", state:"Karnataka", who:["woman","family"],
    area:"both", maxIncome:99,
    benefit:"₹2,000 a month to the woman head of a household",
    desc:"Direct income support for women who head their households in Karnataka, paid monthly into the bank account.",
    eligibility:[
      "Woman head of the family, as per the ration card / Aadhaar",
      "Resident of Karnataka",
      "Family holds a BPL or APL ration card",
      "Not an income-tax payer and no family member in government service"
    ],
    docs:["Aadhaar card","Ration card","Bank passbook","Address proof"],
    apply:"Register at a Bapuji Seva Kendra, Karnataka One centre or the Seva Sindhu portal.",
    url:"https://sevasindhuservices.karnataka.gov.in/"
  },
  {
    id:"pudhumai-penn", name:"Pudhumai Penn", full:"Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme",
    cat:"Education", level:"State", state:"Tamil Nadu", who:["student","woman"],
    area:"both", maxIncome:99,
    benefit:"₹1,000 a month for government-school girls pursuing higher education",
    desc:"A monthly allowance for girls who studied Classes 6 to 12 in government schools and are now in college, diploma or ITI courses.",
    eligibility:[
      "Girl student who studied Classes 6 to 12 in a government school in Tamil Nadu",
      "Currently enrolled in a higher education course (degree, diploma or ITI)",
      "Aadhaar-linked bank account in her own name",
      "Attendance requirements as notified"
    ],
    docs:["Aadhaar card","Class 12 marksheet","Government school study certificate","College admission proof","Bank passbook"],
    apply:"Apply through the Pudhumai Penn portal or at the college; the institution verifies and forwards the application.",
    url:"https://penkalvi.tn.gov.in/"
  },
  {
    id:"ladli-behna", name:"Ladli Behna Yojana", full:"Mukhyamantri Ladli Behna Yojana",
    cat:"Women & Child", level:"State", state:"Madhya Pradesh", who:["woman"],
    area:"both", maxIncome:2.5,
    benefit:"Monthly assistance of ₹1,250 to eligible women",
    desc:"Direct monthly transfer to women in Madhya Pradesh to support household expenses and reduce dependence on moneylenders.",
    eligibility:[
      "Woman resident of Madhya Pradesh aged 21 to 60",
      "Family annual income below ₹2.5 lakh",
      "Not an income-tax payer; family owns less than 5 acres of land",
      "Bank account linked with Aadhaar and e-KYC completed"
    ],
    docs:["Aadhaar card","Samagra ID","Bank passbook","Domicile certificate"],
    apply:"Register at a camp, Anganwadi centre or CSC; the state portal confirms eligibility and payment status.",
    url:"https://cmladlibahna.mp.gov.in/"
  },
  {
    id:"lakshmir-bhandar", name:"Lakshmir Bhandar", full:"Lakshmir Bhandar Scheme",
    cat:"Women & Child", level:"State", state:"West Bengal", who:["woman"],
    area:"both", maxIncome:99,
    benefit:"Monthly income support of ₹1,000 to ₹1,200 for women heads of households",
    desc:"Basic income support for women aged 25 to 60 in West Bengal, with a higher rate for SC/ST households.",
    eligibility:[
      "Woman resident of West Bengal aged 25 to 60",
      "Family holds a Swasthya Sathi card",
      "Not a government employee or income-tax payer",
      "One woman per household"
    ],
    docs:["Aadhaar card","Swasthya Sathi card","Bank passbook","Caste certificate (for the higher rate)"],
    apply:"Apply at the Duare Sarkar camp, BDO office or block development office with the required documents.",
    url:"https://socialsecurity.wb.gov.in/"
  },
  {
    id:"rythu-bandhu", name:"Rythu Bandhu", full:"Rythu Bandhu Investment Support Scheme",
    cat:"Agriculture", level:"State", state:"Telangana", who:["farmer"],
    area:"rural", maxIncome:99,
    benefit:"₹10,000 per acre per year as farm investment support",
    desc:"Direct investment support paid twice a year to Telangana farmers for seeds, fertiliser and other inputs, regardless of crop.",
    eligibility:[
      "Farmer owning agricultural land in Telangana",
      "Land records (pahani) updated in the applicant's name",
      "Aadhaar-linked bank account",
      "Support is per acre, paid for the kharif and rabi seasons"
    ],
    docs:["Aadhaar card","Pattadar passbook / land records","Bank account details"],
    apply:"No separate application — the agriculture department enrols eligible farmers from land records. Verify your details at the mandal agriculture office.",
    url:"https://rythubandhu.telangana.gov.in/"
  },
  {
    id:"kalia", name:"KALIA", full:"Krushak Assistance for Livelihood and Income Augmentation",
    cat:"Agriculture", level:"State", state:"Odisha", who:["farmer","worker"],
    area:"rural", maxIncome:99,
    benefit:"₹10,000 a year to small farmers, plus support for landless households",
    desc:"Income support for small and marginal farmers in Odisha, along with livelihood assistance for landless agricultural households.",
    eligibility:[
      "Small or marginal farmer in Odisha, or a landless agricultural household",
      "Aadhaar-linked bank account",
      "Not an income-tax payer or government employee",
      "Land records verified by the local revenue office"
    ],
    docs:["Aadhaar card","Land records","Bank passbook"],
    apply:"Enrolment is done through the KALIA portal and camps at the panchayat level; check status online.",
    url:"https://kalia.odisha.gov.in/"
  },
  {
    id:"bbbp", name:"Beti Bachao Beti Padhao", full:"Beti Bachao Beti Padhao",
    cat:"Women & Child", level:"Central", state:"All India", who:["woman","family","student"],
    area:"both", maxIncome:99,
    benefit:"District-level support for girls' survival, education and enrolment",
    desc:"A national campaign delivered through districts and anganwadis to improve the child sex ratio and keep girls in school, with linked state incentives.",
    eligibility:[
      "Families with a girl child, reached through anganwadi and school systems",
      "Girls at risk of dropout, identified by the district task force",
      "Linked state-level girl-child savings and incentive schemes apply on top"
    ],
    docs:["Birth certificate of the girl","Aadhaar card","Residence proof"],
    apply:"Contact your district programme officer, anganwadi worker or school for the schemes active in your district.",
    url:"https://wcd.nic.in/"
  }
];


/* ---------------------------------------------------------
   STEP 2: SMALL HELPER FUNCTIONS
   --------------------------------------------------------- */

// things we need to remember while the page is open
var currentCategory = "All";    // which category button is selected
var currentSearch = "";         // what is typed in the search box
var currentTab = "all";         // "all" or "saved"

// short shortcut for document.getElementById
function getById(id) {
  return document.getElementById(id);
}

// turn the "who" tags into readable words
var whoNames = {
  farmer: "Farmer", student: "Student", woman: "Woman", artisan: "Artisan",
  vendor: "Street vendor", worker: "Worker", senior: "Senior citizen", family: "Family"
};

function whoText(s) {
  var parts = [];
  for (var i = 0; i < s.who.length; i++) {
    parts.push(whoNames[s.who[i]] || s.who[i]);
  }
  return parts.join(", ");
}

// read the saved schemes from the browser's memory
function getSavedList() {
  var data = localStorage.getItem("savedSchemes");
  if (data === null) return [];
  return JSON.parse(data);
}

// write the saved list back to the browser's memory
function setSavedList(list) {
  localStorage.setItem("savedSchemes", JSON.stringify(list));
}

// is this scheme saved? (we check by its index number)
function isSaved(index) {
  return getSavedList().indexOf(index) !== -1;
}

// runs when the star button is clicked
function toggleSave(index) {
  var list = getSavedList();
  var position = list.indexOf(index);

  if (position === -1) {
    list.push(index);          // not there yet, so add it
  } else {
    list.splice(position, 1);  // already there, so remove it
  }

  setSavedList(list);
  searchSchemes();             // refresh the list right away
}


/* ---------------------------------------------------------
   STEP 3: FILTER + SEARCH
   This checks every scheme against the category, the state,
   the "for" dropdown and the search box.
   --------------------------------------------------------- */

function matchScheme(s) {

  // 1. category check
  if (currentCategory !== "All" && s.cat !== currentCategory) return false;

  // 2. state check
  //    "All India" schemes work in every state, so we show them too
  var state = getById("stateSelect").value;
  if (state !== "All" && s.state !== state && s.state !== "All India") return false;

  // 3. "for" check
  var group = getById("groupSelect").value;
  if (group !== "All" && s.who.indexOf(group) === -1) return false;

  // 4. search text check
  if (currentSearch !== "") {
    var text = (s.name + " " + s.full + " " + s.benefit + " " + s.cat + " " +
                s.state + " " + s.who.join(" ")).toLowerCase();
    if (text.indexOf(currentSearch) === -1) return false;
  }

  return true;
}


function searchSchemes() {

  currentSearch = getById("searchInput").value.toLowerCase();

  var result = [];   // this holds the INDEX numbers of the matching schemes

  for (var i = 0; i < schemes.length; i++) {

    // in the saved tab, show only saved schemes
    if (currentTab === "saved" && !isSaved(i)) continue;

    if (matchScheme(schemes[i])) {
      result.push(i);
    }
  }

  // heading and count
  if (currentTab === "saved") {
    getById("listTitle").innerText = "Your saved schemes";
  } else if (currentCategory === "All") {
    getById("listTitle").innerText = "All schemes";
  } else {
    getById("listTitle").innerText = currentCategory + " schemes";
  }

  getById("resultLine").innerText = result.length + " schemes found";

  showCards(result);
}


/* ---------------------------------------------------------
   STEP 4: BUILDING THE CARDS
   indexList = a list of scheme index numbers
   --------------------------------------------------------- */

function showCards(indexList) {

  var box = getById("cardsBox");

  // nothing to show
  if (indexList.length === 0) {
    if (currentTab === "saved") {
      box.innerHTML =
        '<div class="empty"><strong>Nothing saved yet.</strong><br>' +
        'Tap the ⭐ on any card and it will show up here.</div>';
    } else {
      box.innerHTML =
        '<div class="empty"><strong>No schemes match.</strong><br>' +
        'Try another word, like "farmer" or "education".</div>';
    }
    return;
  }

  var html = "";

  for (var k = 0; k < indexList.length; k++) {

    var index = indexList[k];       // the real index (used for saving)
    var s = schemes[index];

    var saved = isSaved(index);
    var starClass = saved ? "save-btn saved" : "save-btn";
    var star = saved ? "★" : "☆";

    // the state tag: central schemes say "Central"
    var stateTag = (s.level === "State")
      ? '<span class="tag state">' + s.state + '</span>'
      : '<span class="tag">Central</span>';

    html +=
      '<div class="card">' +
        '<div class="tags"><span class="tag">' + s.cat + '</span>' + stateTag + '</div>' +
        '<h3>' + s.name + '</h3>' +
        '<div class="card-benefit">' + s.benefit + '</div>' +
        '<div class="card-who"><strong>For:</strong> ' + whoText(s) + '</div>' +
        '<div class="card-buttons">' +
          '<a class="btn btn-orange btn-small" href="' + s.url + '" target="_blank">Apply</a>' +
          '<button class="btn btn-small" onclick="openDetails(' + index + ')">Details</button>' +
          '<button class="' + starClass + '" title="Save this scheme" ' +
            'onclick="toggleSave(' + index + ')">' + star + '</button>' +
        '</div>' +
      '</div>';
  }

  box.innerHTML = html;
}


/* ---------------------------------------------------------
   STEP 5: CATEGORY BUTTONS
   We read the categories out of the data and build the buttons.
   --------------------------------------------------------- */

var categoryList = [];   // ["All", "Agriculture", ...]

function makeCategoryButtons() {

  var cats = ["All"];

  for (var i = 0; i < schemes.length; i++) {
    if (cats.indexOf(schemes[i].cat) === -1) {
      cats.push(schemes[i].cat);
    }
  }

  var html = "";

  for (var j = 0; j < cats.length; j++) {
    var cls = (cats[j] === currentCategory) ? "cat-btn active" : "cat-btn";
    // we send the index, so names with spaces cannot break anything
    html += '<button class="' + cls + '" onclick="chooseCategory(' + j + ')">' +
              cats[j] + '</button>';
  }

  getById("categoryBox").innerHTML = html;

  categoryList = cats;   // remember them for chooseCategory
}

function chooseCategory(number) {
  currentCategory = categoryList[number];
  makeCategoryButtons();
  searchSchemes();
}

// fill the state dropdown from the data
function fillStateDropdown() {

  var states = [];

  for (var i = 0; i < schemes.length; i++) {
    if (states.indexOf(schemes[i].state) === -1) {
      states.push(schemes[i].state);
    }
  }

  var html = '<option value="All">All states</option>';

  for (var j = 0; j < states.length; j++) {
    html += '<option value="' + states[j] + '">' + states[j] + '</option>';
  }

  getById("stateSelect").innerHTML = html;

  // the quiz needs the same list of states
  var quizHtml = '<option value="">Select</option>';
  for (var k = 0; k < states.length; k++) {
    quizHtml += '<option value="' + states[k] + '">' + states[k] + '</option>';
  }
  getById("qState").innerHTML = quizHtml;
}

// the "All" and "Saved" tabs
function chooseTab(which) {
  currentTab = which;

  getById("tabAll").className = (which === "all") ? "tab-btn active" : "tab-btn";
  getById("tabSaved").className = (which === "saved") ? "tab-btn active" : "tab-btn";

  searchSchemes();
}

// clear every filter
function resetAll() {
  currentCategory = "All";
  currentSearch = "";
  currentTab = "all";

  getById("searchInput").value = "";
  getById("stateSelect").value = "All";
  getById("groupSelect").value = "All";

  getById("tabAll").className = "tab-btn active";
  getById("tabSaved").className = "tab-btn";

  makeCategoryButtons();
  searchSchemes();
}


/* ---------------------------------------------------------
   STEP 6: DETAILS POPUP
   Opens when you click "Details" on a card.
   --------------------------------------------------------- */

function openDetails(index) {

  var s = schemes[index];

  getById("modalTitle").innerText = s.name;

  getById("modalTags").innerHTML =
    '<span class="tag">' + s.cat + '</span>' +
    '<span class="tag">' + (s.level === "State" ? s.state : "Central scheme") + '</span>';

  // turn the lists into HTML bullet points
  var eligibilityHtml = "";
  for (var i = 0; i < s.eligibility.length; i++) {
    eligibilityHtml += "<li>" + s.eligibility[i] + "</li>";
  }

  var docsHtml = "";
  for (var j = 0; j < s.docs.length; j++) {
    docsHtml += "<li>" + s.docs[j] + "</li>";
  }

  var saved = isSaved(index);

  getById("modalBody").innerHTML =
    '<div class="card-benefit">' + s.benefit + '</div>' +
    '<p style="margin-top:12px">' + s.desc + '</p>' +
    '<h4>Who can apply</h4>' +
    '<ul>' + eligibilityHtml + '</ul>' +
    '<h4>Documents you need</h4>' +
    '<ul>' + docsHtml + '</ul>' +
    '<h4>How to apply</h4>' +
    '<p>' + s.apply + '</p>' +
    '<div class="modal-actions">' +
      '<a class="btn btn-orange" href="' + s.url + '" target="_blank">Official website</a>' +
      '<button class="btn" onclick="toggleSave(' + index + ')">' +
        (saved ? "★ Saved" : "☆ Save") +
      '</button>' +
    '</div>' +
    '<p class="small-note">Remember: check the rules and dates on the official ' +
    'website before you apply.</p>';

  getById("modal").className = "modal open";
}

function closeDetails() {
  getById("modal").className = "modal";
}

// close the popup when you click outside the white box
function closeOnBackdrop(event) {
  if (event.target.id === "modal") {
    closeDetails();
  }
}


/* ---------------------------------------------------------
   STEP 7: ELIGIBILITY QUIZ
   We give every scheme a score based on the answers.
   The highest score comes first.
   --------------------------------------------------------- */

function runQuiz() {

  var area = getById("qArea").value;
  var who = getById("qWho").value;
  var income = parseFloat(getById("qIncome").value || "0");
  var state = getById("qState").value;

  var box = getById("quizResults");

  // nothing selected yet
  if (area === "" && who === "" && income === 0 && state === "") {
    box.innerHTML = '<p class="quiz-note">Answer the questions and your matching schemes will appear here.</p>';
    return;
  }

  var matches = [];   // a list of { index, score }

  for (var i = 0; i < schemes.length; i++) {

    var s = schemes[i];
    var score = 0;

    // who you are: this matters the most
    if (who !== "" && s.who.indexOf(who) !== -1) score = score + 3;

    // your state
    if (state !== "") {
      if (s.state === state) {
        score = score + 4;                 // a scheme from your state
      } else if (s.state === "All India") {
        score = score + 1;                 // open to everyone
      } else {
        score = score - 5;                 // belongs to another state
      }
    }

    // your income
    if (income > 0) {
      if (income <= s.maxIncome) {
        score = score + 2;
      } else {
        score = score - 4;                 // above the income limit
      }
    }

    // rural or urban
    if (area !== "") {
      if (s.area === area || s.area === "both") {
        score = score + 1;
      } else {
        score = score - 3;
      }
    }

    if (score > 0) {
      matches.push({ index: i, score: score });
    }
  }

  // sort from the highest score to the lowest
  matches.sort(function (a, b) { return b.score - a.score; });

  // show only the top 6
  var top = matches.slice(0, 6);

  if (top.length === 0) {
    box.innerHTML = '<p class="quiz-note">No match yet. Try a different income band.</p>';
    return;
  }

  var html = "";

  for (var k = 0; k < top.length; k++) {
    var idx = top[k].index;
    var sc = schemes[idx];
    html += '<button class="match" onclick="openDetails(' + idx + ')">' +
              sc.name + '<span>' + sc.benefit + '</span>' +
            '</button>';
  }

  box.innerHTML = html;
}


/* ---------------------------------------------------------
   STEP 8: SIGN IN
   Right now this is a demo: it just remembers your name.
   Read the comment below to add real Google sign in.
   --------------------------------------------------------- */

function signIn() {

  var button = getById("signInBtn");

  // already signed in? then sign out
  if (localStorage.getItem("userName")) {
    localStorage.removeItem("userName");
    button.innerText = "Sign in";
    alert("You are signed out.");
    return;
  }

  var name = prompt("Enter your name:");
  if (!name) return;

  localStorage.setItem("userName", name);
  button.innerText = "Hi, " + name.split(" ")[0];
  button.title = "Click to sign out";
  alert("Welcome " + name + "! Your saved schemes will stay on this device.");

  /* -------------------------------------------------------
     HOW TO ADD REAL GOOGLE SIGN IN (FIREBASE)

     1. Create a project at console.firebase.google.com
     2. Authentication > Sign-in method > Google > Enable
     3. Copy the config from Project settings
     4. Before the closing body tag, add these two script tags
        (both from the Firebase CDN, version 10.12.2):
          firebase-app-compat.js
          firebase-auth-compat.js
     5. Then put this code inside this function:

        firebase.initializeApp({
          apiKey: "...",
          authDomain: "...",
          projectId: "..."
        });

        var provider = new firebase.auth.GoogleAuthProvider();

        firebase.auth().signInWithPopup(provider).then(function (result) {
          var user = result.user;
          localStorage.setItem("userName", user.displayName);
          getById("signInBtn").innerText = "Hi, " + user.displayName;
        });

     That is all. The rest of the page stays exactly the same.
     ------------------------------------------------------- */
}


/* ---------------------------------------------------------
   STEP 9: PAGE START
   This runs as soon as the page opens.
   --------------------------------------------------------- */

function start() {

  // if the user signed in earlier, show their name
  var savedName = localStorage.getItem("userName");
  if (savedName) {
    var btn = getById("signInBtn");
    btn.innerText = "Hi, " + savedName.split(" ")[0];
    btn.title = "Click to sign out";
  }

  fillStateDropdown();      // fill the state dropdown
  makeCategoryButtons();    // build the category buttons
  searchSchemes();          // show every scheme
}

// run start() when the page loads
start();

// close the popup when Escape is pressed
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closeDetails();
});
