
export type PastEvent = {
  title: string;
  description: string;
  date: string;
  aiHint: string;
  financials: {
    totalIncome: number;
    totalExpense: number;
    donations: number;
  };
};

export const content = {
  si: {
    site: {
      name: "සුහද මිතුරු හවුල",
      tagline: "හදවතින් ප්‍රජාවට සේවයක්",
    },
    nav: {
      home: "මුල් පිටුව",
      about: "අප ගැන",
      pastEvents: "පසුගිය වැඩසටහන්",
      contact: "සම්බන්ධ වන්න",
      donate: "පරිත්‍යාග",
    },
    home: {
      title: "සුහද මිතුරු හවුල වෙත සාදරයෙන් පිළිගනිමු !",
      description: "සමාජ සත්කාර, ආගමික හා පුණ්‍ය කටයුතු තුළින් ප්‍රජාව සවිබල ගැන්වීම.",
      readConstitution: "ව්‍යවස්ථාව කියවන්න",
      notice: {
        title: "දැන්වීමයි!",
        text: "අපගේ මීළඟ සැසිය 2025 සැප්තැම්බර් මස 07 වන ඉරිදා දින පෙ.ව 9.00 ට පැවැත්වේ. සියලුම සාමාජිකයින්ගේ පැමිණීම අනිවාර්ය වේ."
      },
      upcomingEvents: {
        title: "ඉදිරි වැඩසටහන්",
        subtitle: "අප හා එක්වන්න."
      },
      ourActivities: {
        title: "අපගේ වැඩසටහන්",
        subtitle: "අප ක්‍රියාත්මක වන ප්‍රධාන ක්ෂේත්‍ර.",
        religious: {
          title: "ආගමික කටයුතු",
          description: "පෝය දින සිල් වැඩසටහන්, කඨින පින්කම් සහ අනෙකුත් ආගමික උත්සව සඳහා දායකත්වය.",
        },
        charity: {
          title: "පුණ්‍ය කටයුතු",
          description: "ලේ දන්දීමේ කඳවුරු, ශිෂ්‍යත්ව ප්‍රදානය, සහ අවශ්‍යතා ඇති පවුල් සඳහා ආධාර.",
        },
        social: {
          title: "සමාජ සේවා",
          description: "පරිසර පිරිසිදු කිරීමේ වැඩසටහන්, ශ්‍රමදාන සහ ප්‍රජා දැනුවත් කිරීමේ වැඩසටහන්.",
        },
      },
    },
    about: {
      title: "අප ගැන",
      subtitle: "අපගේ දැක්ම, මෙහෙවර සහ සාමාජිකයින්.",
      description: "2024 දී ආරම්භ කරන ලද 'සුහද මිතුරු හවුල' යනු බලංගොඩ, පින්නවල ප්‍රදේශයේ ප්‍රජා සේවය සඳහා කැප වූ ස්වේච්ඡා සංවිධානයකි. අපගේ මූලික අරමුණ වන්නේ ආගමික, පුණ්‍ය සහ සමාජීය ක්‍රියාකාරකම් හරහා ප්‍රජාවගේ සුභසාධනය නංවාලීමයි. අපි එකමුතුකම, කරුණාව සහ සේවය යන හර පද්ධතීන් මත ක්‍රියාත්මක වෙමු.",
      officialInfo: {
        title: "නිල තොරතුරු",
        regNoLabel: "ලියාපදිචි අංකය:",
        regNo: "S/23/426",
        foundedLabel: "ආරම්භය:",
        founded: "2024",
      },
      committeeTitle: "අපගේ කමිටුව",
      viewAllMembers: "සියලුම සාමාජිකයින් බලන්න",
      team: [
        { name: "ඒ. එම්. අබේරත්න", position: "සභාපති", phone: "+94 77 123 4567", keyPosition: true },
        { name: "කේ. එම්. ආරියවංශ", position: "ලේකම්", phone: "+94 71 234 5678", keyPosition: true },
        { name: "එස්. එම්. ගුණවර්ධන", position: "භාණ්ඩාගාරික", phone: "+94 76 345 6789", keyPosition: true },
        { name: "ඩී. එම්. පුංචිබණ්ඩා", position: "කමිටු සාමාජික", phone: "+94 75 456 7890", keyPosition: false },
        { name: "ආර්. එම්. සිරිසේන", position: "කමිටු සාමාජික", phone: "+94 77 567 8901", keyPosition: false },
        { name: "කේ. ජී. ජයතිලක", position: "කමිටු සාමාජික", phone: "+94 71 678 9012", keyPosition: false },
      ]
    },
    contact: {
      title: "සම්බන්ධ වන්න",
      addressLabel: "ලිපිනය:",
      address: "හොණමුල්ල, පින්නවල, බලංගොඩ, රත්නපුර, ශ්‍රී ලංකාව.",
      telLabel: "දුරකථන:",
      tel: "+94 12 345 6789",
      whatsappLabel: "WhatsApp:",
      whatsapp: "+94 12 345 6789",
      emailLabel: "විද්‍යුත් තැපෑල:",
      email: "info@suhandamituru.lk",
    },
    events: {
        title: "පසුගිය වැඩසටහන්",
        description: "අපගේ සාර්ථක ප්‍රජා සත්කාර.",
        allPastEvents: "සියලුම පසුගිය වැඩසටහන්",
        viewDetails: "විස්තර බලන්න",
        financialDetails: "මූල්‍ය විස්තර",
        totalIncome: "මුළු ආදායම",
        totalExpense: "මුළු වියදම",
        donations: "පරිත්‍යාග",
        close: "වසන්න",
    },
    donate: {
        title: "පරිත්‍යාග කරන්න",
        bankLabel: "බැංකුව:",
        bankName: "මහජන බැංකුව",
        accNameLabel: "ගිණුමේ නම:",
        accName: "Suhanda Mituru Havula",
        accNumberLabel: "ගිණුම් අංකය:",
        accNumber: "123-4-567-8901",
        branchLabel: "ශාඛාව:",
        branch: "බලංගොඩ",
        donateNow: "පරිත්‍යාග කරන්න",
        donateMessage: "කරුණාකර අදාළ සාමාජිකයෙකු අමතා ඔබගේ පරිත්‍යාග සිදුකරන්න."
    },
    membership: {
        title: "සාමාජිකත්වය",
        description: "අප හා එක්වී ප්‍රජාවට සේවය කිරීමට ඔබත් කැමතිද?",
        requestMembership: "සාමාජිකත්වය ඉල්ලන්න",
        membershipMessage: "සාමාජිකත්වය ලබාගැනීම සඳහා අදාළ සාමාජිකයෙකු අමතන්න."
    },
    footer: {
        quickLinks: "ඉක්මන් සබැඳි",
        utility: "ප්‍රයෝජනවත්",
        members: "සාමාජිකයින්",
        accountDetails: "ගිණුම් විස්තර",
        copyright: "Suhanda Mituru Havula. සියලුම හිමිකම් ඇවිරිණි.",
        developedBy: "Developed by Gihan S Gamage🖤"
    },
    constitution: {
      title: "සංවිධාන ව්‍යවස්ථාව",
      subtitle: "අපගේ මූලධර්ම සහ නියාමන.",
      toc: "අන්තර්ගතය",
      objectives: {
        title: "අරමුණු",
        content: "මෙය සංවිධානයේ අරමුණු සඳහා වන placeholder පාඨයයි. ප්‍රජා සේවය, ආගමික සහයෝගීතාවය, සහ සමාජ සුභසාධනය වැනි කරුණු මෙහි ඇතුළත් කළ හැක."
      },
      regulations: {
        title: "රෙගුලාසි",
        content: "මෙය සංවිධානයේ රෙගුලාසි සඳහා වන placeholder පාඨයයි. සාමාජිකත්වය ලබාගැනීමේ ක්‍රියාවලිය, සාමාජික ගාස්තු, සහ කමිටු රැස්වීම් පිළිබඳ නීති මෙහි ඇතුළත් කළ හැක."
      },
      faq: {
        title: "නිතර අසන ප්‍රශ්න",
        questions: [
          {
            q: "ප්‍රශ්නය: සාමාජිකත්වය ලබාගන්නේ කෙසේද?",
            a: "පිළිතුර: කරුණාකර අපගේ කමිටු සාමාජිකයෙකු අමතන්න. ඔවුන් ඔබට අවශ්‍ය මගපෙන්වීම ලබාදෙනු ඇත."
          },
          {
            q: "ප්‍රශ්නය: පරිත්‍යාග කළ හැක්කේ මුදලින් පමණක්ද?",
            a: "පිළිතුර: නැත, වියළි සලාක, පොත්පත්, හෝ වෙනත් අත්‍යවශ්‍ය ද්‍රව්‍ය වලින්ද ඔබට දායක විය හැක. වැඩි විස්තර සඳහා අපව අමතන්න."
          }
        ]
      }
    },
    accounts: {
      title: "ගිණුම් විස්තර",
      subtitle: "අපගේ මූල්‍ය විනිවිදභාවය",
      totalIncome: "මුළු ආදායම",
      totalOutcomes: "මුළු වියදම්",
      currentBalance: "වත්මන් ශේෂය",
      incomes: "ආදායම්",
      outcomes: "වියදම්",
      date: "දිනය",
      description: "විස්තරය",
      amount: "මුදල",
      monthlyUpdateNote: "මෙම තොරතුරු යාවත්කාලීන වන්නේ මාසිකවය.",
      allTime: "සියල්ල",
      yearly: "වාර්ෂිකව",
      selectYear: "වර්ෂය තෝරන්න",
      showingAllTime: "සියලුම කාල වාර්තා පෙන්වයි.",
      chartTitle: "මාසික ආදායම් සහ වියදම්",
      noData: "මෙම කාල සීමාව සඳහා දත්ත නොමැත.",
      incomeData: [
        { date: "2024-07-15", description: "සාමාජික මුදල්", amount: "50000.00" },
        { date: "2024-07-20", description: "පරිත්‍යාග", amount: "100000.00" },
        { date: "2024-05-10", description: "පරිත්‍යාග", amount: "25000.00" },
        { date: "2023-11-01", description: "සාමාජික මුදල්", amount: "45000.00" },
        { date: "2023-08-22", description: "විශේෂ පරිත්‍යාග", amount: "75000.00" },
      ],
      outcomeData: [
        { date: "2024-07-20", description: "පිරිසිදු කිරීමේ වැඩසටහනට වියදම්", amount: "-35000.00" },
        { date: "2024-06-10", description: "සිල් වැඩසටහනට වියදම්", amount: "-50000.00" },
        { date: "2024-04-15", description: "පාසල් උපකරණ පරිත්‍යාගය", amount: "-40000.00" },
        { date: "2023-12-25", description: "වැඩිහිටි නිවාසයට පරිත්‍යාගයක්", amount: "-30000.00" },
        { date: "2023-09-05", description: "ශ්‍රමදාන වැඩසටහන", amount: "-15000.00" },
      ]
    },
    membersPage: {
      title: "අපගේ සාමාජිකයින්",
      subtitle: "අපගේ ප්‍රජාවේ ශක්තිය.",
      memberListTitle: "සාමාජික ලැයිස්තුව",
      nameHeader: "නම",
      villageHeader: "ගම",
      call: "අමතන්න",
      allMembers: [
          { name: "එම්. එන්. ඕ. පීරිස්", village: "පින්නවල" },
          { name: "පී. කිව්. ආර්. ජයසූරිය", village: "හොණමුල්ල" },
          { name: "එස්. ටී. යූ. රත්නායක", village: "බලංගොඩ" },
          { name: "වී. ඩබ්. එක්ස්. ඩයස්", village: "පින්නවල" },
          { name: "වයි. ඉසෙඩ්. ඒ. කොස්තා", village: "හොණමුල්ල" },
          { name: "බී. සී. ඩී. ගුණවර්ධන", village: "බලංගොඩ" },
      ]
    },
    eventsData: {
      upcoming: [
        { title: "වාර්ෂික ලේ දන්දීමේ වැඩසටහන", description: "සැමට ආරාධනා! ඔබගේ දායකත්වය ජීවිතයක් බේරා ගැනීමට උපකාරී වනු ඇත. ඔබගේ පැමිණීම බලාපොරොත්තු වෙමු.", date: "දිනය: 2025 සැප්තැම්බර් 15", time: "වේලාව: පෙ.ව. 9.00", venue: "ස්ථානය: පින්නවල ප්‍රජා ශාලාව" },
      ],
      past: [
        { title: "පරිසර පිරිසිදු කිරීමේ වැඩසටහන", description: "අපි ප්‍රදේශයේ ප්‍රධාන මාර්ග සහ පොදු ස්ථාන පිරිසිදු කළෙමු.", date: "2024-07-20", aiHint: "environmental cleanup", financials: { totalIncome: 10000, totalExpense: 8500, donations: 5000 } },
        { title: "සිල් සමාදන් වැඩසටහන", description: "පොසොන් පොහොය නිමිත්තෙන් ප්‍රදේශයේ විහාරස්ථානයේදී සිල් වැඩසටහනක් සංවිධානය කරන ලදී.", date: "2024-06-10", aiHint: "religious ceremony", financials: { totalIncome: 15000, totalExpense: 12000, donations: 10000 } },
        { title: "වැඩිහිටි නිවාසයට පරිත්‍යාගයක්", description: "අවශ්‍යතා ඇති වැඩිහිටියන් සඳහා වියළි සලාක සහ අත්‍යවශ්‍ය ද්‍රව්‍ය පරිත්‍යාග කරන ලදී.", date: "2024-05-01", aiHint: "charity donation", financials: { totalIncome: 25000, totalExpense: 25000, donations: 25000 } },
        { title: "පාසල් උපකරණ පරිත්‍යාගය", description: "ප්‍රදේශයේ පාසල් සිසුන් 50 දෙනෙකුට පොත් සහ උපකරණ පරිත්‍යාග කරන ලදී.", date: "2024-04-15", aiHint: "school donation", financials: { totalIncome: 30000, totalExpense: 30000, donations: 30000 } },
      ]
    }
  },
  en: {
    site: {
      name: "Suhanda Mituru Havula",
      tagline: "A service to the community from the heart",
    },
    nav: {
      home: "Home",
      about: "About Us",
      pastEvents: "Past Events",
      contact: "Contact Us",
      donate: "Donate",
    },
    home: {
      title: "Welcome to Suhanda Mituru Havula !",
      description: "Empowering the community through social, religious, and charitable activities.",
      readConstitution: "Read Constitution",
       notice: {
        title: "Notice!",
        text: "Our next session will be held on Sunday, September 7, 2025, at 9:00 AM. Attendance of all members is mandatory."
      },
      upcomingEvents: {
        title: "Upcoming Events",
        subtitle: "Join us for our next event."
      },
      ourActivities: {
        title: "Our Programs",
        subtitle: "The main areas we focus on.",
        religious: {
          title: "Religious Activities",
          description: "Contributing to Poya day programs, Kathina ceremonies, and other religious events.",
        },
        charity: {
          title: "Charity Programs",
          description: "Blood donation camps, scholarship awards, and aid for families in need.",
        },
        social: {
          title: "Social Activities",
          description: "Environmental cleanups, shramadana campaigns, and community awareness programs.",
        },
      },
    },
    about: {
      title: "About Us",
      subtitle: "Our vision, mission, and members.",
      description: "Established in 2024, 'Suhanda Mituru Havula' is a volunteer organization dedicated to community service in the Pinnawala, Balangoda area. Our primary goal is to enhance the well-being of our community through religious, charitable, and social activities. We operate on the core values of unity, compassion, and service.",
      officialInfo: {
        title: "Official Information",
        regNoLabel: "Registration No:",
        regNo: "S/23/426",
        foundedLabel: "Founded:",
        founded: "2024",
      },
      committeeTitle: "Our Committee",
      viewAllMembers: "View All Members",
      team: [
        { name: "A. M. Aberathna", position: "President", phone: "+94 77 123 4567", keyPosition: true },
        { name: "K. M. Ariyawansha", position: "Secretary", phone: "+94 71 234 5678", keyPosition: true },
        { name: "S. M. Gunawardhana", position: "Treasurer", phone: "+94 76 345 6789", keyPosition: true },
        { name: "D. M. Punchibanda", position: "Committee Member", phone: "+94 75 456 7890", keyPosition: false },
        { name: "R. M. Sirisena", position: "Committee Member", phone: "+94 77 567 8901", keyPosition: false },
        { name: "K. G. Jayathilaka", position: "Committee Member", phone: "+94 71 678 9012", keyPosition: false },
      ]
    },
    contact: {
      title: "Contact Us",
      addressLabel: "Address:",
      address: "Honamulla, Pinnawala, Balangoda, Rathnapura, Sri Lanka.",
      telLabel: "Telephone:",
      tel: "+94 12 345 6789",
      whatsappLabel: "WhatsApp:",
      whatsapp: "+94 12 345 6789",
      emailLabel: "Email:",
      email: "info@suhandamituru.lk",
    },
    events: {
        title: "Past Events",
        description: "A look back at our successful community initiatives.",
        allPastEvents: "All Past Events",
        viewDetails: "View Details",
        financialDetails: "Financial Details",
        totalIncome: "Total Income",
        totalExpense: "Total Expense",
        donations: "Donations",
        close: "Close",
    },
    donate: {
        title: "Donate",
        bankLabel: "Bank:",
        bankName: "People's Bank",
        accNameLabel: "Account Name:",
        accName: "Suhanda Mituru Havula",
        accNumberLabel: "Account No:",
        accNumber: "123-4-567-8901",
        branchLabel: "Branch:",
        branch: "Balangoda",
        donateNow: "Donate Now",
        donateMessage: "Please contact a responsible member to make your donations."
    },
    membership: {
        title: "Membership",
        description: "Would you like to join us and serve the community?",
        requestMembership: "Request Membership",
        membershipMessage: "Contact a responsible member to get membership."
    },
    footer: {
        quickLinks: "Quick Links",
        utility: "Utility",
        members: "Members",
        accountDetails: "Account Details",
        copyright: "Suhanda Mituru Havula. All Rights Reserved.",
        developedBy: "Developed by Gihan S Gamage🖤"
    },
    constitution: {
      title: "Organization Constitution",
      subtitle: "Our principles and regulations.",
      toc: "Table of Contents",
      objectives: {
        title: "Objectives",
        content: "This is placeholder text for the organization's objectives. You can include points about community service, religious harmony, and social welfare here."
      },
      regulations: {
        title: "Regulations",
        content: "This is placeholder text for the organization's regulations. You can include rules about the membership process, fees, and committee meeting procedures here."
      },
      faq: {
        title: "Frequently Asked Questions",
        questions: [
          {
            q: "Q: How do I become a member?",
            a: "A: Please contact one of our committee members. They will provide you with the necessary guidance."
          },
          {
            q: "Q: Can donations only be made in cash?",
            a: "A: No, you can also contribute with dry rations, books, or other essential items. Please contact us for more details."
          }
        ]
      }
    },
    accounts: {
      title: "Account Details",
      subtitle: "Our Financial Transparency",
      totalIncome: "Total Income",
      totalOutcomes: "Total Outcomes",
      currentBalance: "Current Balance",
      incomes: "Incomes",
      outcomes: "Outcomes",
      date: "Date",
      description: "Description",
      amount: "Amount",
      monthlyUpdateNote: "This information is updated monthly.",
      allTime: "All-Time",
      yearly: "Yearly",
      selectYear: "Select Year",
      showingAllTime: "Showing all-time records.",
      chartTitle: "Monthly Income & Outcome",
      noData: "No data available for this period.",
      incomeData: [
        { date: "2024-07-15", description: "Membership Fees", amount: "50000.00" },
        { date: "2024-07-20", description: "Donations", amount: "100000.00" },
        { date: "2024-05-10", description: "Donations", amount: "25000.00" },
        { date: "2023-11-01", description: "Membership Fees", amount: "45000.00" },
        { date: "2023-08-22", description: "Special Donation", amount: "75000.00" },
      ],
      outcomeData: [
        { date: "2024-07-20", description: "Cleanup Program Expenses", amount: "-35000.00" },
        { date: "2024-06-10", description: "Sil Program Expenses", amount: "-50000.00" },
        { date: "2024-04-15", description: "School Supplies Donation", amount: "-40000.00" },
        { date: "2023-12-25", description: "Donation to Elders' Home", amount: "-30000.00" },
        { date: "2023-09-05", description: "Shramadana Program", amount: "-15000.00" },
      ]
    },
     membersPage: {
      title: "Our Members",
      subtitle: "The strength of our community.",
      memberListTitle: "Member List",
      nameHeader: "Name",
      villageHeader: "Village",
      call: "Call",
      allMembers: [
          { name: "Mr. M.N.O. Peiris", village: "Pinnawala" },
          { name: "Ms. P.Q.R. Jayasuriya", village: "Honamulla" },
          { name: "Mr. S.T.U. Rathnayake", village: "Balangoda" },
          { name: "Mrs. V.W.X. Dias", village: "Pinnawala" },
          { name: "Mr. Y.Z.A. Costa", village: "Honamulla" },
          { name: "Ms. B.C.D. Gunawardena", village: "Balangoda" },
      ]
    },
    eventsData: {
      upcoming: [
        { title: "Annual Blood Donation Camp", description: "All are welcome! Your contribution can help save a life. We look forward to seeing you there.", date: "Date: September 15, 2025", time: "Time: 9:00 AM", venue: "Venue: Pinnawala Community Hall" },
      ],
      past: [
        { title: "Environmental Cleanup Program", description: "We cleaned the main roads and public areas of the region.", date: "2024-07-20", aiHint: "environmental cleanup", financials: { totalIncome: 10000, totalExpense: 8500, donations: 5000 } },
        { title: "Sil Program for Poson Poya", description: "A Sil program was organized at the local temple for Poson Poya day.", date: "2024-06-10", aiHint: "religious ceremony", financials: { totalIncome: 15000, totalExpense: 12000, donations: 10000 } },
        { title: "Donation to Elders' Home", description: "Dry rations and essential items were donated to support elders in need.", date: "2024-05-01", aiHint: "charity donation", financials: { totalIncome: 25000, totalExpense: 25000, donations: 25000 } },
        { title: "School Supplies Donation", description: "Books and supplies were donated to 50 students in the local school.", date: "2024-04-15", aiHint: "school donation", financials: { totalIncome: 30000, totalExpense: 30000, donations: 30000 } },
      ]
    }
  },
};
