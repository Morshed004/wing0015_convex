export interface Thana {
  name: string;
  nameEn: string;
}

export interface District {
  id: number;
  name: string;
  nameEn: string;
  thanas: Thana[];
}

export interface FormData {
  carNumber: string;
  representativeName: string;
  representativeNumber: string;
  district: string;
  thana: string;
  parkingSpot: string;
  driverNumber: string;
  staffCount: number;
}

export const bangladeshDistrictsData: District[] = [
  {
    id: 1,
    name: "ঢাকা",
    nameEn: "Dhaka",
    thanas: [
      { name: "রমনা মডেল", nameEn: "Ramna Model" },
      { name: "শাহাবাগ", nameEn: "Shahbag" },
      { name: "মতিঝিল", nameEn: "Motijheel" },
      { name: "পল্টন মডেল", nameEn: "Paltan Model" },
      { name: "রামপুরা", nameEn: "Rampura" },
      { name: "সবুজবাগ", nameEn: "Sabujbagh" },
      { name: "খিলগাঁও", nameEn: "Khilgaon" },
      { name: "শাহজাহানপুর", nameEn: "Shahjahanpur" },
      { name: "মুগদা", nameEn: "Mugda" },
      { name: "লালবাগ", nameEn: "Lalbagh" },
      { name: "কোতোয়ালী", nameEn: "Kotwali" },
      { name: "সূত্রাপুর", nameEn: "Sutrapur" },
      { name: "বংশাল", nameEn: "Bangshal" },
      { name: "চকবাজার", nameEn: "Chawkbazar" },
      { name: "কামরাঙ্গীরচর", nameEn: "Kamrangirchar" },
      { name: "ওয়ারী", nameEn: "Wari" },
      { name: "ডেমরা", nameEn: "Demra" },
      { name: "যাত্রাবাড়ী", nameEn: "Jatrabari" },
      { name: "শ্যামপুর", nameEn: "Shyampur" },
      { name: "কদমতলী", nameEn: "Kadamtali" },
      { name: "গেন্ডারিয়া", nameEn: "Gendaria" },
      { name: "তেজগাঁও", nameEn: "Tejgaon" },
      { name: "তেজগাঁও শিল্পাঞ্চল", nameEn: "Tejgaon Industrial Area" },
      { name: "মোহাম্মদপুর", nameEn: "Mohammadpur" },
      { name: "আদাবর", nameEn: "Adabor" },
      { name: "শেরেবাংলা নগর", nameEn: "Sher-e-Bangla Nagar" },
      { name: "হাতিরঝিল", nameEn: "Hatirjheel" },
      { name: "গুলশান", nameEn: "Gulshan" },
      { name: "বনানী", nameEn: "Banani" },
      { name: "বাড্ডা", nameEn: "Badda" },
      { name: "ভাটারা", nameEn: "Vatara" },
      { name: "খিলক্ষেত", nameEn: "Khilkhet" },
      { name: "ক্যান্টনমেন্ট", nameEn: "Cantonment" },
      { name: "মিরপুর মডেল", nameEn: "Mirpur Model" },
      { name: "পল্লবী", nameEn: "Pallabi" },
      { name: "কাফরুল", nameEn: "Kafrul" },
      { name: "শাহ আলী", nameEn: "Shah Ali" },
      { name: "দারুস-সালাম", nameEn: "Darus Salam" },
      { name: "রূপনগর", nameEn: "Rupnagar" },
      { name: "ভাষানটেক", nameEn: "Bhashantek" },
      { name: "উত্তরা পূর্ব", nameEn: "Uttara East" },
      { name: "উত্তরা পশ্চিম", nameEn: "Uttara West" },
      { name: "তুরাগ", nameEn: "Turag" },
      { name: "বিমানবন্দর", nameEn: "Airport" },
      { name: "দক্ষিণখান", nameEn: "Dakkhinkhan" },
      { name: "উত্তরখান", nameEn: "Uttarkhan" },
      { name: "ধানমন্ডি", nameEn: "Dhanmondi" },
      { name: "নিউ মার্কেট", nameEn: "New Market" },
      { name: "কলাবাগান", nameEn: "Kalabagan" },
      { name: "হাজারীবাগ", nameEn: "Hazaribagh" },
      { name: "সাভার মডেল", nameEn: "Savar Model" },
      { name: "আশুলিয়া", nameEn: "Ashulia" },
      { name: "কেরানীগঞ্জ মডেল", nameEn: "Keraniganj Model" },
      { name: "দক্ষিণ কেরানীগঞ্জ", nameEn: "South Keraniganj" },
      { name: "ধামরাই", nameEn: "Dhamrai" },
      { name: "দোহার", nameEn: "Dohar" },
      { name: "নবাবগঞ্জ", nameEn: "Nawabganj" }
    ]
  },
  {
    id: 2,
    name: "গাজীপুর",
    nameEn: "Gazipur",
    thanas: [
      { name: "গাজীপুর সদর", nameEn: "Gazipur Sadar" },
      { name: "বাসন", nameEn: "Bason" },
      { name: "কোনাবাড়ী", nameEn: "Konabari" },
      { name: "কাশিমপুর", nameEn: "Kashimpur" },
      { name: "গাছা", nameEn: "Gacha" },
      { name: "পূবাইল", nameEn: "Pubail" },
      { name: "টঙ্গী পূর্ব", nameEn: "Tongi East" },
      { name: "টঙ্গী পশ্চিম", nameEn: "Tongi West" },
      { name: "জয়দেবপুর", nameEn: "Joydebpur" },
      { name: "কালিয়াকৈর", nameEn: "Kaliakair" },
      { name: "শ্রীপুর", nameEn: "Sreepur" },
      { name: "কাপাসিয়া", nameEn: "Kapasia" },
      { name: "কালীগঞ্জ", nameEn: "Kaliganj" },
      { name: "সালনা হাইওয়ে", nameEn: "Salna Highway" },
      { name: "পূর্বাচল উত্তর", nameEn: "Purbachal North" }
    ]
  },
  {
    id: 3,
    name: "চট্টগ্রাম",
    nameEn: "Chattogram",
    thanas: [
      { name: "কোতোয়ালী", nameEn: "Kotwali" },
      { name: "বাকলিয়া", nameEn: "Bakalia" },
      { name: "চকবাজার", nameEn: "Chawkbazar" },
      { name: "সদরঘাট", nameEn: "Sadarghat" },
      { name: "পাঁচলাইশ", nameEn: "Panchlaish" },
      { name: "চান্দগাঁও", nameEn: "Chandgaon" },
      { name: "বায়োজিদ বোস্তামী", nameEn: "Bayezid Bostami" },
      { name: "খুলশী", nameEn: "Khulshi" },
      { name: "ডবলমুরিং", nameEn: "Double Mooring" },
      { name: "পাহাড়তলী", nameEn: "Pahartali" },
      { name: "হালিশহর", nameEn: "Halishahar" },
      { name: "আকবরশাহ", nameEn: "Akbarshah" },
      { name: "বন্দর", nameEn: "Bandar" },
      { name: "পতেঙ্গা", nameEn: "Patenga" },
      { name: "কর্ণফুলী", nameEn: "Karnaphuli" },
      { name: "ইপিজেড", nameEn: "EPZ" },
      { name: "হাটহাজারী", nameEn: "Hathazari" },
      { name: "পটিয়া", nameEn: "Patiya" },
      { name: "রাউজান", nameEn: "Raozan" },
      { name: "রাঙ্গুনিয়া", nameEn: "Rangunia" },
      { name: "ফটিকছড়ি", nameEn: "Fatikchhari" },
      { name: "মীরসরাই", nameEn: "Mirsharai" },
      { name: "সীতাকুণ্ড", nameEn: "Sitakunda" },
      { name: "লোহাগাড়া", nameEn: "Lohagara" },
      { name: "আনোয়ারা", nameEn: "Anwara" },
      { name: "বাঁশখালী", nameEn: "Banshkhali" },
      { name: "বোয়ালখালী", nameEn: "Boalkhali" },
      { name: "চন্দনাইশ", nameEn: "Chandanaish" },
      { name: "সন্দ্বীপ", nameEn: "Sandwip" },
      { name: "ভুজপুর", nameEn: "Bhujpur" },
      { name: "জোরারগঞ্জ", nameEn: "Jorarganj" },
      { name: "দক্ষিণ রাঙ্গুনিয়া", nameEn: "South Rangunia" },
      { name: "হালদা", nameEn: "Halda" }
    ]
  },
  {
    id: 4,
    name: "সিলেট",
    nameEn: "Sylhet",
    thanas: [
      { name: "কোতোয়ালী মডেল", nameEn: "Kotwali Model" },
      { name: "শাহপরাণ", nameEn: "Shahporan" },
      { name: "বিমানবন্দর", nameEn: "Airport" },
      { name: "জালালাবাদ", nameEn: "Jalalabad" },
      { name: "দক্ষিণ সুরমা", nameEn: "South Surma" },
      { name: "মোগলাবাজার", nameEn: "Moglabazar" },
      { name: "ওসমানীনগর", nameEn: "Osmani Nagar" },
      { name: "গোলাপগঞ্জ", nameEn: "Golapganj" },
      { name: "বিশ্বনাথ", nameEn: "Bishwanath" },
      { name: "বিয়ানীবাজার", nameEn: "Beanibazar" },
      { name: "কানাইঘাট", nameEn: "Kanaighat" },
      { name: "জৈন্তাপুর", nameEn: "Jaintiapur" },
      { name: "কোম্পানীগঞ্জ", nameEn: "Companiganj" },
      { name: "বালাগঞ্জ", nameEn: "Balaganj" },
      { name: "ফেঞ্চুগঞ্জ", nameEn: "Fenchuganj" },
      { name: "গোয়াইনঘাট", nameEn: "Gowainghat" },
      { name: "জকিগঞ্জ", nameEn: "Zakiganj" }
    ]
  },
  {
    id: 5,
    name: "কিশোরগঞ্জ",
    nameEn: "Kishoreganj",
    thanas: [
      { name: "কিশোরগঞ্জ সদর", nameEn: "Kishoreganj Sadar" },
      { name: "করিমগঞ্জ", nameEn: "Karimganj" },
      { name: "তাড়াইল", nameEn: "Tarail" },
      { name: "হোসেনপুর", nameEn: "Hossainpur" },
      { name: "পাকন্দিয়া", nameEn: "Pakundia" },
      { name: "কটিয়াদী", nameEn: "Katiadi" },
      { name: "বাজিতপুর", nameEn: "Bajitpur" },
      { name: "কুলিয়ারচর", nameEn: "Kuliarchar" },
      { name: "ভৈরব", nameEn: "Bhairab" },
      { name: "নিকলী", nameEn: "Nikli" },
      { name: "মিঠামইন", nameEn: "Mithamain" },
      { name: "ইটনা", nameEn: "Itna" },
      { name: "অষ্টগ্রাম", nameEn: "Austagram" }
    ]
  },
  {
    id: 6,
    name: "মানিকগঞ্জ",
    nameEn: "Manikganj",
    thanas: [
      { name: "মানিকগঞ্জ সদর", nameEn: "Manikganj Sadar" },
      { name: "সিংগাইর", nameEn: "Singair" },
      { name: "ঘিওর", nameEn: "Ghior" },
      { name: "দৌলতপুর", nameEn: "Daulatpur" },
      { name: "সাটুরিয়া", nameEn: "Saturia" },
      { name: "শিবালয়", nameEn: "Shivalaya" },
      { name: "হরিরামপুর", nameEn: "Harirampur" }
    ]
  },
  {
    id: 7,
    name: "মুন্সিগঞ্জ",
    nameEn: "Munshiganj",
    thanas: [
      { name: "মুন্সিগঞ্জ সদর", nameEn: "Munshiganj Sadar" },
      { name: "টংগীবাড়ী", nameEn: "Tongibari" },
      { name: "সিরাজদিখান", nameEn: "Sirajdikhan" },
      { name: "লৌহজং", nameEn: "Lohajang" },
      { name: "শ্রীনগর", nameEn: "Sreenagar" },
      { name: "গজারিয়া", nameEn: "Gazaria" }
    ]
  },
  {
    id: 8,
    name: "নারায়ণগঞ্জ",
    nameEn: "Narayanganj",
    thanas: [
      { name: "নারায়ণগঞ্জ সদর", nameEn: "Narayanganj Sadar" },
      { name: "ফতুল্লা", nameEn: "Fatullah" },
      { name: "সিদ্ধিরগঞ্জ", nameEn: "Siddhirganj" },
      { name: "বন্দর", nameEn: "Bandar" },
      { name: "আড়াইহাজার", nameEn: "Araihazar" },
      { name: "রূপগঞ্জ", nameEn: "Rupganj" },
      { name: "সোনারগাঁও", nameEn: "Sonargaon" },
      { name: "পূর্বাচল দক্ষিণ", nameEn: "Purbachal South" }
    ]
  },
  {
    id: 9,
    name: "নরসিংদী",
    nameEn: "Narsingdi",
    thanas: [
      { name: "নরসিংদী সদর", nameEn: "Narsingdi Sadar" },
      { name: "নরসিংদী মডেল", nameEn: "Narsingdi Model" },
      { name: "মাধবদী", nameEn: "Madhabdi" },
      { name: "বেলাবো", nameEn: "Belabo" },
      { name: "মনোহরদী", nameEn: "Monohardi" },
      { name: "পলাশ", nameEn: "Palash" },
      { name: "রায়পুরা", nameEn: "Raipura" },
      { name: "শিবপুর", nameEn: "Shibpur" }
    ]
  },
  {
    id: 10,
    name: "টাঙ্গাইল",
    nameEn: "Tangail",
    thanas: [
      { name: "টাঙ্গাইল সদর", nameEn: "Tangail Sadar" },
      { name: "মির্জাপুর", nameEn: "Mirzapur" },
      { name: "কালিহাতী", nameEn: "Kalihati" },
      { name: "ঘাটাইল", nameEn: "Ghatail" },
      { name: "নাগরপুর", nameEn: "Nagarpur" },
      { name: "মধুপুর", nameEn: "Madhupur" },
      { name: "ভূঞাপুর", nameEn: "Bhuapur" },
      { name: "গোপালপুর", nameEn: "Gopalpur" },
      { name: "সখিপুর", nameEn: "Sakhipur" },
      { name: "দেলদুয়ার", nameEn: "Delduar" },
      { name: "ধনবাড়ী", nameEn: "Dhanbari" },
      { name: "বাসাইল", nameEn: "Basail" }
    ]
  },
  {
    id: 11,
    name: "ফরিদপুর",
    nameEn: "Faridpur",
    thanas: [
      { name: "কোতোয়ালী", nameEn: "Kotwali" },
      { name: "ভাঙ্গা", nameEn: "Bhanga" },
      { name: "বোয়ালমারী", nameEn: "Boalmari" },
      { name: "সদরপুর", nameEn: "Sadarpur" },
      { name: "নগরকান্দা", nameEn: "Nagarkanda" },
      { name: "মধুখালী", nameEn: "Madhukhali" },
      { name: "চরভদ্রাসন", nameEn: "Charbhadrasan" },
      { name: "সালথা", nameEn: "Saltha" },
      { name: "আলফাডাঙ্গা", nameEn: "Alfadanga" }
    ]
  },
  {
    id: 12,
    name: "গোপালগঞ্জ",
    nameEn: "Gopalganj",
    thanas: [
      { name: "গোপালগঞ্জ সদর", nameEn: "Gopalganj Sadar" },
      { name: "মুকসুদপুর", nameEn: "Muksudpur" },
      { name: "কাশিয়ানী", nameEn: "Kashiani" },
      { name: "কোটালীপাড়া", nameEn: "Kotalipara" },
      { name: "টুঙ্গিপাড়া", nameEn: "Tungipara" }
    ]
  },
  {
    id: 13,
    name: "রাজবাড়ী",
    nameEn: "Rajbari",
    thanas: [
      { name: "রাজবাড়ী সদর", nameEn: "Rajbari Sadar" },
      { name: "পাংশা", nameEn: "Pangsha" },
      { name: "বালিয়াকান্দি", nameEn: "Baliakandi" },
      { name: "গোয়ালন্দ ঘাট", nameEn: "Goalanda Ghat" },
      { name: "কালুখালী", nameEn: "Kalukhali" }
    ]
  },
  {
    id: 14,
    name: "শরীয়তপুর",
    nameEn: "Shariatpur",
    thanas: [
      { name: "পালং", nameEn: "Palong" },
      { name: "নড়িয়া", nameEn: "Naria" },
      { name: "ভেদরগঞ্জ", nameEn: "Bhedarganj" },
      { name: "ডামুড্যা", nameEn: "Damudya" },
      { name: "জাজিরা", nameEn: "Zajira" },
      { name: "গোসাইরহাট", nameEn: "Gosairhat" },
      { name: "পদ্মা সেতু দক্ষিণ", nameEn: "Padma Bridge South" }
    ]
  },
  {
    id: 15,
    name: "মাদারীপুর",
    nameEn: "Madaripur",
    thanas: [
      { name: "মাদারীপুর সদর", nameEn: "Madaripur Sadar" },
      { name: "শিবচর", nameEn: "Shibchar" },
      { name: "কালকিনি", nameEn: "Kalkini" },
      { name: "রাজৈর", nameEn: "Rajoir" }
    ]
  },
  {
    id: 16,
    name: "ময়মনসিংহ",
    nameEn: "Mymensingh",
    thanas: [
      { name: "কোতোয়ালী মডেল", nameEn: "Kotwali Model" },
      { name: "মুক্তাগাছা", nameEn: "Muktagachha" },
      { name: "ধোবাউড়া", nameEn: "Dhobaura" },
      { name: "হালুয়াঘাট", nameEn: "Haluaghat" },
      { name: "ফুলপুর", nameEn: "Phulpur" },
      { name: "তারাকান্দা", nameEn: "Tarakanda" },
      { name: "নান্দাইল মডেল", nameEn: "Nandail Model" },
      { name: "ঈশ্বরগঞ্জ", nameEn: "Ishwarganj" },
      { name: "পাগলা", nameEn: "Pagla" },
      { name: "গফরগাঁও", nameEn: "Gafargaon" },
      { name: "গৌরীপুর", nameEn: "Gauripur" },
      { name: "ভালুকা মডেল", nameEn: "Bhaluka Model" },
      { name: "ত্রিশাল", nameEn: "Trishal" },
      { name: "ফুলবাড়ীয়া", nameEn: "Fulbaria" }
    ]
  },
  {
    id: 17,
    name: "জামালপুর",
    nameEn: "Jamalpur",
    thanas: [
      { name: "জামালপুর সদর", nameEn: "Jamalpur Sadar" },
      { name: "সরিষাবাড়ী", nameEn: "Sarishabari" },
      { name: "মেলান্দহ", nameEn: "Melandaha" },
      { name: "মাদারগঞ্জ", nameEn: "Madarganj" },
      { name: "ইসলামপুর", nameEn: "Islampur" },
      { name: "দেওয়ানগঞ্জ", nameEn: "Dewanganj" },
      { name: "বকশীগঞ্জ", nameEn: "Baksiganj" }
    ]
  },
  {
    id: 18,
    name: "শেরপুর",
    nameEn: "Sherpur",
    thanas: [
      { name: "শেরপুর সদর", nameEn: "Sherpur Sadar" },
      { name: "নকলা", nameEn: "Nakla" },
      { name: "ঝিনাইগাতী", nameEn: "Jhenaigati" },
      { name: "নালিতাবাড়ী", nameEn: "Nalitabari" },
      { name: "শ্রীবরদী", nameEn: "Sreebardi" }
    ]
  },
  {
    id: 19,
    name: "নেত্রকোণা",
    nameEn: "Netrokona",
    thanas: [
      { name: "নেত্রকোণা সদর মডেল", nameEn: "Netrokona Sadar Model" },
      { name: "পূর্বধলা", nameEn: "Purbadhala" },
      { name: "দুর্গাপুর", nameEn: "Durgapur" },
      { name: "বারহাট্টা", nameEn: "Barhatta" },
      { name: "আটপাড়া", nameEn: "Atpara" },
      { name: "মদন", nameEn: "Madan" },
      { name: "কেন্দুয়া", nameEn: "Kendua" },
      { name: "মোহনগঞ্জ", nameEn: "Mohanganj" },
      { name: "কলমাকান্দা", nameEn: "Kalmakanda" },
      { name: "খালিয়াজুরী", nameEn: "Khaliajuri" }
    ]
  },
  {
    id: 20,
    name: "রাজশাহী",
    nameEn: "Rajshahi",
    thanas: [
      { name: "বোয়ালিয়া মডেল", nameEn: "Boalia Model" },
      { name: "রাজপাড়া", nameEn: "Rajpara" },
      { name: "মতিহার", nameEn: "Motihar" },
      { name: "শাহমখদুম", nameEn: "Shah Makhdum" },
      { name: "চন্দ্রিমা", nameEn: "Chandrima" },
      { name: "মেহেরচণ্ডী", nameEn: "Meherchandi" },
      { name: "বেলপুকুর", nameEn: "Belpukur" },
      { name: "বিমানবন্দর", nameEn: "Airport" },
      { name: "কাটাখালী", nameEn: "Katakhali" },
      { name: "পবা", nameEn: "Paba" },
      { name: "কাশিয়াডাঙ্গা", nameEn: "Kashiadanga" },
      { name: "কর্ণহার", nameEn: "Karnahar" },
      { name: "দামকুড়া", nameEn: "Damkura" },
      { name: "গোদাগাড়ী মডেল", nameEn: "Godagari Model" },
      { name: "তানোর", nameEn: "Tanore" },
      { name: "মোহনপুর", nameEn: "Mohanpur" },
      { name: "বাগমারা", nameEn: "Bagmara" },
      { name: "দুর্গাপুর", nameEn: "Durgapur" },
      { name: "পুঠিয়া", nameEn: "Puthia" },
      { name: "চারঘাট", nameEn: "Charghat" },
      { name: "বাঘা", nameEn: "Bagha" }
    ]
  },
  {
    id: 21,
    name: "বগুড়া",
    nameEn: "Bogura",
    thanas: [
      { name: "বগুড়া সদর", nameEn: "Bogura Sadar" },
      { name: "শাজাহানপুর", nameEn: "Shajahanpur" },
      { name: "শেরপুর", nameEn: "Sherpur" },
      { name: "ধুনট", nameEn: "Dhunat" },
      { name: "গাবতলী", nameEn: "Gabtali" },
      { name: "সোনাতলা", nameEn: "Sonatola" },
      { name: "শিবগঞ্জ", nameEn: "Shibganj" },
      { name: "মহাস্থানগড়", nameEn: "Mahasthangarh" },
      { name: "নন্দীগ্রাম", nameEn: "Nandigram" },
      { name: "কাহালু", nameEn: "Kahaloo" },
      { name: "দুপচাঁচিয়া", nameEn: "Dupchanchia" },
      { name: "আদমদিঘী", nameEn: "Adamdighi" }
    ]
  },
  {
    id: 22,
    name: "পাবনা",
    nameEn: "Pabna",
    thanas: [
      { name: "পাবনা সদর", nameEn: "Pabna Sadar" },
      { name: "ঈশ্বরদী", nameEn: "Ishwardi" },
      { name: "আটঘরিয়া", nameEn: "Atgharia" },
      { name: "চাটমোহর", nameEn: "Chatmohar" },
      { name: "ভাঙ্গুড়া", nameEn: "Bhangura" },
      { name: "ফরিদপুর", nameEn: "Faridpur" },
      { name: "বেড়া", nameEn: "Bera" },
      { name: "সুজানগর", nameEn: "Sujanagar" },
      { name: "সাঁথিয়া", nameEn: "Santhia" }
    ]
  },
  {
    id: 23,
    name: "সিরাজগঞ্জ",
    nameEn: "Sirajganj",
    thanas: [
      { name: "সিরাজগঞ্জ সদর", nameEn: "Sirajganj Sadar" },
      { name: "কাজিপুর", nameEn: "Kazipur" },
      { name: "রায়গঞ্জ", nameEn: "Raiganj" },
      { name: "তাড়াশ", nameEn: "Tarash" },
      { name: "উল্লাপাড়া", nameEn: "Ullahpara" },
      { name: "শাহজাদপুর", nameEn: "Shahjadpur" },
      { name: "বেলকুচি", nameEn: "Belkuchi" },
      { name: "চৌহালী", nameEn: "Chauhali" },
      { name: "কামারখন্দ", nameEn: "Kamarkhanda" },
      { name: "সলঙ্গা", nameEn: "Salanga" }
    ]
  },
  {
    id: 24,
    name: "নওগাঁ",
    nameEn: "Naogaon",
    thanas: [
      { name: "নওগাঁ সদর", nameEn: "Naogaon Sadar" },
      { name: "রানীনগর", nameEn: "Raninagar" },
      { name: "আত্রাই", nameEn: "Atrai" },
      { name: "মহাদেবপুর", nameEn: "Mohadevpur" },
      { name: "বদলগাছী", nameEn: "Badalgachhi" },
      { name: "পত্নীতলা", nameEn: "Patnitala" },
      { name: "ধামইরহাট", nameEn: "Dhamoirhat" },
      { name: "নিয়ামতপুর", nameEn: "Niamatpur" },
      { name: "পোরশা", nameEn: "Porsha" },
      { name: "সাপাহার", nameEn: "Sapahar" },
      { name: "মান্দা", nameEn: "Manda" }
    ]
  },
  {
    id: 25,
    name: "নাটোর",
    nameEn: "Natore",
    thanas: [
      { name: "নাটোর সদর", nameEn: "Natore Sadar" },
      { name: "সিংড়া", nameEn: "Singra" },
      { name: "বড়াইগ্রাম", nameEn: "Baraigram" },
      { name: "গুরুদাসপুর", nameEn: "Gurudaspur" },
      { name: "লালপুর", nameEn: "Lalpur" },
      { name: "বাগাতিপাড়া", nameEn: "Bagatipara" },
      { name: "নলডাঙ্গা", nameEn: "Naldanga" }
    ]
  },
  {
    id: 26,
    name: "জয়পুরহাট",
    nameEn: "Joypurhat",
    thanas: [
      { name: "জয়পুরহাট সদর", nameEn: "Joypurhat Sadar" },
      { name: "পাঁচবিবি", nameEn: "Panchbibi" },
      { name: "আক্কেলপুর", nameEn: "Akkelpur" },
      { name: "ক্ষেতলাল", nameEn: "Khetlal" },
      { name: "কালাই", nameEn: "Kalai" }
    ]
  },
  {
    id: 27,
    name: "চাঁপাইনবাবগঞ্জ",
    nameEn: "Chapainawabganj",
    thanas: [
      { name: "চাঁপাইনবাবগঞ্জ সদর", nameEn: "Chapainawabganj Sadar" },
      { name: "শিবগঞ্জ", nameEn: "Shibganj" },
      { name: "গোমস্তাপুর", nameEn: "Gomastapur" },
      { name: "নাচোল", nameEn: "Nachole" },
      { name: "ভোলাহাট", nameEn: "Bholahat" }
    ]
  },
  {
    id: 28,
    name: "খুলনা",
    nameEn: "Khulna",
    thanas: [
      { name: "খুলনা সদর", nameEn: "Khulna Sadar" },
      { name: "সোনাডাঙ্গা মডেল", nameEn: "Sonadanga Model" },
      { name: "খালিশপুর", nameEn: "Khalishpur" },
      { name: "দৌলতপুর", nameEn: "Daulatpur" },
      { name: "খানজাহান আলী", nameEn: "Khan Jahan Ali" },
      { name: "আড়ংঘাটা", nameEn: "Aranghata" },
      { name: "হরিণটানা", nameEn: "Harintana" },
      { name: "লবণচরা", nameEn: "Labanchara" },
      { name: "বটিয়াঘাটা", nameEn: "Batiaghata" },
      { name: "দাকোপ", nameEn: "Dacope" },
      { name: "ডুমুরিয়া", nameEn: "Dumuria" },
      { name: "দিঘলিয়া", nameEn: "Dighalia" },
      { name: "কয়রা", nameEn: "Koyra" },
      { name: "পাইকগাছা", nameEn: "Paikgachha" },
      { name: "ফুলতলা", nameEn: "Phultala" },
      { name: "রূপসা", nameEn: "Rupsha" },
      { name: "তেরখাদা", nameEn: "Terokhada" }
    ]
  },
  {
    id: 29,
    name: "যশোর",
    nameEn: "Jashore",
    thanas: [
      { name: "যশোর সদর", nameEn: "Jashore Sadar" },
      { name: "ঝিকরগাছা", nameEn: "Jhikargachha" },
      { name: "চৌগাছা", nameEn: "Chaugachha" },
      { name: "অভয়নগর", nameEn: "Abhaynagar" },
      { name: "বাঘারপাড়া", nameEn: "Bagharpara" },
      { name: "মনিরামপুর", nameEn: "Manirampur" },
      { name: "কেশবপুর", nameEn: "Keshabpur" },
      { name: "শার্শা", nameEn: "Sharsha" }
    ]
  },
  {
    id: 30,
    name: "কুষ্টিয়া",
    nameEn: "Kushtia",
    thanas: [
      { name: "কুষ্টিয়া সদর", nameEn: "Kushtia Sadar" },
      { name: "কুমারখালী", nameEn: "Kumarkhali" },
      { name: "খোকসা", nameEn: "Khoksa" },
      { name: "মিরপুর", nameEn: "Mirpur" },
      { name: "ভেড়ামারা", nameEn: "Bheramara" },
      { name: "দৌলতপুর", nameEn: "Daulatpur" }
    ]
  },
  {
    id: 31,
    name: "ঝিনাইদহ",
    nameEn: "Jhenaidah",
    thanas: [
      { name: "ঝিনাইদহ সদর", nameEn: "Jhenaidah Sadar" },
      { name: "শৈলকুপা", nameEn: "Shailkupa" },
      { name: "হরিণাকুণ্ডু", nameEn: "Harinakunda" },
      { name: "কালীগঞ্জ", nameEn: "Kaliganj" },
      { name: "কোটচাঁদপুর", nameEn: "Kotchandpur" },
      { name: "মহেশপুর", nameEn: "Maheshpur" }
    ]
  },
  {
    id: 32,
    name: "সাতক্ষীরা",
    nameEn: "Satkhira",
    thanas: [
      { name: "সাতক্ষীরা সদর", nameEn: "Satkhira Sadar" },
      { name: "কলারোয়া", nameEn: "Kalaroa" },
      { name: "তালা", nameEn: "Tala" },
      { name: "দেবহাটা", nameEn: "Debhata" },
      { name: "কালীগঞ্জ", nameEn: "Kaliganj" },
      { name: "শ্যামনগর", nameEn: "Shyamnagar" },
      { name: "আশাশুনি", nameEn: "Assasuni" }
    ]
  },
  {
    id: 33,
    name: "বাগেরহাট",
    nameEn: "Bagerhat",
    thanas: [
      { name: "বাগেরহাট সদর", nameEn: "Bagerhat Sadar" },
      { name: "ফকিরহাট", nameEn: "Fakirhat" },
      { name: "মোল্লাহাট", nameEn: "Mollahat" },
      { name: "চিতলমারী", nameEn: "Chitalmari" },
      { name: "কচুয়া", nameEn: "Kachua" },
      { name: "রামপাল", nameEn: "Rampal" },
      { name: "মোংলা", nameEn: "Mongla" },
      { name: "মোড়েলগঞ্জ", nameEn: "Morrelganj" },
      { name: "শরণখোলা", nameEn: "Sarankhola" }
    ]
  },
  {
    id: 34,
    name: "মাগুরা",
    nameEn: "Magura",
    thanas: [
      { name: "মাগুরা সদর", nameEn: "Magura Sadar" },
      { name: "শ্রীপুর", nameEn: "Sreepur" },
      { name: "মহম্মদপুর", nameEn: "Mohammadpur" },
      { name: "শালিখা", nameEn: "Shalikha" }
    ]
  },
  {
    id: 35,
    name: "নড়াইল",
    nameEn: "Narail",
    thanas: [
      { name: "নড়াইল সদর", nameEn: "Narail Sadar" },
      { name: "লোহাগড়া", nameEn: "Lohagara" },
      { name: "কালিয়া", nameEn: "Kalia" }
    ]
  },
  {
    id: 36,
    name: "মেহেরপুর",
    nameEn: "Meherpur",
    thanas: [
      { name: "মেহেরপুর সদর", nameEn: "Meherpur Sadar" },
      { name: "গাংনী", nameEn: "Gangni" },
      { name: "মুজিবনগর", nameEn: "Mujibnagar" }
    ]
  },
  {
    id: 37,
    name: "চুয়াডাঙ্গা",
    nameEn: "Chuadanga",
    thanas: [
      { name: "চুয়াডাঙ্গা সদর", nameEn: "Chuadanga Sadar" },
      { name: "আলমডাঙ্গা", nameEn: "Alamdanga" },
      { name: "দামুড়হুদা", nameEn: "Damurhuda" },
      { name: "জীবননগর", nameEn: "Jibannagar" }
    ]
  },
  {
    id: 38,
    name: "রংপুর",
    nameEn: "Rangpur",
    thanas: [
      { name: "কোতোয়ালী", nameEn: "Kotwali" },
      { name: "ধাপ", nameEn: "Dhap" },
      { name: "তাজহাট", nameEn: "Tajhat" },
      { name: "মাহিগঞ্জ", nameEn: "Mahiganj" },
      { name: "হারাগাছ", nameEn: "Haragachh" },
      { name: "পরশুরাম", nameEn: "Parshuram" },
      { name: "হাজীরহাট", nameEn: "Hajirhat" },
      { name: "রংপুর সদর", nameEn: "Rangpur Sadar" },
      { name: "মিঠাপুকুর", nameEn: "Mithapukur" },
      { name: "পীরগঞ্জ", nameEn: "Pirganj" },
      { name: "পীরগাছা", nameEn: "Pirgachha" },
      { name: "কাউনিয়া", nameEn: "Kaunia" },
      { name: "গঙ্গাচড়া", nameEn: "Gangachara" },
      { name: "বদরগঞ্জ", nameEn: "Badarganj" },
      { name: "তারাগঞ্জ", nameEn: "Taraganj" }
    ]
  },
  {
    id: 39,
    name: "দিনাজপুর",
    nameEn: "Dinajpur",
    thanas: [
      { name: "দিনাজপুর সদর", nameEn: "Dinajpur Sadar" },
      { name: "চিরিরবন্দর", nameEn: "Chirirbandar" },
      { name: "ফুলবাড়ী", nameEn: "Phulbari" },
      { name: "পার্বতীপুর", nameEn: "Parbatipur" },
      { name: "বীরগঞ্জ", nameEn: "Birganj" },
      { name: "নবাবগঞ্জ", nameEn: "Nawabganj" },
      { name: "বিরামপুর", nameEn: "Birampur" },
      { name: "হাকিমপুর", nameEn: "Hakimpur" },
      { name: "ভাদুরিয়া", nameEn: "Bhaduria" },
      { name: "বোচাগঞ্জ", nameEn: "Bochaganj" },
      { name: "কাহারোল", nameEn: "Kaharole" },
      { name: "ঘোড়াঘাট", nameEn: "Ghoraghat" },
      { name: "খানসামা", nameEn: "Khansama" }
    ]
  },
  {
    id: 40,
    name: "গাইবান্ধা",
    nameEn: "Gaibandha",
    thanas: [
      { name: "গাইবান্ধা সদর", nameEn: "Gaibandha Sadar" },
      { name: "গোবিন্দগঞ্জ", nameEn: "Gobindaganj" },
      { name: "পলাশবাড়ী", nameEn: "Palashbari" },
      { name: "সাদুল্লাপুর", nameEn: "Sadullapur" },
      { name: "সুন্দরগঞ্জ", nameEn: "Sundarganj" },
      { name: "সাঘাটা", nameEn: "Saghata" },
      { name: "ফুলছড়ি", nameEn: "Phulchhari" }
    ]
  },
  {
    id: 41,
    name: "কুড়িগ্রাম",
    nameEn: "Kurigram",
    thanas: [
      { name: "কুড়িগ্রাম সদর", nameEn: "Kurigram Sadar" },
      { name: "উলিপুর", nameEn: "Ulipur" },
      { name: "চিলমারী", nameEn: "Chilmari" },
      { name: "রৌমারী", nameEn: "Raomari" },
      { name: "চর রাজিবপুর", nameEn: "Char Rajibpur" },
      { name: "নাগেশ্বরী", nameEn: "Nageshwari" },
      { name: "ভুরুঙ্গামারী", nameEn: "Bhurungamari" },
      { name: "ফুলবাড়ী", nameEn: "Phulbari" },
      { name: "রাজারহাট", nameEn: "Rajarhat" }
    ]
  },
  {
    id: 42,
    name: "নীলফামারী",
    nameEn: "Nilphamari",
    thanas: [
      { name: "নীলফামারী সদর", nameEn: "Nilphamari Sadar" },
      { name: "সৈয়দপুর", nameEn: "Saidpur" },
      { name: "ডোমার", nameEn: "Domar" },
      { name: "ডিমলা", nameEn: "Dimla" },
      { name: "জলঢাকা", nameEn: "Jaldhaka" },
      { name: "কিশোরগঞ্জ", nameEn: "Kishoreganj" }
    ]
  },
  {
    id: 43,
    name: "লালমনিরহাট",
    nameEn: "Lalmonirhat",
    thanas: [
      { name: "লালমনিরহাট সদর", nameEn: "Lalmonirhat Sadar" },
      { name: "পাটগ্রাম", nameEn: "Patgram" },
      { name: "হাতীবান্ধা", nameEn: "Hatibandha" },
      { name: "কালীগঞ্জ", nameEn: "Kaliganj" },
      { name: "আদিতমারী", nameEn: "Aditmari" }
    ]
  },
  {
    id: 44,
    name: "পঞ্চগড়",
    nameEn: "Panchagarh",
    thanas: [
      { name: "পঞ্চগড় সদর", nameEn: "Panchagarh Sadar" },
      { name: "তেঁতুলিয়া", nameEn: "Tetulia" },
      { name: "বোদা", nameEn: "Boda" },
      { name: "দেবীগঞ্জ", nameEn: "Debiganj" },
      { name: "আটোয়ারী", nameEn: "Atwari" }
    ]
  },
  {
    id: 45,
    name: "ঠাকুরগাঁও",
    nameEn: "Thakurgaon",
    thanas: [
      { name: "ঠাকুরগাঁও সদর", nameEn: "Thakurgaon Sadar" },
      { name: "পীরগঞ্জ", nameEn: "Pirganj" },
      { name: "বালিয়াডাঙ্গী", nameEn: "Baliadangi" },
      { name: "রানীশংকৈল", nameEn: "Ranisankail" },
      { name: "হরিপুর", nameEn: "Haripur" }
    ]
  },
  {
    id: 46,
    name: "বরিশাল",
    nameEn: "Barishal",
    thanas: [
      { name: "কোতোয়ালী", nameEn: "Kotwali" },
      { name: "এয়ারপোর্ট", nameEn: "Airport" },
      { name: "কাউনিয়া", nameEn: "Kaunia" },
      { name: "বন্দর", nameEn: "Bandar" },
      { name: "বরিশাল সদর", nameEn: "Barishal Sadar" },
      { name: "বাকেরগঞ্জ", nameEn: "Bakerganj" },
      { name: "বাবুগঞ্জ", nameEn: "Babuganj" },
      { name: "গৌরনদী", nameEn: "Gaurnadi" },
      { name: "আগৈলঝারা", nameEn: "Agailjhara" },
      { name: "উজিরপুর", nameEn: "Wazirpur" },
      { name: "বানারীপাড়া", nameEn: "Banaripara" },
      { name: "মুলাদী", nameEn: "Muladi" },
      { name: "হিজলা", nameEn: "Hizla" },
      { name: "মেহেন্দিগঞ্জ", nameEn: "Mehendiganj" }
    ]
  },
  {
    id: 47,
    name: "পটুয়াখালী",
    nameEn: "Patuakhali",
    thanas: [
      { name: "পটুয়াখালী সদর", nameEn: "Patuakhali Sadar" },
      { name: "মির্জাগঞ্জ", nameEn: "Mirzaganj" },
      { name: "দুমকী", nameEn: "Dumki" },
      { name: "বাউফল", nameEn: "Bauphal" },
      { name: "দশমিনা", nameEn: "Dashmina" },
      { name: "গলাচিপা", nameEn: "Galachipa" },
      { name: "কলাপাড়া", nameEn: "Kalapara" },
      { name: "মহিপুর", nameEn: "Mahipur" }
    ]
  },
  {
    id: 48,
    name: "ভোলা",
    nameEn: "Bhola",
    thanas: [
      { name: "ভোলা সদর", nameEn: "Bhola Sadar" },
      { name: "বোরহানউদ্দিন", nameEn: "Borhanuddin" },
      { name: "দৌলতখান", nameEn: "Daulatkhan" },
      { name: "লালমোহন", nameEn: "Lalmohan" },
      { name: "তজুমদ্দিন", nameEn: "Tazumuddin" },
      { name: "চরফ্যাশন", nameEn: "Char Fasson" },
      { name: "মনপুরা", nameEn: "Manpura" },
      { name: "দক্ষিণ আইচা", nameEn: "Dakshin Aicha" },
      { name: "দুলারহাট", nameEn: "Dularhat" }
    ]
  },
  {
    id: 49,
    name: "পিরোজপুর",
    nameEn: "Pirojpur",
    thanas: [
      { name: "পিরোজপুর সদর", nameEn: "Pirojpur Sadar" },
      { name: "ইন্দুরকানী", nameEn: "Indurkani" },
      { name: "কাউখালী", nameEn: "Kawkhali" },
      { name: "নেছারাবাদ", nameEn: "Nesarabad" },
      { name: "নাজিরপুর", nameEn: "Nazirpur" },
      { name: "ভাণ্ডারিয়া", nameEn: "Bhandaria" },
      { name: "মঠবাড়িয়া", nameEn: "Mathbaria" }
    ]
  },
  {
    id: 50,
    name: "বরগুনা",
    nameEn: "Barguna",
    thanas: [
      { name: "বরগুনা সদর", nameEn: "Barguna Sadar" },
      { name: "আমতলী", nameEn: "Amtali" },
      { name: "তালতলী", nameEn: "Taltali" },
      { name: "পাথরঘাটা", nameEn: "Patharghata" },
      { name: "বামনা", nameEn: "Bamna" },
      { name: "বেতাগী", nameEn: "Betagi" }
    ]
  },
  {
    id: 51,
    name: "ঝালকাঠি",
    nameEn: "Jhalokati",
    thanas: [
      { name: "ঝালকাঠি সদর", nameEn: "Jhalokati Sadar" },
      { name: "নলছিটি", nameEn: "Nalchity" },
      { name: "রাজাপুর", nameEn: "Rajapur" },
      { name: "কাঠালিয়া", nameEn: "Kathalia" }
    ]
  },
  {
    id: 52,
    name: "কুমিল্লা",
    nameEn: "Cumilla",
    thanas: [
      { name: "কোতোয়ালী মডেল", nameEn: "Kotwali Model" },
      { name: "সদর দক্ষিণ", nameEn: "Sadar Dakshin" },
      { name: "চৌদ্দগ্রাম", nameEn: "Chauddagram" },
      { name: "লাকসাম", nameEn: "Laksam" },
      { name: "বরুড়া", nameEn: "Barura" },
      { name: "চান্দিনা", nameEn: "Chandina" },
      { name: "দাউদকান্দি", nameEn: "Daudkandi" },
      { name: "মুরাদনগর", nameEn: "Muradnagar" },
      { name: "লাঙ্গলকোট", nameEn: "Nangalkot" },
      { name: "দেবিদ্বার", nameEn: "Debidwar" },
      { name: "হোমনা", nameEn: "Homna" },
      { name: "বুড়িচং", nameEn: "Burichang" },
      { name: "ব্রাহ্মণপাড়া", nameEn: "Brahmanpara" },
      { name: "মনোহরগঞ্জ", nameEn: "Manoharganj" },
      { name: "মেঘনা", nameEn: "Meghna" },
      { name: "তিতাস", nameEn: "Titas" },
      { name: "লালমাই", nameEn: "Lalmai" }
    ]
  },
  {
    id: 53,
    name: "নোয়াখালী",
    nameEn: "Noakhali",
    thanas: [
      { name: "সুধারাম", nameEn: "Sudharam" },
      { name: "বেগমগঞ্জ", nameEn: "Begumganj" },
      { name: "সেনবাগ", nameEn: "Senbagh" },
      { name: "চাটখিল", nameEn: "Chatkhil" },
      { name: "কোম্পানীগঞ্জ", nameEn: "Companiganj" },
      { name: "হাতিয়া", nameEn: "Hatiya" },
      { name: "সোনাইমুড়ী", nameEn: "Sonaimuri" },
      { name: "কবিরহাট", nameEn: "Kabirhat" }
    ]
  },
  {
    id: 54,
    name: "কক্সবাজার",
    nameEn: "Cox's Bazar",
    thanas: [
      { name: "কক্সবাজার সদর", nameEn: "Cox's Bazar Sadar" },
      { name: "চকরিয়া", nameEn: "Chakaria" },
      { name: "উখিয়া", nameEn: "Ukhia" },
      { name: "টেকনাফ", nameEn: "Teknaf" },
      { name: "রামু", nameEn: "Ramu" },
      { name: "মহেশখালী", nameEn: "Maheshkhali" },
      { name: "পেকুয়া", nameEn: "Pekua" },
      { name: "কুতুবদিয়া", nameEn: "Kutubdia" },
      { name: "ঈদগাঁও", nameEn: "Eidgaon" },
      { name: "মাতারবাড়ি", nameEn: "Matarbari" }
    ]
  },
  {
    id: 55,
    name: "ব্রাহ্মণবাড়িয়া",
    nameEn: "Brahmanbaria",
    thanas: [
      { name: "ব্রাহ্মণবাড়িয়া সদর", nameEn: "Brahmanbaria Sadar" },
      { name: "কসবা", nameEn: "Kasba" },
      { name: "নবীনগর", nameEn: "Nabinagar" },
      { name: "সরাইল", nameEn: "Sarail" },
      { name: "আশুগঞ্জ", nameEn: "Ashuganj" },
      { name: "নাসিরনগর", nameEn: "Nasirnagar" },
      { name: "বাঞ্ছারামপুর", nameEn: "Bancharampur" },
      { name: "বিজয়নগর", nameEn: "Bijoynagar" },
      { name: "আখাউড়া", nameEn: "Akhaura" }
    ]
  },
  {
    id: 56,
    name: "চাঁদপুর",
    nameEn: "Chandpur",
    thanas: [
      { name: "চাঁদপুর সদর", nameEn: "Chandpur Sadar" },
      { name: "হাজীগঞ্জ", nameEn: "Hajiganj" },
      { name: "ফরিদগঞ্জ", nameEn: "Faridganj" },
      { name: "শাহরাস্তি", nameEn: "Shahrasti" },
      { name: "কচুয়া", nameEn: "Kachua" },
      { name: "মতলব উত্তর", nameEn: "Matlab Uttar" },
      { name: "মতলব দক্ষিণ", nameEn: "Matlab Dakshin" },
      { name: "হাইমচর", nameEn: "Haimchar" }
    ]
  },
  {
    id: 57,
    name: "ফেনী",
    nameEn: "Feni",
    thanas: [
      { name: "ফেনী সদর", nameEn: "Feni Sadar" },
      { name: "দাগনভূঞা", nameEn: "Daganbhuiyan" },
      { name: "সোনাগাজী", nameEn: "Sonagazi" },
      { name: "ছাগলনাইয়া", nameEn: "Chhagalnaiya" },
      { name: "পরশুরাম", nameEn: "Parshuram" },
      { name: "ফুলগাজী", nameEn: "Fulgazi" }
    ]
  },
  {
    id: 58,
    name: "লক্ষ্মীপুর",
    nameEn: "Lakshmipur",
    thanas: [
      { name: "লক্ষ্মীপুর সদর", nameEn: "Lakshmipur Sadar" },
      { name: "রায়পুর", nameEn: "Raipur" },
      { name: "রামগঞ্জ", nameEn: "Ramganj" },
      { name: "রামগতি", nameEn: "Ramgati" },
      { name: "কমলনগর", nameEn: "Kamalnagar" }
    ]
  },
  {
    id: 59,
    name: "রাঙামাটি",
    nameEn: "Rangamati",
    thanas: [
      { name: "রাঙামাটি সদর", nameEn: "Rangamati Sadar" },
      { name: "কাপ্তাই", nameEn: "Kaptai" },
      { name: "কাউখালী", nameEn: "Kawkhali" },
      { name: "বাঘাইছড়ি", nameEn: "Baghaichhari" },
      { name: "লংগদু", nameEn: "Langadu" },
      { name: "নানিয়ারচর", nameEn: "Naniarchar" },
      { name: "রাজস্থলী", nameEn: "Rajasthali" },
      { name: "বিলাইছড়ি", nameEn: "Belaichhari" },
      { name: "জুরাছড়ি", nameEn: "Juraichhari" },
      { name: "বরকল", nameEn: "Barkal" }
    ]
  },
  {
    id: 60,
    name: "খাগড়াছড়ি",
    nameEn: "Khagrachhari",
    thanas: [
      { name: "খাগড়াছড়ি সদর", nameEn: "Khagrachhari Sadar" },
      { name: "দীঘিনালা", nameEn: "Dighinala" },
      { name: "পানছড়ি", nameEn: "Panchhari" },
      { name: "মাটিরাঙ্গা", nameEn: "Matiranga" },
      { name: "মহালছড়ি", nameEn: "Mahalchhari" },
      { name: "মানিকছড়ি", nameEn: "Manikchhari" },
      { name: "রামগড়", nameEn: "Ramgarh" },
      { name: "গুইমারা", nameEn: "Guimara" }
    ]
  },
  {
    id: 61,
    name: "বান্দরবান",
    nameEn: "Bandarban",
    thanas: [
      { name: "বান্দরবান সদর", nameEn: "Bandarban Sadar" },
      { name: "রুমা", nameEn: "Ruma" },
      { name: "থানচি", nameEn: "Thanchi" },
      { name: "লামা", nameEn: "Lama" },
      { name: "আলীকদম", nameEn: "Alikadam" },
      { name: "নাইক্ষ্যংছড়ি", nameEn: "Naikhongchhari" },
      { name: "রোয়াংছড়ি", nameEn: "Rowangchhari" }
    ]
  },
  {
    id: 62,
    name: "মৌলভীবাজার",
    nameEn: "Moulvibazar",
    thanas: [
      { name: "মৌলভীবাজার সদর মডেল", nameEn: "Moulvibazar Sadar Model" },
      { name: "শ্রীমঙ্গল", nameEn: "Sreemangal" },
      { name: "কমলগঞ্জ", nameEn: "Kamalganj" },
      { name: "কুলাউড়া", nameEn: "Kulaura" },
      { name: "বড়লেখা", nameEn: "Barlekha" },
      { name: "রাজনগর", nameEn: "Rajnagar" },
      { name: "জুড়ী", nameEn: "Juri" }
    ]
  },
  {
    id: 63,
    name: "হবিগঞ্জ",
    nameEn: "Habiganj",
    thanas: [
      { name: "হবিগঞ্জ সদর", nameEn: "Habiganj Sadar" },
      { name: "মাধবপুর", nameEn: "Madhabpur" },
      { name: "চুনারুঘাট", nameEn: "Chunarughat" },
      { name: "বাহুবল", nameEn: "Bahubal" },
      { name: "লাখাই", nameEn: "Lakhai" },
      { name: "নবীগঞ্জ", nameEn: "Nabiganj" },
      { name: "বানিয়াচং", nameEn: "Baniachong" },
      { name: "আজমিরীগঞ্জ", nameEn: "Ajmiriganj" },
      { name: "শায়েস্তাগঞ্জ", nameEn: "Shaistaganj" }
    ]
  },
  {
    id: 64,
    name: "সুনামগঞ্জ",
    nameEn: "Sunamganj",
    thanas: [
      { name: "সুনামগঞ্জ সদর মডেল", nameEn: "Sunamganj Sadar Model" },
      { name: "ছাতক", nameEn: "Chhatak" },
      { name: "জগন্নাথপুর", nameEn: "Jagannathpur" },
      { name: "তাহিরপুর", nameEn: "Tahirpur" },
      { name: "বিশ্বম্ভরপুর", nameEn: "Bishwamvarpur" },
      { name: "দোয়ারাবাজার", nameEn: "Dowarabazar" },
      { name: "দিরাই", nameEn: "Derai" },
      { name: "শাল্লা", nameEn: "Sulla" },
      { name: "ধর্মপাশা", nameEn: "Dharmapasha" },
      { name: "জামালগঞ্জ", nameEn: "Jamalganj" },
      { name: "শান্তিগঞ্জ", nameEn: "Shantiganj" },
      { name: "মধ্যনগর", nameEn: "Madhyanagar" }
    ]
  }
];