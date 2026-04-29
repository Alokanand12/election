export const ELECTION_STEPS = [
  {
    id: 'registration',
    title: '1. Voter Registration (Panchikaran)',
    short: 'Apna naam voter list me judwana. 18+ hona zaroori hai.',
    medium: 'Voter list me register karna first step hai. Aap NVSP portal ya Booth Level Officer (BLO) ke paas jaakar form bhar sakte hain.',
    detailed: 'Election process ka pehla aur sabse important step Voter Registration hai. India me har citizen jo 18 saal ka hai, wo voter ban sakta hai. Aapko Form 6 bharna hota hai. Iske baad aapko ek Voter ID (EPIC card) milta hai. Bina voter list me naam ke aap vote nahi de sakte.',
    example: 'School monitor election ke liye pehle class teacher students ki list banati hai jo vote de sakte hain.',
    realWorld: 'India me aap "Voter Helpline App" use karke check kar sakte hain ki aapka naam list me hai ya nahi.',
    miniQuiz: {
      question: 'Voter registration ke liye kitni age honi chahiye?',
      options: ['16', '18', '21'],
      answer: '18'
    }
  },
  {
    id: 'nomination',
    title: '2. Candidate Nomination (Umeedwari)',
    short: 'Election ladne ke liye form bharna aur security deposit jama karna.',
    medium: 'Jo log election ladna chahte hain, wo Nomination Form bharte hain aur ek fixed amount (security deposit) jama karte hain.',
    detailed: 'Koi bhi qualified citizen election ladne ke liye apna naam de sakta hai. Isse "Nomination" kehte hain. Candidates ko apni property, education aur criminal record ki jankari deni hoti hai. Election Commission in forms ko check karta hai aur agar sab sahi ho toh unhe "Candidate" declare karta hai.',
    example: 'Monitor banne ke liye students ko apna naam blackboard pe likhwana padta hai.',
    realWorld: 'India me candidates ko apna "Affidavit" file karna padta hai jisme unki sari details hoti hain.',
    miniQuiz: {
      question: 'Election ladne ke liye jo form bhara jata hai use kya kehte hain?',
      options: ['Application', 'Nomination', 'Registration'],
      answer: 'Nomination'
    }
  },
  {
    id: 'campaigning',
    title: '3. Campaigning (Prachar)',
    short: 'Voters ko apne vado (promises) ke baare me batana.',
    medium: 'Candidates rallies karte hain, posters lagate hain aur logon se milkar vote mangte hain.',
    detailed: 'Campaigning wo samay hota hai jab candidates logon ko batate hain ki wo unke liye kya karenge. Ye voting se 48 hours pehle band ho jati hai. Isme speeches, rallies aur social media ka use kiya jata hai. Har party ka apna ek "Election Manifesto" (vada patra) hota hai.',
    example: 'Nominated students class me speech dete hain ki wo class ko kaise manage karenge.',
    realWorld: 'Election Commission ka "Model Code of Conduct" (Aachar Sanhita) sabhi parties ko follow karna padta hai.',
    miniQuiz: {
      question: 'Voting se kitne ghante pehle prachar (campaigning) band ho jata hai?',
      options: ['24 hours', '48 hours', '12 hours'],
      answer: '48 hours'
    }
  },
  {
    id: 'voting',
    title: '4. Voting Process (Matdan)',
    short: 'Polling booth jaakar EVM pe button dabana.',
    medium: 'Voting day par log polling booth jate hain aur EVM ya Ballot paper ke zariye apna vote dete hain.',
    detailed: 'Election ke din, voters polling station jate hain. Waha unki ungli par "Indelible Ink" (paki syahi) lagayi jati hai taaki koi dubara vote na de sake. Phir wo EVM (Electronic Voting Machine) par apne pasand ke candidate ka button dabate hain. Aap "NOTA" ka option bhi chun sakte hain agar koi pasand na ho.',
    example: 'Sabhi students ek-ek karke aate hain aur ek chit pe apne pasand ke monitor ka naam likhkar box me dalte hain.',
    realWorld: 'India me EVM ke saath ab VVPAT machine bhi hoti hai jo aapko ek slip dikhati hai ki aapne kise vote diya.',
    miniQuiz: {
      question: 'EVM ke saath lagne wali machine jo slip dikhati hai uska naam kya hai?',
      options: ['VVPAT', 'PRINTER', 'SCANNER'],
      answer: 'VVPAT'
    }
  },
  {
    id: 'counting',
    title: '5. Vote Counting (Ginti)',
    short: 'Sabhi votes ko ginna aur check karna.',
    medium: 'EVMs ko seal karke counting centers le jaya jata hai jaha machine se votes gine jate hain.',
    detailed: 'Voting khatam hone ke baad, EVMs ko kadi suraksha me Counting Center laya jata hai. Har candidate ke representative ke saamne votes gine jate hain. Ye process bahut transparent hota hai taaki koi dhokhadhadi na ho.',
    example: 'Class teacher sabke saamne box kholti hai aur chits ko ginti hai.',
    realWorld: 'Counting ke din election agents waha maujood rehte hain taaki sab kuch fair ho.',
    miniQuiz: {
      question: 'Votes ki ginti kahan hoti hai?',
      options: ['Police Station', 'Counting Center', 'Home'],
      answer: 'Counting Center'
    }
  },
  {
    id: 'result',
    title: '6. Result Declaration (Natija)',
    short: 'Jisko sabse zyada vote mile, wo winner!',
    medium: 'Counting ke baad jiske paas sabse zyada votes hote hain, use winner declare kiya jata hai.',
    detailed: 'Jis candidate ko sabse zyada valid votes milte hain, use "Elected" declare kar diya jata hai. Winner ko "Certificate of Election" milta hai. Iske saath hi election ka process poora hota hai aur nayi sarkar ya naya representative kaam shuru karta hai.',
    example: 'Teacher announce karti hai ki "Rahul ko sabse zyada vote mile, wo aaj se class monitor hai!"',
    realWorld: 'Result aane ke baad "Election Commission" official notification jari karta hai.',
    miniQuiz: {
      question: 'Winner ko kaunsa certificate milta hai?',
      options: ['Birth Certificate', 'Certificate of Election', 'Degree'],
      answer: 'Certificate of Election'
    }
  }
];

export const DEFINITIONS = [
  { term: 'EVM', def: 'Electronic Voting Machine - Wo machine jispe aap button dabakar vote dete hain.' },
  { term: 'NOTA', def: 'None Of The Above - Agar aapko koi candidate pasand nahi, toh ye option select karein.' },
  { term: 'Constituency', def: 'Chunav Kshetra - Ek area jaha se ek neta (representative) chuna jata hai.' },
  { term: 'VVPAT', def: 'Voter Verifiable Paper Audit Trail - Slip jo confirm karti hai ki aapka vote sahi jagah gaya.' },
  { term: 'Manifesto', def: 'Vada Patra - List of promises jo political party voting se pehle deti hai.' }
];

export const QUIZ = [
  {
    question: 'Voting ke liye minimum age kya hai?',
    options: ['15 saal', '18 saal', '21 saal'],
    answer: '18 saal'
  },
  {
    question: 'EVM ka full form kya hai?',
    options: ['Election Vote Maker', 'Electronic Voting Machine', 'Every Vote Matters'],
    answer: 'Electronic Voting Machine'
  },
  {
    question: 'Agar koi candidate pasand na ho toh kaunsa button dabayein?',
    options: ['RED', 'NOTA', 'CANCEL'],
    answer: 'NOTA'
  }
];
