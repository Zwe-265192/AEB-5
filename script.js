const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");
const exportBtn = document.getElementById("exportBtn");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const dataForm = document.getElementById("dataForm");
const cancelBtn = document.getElementById("cancelBtn");

// ===== Preloaded Data (247 Personnel - အမှတ် ၁ မှ ၂၄၇ အထိ) =====
const defaultPersonnel = [
    // အမှတ် ၁ - ၂၅ (အရာရှိ ၂၅ ယောက်)
    { id: "ကြည်း ၂၉၆၈၂", rank: "ဒုမှူးကြီး", name: "မြတ်လှိုင်", edu: "အင်ဂျင်နီယာဘွဲ့(မြို့ပြ)", dob: "1970-10-08", join: "1997-07-02", rankDate: "2016-11-02", arrive: "2026-02-23", gender: "စုံ", height: "၅'၈''", blood: "အို", nrc: "၁၂/ဥကတ(န)၀၅၂၆၉၁", address: "အမှတ်(၅၀၅)၊အင်းဝ(၆)လမ်း၊(၆)ရပ်ကွက်၊တောင်ဥက္ကလာပမြို့နယ်၊ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "ကြည်း ၃၆၄၇၆", rank: "မှူး", name: "နီဝင်းထွန်း", edu: "အင်ဂျင်နီယာဘွဲ့(မြို့ပြ)", dob: "1980-06-14", join: "1998-04-24", rankDate: "2014-06-12", arrive: "2024-09-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၄၈၁၁၃", rank: "မှူး", name: "အောင်မျိုးထွန်း", edu: "မဟာအင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1984-12-22", join: "2002-03-16", rankDate: "2023-05-06", arrive: "2022-05-06", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၄၈၂၀၉", rank: "မှူး", name: "ဘုန်းကျော်", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1985-05-28", join: "2002-03-16", rankDate: "2024-04-09", arrive: "2023-04-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၄၈၄၂၅", rank: "မှူး", name: "ပြည့်ဖြိုးမောင်", edu: "အင်ဂျင်နီယာဘွဲ့(လျှပ်စစ်စွမ်းအား)", dob: "1984-03-06", join: "2002-03-16", rankDate: "2023-05-05", arrive: "2022-05-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၄၈၄၄၇", rank: "ဗက", name: "ညီညီလွင်", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1984-12-19", join: "2002-03-16", rankDate: "2009-12-21", arrive: "2022-08-09", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၁၂၃၆", rank: "ဗက", name: "ပြည့်ဖြိုးကျော်", edu: "မဟာအင်ဂျင်နီယာဘွဲ့(ပျံသန်းယာဉ်)", dob: "1986-03-20", join: "2002-11-08", rankDate: "2010-12-19", arrive: "2020-01-30", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၁၄၆၄", rank: "ဗက", name: "ထက်အောင်ဇင်", edu: "အင်ဂျင်နီယာဘွဲ့(လျှပ်စစ်စွမ်းအား)", dob: "1986-01-04", join: "2002-11-08", rankDate: "2010-12-19", arrive: "2023-11-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၃၈၁၁", rank: "ဗက", name: "ရဲရင့်ဖြိုး", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1986-08-15", join: "2002-11-08", rankDate: "2011-12-19", arrive: "2023-02-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၇၂၁၆", rank: "ဗက", name: "မျိုးသန့်ဇင်", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1986-06-04", join: "2003-11-25", rankDate: "2012-12-17", arrive: "2025-02-24", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၇၂၅၈", rank: "ဗက", name: "နေဇော်ဟိန်း", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1987-07-13", join: "2004-12-13", rankDate: "2012-12-17", arrive: "2025-04-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၅၇၄၁၇", rank: "ဗက", name: "ချမ်းမင်း", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "1986-01-08", join: "2003-11-07", rankDate: "2012-12-17", arrive: "2025-06-17", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၂၂၅၉", rank: "ဗက", name: "အောင်မင်းသန်း", edu: "မဟာအင်ဂျင်နီယာဘွဲ့(မြို့ပြ)", dob: "1990-02-28", join: "2006-12-21", rankDate: "2014-12-16", arrive: "2025-06-17", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၂၃၃၅", rank: "ဗက", name: "ထွန်းအောင်ကျော်", edu: "အင်ဂျင်နီယာဘွဲ့(ရေအရင်းအမြစ်)", dob: "1989-08-19", join: "2006-12-21", rankDate: "2014-12-16", arrive: "2020-12-15", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၂၆၅၇", rank: "ဗက", name: "အောင်ကိုဟိန်း", edu: "အင်ဂျင်နီယာဘွဲ့(အဆောက်အဦ)", dob: "1989-02-13", join: "2006-12-21", rankDate: "2016-12-19", arrive: "2024-09-11", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၄၅၅၇", rank: "ဗက", name: "စိုင်းကိုကို", edu: "မဟာအင်ဂျင်နီယာဘွဲ့(မြေအောက်မီးရထား)", dob: "1991-07-09", join: "2007-12-26", rankDate: "2015-12-14", arrive: "2025-06-22", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၄၇၁၃", rank: "ဗက", name: "မင်းကိုကို", edu: "အင်ဂျင်နီယာဘွဲ့(မြေအောက်မီးရထား)", dob: "1989-12-22", join: "2007-12-26", rankDate: "2015-12-14", arrive: "2025-04-07", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၆၆၂၄၅", rank: "ဗက", name: "အောင်ပြည့်ဖြိုး", edu: "အင်ဂျင်နီယာဘွဲ့(လျှပ်စစ်စွမ်းအား)", dob: "1992-07-23", join: "2008-12-11", rankDate: "2016-12-06", arrive: "2026-05-26", gender: "စုံ", height: "၅'၆''", blood: "အေ", nrc: "၉/မဟမ(နိုင်)၀၂၂၉၆၀", address: "" },
    { id: "ကြည်း ၆၆၃၉၀", rank: "ဗက", name: "အောင်သူဖြိုး", edu: "အင်ဂျင်နီယာဘွဲ့(မြေအောက်မီးရထား)", dob: "1990-11-20", join: "2007-12-26", rankDate: "2016-12-06", arrive: "2026-06-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၁၁၀၇", rank: "ဗက", name: "မြင့်ဝေ", edu: "AGTI(M.P)", dob: "1969-12-10", join: "1994-07-21", rankDate: "2025-06-11", arrive: "2024-12-13", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၁၈၄၁", rank: "ဗက", name: "သက်နိုင်", edu: "AGTI(မြို့ပြ)", dob: "1969-12-05", join: "1995-12-06", rankDate: "2025-12-07", arrive: "2026-01-04", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၂၁၀၉", rank: "ဗက", name: "ကျော်သူ", edu: "AGTI(မြို့ပြ)", dob: "1970-05-04", join: "1995-12-06", rankDate: "2026-09-20", arrive: "2026-03-31", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၀၉၁၄", rank: "ဗ", name: "သူရိန်ဆန်းဝင်း", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှုအီလက်ထရောနစ်)", dob: "2002-06-14", join: "2018-12-05", rankDate: "2024-12-12", arrive: "2024-12-13", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၁၆၁၄", rank: "ဗ", name: "ရဲမာန်သွေး", edu: "အင်ဂျင်နီယာဘွဲ့(စက်မှု)", dob: "2003-03-05", join: "2019-12-04", rankDate: "2025-12-05", arrive: "2025-12-08", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ကြည်း ၈၂၂၉၀", rank: "ဗ", name: "နိုင်နိုင်ထွန်း", edu: "AGTI(စက်မှု)", dob: "1971-10-16", join: "1995-04-27", rankDate: "2026-10-17", arrive: "2026-11-04", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },

    // အမှတ် ၂၆ - ၈၆ (CSV ဖိုင် ၁ မှ)
    { id: "636792", rank: "အရခဗ", name: "ဟန်ဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1965-04-06", join: "1985-11-06", rankDate: "2022-04-19", arrive: "2025-01-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "653884", rank: "အရခဗ", name: "မောင်ဝင်း", edu: "လက်သမား(ပ)", dob: "1966-08-03", join: "1986-09-30", rankDate: "2021-04-07", arrive: "2023-05-16", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၉၂၆၇၃", rank: "ဒုအရခဗ/စရ", name: "အောင်ကိုကို", edu: "စာရေး(ပ)", dob: "1979-06-04", join: "1997-07-25", rankDate: "2021-09-29", arrive: "2024-03-25", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "၆၄၉၁ဝ၈", rank: "ဒုအရခဗ", name: "သောင်းအေး", edu: "ယန္တရားမောင်း(ပ)", dob: "1966-10-07", join: "1986-08-12", rankDate: "2026-05-11", arrive: "2013-02-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "676099", rank: "ဒုအရခဗ", name: "မြင့်ထွန်း", edu: "ယန္တရားမောင်း(ဒု)", dob: "1967-04-03", join: "1987-10-06", rankDate: "2026-09-11", arrive: "2026-11-10", gender: "စုံ", height: "၅'၆''", blood: "အို", nrc: "၁၂/မဂဒ(နိုင်)၀၁၄၄၉၂", address: "ရှင်စောပုလမ်း၊ သမ္မတအိမ်တော်ဝင်း၊ အလုံမြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "၆၈၃၈ဝ၁", rank: "ဒုအရခဗ", name: "အောင်ထွန်းလင်း", edu: "ယန္တရားမောင်း(ဒု)", dob: "1970-02-08", join: "1988-02-23", rankDate: "2021-04-07", arrive: "2013-02-27", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "684202", rank: "ဒုအရခဗ", name: "မြင့်အောင်", edu: "အထူးယန္တရား(ဒု)", dob: "1970-03-01", join: "1988-03-09", rankDate: "2023-03-31", arrive: "2023-08-13", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "687174", rank: "ဒုအရခဗ", name: "စိုးဝင်း", edu: "ယာဉ်မောင်း(ပ)", dob: "1968-02-23", join: "1988-04-27", rankDate: "2021-04-07", arrive: "2021-07-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "694748", rank: "ဒုအရခဗ", name: "ဆန်းဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1969-05-23", join: "1988-07-20", rankDate: "2022-04-19", arrive: "2013-02-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "696285", rank: "ဒုအရခဗ", name: "ဝင်းထွဋ်", edu: "ယန္တရားမောင်း(ပ)", dob: "1967-07-20", join: "1988-08-16", rankDate: "2021-04-07", arrive: "2013-02-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "724390", rank: "ဒုအရခဗ", name: "ကျော်နိုင်ဦး", edu: "အထူးယန္တရား(ပ)", dob: "1965-07-10", join: "1989-07-13", rankDate: "2022-04-19", arrive: "2022-10-12", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "724411", rank: "ဒုအရခဗ", name: "ခင်မောင်ဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1967-10-24", join: "1989-07-28", rankDate: "2022-04-19", arrive: "2013-02-22", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "749363", rank: "ဒုအရခဗ", name: "ခိုင်ဇော်", edu: "ယန္တရားမောင်း(ပ)", dob: "1967-06-01", join: "1990-03-13", rankDate: "2023-03-31", arrive: "2001-11-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "772058", rank: "ဒုအရခဗ", name: "သိန်းထွန်းဝင်း", edu: "မြေပုံထုတ်လုပ်ရေး(ပ)", dob: "1965-11-09", join: "1990-10-05", rankDate: "2026-09-11", arrive: "2025-02-19", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "၈၁၃ဝ၂၈", rank: "ဒုအရခဗ", name: "မောင်မျိုး", edu: "အင်ဂျင်ပြင်(ပ)", dob: "1973-02-22", join: "1991-08-09", rankDate: "2024-03-31", arrive: "2001-11-15", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၁၄၆", rank: "ဒုအရခဗ", name: "မျိုးဝင်း", edu: "အထူးယန္တရား(တ)", dob: "1977-03-04", join: "1996-07-08", rankDate: "2025-12-23", arrive: "2001-10-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၉ဝ၁၂ဝ", rank: "ဒုအရခဗ", name: "ဇင်သောင်း", edu: "ပုံဆွဲဗိသုကာ(ဒု)", dob: "1979-11-09", join: "2001-01-25", rankDate: "2010-04-01", arrive: "2010-04-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂ဝ၆၁၆၈", rank: "ဒုအရခဗ", name: "အောင်ခင်ဆင့်", edu: "ယန္တရားမောင်း(ပ)", dob: "1982-12-08", join: "2001-06-04", rankDate: "2010-04-02", arrive: "2010-04-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "927126", rank: "တကက/စရ", name: "မောင်မြင့်", edu: "စာရေး(ပ)", dob: "1971-06-24", join: "1993-09-15", rankDate: "1995-10-28", arrive: "2017-11-11", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "991105", rank: "တကက/စရ", name: "ကျော်စွာလင်း", edu: "စာရေး(ပ)", dob: "1974-01-14", join: "1994-12-16", rankDate: "1997-04-10", arrive: "2022-05-25", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၅၁၅၈၁", rank: "တကက/စရ", name: "ဇေယျာထွန်း", edu: "စာရေး(တ)", dob: "1983-10-11", join: "2011-03-22", rankDate: "2013-11-29", arrive: "2022-04-23", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၈၈၅၂၄", rank: "တကက/စရ", name: "ကျော်ကျော်သန့်", edu: "စာရေး(ဒု)", dob: "1990-01-22", join: "2013-12-27", rankDate: "2016-11-25", arrive: "2025-09-16", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၂၆၉၁၅", rank: "တကက/စရ", name: "ပြည့်ဖြိုးကျော်", edu: "စာရေး(ဒု)", dob: "1996-08-22", join: "2016-12-29", rankDate: "2019-11-15", arrive: "2019-12-04", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၆၆၈၀၈", rank: "တကက/စရ", name: "မြတ်သူအောင်", edu: "စာရေး(တ)", dob: "1998-06-20", join: "2020-06-15", rankDate: "2023-05-26", arrive: "2023-05-28", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "636833", rank: "တကက", name: "ထွန်းကျော်", edu: "အထူးယန္တရား(တ)", dob: "1967-10-07", join: "1985-11-12", rankDate: "2007-03-01", arrive: "2013-02-26", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "695327", rank: "တကက", name: "စန်းဝင်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1969-07-09", join: "1988-07-18", rankDate: "2007-04-01", arrive: "2013-02-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "၇၈၆၉ဝ၇", rank: "တကက", name: "ခင်လတ်", edu: "ယန္တရားမောင်း(ပ)", dob: "1969-07-02", join: "1991-02-13", rankDate: "2009-08-19", arrive: "2013-02-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "819239", rank: "တကက", name: "ဇော်ထွန်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1973-08-07", join: "1991-08-28", rankDate: "2009-08-19", arrive: "2024-03-09", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "၈၂ဝ၁၃၆", rank: "တကက", name: "အောင်ထွေး", edu: "အထူးယန္တရား(ဒု)", dob: "1966-12-12", join: "1991-09-26", rankDate: "2009-08-19", arrive: "2013-03-07", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "876953", rank: "တကက", name: "ကျော်စိုး", edu: "အင်ဂျင်ပြင်(တ)", dob: "1973-09-07", join: "1992-11-03", rankDate: "2023-03-27", arrive: "2013-06-03", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "964317", rank: "တကက", name: "အောင်နိုင်ထွန်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1976-06-02", join: "1994-06-16", rankDate: "2024-08-23", arrive: "2013-12-21", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၄၇၈", rank: "တကက", name: "သိန်းဦး", edu: "ဖစ်တာ(ဒု)", dob: "1972-02-10", join: "1996-03-08", rankDate: "2023-03-27", arrive: "2001-12-07", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၄၇၂၃", rank: "တကက", name: "မြင့်ကျော်", edu: "အထူးယန္တရား(ပ)", dob: "1974-10-23", join: "1996-05-31", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၇၁၉၂၆", rank: "တကက", name: "ထွန်းထွန်းနိုင်", edu: "အထူးယန္တရား(ဒု)", dob: "1977-10-27", join: "1996-10-14", rankDate: "2001-01-01", arrive: "2013-02-27", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၉၂၂၆၅", rank: "တကက", name: "မိုးမြင့်ဇော်", edu: "စမအ(အထွေထွေ)", dob: "1979-07-18", join: "1997-07-21", rankDate: "2024-08-23", arrive: "2026-11-08", gender: "အို", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၂၇၅၁၀", rank: "တကက", name: "သက်ထွန်းအောင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1979-10-10", join: "1998-10-26", rankDate: "2023-09-05", arrive: "2024-05-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၂၉၆၆၈", rank: "တကက", name: "ဖုန်းမြင့်", edu: "အထူးယန္တရား(ပ)", dob: "1977-12-25", join: "1998-11-17", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၃၇ဝ၇၈", rank: "တကက", name: "လှစိုးမင်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1981-03-15", join: "1999-03-19", rankDate: "2023-09-05", arrive: "2002-03-06", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၃၉ဝ၅၃", rank: "တကက", name: "မင်းမင်းထွန်း", edu: "အထူးယန္တရား(ဒု)", dob: "1981-04-20", join: "1999-04-30", rankDate: "2023-09-05", arrive: "2012-10-10", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၄၁၁၃၃", rank: "တကက", name: "ဟိန်းသူအောင်", edu: "အထူးယန္တရား(ပ)", dob: "1981-04-26", join: "1999-05-26", rankDate: "2023-09-05", arrive: "2023-11-28", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၅၅၄၃၇", rank: "တကက", name: "လင်းမြတ်မင်း", edu: "ပစ္စည်းထိန်း(လုပ်ငန်းပညာ)(တ)", dob: "1979-10-17", join: "1999-12-21", rankDate: "2023-09-05", arrive: "2023-12-01", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၇၂၈၃၆", rank: "တကက", name: "တင်အောင်ထူး", edu: "ယန္တရားမောင်း(တ)", dob: "1982-05-23", join: "2000-07-28", rankDate: "2017-10-01", arrive: "2023-03-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၇၈၆၄၉", rank: "တကက", name: "ဝင်းထွဋ်", edu: "ပစ္စည်းထိန်း(လုပ်ငန်းပညာ)(တ)", dob: "1980-09-28", join: "2000-09-28", rankDate: "2023-09-05", arrive: "2023-11-29", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၉၈၃၁၃", rank: "တကက", name: "နန်းမင်းဦး", edu: "အထူးယန္တရား(ပ)", dob: "1983-03-20", join: "2001-04-11", rankDate: "2022-08-24", arrive: "2023-01-21", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၀၁၆၄၄", rank: "တကက", name: "စွမ်းငြိမ်းအောင်", edu: "အထူးယန္တရား(ပ)", dob: "1981-03-18", join: "2001-04-25", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၁၁၄၅၃", rank: "တကက", name: "ဝဏ္ဏ", edu: "အထူးယန္တရား(တ)", dob: "1980-02-21", join: "2001-06-21", rankDate: "2022-08-24", arrive: "2023-01-22", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၉၅၅၄", rank: "တကက", name: "မင်းမင်းခိုင်", edu: "အထူးယန္တရား(တ)", dob: "1984-04-05", join: "2001-11-02", rankDate: "2026-04-23", arrive: "2026-07-02", gender: "စုံ", height: "၅'၈''", blood: "ဘီ", nrc: "၈/စလန(နိုင်)၀၉၁၃၄၂", address: "" },
    { id: "တ-၅၅၂၇၀၆", rank: "တကက", name: "အောင်မျိုးထက်", edu: "စမအ(အထွေထွေ)", dob: "2000-05-17", join: "2018-12-03", rankDate: "2023-01-12", arrive: "2023-01-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၅၇၅၅", rank: "တကက", name: "ရဲထက်နိုင်", edu: "လျှပ်/စက်(ပ)", dob: "2001-03-20", join: "2019-01-25", rankDate: "2022-01-06", arrive: "2022-01-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၅၈၉၄", rank: "တကက", name: "ဗျာလေး", edu: "လမ်း/ဦ(ပ)", dob: "2001-08-23", join: "2019-01-25", rankDate: "2022-01-06", arrive: "2022-01-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၅၉၅၇", rank: "တကက", name: "ဇင်ထွေးငယ်", edu: "စမအ(အထွေထွေ)", dob: "2002-01-01", join: "2019-01-25", rankDate: "2022-01-06", arrive: "2022-01-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၅၉၆၃", rank: "တကက", name: "ရဲရင့်", edu: "စမအ(အထွေထွေ)", dob: "2001-05-23", join: "2019-01-25", rankDate: "2022-01-06", arrive: "2022-01-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၅၉၈၂", rank: "တကက", name: "မိုးကိုထွန်း", edu: "စမအ(အထွေထွေ)", dob: "2001-04-26", join: "2019-01-25", rankDate: "2022-01-06", arrive: "2022-01-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၆၄၉၀၅", rank: "တကက", name: "နိုင်ထက်ဦး", edu: "စမအ(အထွေထွေ)", dob: "2000-05-07", join: "2020-02-03", rankDate: "2023-07-14", arrive: "2023-07-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "မ-၃၂၇၈", rank: "တကက/သဖ", name: "ဒေါ်ခင်စန္ဒာ", edu: "သားဖွား", dob: "1986-03-22", join: "2014-06-03", rankDate: "2014-07-01", arrive: "2026-07-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၂၆၇၇", rank: "တက", name: "ဇော်မင်းထွန်း", edu: "ဖစ်တာ(တ)", dob: "1975-10-10", join: "1995-09-07", rankDate: "2009-08-19", arrive: "2001-12-20", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၄၇၅၅၆", rank: "တက", name: "နိုင်ဝင်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1980-08-07", join: "1999-08-12", rankDate: "2011-01-04", arrive: "2002-02-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၆၁၇၆ဝ", rank: "တက", name: "မျိုးမင်းအောင်", edu: "ယာဉ်မောင်း(ပ)", dob: "1980-03-20", join: "2000-04-04", rankDate: "2011-01-04", arrive: "2015-01-13", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၁၈၁၅၆၇", rank: "တက", name: "မျိုးမင်းထွန်း", edu: "လက်သမား(ဒု)", dob: "1982-03-20", join: "2000-10-25", rankDate: "2011-06-01", arrive: "2014-01-02", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၁၁၅ဝ၆", rank: "တက", name: "စိုးဝင်း", edu: "ယန္တရားမောင်း(ပ)", dob: "1983-07-12", join: "2001-07-21", rankDate: "2018-04-19", arrive: "2018-07-05", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၁၃၅၁၅", rank: "တက", name: "ဝင်းထွဋ်", edu: "အင်ဂျင်မောင်း(အတွင်းလောင်)(တ)", dob: "1980-11-08", join: "2001-08-05", rankDate: "2016-03-07", arrive: "2024-03-25", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၁၆၈၄၉", rank: "တက", name: "တင်ချိုဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1983-07-20", join: "2001-09-03", rankDate: "2017-08-30", arrive: "2011-09-11", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂ဝ၁၃၂", rank: "တက", name: "သန်းဇော်", edu: "အထူးယန္တရား(ပ)", dob: "1979-08-11", join: "2001-09-25", rankDate: "2018-04-19", arrive: "2018-07-11", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၄၈၆၅", rank: "တက", name: "ဇင်မောင်မောင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1983-10-10", join: "2001-11-07", rankDate: "2017-08-30", arrive: "2012-11-13", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၄၉၀၂", rank: "တက", name: "သန်းလွင်", edu: "အင်ဂျင်ပြင်(ပ)", dob: "1983-10-05", join: "2001-11-07", rankDate: "2023-09-05", arrive: "2023-12-15", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၉၅၃၉", rank: "တက", name: "ကျော်သူမင်း", edu: "အထူးယန္တရား(တ)", dob: "1983-11-11", join: "2001-11-25", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၃ဝ၁ဝ၇", rank: "တက", name: "တင်ထွန်းအောင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1981-12-20", join: "2002-01-15", rankDate: "2017-08-30", arrive: "2002-06-10", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၃၃၆၁၃", rank: "တက", name: "နန္ဒကျော်", edu: "ယန္တရားမောင်း(ပ)", dob: "1983-02-11", join: "2002-01-01", rankDate: "2017-08-30", arrive: "2012-11-04", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၅၅၂၁၄", rank: "တက", name: "အေးစိုးပိုင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1978-04-03", join: "2002-08-07", rankDate: "2017-08-30", arrive: "2012-03-30", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၆၁၇၉၂", rank: "တက", name: "ဖြိုးဝေသွင်", edu: "အထူးယန္တရား(ပ)", dob: "1984-10-06", join: "2002-10-16", rankDate: "2018-04-19", arrive: "2018-07-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၈၀၁၇၈", rank: "တက", name: "မောင်ကို", edu: "အင်ဂျင်မောင်း(ပ)", dob: "1979-08-23", join: "2003-05-28", rankDate: "2020-03-27", arrive: "2022-03-06", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၀၂၀၁၅", rank: "တက", name: "အောင်မျိုးဦး", edu: "အထူးယန္တရား(ပ)", dob: "1984-01-01", join: "2004-04-28", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၁၃၀၅၈", rank: "တက", name: "ဇော်မျိုးအောင်", edu: "အထူးယန္တရား(ပ)", dob: "1983-11-29", join: "2004-12-28", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၄ဝ၆ဝ", rank: "တက", name: "ချစ်ကိုကိုထွေး", edu: "ယန္တရားမောင်း(ပ)", dob: "1988-07-18", join: "2006-07-24", rankDate: "2021-05-10", arrive: "2015-07-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၅၁၈၈", rank: "တက", name: "နေလင်းချစ်", edu: "ယန္တရားမောင်း(ဒု)", dob: "1986-12-20", join: "2006-08-08", rankDate: "2021-05-10", arrive: "2013-02-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },

    // အမှတ် ၈၇ - ၁၇၅ (CSV ဖိုင် ၂ မှ)
    { id: "တ-၂၁၆၈၄၉", rank: "တက", name: "တင်ချိုဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1983-07-20", join: "2001-09-03", rankDate: "2017-08-30", arrive: "2011-09-11", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂ဝ၁၃၂", rank: "တက", name: "သန်းဇော်", edu: "အထူးယန္တရား(ပ)", dob: "1979-08-11", join: "2001-09-25", rankDate: "2018-04-19", arrive: "2018-07-11", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၄၈၆၅", rank: "တက", name: "ဇင်မောင်မောင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1983-10-10", join: "2001-11-07", rankDate: "2017-08-30", arrive: "2012-11-13", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၄၉၀၂", rank: "တက", name: "သန်းလွင်", edu: "အင်ဂျင်ပြင်(ပ)", dob: "1983-10-05", join: "2001-11-07", rankDate: "2023-09-05", arrive: "2023-12-15", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၂၉၅၃၉", rank: "တက", name: "ကျော်သူမင်း", edu: "အထူးယန္တရား(တ)", dob: "1983-11-11", join: "2001-11-25", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၃ဝ၁ဝ၇", rank: "တက", name: "တင်ထွန်းအောင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1981-12-20", join: "2002-01-15", rankDate: "2017-08-30", arrive: "2002-06-10", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၃၃၆၁၃", rank: "တက", name: "နန္ဒကျော်", edu: "ယန္တရားမောင်း(ပ)", dob: "1983-02-11", join: "2002-01-01", rankDate: "2017-08-30", arrive: "2012-11-04", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၅၅၂၁၄", rank: "တက", name: "အေးစိုးပိုင်", edu: "ယန္တရားမောင်း(ပ)", dob: "1978-04-03", join: "2002-08-07", rankDate: "2017-08-30", arrive: "2012-03-30", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၆၁၇၉၂", rank: "တက", name: "ဖြိုးဝေသွင်", edu: "အထူးယန္တရား(ပ)", dob: "1984-10-06", join: "2002-10-16", rankDate: "2018-04-19", arrive: "2018-07-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၈၀၁၇၈", rank: "တက", name: "မောင်ကို", edu: "အင်ဂျင်မောင်း(ပ)", dob: "1979-08-23", join: "2003-05-28", rankDate: "2020-03-27", arrive: "2022-03-06", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၀၂၀၁၅", rank: "တက", name: "အောင်မျိုးဦး", edu: "အထူးယန္တရား(ပ)", dob: "1984-01-01", join: "2004-04-28", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၁၃၀၅၈", rank: "တက", name: "ဇော်မျိုးအောင်", edu: "အထူးယန္တရား(ပ)", dob: "1983-11-29", join: "2004-12-28", rankDate: "2022-08-24", arrive: "2023-01-01", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၄ဝ၆ဝ", rank: "တက", name: "ချစ်ကိုကိုထွေး", edu: "ယန္တရားမောင်း(ပ)", dob: "1988-07-18", join: "2006-07-24", rankDate: "2021-05-10", arrive: "2015-07-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၅၁၈၈", rank: "တက", name: "နေလင်းချစ်", edu: "ယန္တရားမောင်း(ဒု)", dob: "1986-12-20", join: "2006-08-08", rankDate: "2021-05-10", arrive: "2013-02-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၈၂၆၁", rank: "တက", name: "ဇော်ကို", edu: "လက်သမား(တ)", dob: "1981-10-15", join: "2006-09-25", rankDate: "2026-04-23", arrive: "2023-01-25", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၅ဝဝ၄၂", rank: "တက", name: "ကျော်ဇောအောင်", edu: "ယန္တရားမောင်း(တ)", dob: "1988-05-02", join: "2006-11-02", rankDate: "2021-05-10", arrive: "2007-03-30", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၅၆၃၇", rank: "တက", name: "ဉာဏ်လင်း", edu: "အထူးယန္တရား(တ)", dob: "1987-12-20", join: "2007-07-12", rankDate: "2023-09-05", arrive: "2023-11-11", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၆၆၇၀", rank: "တက", name: "ဇော်ဝင်းမြင့်", edu: "အထူးယန္တရား(တ)", dob: "1989-04-17", join: "2007-07-27", rankDate: "2023-09-05", arrive: "2024-12-20", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၆၆၇၇", rank: "တက", name: "ကျော်စိုးထွန်း", edu: "အထူးယန္တရား(ဒု)", dob: "1986-09-26", join: "2007-07-27", rankDate: "2022-08-24", arrive: "2019-07-06", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၆၇၀၁", rank: "တက", name: "သန့်ဇင်အောင်", edu: "အထူးယန္တရား(တ)", dob: "1989-07-12", join: "2007-07-27", rankDate: "2022-08-24", arrive: "2023-01-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၈၉၇၈", rank: "တက", name: "ဇော်နိုင်လင်း", edu: "အထူးယန္တရား(ဒု)", dob: "1989-07-25", join: "2007-07-30", rankDate: "2023-09-05", arrive: "2024-04-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၉၅၉၃", rank: "တက", name: "ညီညီအောင်", edu: "ပန်းရန်(ပ)", dob: "1989-05-16", join: "2007-08-02", rankDate: "2026-04-23", arrive: "2023-01-05", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၇၂၄၇၆", rank: "တက", name: "အောင်ကိုအေး", edu: "အထူးယန္တရား(ဒု)", dob: "1985-04-22", join: "2007-08-21", rankDate: "2024-08-23", arrive: "2021-12-28", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၇၂၉၆၅", rank: "တက", name: "လင်းလင်းထွန်း", edu: "အထူးယန္တရား(ဒု)", dob: "1989-05-09", join: "2007-09-27", rankDate: "2022-08-24", arrive: "2019-07-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၇၅၄၁၄", rank: "တက", name: "သန်းလွင်ဦး", edu: "အထူးယန္တရား(တ)", dob: "1986-12-19", join: "2007-10-10", rankDate: "2022-08-24", arrive: "2023-01-22", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၈၉၄၆၃", rank: "တက", name: "ဇေယျာဖြိုး", edu: "အထူးယန္တရား(ဒု)", dob: "1988-02-01", join: "2008-04-28", rankDate: "2022-08-24", arrive: "2019-07-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၀၂၁၅၃", rank: "တက", name: "ခိုင်ထူး", edu: "အထူးယန္တရား(ပ)", dob: "1986-05-04", join: "2008-11-18", rankDate: "2026-04-23", arrive: "2026-06-29", gender: "စုံ", height: "၅'၃''", blood: "အို", nrc: "၁၂/လကန(နိုင်)၁၈၂၇၂၅", address: "" },
    { id: "တ-၄၀၃၄၆၉", rank: "တက", name: "စိုးသန်း", edu: "ဖစ်တာ(ဒု)", dob: "1984-10-01", join: "2008-12-05", rankDate: "2022-08-24", arrive: "2023-01-13", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၀၃၉၃၁", rank: "တက", name: "နေမင်းထိုက်", edu: "အထူးယန္တရား(တ)", dob: "1987-06-13", join: "2008-11-28", rankDate: "2024-08-23", arrive: "2021-12-18", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၁၅၈၅၅", rank: "တက", name: "ချစ်ဝင်းမောင်", edu: "အထူးယန္တရား(ဒု)", dob: "1989-06-06", join: "2009-05-21", rankDate: "2023-09-05", arrive: "2019-07-08", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၁၈၂၀၃", rank: "တက", name: "ဇော်ဝင်းနိုင်", edu: "ဖစ်တ(ပ)", dob: "1990-07-28", join: "2009-06-23", rankDate: "2026-04-23", arrive: "2026-07-04", gender: "စုံ", height: "၅'၂''", blood: "ဘီ", nrc: "၁၃/တကန(နိုင်)၂၆၇၄၅၉", address: "" },
    { id: "တ-၄၂၀၄၂၀", rank: "တက", name: "ထွန်းလင်းကျော်", edu: "ဖစ်တာ(တ)", dob: "1990-06-15", join: "2009-07-15", rankDate: "2026-04-23", arrive: "2026-07-13", gender: "စုံ", height: "၅'၃''", blood: "", nrc: "၁၃/ကတန(နိုင်)၁၉၇၁၅၉", address: "" },
    { id: "တ-၄၂၁၂၁၃", rank: "တက", name: "နေမျိုးလင်း", edu: "ဖစ်တာ(တ)", dob: "1985-01-07", join: "2009-08-06", rankDate: "2026-04-23", arrive: "2026-07-11", gender: "စုံ", height: "", blood: "ဘီ", nrc: "၆/ဘပန(နိုင်)၀၄၅၆၄၇", address: "" },
    { id: "တ-၄၂၆၆၃၉", rank: "တက", name: "မင်းစိုးအောင်", edu: "ယန္တရားမောင်း(တ)", dob: "1990-08-08", join: "2009-11-16", rankDate: "2026-04-23", arrive: "2026-07-02", gender: "စုံ", height: "၅'၃''", blood: "အေ", nrc: "၁၃/လကန(နိုင်)၀၀၃၉၃၂", address: "" },
    { id: "တ-၄၂၇၄၂၉", rank: "တက", name: "သန်းထွန်းအောင်", edu: "အထူးယန္တရား(တ)", dob: "1985-10-01", join: "2009-12-10", rankDate: "2026-04-23", arrive: "2026-07-06", gender: "စုံ", height: "၅'၃''", blood: "ဘီ", nrc: "၁၂/ဥကမ(နိုင်)၂၁၃၄၀၀", address: "" },
    { id: "တ-၄၄၁၄၆၆", rank: "တက", name: "အောင်ကျော်ထွေး", edu: "ယန္တရားမောင်း(ပ)", dob: "1992-05-03", join: "2010-08-18", rankDate: "2026-04-23", arrive: "2026-07-02", gender: "စုံ", height: "၅'၉''", blood: "", nrc: "၁၂/လကန(နိုင်)၂၂၄၂၆၁", address: "" },
    { id: "တ-၄၄၂၁၁၇", rank: "တက", name: "ဇင်မင်းအောင်", edu: "အထူးယန္တရား(ဒု)", dob: "1991-08-27", join: "2010-09-08", rankDate: "2023-09-05", arrive: "2020-09-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၅၄၈၈၄", rank: "တက", name: "ညိုမင်း", edu: "ဖစ်တာ(ဒု)", dob: "1988-08-12", join: "2011-06-14", rankDate: "2026-04-23", arrive: "2026-07-12", gender: "စုံ", height: "၅'၂''", blood: "အေ", nrc: "၁၂/လကန(နိုင်)၂၂၉၆၈၇", address: "" },
    { id: "တ-၁၆ဝ၅၃၂", rank: "ဒုတက", name: "အောင်မျိုး", edu: "ယန္တရားမောင်း(ပ)", dob: "1981-02-14", join: "2000-04-03", rankDate: "2026-03-27", arrive: "2000-11-29", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၂၁၃၄၉၄", rank: "ဒုတက", name: "ချမ်းငြိမ်းဖြိုး", edu: "ယန္တရားမောင်း(ပ)", dob: "1980-11-24", join: "2001-08-06", rankDate: "2025-07-21", arrive: "2018-07-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၄၄၀၆၄", rank: "ဒုတက", name: "နိုင်လင်းဦး", edu: "ပန်းရန်(ဒု)", dob: "1987-06-05", join: "2006-07-14", rankDate: "2022-08-24", arrive: "2023-12-29", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၆၉၈၂၀", rank: "ဒုတက", name: "သန်းထွေး", edu: "ပန်းရန်(တ)", dob: "1983-05-10", join: "2007-09-04", rankDate: "2022-08-24", arrive: "2023-01-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၇၂၀၄၅", rank: "ဒုတက", name: "အောင်ဟိန်းသူ", edu: "စမအ(အထွေထွေ)", dob: "1989-06-05", join: "2007-09-12", rankDate: "2023-09-05", arrive: "2023-11-23", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၉၆၀၈၃", rank: "ဒုတက", name: "စိုးရန်ပိုင်", edu: "အထူးယန္တရား(တ)", dob: "1990-04-16", join: "2008-07-28", rankDate: "2023-09-05", arrive: "2023-11-23", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၀၈၂၁၅", rank: "ဒုတက", name: "မြင့်ဇော်", edu: "ယန္တရားမောင်း(တ)", dob: "1988-05-04", join: "2009-01-15", rankDate: "2023-09-05", arrive: "2024-06-03", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၂၂၆၅၆", rank: "ဒုတက", name: "တင်မောင်အေး", edu: "ယာဉ်မောင်း(ပ)", dob: "1984-12-12", join: "2009-09-03", rankDate: "2026-03-27", arrive: "2014-01-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၄၃၈၆၅", rank: "ဒုတက", name: "မောင်ဌေး", edu: "အထူးယန္တရား(တ)", dob: "1995-07-11", join: "2010-10-13", rankDate: "2026-12-01", arrive: "2026-09-28", gender: "ပျို", height: "၅'၄''", blood: "", nrc: "၇/တငန(နိုင်)၂၀၄၃၄၀", address: "ကန်တော်မင်းရပ်ကွက်၊ မိတ္ထီလာမြို့၊ မန္တလေးတိုင်းဒေသကြီး။" },
    { id: "တ-၄၆၅၈၃ဝ", rank: "ဒုတက", name: "ဇော်ဇော်အောင်", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1988-10-10", join: "2012-03-26", rankDate: "2022-08-24", arrive: "2012-09-03", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၅၈၃၇", rank: "ဒုတက", name: "ဇေယျာမင်း", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1988-12-20", join: "2012-04-03", rankDate: "2023-09-05", arrive: "2012-09-03", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၇၀၇၄", rank: "ဒုတက", name: "အောင်ကျော်မိုး", edu: "အထူးယန္တရား(တ)", dob: "1987-12-31", join: "2012-05-07", rankDate: "2022-08-24", arrive: "2024-09-15", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၇၉၂၃", rank: "ဒုတက", name: "အောင်မြတ်တင်", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1993-09-25", join: "2012-05-17", rankDate: "2024-08-23", arrive: "2012-10-20", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၈၉၅၆", rank: "ဒုတက", name: "မြင့်ဇွဲ", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1987-06-25", join: "2012-06-13", rankDate: "2023-09-05", arrive: "2012-11-23", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇ဝ၉ဝ၂", rank: "ဒုတက", name: "ချစ်ကိုကို", edu: "ယန္တရားမောင်း(တ)", dob: "1991-12-27", join: "2012-08-23", rankDate: "2024-08-23", arrive: "2013-01-22", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇၃၁၃၁", rank: "ဒုတက", name: "ပြေချစ်", edu: "အင်ဂျင်မောင်း(တ)", dob: "1991-10-10", join: "2012-11-12", rankDate: "2026-10-07", arrive: "2013-04-11", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၇၃၉၀၇", rank: "ဒုတက", name: "အောင်ပြည့်စုံ", edu: "လက်သမား(တ)", dob: "2001-06-15", join: "2021-10-04", rankDate: "2024-07-06", arrive: "2025-05-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၃၈၄၉၆၅", rank: "တသ", name: "ဇော်ဇော်လွင်", edu: "အထူးယန္တရား(ဒု)", dob: "1983-12-08", join: "2008-01-29", rankDate: "2008-06-13", arrive: "2019-12-05", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၄၁၈၂၈", rank: "တသ", name: "ပြည့်ဖြိုးဝေ", edu: "ယန္တရားမောင်း(တ)", dob: "1988-01-29", join: "2010-08-30", rankDate: "2011-01-07", arrive: "2015-02-16", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၄၃၉၉၅", rank: "တသ", name: "မောင်ဦး", edu: "အင်ဂျင်မောင်း(အတွင်းလောင်)(တ)", dob: "1985-11-16", join: "2010-10-29", rankDate: "2011-03-04", arrive: "2021-06-25", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၄၅၉၃", rank: "တသ", name: "ဉာဏ်လင်းမောင်", edu: "အင်ဂျင်မောင်း(ဒု)", dob: "1987-07-29", join: "2012-02-28", rankDate: "2012-08-03", arrive: "2012-08-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၅၈၃၃", rank: "တသ", name: "တင်ကိုကို", edu: "ယာဉ်မောင်း(တ)", dob: "1988-02-06", join: "2012-04-02", rankDate: "2012-08-31", arrive: "2012-09-03", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၇၉၁၈", rank: "တသ", name: "ဇော်မြင့်သင်း", edu: "အင်ဂျင်ပြင်(တ)", dob: "1990-03-06", join: "2012-05-14", rankDate: "2012-10-19", arrive: "2012-10-20", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၆၇၉၂၀", rank: "တသ", name: "ဟိန်းမင်းသူ", edu: "အထူးယန္တရား(တ)", dob: "1992-06-30", join: "2012-05-15", rankDate: "2012-10-19", arrive: "2012-10-20", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇၄၁၇၈", rank: "တသ", name: "စွမ်းထက်အောင်", edu: "လက်သမား(တ)", dob: "1988-10-02", join: "2012-12-26", rankDate: "2013-05-23", arrive: "2013-05-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇၄၂၃၁", rank: "တသ", name: "သိန်းဇော်ဦး", edu: "ယာဉ်မောင်း(ဒု)", dob: "1989-11-06", join: "2012-12-06", rankDate: "2013-05-23", arrive: "2013-05-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇၄၂၄၆", rank: "တသ", name: "ဝင်းဌေး", edu: "လက်သမား(တ)", dob: "1988-02-07", join: "2012-12-24", rankDate: "2013-05-23", arrive: "2013-05-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၇၆ဝ၂၄", rank: "တသ", name: "အောင်ဆန်းဦး", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1988-12-04", join: "2013-01-07", rankDate: "2013-06-14", arrive: "2013-06-14", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၈၀၇၁၈", rank: "တသ", name: "နေသွေးဦး", edu: "လက်သမား(တ)", dob: "1989-05-06", join: "2013-05-14", rankDate: "2013-10-18", arrive: "2022-03-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၈၁၉၄၈", rank: "တသ", name: "မောင်မောင်မြင့်", edu: "ယာဉ်မောင်း(ပ)", dob: "1988-08-20", join: "2013-06-27", rankDate: "2013-11-15", arrive: "2013-11-16", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၈၆၈၆၆", rank: "တသ", name: "မျိုးမင်းထက်", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1991-01-26", join: "2013-11-12", rankDate: "2014-04-11", arrive: "2014-04-12", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၈၆၈၇၂", rank: "တသ", name: "ထွန်းအောင်ကျော်", edu: "မြေတိုင်း(တ)", dob: "1989-06-25", join: "2013-11-28", rankDate: "2014-04-11", arrive: "2014-04-12", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၉၁၁၆၈", rank: "တသ", name: "စောကလယ်ဒိုမူး", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1991-01-21", join: "2014-02-10", rankDate: "2014-07-25", arrive: "2014-07-29", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၉၁၁၇၄", rank: "တသ", name: "ကျော်သက်", edu: "လက်သမား(တ)", dob: "1995-02-10", join: "2014-02-17", rankDate: "2014-07-25", arrive: "2014-07-29", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၉၁၃၁၅", rank: "တသ", name: "ကျော်စိုးခိုင်", edu: "ယာဉ်မောင်း(ပ)", dob: "1994-08-02", join: "2014-02-24", rankDate: "2014-07-25", arrive: "2014-07-29", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၉၂၄၃၈", rank: "တသ", name: "ဝင်းသန်း", edu: "အင်ဂျင်မောင်း(တ)", dob: "1989-07-06", join: "2014-03-06", rankDate: "2014-08-22", arrive: "2014-08-22", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၄၉၃၃၂၉", rank: "တသ", name: "သိန်းမိုးအောင်", edu: "လက်သမား(တ)", dob: "1989-07-02", join: "2014-04-24", rankDate: "2014-09-19", arrive: "2014-09-19", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၀၈၅၁၇", rank: "တသ", name: "ကျော်ဇောဦ်း", edu: "စမအ(အထွေထွေ)", dob: "1996-06-05", join: "2015-08-12", rankDate: "", arrive: "2026-12-01", gender: "အို", height: "၅'၆''", blood: "အေ", nrc: "၁၂/လသယ(နိုင်)၀၆၅၁၈၅", address: "ဒေါ်ဒေစီစိမ်း(ဇနီး)၊ ၂၀-၉-၁၉၈၉၊ ၇/ရတန(နိုင်)၁၂၆၄၁၄၊ မ/၂၂၄(ခ)၊ တေးဥယျာဉ်(၄)လမ်း၊ အမှတ်(၇)ရပ်ကွက်၊ လှိုင်သာယာမြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "တ-၅၁ဝ၆၉၅", rank: "တသ", name: "မျိုးစည်သူအောင်", edu: "ယာဉ်မောင်း(ပ)", dob: "1996-08-08", join: "2015-10-22", rankDate: "2016-03-25", arrive: "2016-03-25", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၁၁ဝ၇၃", rank: "တသ", name: "ထွန်းအေး", edu: "စမအ(အထွေထွေ)", dob: "1997-10-10", join: "2015-11-30", rankDate: "2016-04-29", arrive: "2016-05-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၂ဝ၈၈၆", rank: "တသ", name: "ကျော်မင်းသိန်း", edu: "ပန်းရန်(တ)", dob: "1992-05-05", join: "2016-07-21", rankDate: "2016-12-16", arrive: "2016-02-16", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၃၈၂၆၇", rank: "တသ", name: "သက်ပိုင်စိုး", edu: "လျှပ်စစ်ပြင်(တ)", dob: "1997-05-17", join: "2017-10-31", rankDate: "2018-04-27", arrive: "2023-12-11", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၄၇၆၄၄", rank: "တသ", name: "မိုးဇော်", edu: "စမအ(အထွေထွေ)", dob: "1998-07-12", join: "2018-05-31", rankDate: "2018-11-23", arrive: "2018-11-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၄၇၆၄၅", rank: "တသ", name: "ဇော်မျိုးနိုင်", edu: "ယာဉ်မောင်း(ဒု)", dob: "1998-06-26", join: "2018-05-31", rankDate: "2018-11-23", arrive: "2018-11-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၄၉၅၅၉", rank: "တသ", name: "ဝင်းမိုးကျော်", edu: "မြေတိုင်း(တ)", dob: "1999-05-22", join: "2018-08-17", rankDate: "2019-02-22", arrive: "2019-02-24", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၁၂၉၀", rank: "တသ", name: "အောင်ကျော်တင့်", edu: "ယန္တရားမောင်း(တ)", dob: "1994-02-17", join: "2018-11-05", rankDate: "2019-04-26", arrive: "2019-04-26", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၂၄၂၆", rank: "တသ", name: "ဇင်မင်းသူ", edu: "စမအ(အထွေထွေ)", dob: "1999-07-14", join: "2018-12-03", rankDate: "2019-05-24", arrive: "2019-05-26", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၃၆၀၄", rank: "တသ", name: "ခိုင်နှေးဆန်", edu: "စမအ(အထွေထွေ)", dob: "1994-09-05", join: "2019-01-07", rankDate: "2019-06-26", arrive: "2019-06-29", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၅၆၃၆၈", rank: "တသ", name: "စိုးထွန်းနိုင်", edu: "စမအ(အထွေထွေ)", dob: "1998-06-01", join: "2019-04-01", rankDate: "2019-09-20", arrive: "2019-09-23", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၆၃၀၀၉", rank: "တသ", name: "ကျော်ဝင်းထွဋ်", edu: "စမအ(အထွေထွေ)", dob: "1999-02-22", join: "2019-12-02", rankDate: "2020-05-22", arrive: "2020-05-24", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၇၀၅၈၂", rank: "တသ", name: "ဥက္ကာမင်း", edu: "စမအ(အထွေထွေ)", dob: "2000-06-26", join: "2020-12-28", rankDate: "2021-06-03", arrive: "2021-06-16", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },

    // အမှတ် ၁၇၆ - ၂၄၇ (မင်း ပေးထားတဲ့ Data မှ)
    { id: "တ-၅၇၃၈၂၄", rank: "တသ", name: "မင်းကျော်ဦး", edu: "စမအ(အထွေထွေ)", dob: "2001-05-21", join: "2021-10-04", rankDate: "2022-03-25", arrive: "2022-04-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၇၇၆၄၇", rank: "တသ", name: "ဆန်းမျိုးလင်း", edu: "စမအ(အထွေထွေ)", dob: "2003-01-02", join: "2022-09-12", rankDate: "2023-02-24", arrive: "2023-03-01", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၇၈၁၃၈", rank: "တသ", name: "မျိုးသီဟ", edu: "စမအ(အထွေထွေ)", dob: "2002-10-09", join: "2022-10-11", rankDate: "2023-03-31", arrive: "2023-04-04", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၁၀၃၉", rank: "တသ", name: "ခန့်ထက်ဝေ", edu: "စမအ(အထွေထွေ)", dob: "2003-08-28", join: "2023-05-08", rankDate: "2023-10-20", arrive: "2023-11-06", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၂၄၈၉", rank: "တသ", name: "စွမ်းထက်အောင်", edu: "စမအ(အထွေထွေ)", dob: "1998-09-29", join: "2023-08-07", rankDate: "2024-01-26", arrive: "2024-02-14", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၆၂၀၂", rank: "တသ", name: "မျိုးကျော်ကျော်", edu: "စမအ(အထွေထွေ)", dob: "1989-10-29", join: "2024-02-13", rankDate: "2024-06-21", arrive: "2024-07-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၆၃၈၈", rank: "တသ", name: "သန့်ဇင်", edu: "စမအ(အထွေထွေ)", dob: "2000-05-12", join: "2024-03-11", rankDate: "2024-07-26", arrive: "2024-07-28", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၉၇၈၈", rank: "တသ", name: "အောင်ကျော်ဖြိုး", edu: "စမအ(အထွေထွေ)", dob: "2004-12-01", join: "2024-07-08", rankDate: "2024-11-22", arrive: "2024-11-23", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၈၉၇၈၉", rank: "တသ", name: "ရဲနိုင်ဦး", edu: "စမအ(အထွေထွေ)", dob: "2005-04-12", join: "2024-07-08", rankDate: "2024-11-22", arrive: "2024-11-23", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၃၁၅၈", rank: "တသ", name: "ချစ်မင်းသူ", edu: "စမအ(အထွေထွေ)", dob: "2005-01-10", join: "2024-11-11", rankDate: "2025-04-04", arrive: "2025-04-09", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၃၁၆၉", rank: "တသ", name: "နေရှိုင်း", edu: "စမအ(အထွေထွေ)", dob: "1995-05-02", join: "2024-11-11", rankDate: "2025-04-04", arrive: "2025-04-09", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၃၅၆၇", rank: "တသ", name: "သက်ပိုင်လွင်", edu: "စမအ(အထွေထွေ)", dob: "2006-06-05", join: "2024-12-09", rankDate: "2025-05-05", arrive: "2025-05-06", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၄၃၄၉", rank: "တသ", name: "ဟိန်းထက်အောင်", edu: "စမအ(အထွေထွေ)", dob: "1991-04-22", join: "2025-01-06", rankDate: "2025-06-06", arrive: "2025-06-19", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၄၃၅၅", rank: "တသ", name: "တင်ကိုကျော်", edu: "စမအ(အထွေထွေ)", dob: "1992-06-06", join: "2025-01-06", rankDate: "2025-06-06", arrive: "2025-06-19", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၄၃၅၇", rank: "တသ", name: "သိန်းကျော်", edu: "စမအ(အထွေထွေ)", dob: "1990-03-10", join: "2025-01-06", rankDate: "2025-06-06", arrive: "2025-06-19", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၀၅၃", rank: "တသ", name: "ကျော်မျိုးသူ", edu: "စမအ(အထွေထွေ)", dob: "1998-10-25", join: "2025-02-10", rankDate: "2025-06-27", arrive: "2025-07-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၀၅၄", rank: "တသ", name: "အေးမင်းသူ", edu: "စမအ(အထွေထွေ)", dob: "2004-11-07", join: "2025-02-10", rankDate: "2025-06-27", arrive: "2025-07-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၀၅၅", rank: "တသ", name: "ဟန်ဇော်အောင်", edu: "စမအ(အထွေထွေ)", dob: "1993-07-02", join: "2025-02-10", rankDate: "2025-06-27", arrive: "2025-07-17", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၁၉၁", rank: "တသ", name: "ကျော်ဝင်းထွဋ်", edu: "စမအ(အထွေထွေ)", dob: "2003-05-10", join: "2025-02-10", rankDate: "2025-07-04", arrive: "2025-07-26", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၁၉၂", rank: "တသ", name: "အောင်ဇင်ထွန်း", edu: "သင့်ရာ", dob: "2006-02-07", join: "2025-02-10", rankDate: "2025-07-04", arrive: "2025-07-26", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၅၁၄", rank: "တသ", name: "ချစ်မင်းကို", edu: "စမအ(အထွေထွေ)", dob: "2006-04-10", join: "2025-03-10", rankDate: "2025-08-01", arrive: "2025-08-10", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၇၈၅", rank: "တသ", name: "ဖြိုးကျော်ဦး", edu: "စမအ(အထွေထွေ)", dob: "1993-07-30", join: "2025-03-10", rankDate: "2025-08-01", arrive: "2025-08-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၈၆၆", rank: "တသ", name: "ရဲမင်းစိုး", edu: "စမအ(အထွေထွေ)", dob: "1990-10-15", join: "2025-03-10", rankDate: "2025-08-01", arrive: "2025-08-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၅၈၆၈", rank: "တသ", name: "ဝင်းဌေး", edu: "စမအ(အထွေထွေ)", dob: "1995-11-08", join: "2025-03-10", rankDate: "2025-08-01", arrive: "2025-08-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၅၇၄", rank: "တသ", name: "စောခန့်မင်းကို", edu: "စမအ(အထွေထွေ)", dob: "1998-03-24", join: "2025-04-07", rankDate: "2025-09-12", arrive: "2025-09-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၅၈၃", rank: "တသ", name: "ဟိန်းသူမိုး", edu: "စမအ(အထွေထွေ)", dob: "1992-02-16", join: "2025-04-07", rankDate: "2025-09-12", arrive: "2025-09-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၆၆၉", rank: "တသ", name: "စောကျော်ကျော်", edu: "စမအ(အထွေထွေ)", dob: "1990-11-30", join: "2025-04-07", rankDate: "2025-09-12", arrive: "2025-09-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၆၇၀", rank: "တသ", name: "ပြည့်ဖြိုးဇော်", edu: "စမအ(အထွေထွေ)", dob: "1990-06-18", join: "2025-04-07", rankDate: "2025-09-12", arrive: "2025-09-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၆၈၁", rank: "တသ", name: "ရဲလွင်ဦး", edu: "စမအ(အထွေထွေ)", dob: "1990-05-09", join: "2025-04-07", rankDate: "2025-09-12", arrive: "2025-09-18", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၇၆၄", rank: "တသ", name: "အောင်စိုးလှိုင်", edu: "စမအ(အထွေထွေ)", dob: "1990-07-11", join: "2025-05-12", rankDate: "2025-10-10", arrive: "2025-10-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၇၈၁", rank: "တသ", name: "နိုင်ဝေထွန်း", edu: "စမအ(အထွေထွေ)", dob: "2002-10-19", join: "2025-05-12", rankDate: "2025-10-10", arrive: "2025-10-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၈၁၂", rank: "တသ", name: "အောင်မင်းခန့်", edu: "စမအ(အထွေထွေ)", dob: "2005-07-01", join: "2025-05-12", rankDate: "2025-10-10", arrive: "2025-10-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၈၁၆", rank: "တသ", name: "ဇေယျာဖြိုး", edu: "စမအ(အထွေထွေ)", dob: "1995-06-19", join: "2025-05-12", rankDate: "2025-10-10", arrive: "2025-10-12", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၆၉၃၉", rank: "တသ", name: "ကျော်ဇင်ထွန်း", edu: "စမအ(အထွေထွေ)", dob: "1992-10-26", join: "2025-05-12", rankDate: "2025-10-10", arrive: "2025-10-15", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၇၅၅၅", rank: "တသ", name: "ဘိုဘိုနိုင်", edu: "သင့်ရာ", dob: "1990-12-06", join: "2025-06-09", rankDate: "2025-11-13", arrive: "2025-11-15", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၇၆၇၁", rank: "တသ", name: "ဖြိုးအေး", edu: "သင့်ရာ", dob: "1993-04-08", join: "2025-06-09", rankDate: "2025-11-13", arrive: "2025-11-15", gender: "မ", height: "", blood: "ဘီ", nrc: "", address: "" },
    { id: "တ-၅၉၈၉၂၁", rank: "တသ", name: "ငြိမ်းဆန်း", edu: "သင့်ရာ", dob: "2005-05-25", join: "2025-07-07", rankDate: "2025-12-29", arrive: "2026-01-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၈၉၈၀", rank: "တသ", name: "သန့်ဘုန်းနိုင်", edu: "သင့်ရာ", dob: "2004-11-24", join: "2025-07-07", rankDate: "2025-12-29", arrive: "2026-01-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၈၉၈၁", rank: "တသ", name: "ရန်ပိုင်စိုး", edu: "သင့်ရာ", dob: "2001-02-14", join: "2025-07-07", rankDate: "2025-12-29", arrive: "2026-01-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၈၉၈၂", rank: "တသ", name: "ခင်မောင်ဝင်း", edu: "သင့်ရာ", dob: "1993-05-27", join: "2025-07-07", rankDate: "2025-12-29", arrive: "2026-01-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၈၉၈၄", rank: "တသ", name: "ဇော်မျိုးနိုင်", edu: "သင့်ရာ", dob: "2004-05-26", join: "2025-07-07", rankDate: "2025-12-29", arrive: "2026-01-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၅၉၉၀၃၉", rank: "တသ", name: "သော်ဇင်စိုး", edu: "သင့်ရာ", dob: "2006-08-11", join: "2025-08-11", rankDate: "2026-01-23", arrive: "2026-02-06", gender: "စုံ", height: "", blood: "ဘီ", nrc: "", address: "" },
    { id: "တ-၅၉၉၀၄၀", rank: "တသ", name: "ကျင်အောင်", edu: "သင့်ရာ", dob: "1991-02-04", join: "2025-08-11", rankDate: "2026-01-23", arrive: "2026-02-06", gender: "စုံ", height: "", blood: "ဘီ", nrc: "", address: "" },
    { id: "တ-၆၀၀၀၉၄", rank: "တသ", name: "မျိုးမင်းနိုင်", edu: "သင့်ရာ", dob: "2002-05-30", join: "2025-09-08", rankDate: "2026-02-06", arrive: "2026-02-10", gender: "စုံ", height: "", blood: "ဘီ", nrc: "", address: "" },
    { id: "တ-၆၀၁၆၈၈", rank: "တသ", name: "အောင်ဇေမျိုး", edu: "သင့်ရာ", dob: "2005-11-18", join: "2025-10-24", rankDate: "2026-04-06", arrive: "2026-04-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၁၆၈၉", rank: "တသ", name: "ဖြိုးမင်းဝေ", edu: "သင့်ရာ", dob: "1991-02-22", join: "2025-10-24", rankDate: "2026-04-06", arrive: "2026-04-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၁၉၃၃", rank: "တသ", name: "ကျော်ဆန်းလင်း", edu: "သင့်ရာ", dob: "2000-06-15", join: "2025-11-10", rankDate: "2026-03-26", arrive: "2026-04-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၁၉၃၄", rank: "တသ", name: "ရင်ကို", edu: "သင့်ရာ", dob: "2000-07-28", join: "2025-11-10", rankDate: "2026-03-26", arrive: "2026-04-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၁၉၃၅", rank: "တသ", name: "ကျော်လှိုင်", edu: "သင့်ရာ", dob: "1999-04-08", join: "2025-11-10", rankDate: "2026-03-26", arrive: "2026-04-09", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၃၁၄၆", rank: "တသ", name: "စောစံလင်း", edu: "သင့်ရာ", dob: "", join: "2025-12-08", rankDate: "2026-04-29", arrive: "2026-05-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၃၁၄၇", rank: "တသ", name: "ကိုဖြိုး", edu: "သင့်ရာ", dob: "1998-04-05", join: "2025-12-08", rankDate: "2026-04-29", arrive: "2026-05-07", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၆၀၃၂၇၇", rank: "တသ", name: "လင်းထွန်းခန့်", edu: "သင့်ရာ", dob: "2004-06-30", join: "2026-01-05", rankDate: "2026-05-29", arrive: "2026-05-31", gender: "စုံ", height: "၅'၆''", blood: "အေ", nrc: "၁၂/အစန(နိင်)၂၇၇၀၂၁", address: "မ/၁၇၀၊ အိမ် ၆ လမ်း၊ အရှေ့ဈေးကုန်းရပ်ကွက်၊ အင်းစိန်မြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၃၂၇၈", rank: "တသ", name: "ဝေယံဖြိုး", edu: "သင့်ရာ", dob: "2007-10-02", join: "2026-01-05", rankDate: "2026-05-29", arrive: "2026-05-31", gender: "စုံ", height: "၅'၅''", blood: "အို", nrc: "၁၂/အစန(နိင်)၂၉၈၇၉၂", address: "သုံးဆယ်မြို့၊ စည်ပင်အုပ်စု၊ သခွပ်ကုန်းကျေးရွာ၊ ပဲခူးတိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၄၈၉၃", rank: "တသ", name: "ခင်မောင်ထွန်း", edu: "သင့်ရာ", dob: "1999-09-14", join: "2026-02-09", rankDate: "2026-07-03", arrive: "2026-07-06", gender: "စုံ", height: "၅'၅''", blood: "", nrc: "၁၄/ဓနဖ(နိုင်)၂၃၄၃၆၈", address: "" },
    { id: "တ-၆၀၆၃၉၃", rank: "တသ", name: "ဖြိုးမင်းထက်", edu: "သင့်ရာ", dob: "1995-03-03", join: "2026-06-04", rankDate: "2026-08-28", arrive: "2026-09-02", gender: "စုံ", height: "၅'၉''", blood: "အို", nrc: "၁၂/လသယ(နိုင်)၀၇၄၇၇၀", address: "ရခိုင်ရိုးကြီးကျေးရွာ၊ ထန်းတပင်မြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၇၃၈၈", rank: "တသ", name: "ကိုကိုမင်း", edu: "သင့်ရာ", dob: "1991-05-18", join: "2026-05-04", rankDate: "2026-09-19", arrive: "2026-09-26", gender: "အို", height: "၅'၅''", blood: "", nrc: "၁၁/အမန(နိုင်)၀၅၂၃၃၆", address: "ကန်တော်ကြီးရပ်ကွက်၊ စစ်တွေမြို့၊ ရခိုင်ပြည်နယ်။" },
    { id: "တ-၆၀၇၃၈၉", rank: "တသ", name: "မောင်မောင်ထွန်း", edu: "သင့်ရာ", dob: "1997-05-17", join: "2026-05-04", rankDate: "2026-09-19", arrive: "2026-09-26", gender: "အို", height: "၅'၄''", blood: "ဘီ", nrc: "၁၄/ဒဒရ(နိုင်)၂၂၉၃၀၆", address: "သဲကုန်းကျေးရွာ၊ ဘိုးတုတ်အုပ်စု၊ ဒေးဒရဲမြို့နယ်၊ ဧရာဝတီတိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၇၄၃၁", rank: "တသ", name: "ဟိန်းကျော်အောင်", edu: "သင့်ရာ", dob: "2002-04-12", join: "2026-05-04", rankDate: "2026-09-19", arrive: "2026-09-26", gender: "ပျို", height: "၅'၆''", blood: "အေ", nrc: "၁၃/လရန(နိုင်)၂၄၇၇၅၂", address: "ခိုင်ရွှေဝါလမ်း၊ ပေါက်ကုန်းရပ်ကွက်(အပိုင်း-၇)၊ မင်္ဂလာဒုံမြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၇၄၄၀", rank: "တသ", name: "မျိုးမြတ်ဇော်", edu: "သင့်ရာ", dob: "2000-11-15", join: "2026-05-04", rankDate: "2026-09-19", arrive: "2026-09-26", gender: "ပျို", height: "၅'၆''", blood: "အို", nrc: "၁၀/ကတန(နိုင်)၁၈၂၈၃၂", address: "ဇီကုန်းကျေးရွာ/အုပ်စု၊ ချောင်းဆုံမြို့နယ်၊ မွန်ပြည်နယ်။" },
    { id: "တ-၆၀၇၄၄၁", rank: "တသ", name: "မြတ်မင်းကြွယ်", edu: "သင့်ရာ", dob: "2006-02-23", join: "2026-05-04", rankDate: "2026-09-19", arrive: "2026-09-26", gender: "ပျို", height: "၅'၇''", blood: "ဘီ", nrc: "၁၄/ဟသတ(နိုင်)၃၆၆၂၄၄", address: "ရွာသစ်ကျေးရွာ၊ လယ်ကြီးကွင်းကျေးရွာအုပ်စု၊ ဟင်္သာတမြို့နယ်၊ ဧရာဝတီတိုင်းဒေသကြီး။" },
    { id: "တ-၆၀၇၈၃၄", rank: "တသ", name: "သန့်ဇင်", edu: "သင့်ရာ", dob: "1992-05-08", join: "2026-08-06", rankDate: "2026-11-20", arrive: "2026-11-23", gender: "အို", height: "", blood: "", nrc: "", address: "သီတာအေးတိုးချဲ့(၄)လမ်း၊ အောင်မင်္ဂလာရပ်ကွက်၊ လှည်းကူးမြို့နယ်၊ ရန်ကုန်တိုင်းဒေသကြီး။" },
    { id: "ပစ-၁၄၂၇၈၂", rank: "တက", name: "ဟိန်းထက်အောင်", edu: "စမအ(အထွေထွေ)", dob: "1991-08-23", join: "2025-01-20", rankDate: "2026-06-23", arrive: "2025-04-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၃၂၈၅၀", rank: "ဒုတက", name: "ဇွဲထက်နိုင်", edu: "စမအ(အထွေထွေ)", dob: "1992-05-26", join: "2024-11-26", rankDate: "2026-03-03", arrive: "2025-01-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၃၂၈၆၀", rank: "ဒုတက", name: "မျိုးဆက်ပိုင်", edu: "စမအ(အထွေထွေ)", dob: "1994-03-20", join: "2024-11-26", rankDate: "2026-03-03", arrive: "2025-01-02", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၄၂၇၈၈", rank: "ဒုတက", name: "အောင်ကိုငြိမ်း", edu: "စမအ(အထွေထွေ)", dob: "1992-08-06", join: "2025-01-20", rankDate: "2026-06-23", arrive: "2025-04-05", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၆၀၇၂၁", rank: "ဒုတက", name: "ဂင့်လျန်ခွာလ်", edu: "စမအ(အထွေထွေ)", dob: "1998-01-31", join: "2025-05-19", rankDate: "2026-08-26", arrive: "2025-08-10", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၇၉၀၆၈", rank: "ဒုတက", name: "ဇာနည်ထွန်း", edu: "သင့်ရာ", dob: "1995-04-12", join: "2025-09-15", rankDate: "2026-06-23", arrive: "2025-12-31", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၁၇၉၂၂၃", rank: "ဒုတက", name: "အောင်နိုင်ထွန်း", edu: "သင့်ရာ", dob: "1995-03-12", join: "2025-09-15", rankDate: "2025-12-29", arrive: "2025-12-31", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၂၀၁၂၂၅", rank: "ဒုတက", name: "သက်ထွန်း", edu: "သင့်ရာ", dob: "1992-07-24", join: "2026-01-19", rankDate: "2026-04-06", arrive: "2026-04-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၂၃၂၉၄၄", rank: "ဒုတက", name: "စိုးမိုးသူ", edu: "သင့်ရာ", dob: "1993-06-29", join: "2026-09-07", rankDate: "", arrive: "2026-11-29", gender: "စုံ", height: "၅'၄''", blood: "အို", nrc: "၉/ဇသယ(နိုင်)၀၀၀၆၈၃", address: "လွဲကြီးကျေးရွာ၊ ပင်လောင်းမြို့နယ်၊ ရှမ်းပြည်နယ်(တောင်ပိုင်း)။" },
    { id: "ပစ-၂၀၁၂၇၈", rank: "တသ", name: "စည်သူနိုင်", edu: "သင့်ရာ", dob: "2002-11-29", join: "2026-01-19", rankDate: "2026-04-06", arrive: "2026-04-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "ပစ-၂၃၂၉၃၉", rank: "တသ", name: "စွမ်းထက်အောင်", edu: "သင့်ရာ", dob: "1993-04-20", join: "2026-09-07", rankDate: "", arrive: "2026-11-29", gender: "စုံ", height: "၅'၉''", blood: "ဘီ", nrc: "၉/ပဉလ(နိုင်)၀၃၃၇၀၇", address: "ရပ်ကွက်ကြီး(၇)၊ ပြင်ဦးလွင်မြို့၊ မန္တလေးတိုင်းဒေသကြီး။" }
];

let personnel = JSON.parse(localStorage.getItem("aeb5_personnel") || JSON.stringify(defaultPersonnel));
let editIndex = -1;

// ===== Date Calculations =====
function calcYears(dateStr) {
    if (!dateStr) return "-";
    const dob = new Date(dateStr);
    if (isNaN(dob)) return "-";
    const today = new Date();
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    if (months < 0 || (months === 0 && today.getDate() < dob.getDate())) {
        years--;
        months += 12;
    }
    return `${years} နှစ် ${months} လ`;
}

function calcAge(dateStr) { return calcYears(dateStr); }
function calcService(dateStr) { return calcYears(dateStr); }

function addDays(dateStr, days) {
    if (!dateStr) return "-";
    const d = new Date(dateStr);
    if (isNaN(d)) return "-";
    d.setDate(d.getDate() + days);
    return d.toISOString().split("T")[0];
}

// ===== Render Table =====
function renderTable(data = personnel) {
    tableBody.innerHTML = "";
    if (data.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="22" style="padding:20px; color:#64748b;">အချက်အလက် မရှိသေးပါ။ "အသစ်ထည့်" ကို နှိပ်ပါ။</td></tr>`;
        return;
    }

    data.forEach((p, idx) => {
        const originalIndex = personnel.indexOf(p);
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${idx + 1}</td>
            <td>${p.id || "-"}</td>
            <td>${p.rank || "-"}</td>
            <td>${p.name || "-"}</td>
            <td>${p.edu || "-"}</td>
            <td>${p.dob || "-"}</td>
            <td>${calcAge(p.dob)}</td>
            <td>${p.join || "-"}</td>
            <td>${calcService(p.join)}</td>
            <td>${p.rankDate || "-"}</td>
            <td>${calcService(p.rankDate)}</td>
            <td>${addDays(p.rankDate, 730)}</td>
            <td>${addDays(p.rankDate, 1461)}</td>
            <td>${addDays(p.rankDate, 2191)}</td>
            <td>${addDays(p.rankDate, 2922)}</td>
            <td>${addDays(p.rankDate, 3652)}</td>
            <td>${p.gender || "-"}</td>
            <td>${p.height || "-"}</td>
            <td>${p.blood || "-"}</td>
            <td>${p.nrc || "-"}</td>
            <td>${p.address || "-"}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editPerson(${originalIndex})">✏️</button>
                <button class="action-btn" onclick="deletePerson(${originalIndex})">🗑️</button>
            </td>
        `;
        tableBody.appendChild(tr);
    });

    updateStats();
}

// ===== Statistics (Officers = 25) =====
function updateStats() {
    const total = personnel.length;
    
    // Officer ranks (အရာရှိ ၄ မျိုး - ဒုမှူးကြီး၊ မှူး၊ ဗက၊ ဗ)
    const officerRanks = ["ဒုမှူးကြီး", "မှူး", "ဗက", "ဗ"];
    
    const officers = personnel.filter(p => {
        const rank = (p.rank || "").trim();
        return officerRanks.includes(rank);
    }).length;

    document.getElementById("totalCount").textContent = total;
    document.getElementById("officerCount").textContent = officers;
    document.getElementById("otherCount").textContent = total - officers;
}

// ===== Add / Edit =====
addBtn.addEventListener("click", () => {
    editIndex = -1;
    modalTitle.textContent = "အသစ်ထည့်";
    dataForm.reset();
    modal.classList.add("active");
});

window.editPerson = function(index) {
    editIndex = index;
    const p = personnel[index];
    modalTitle.textContent = "ပြင်ဆင်";
    document.getElementById("f_id").value = p.id || "";
    document.getElementById("f_rank").value = p.rank || "";
    document.getElementById("f_name").value = p.name || "";
    document.getElementById("f_edu").value = p.edu || "";
    document.getElementById("f_dob").value = p.dob || "";
    document.getElementById("f_join").value = p.join || "";
    document.getElementById("f_rankDate").value = p.rankDate || "";
    document.getElementById("f_arrive").value = p.arrive || "";
    document.getElementById("f_gender").value = p.gender || "စုံ";
    document.getElementById("f_height").value = p.height || "";
    document.getElementById("f_blood").value = p.blood || "";
    document.getElementById("f_nrc").value = p.nrc || "";
    document.getElementById("f_address").value = p.address || "";
    modal.classList.add("active");
};

window.deletePerson = function(index) {
    if (confirm("ဒီအချက်အလက်ကို ဖျက်မှာသေချာလား?")) {
        personnel.splice(index, 1);
        saveData();
        renderTable();
    }
};

dataForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newData = {
        id: document.getElementById("f_id").value.trim(),
        rank: document.getElementById("f_rank").value.trim(),
        name: document.getElementById("f_name").value.trim(),
        edu: document.getElementById("f_edu").value.trim(),
        dob: document.getElementById("f_dob").value,
        join: document.getElementById("f_join").value,
        rankDate: document.getElementById("f_rankDate").value,
        arrive: document.getElementById("f_arrive").value,
        gender: document.getElementById("f_gender").value,
        height: document.getElementById("f_height").value.trim(),
        blood: document.getElementById("f_blood").value.trim(),
        nrc: document.getElementById("f_nrc").value.trim(),
        address: document.getElementById("f_address").value.trim(),
    };

    if (editIndex === -1) {
        personnel.push(newData);
    } else {
        personnel[editIndex] = newData;
    }
    saveData();
    renderTable();
    modal.classList.remove("active");
});

cancelBtn.addEventListener("click", () => modal.classList.remove("active"));

// ===== Search =====
searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    const filtered = personnel.filter(p =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.id || "").toLowerCase().includes(q) ||
        (p.rank || "").toLowerCase().includes(q)
    );
    renderTable(filtered);
});

// ===== Save Data =====
function saveData() {
    localStorage.setItem("aeb5_personnel", JSON.stringify(personnel));
}

// ===== Export CSV =====
exportBtn.addEventListener("click", () => {
    if (personnel.length === 0) {
        alert("Export လုပ်ဖို့ Data မရှိသေးပါ။");
        return;
    }
    const headers = ["စဉ်","အမှတ်","အဆင့်","အမည်","ပညာရပ်","မွေးသက္ကရာဇ်","အသက်","တပ်ဝင်ရက်","လုပ်သက်","အဆင့်ရရက်","အဆင့်သက်","ပထမ","ဒုတိယ","တတိယ","စတုတ္ထ","ပဉ္စမ","စုံ/မ","အရပ်","သွေး","နိုင်ငံသားစိစစ်ရေးကတ်","နေရပ်လိပ်စာ"];
    const rows = personnel.map((p, i) => [
        i + 1, p.id, p.rank, p.name, p.edu, p.dob, calcAge(p.dob),
        p.join, calcService(p.join), p.rankDate, calcService(p.rankDate),
        addDays(p.rankDate, 730), addDays(p.rankDate, 1461), addDays(p.rankDate, 2191),
        addDays(p.rankDate, 2922), addDays(p.rankDate, 3652),
        p.gender, p.height, p.blood, p.nrc, p.address
    ]);

    let csvContent = "\uFEFF" + headers.join(",") + "\n";
    rows.forEach(row => {
        csvContent += row.map(v => `"${(v || "").toString().replace(/"/g, '""')}"`).join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `AEB-5_Strength_${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
});

// ===== Initial Render =====
renderTable();
