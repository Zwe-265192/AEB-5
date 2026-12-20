const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");
const exportBtn = document.getElementById("exportBtn");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const dataForm = document.getElementById("dataForm");
const cancelBtn = document.getElementById("cancelBtn");

// ===== Preloaded Data (97 Personnel from Excel Sheet ဂ) =====
const defaultPersonnel = [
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
    { id: "636792", rank: "အရခဗ", name: "ဟန်ဝင်း", edu: "အထူးယန္တရား(ပ)", dob: "1965-04-06", join: "1985-11-06", rankDate: "2022-04-19", arrive: "2025-01-26", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
    { id: "653884", rank: "အရခဗ", name: "မောင်ဝင်း", edu: "လက်သမား(ပ)", dob: "1966-08-03", join: "1986-09-30", rankDate: "2021-04-07", arrive: "2023-05-16", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "တ-၉၂၆၇၃", rank: "ဒုအရခဗ/စရ", name: "အောင်ကိုကို", edu: "စာရေး(ပ)", dob: "1979-06-04", join: "1997-07-25", rankDate: "2021-09-29", arrive: "2024-03-25", gender: "မ", height: "", blood: "", nrc: "", address: "" },
    { id: "၆၄၉၁ဝ၈", rank: "ဒုအရခဗ", name: "သောင်းအေး", edu: "ယန္တရားမောင်း(ပ)", dob: "1966-10-07", join: "1986-08-12", rankDate: "2026-05-11", arrive: "2013-02-08", gender: "စုံ", height: "", blood: "", nrc: "", address: "" },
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
    { id: "တ-၃၄၅၁၈၈", rank: "တက", name: "နေလင်းချစ်", edu: "ယန္တရားမောင်း(ဒု)", dob: "1986-12-20", join: "2006-08-08", rankDate: "2021-05-10", arrive: "2013-02-18", gender: "မ", height: "", blood: "", nrc: "", address: "" }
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

// ===== Statistics (Officers = 24) =====
function updateStats() {
    const total = personnel.length;
    
    // Officer ranks (အရာရှိ အဆင့်အားလုံး - ဗိုလ်/ဗ ပါဝင်)
    const officerKeywords = [
        "ဗိုလ်မှူးကြီး", "ဒုမှူးကြီး", "ဗိုလ်မှူး", 
        "ဗိုလ်ကြီး", "မှူး", "ဗိုလ်", "ဗက", "ဗ"
    ];
    
    const officers = personnel.filter(p => {
        const rank = (p.rank || "").trim();
        return officerKeywords.some(k => rank === k || rank.includes(k));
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
