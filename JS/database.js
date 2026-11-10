/**
 * Skilledcampus - database.js
 * Initializes and seeds rich sample data (Students, Gigs, Applications, Projects, Messages, Notifications, Reviews).
 */

const DB = {
  KEYS: {
    USERS: 'sc_users',
    CURRENT_USER: 'sc_current_user',
    GIGS: 'sc_gigs',
    APPLICATIONS: 'sc_applications',
    PROJECTS: 'sc_projects',
    MESSAGES: 'sc_messages',
    NOTIFICATIONS: 'sc_notifications',
    REVIEWS: 'sc_reviews',
    BOOKMARKS: 'sc_bookmarks',
    REPORTS: 'sc_reports',
    SETTINGS: 'sc_settings',
    INITIALIZED: 'sc_initialized'
  },

  init() {
    // If not initialized or missing essential collections, seed demo data
    if (!Storage.get(this.KEYS.INITIALIZED)) {
      this.seedInitialData();
    }
  },

  seedInitialData() {
    console.log('Seeding Skilledcampus demo database in LocalStorage...');

    // 1. Demo Student Profiles (8 students with rich details)
    const demoUsers = [
      {
        id: 'usr_arjun',
        fullName: 'Arjun Mehta',
        email: 'arjun@campus.edu',
        password: 'password123',
        college: 'Apex Institute of Technology',
        studentId: 'AIT-2023-CS042',
        course: 'B.Tech Computer Science',
        yearOfStudy: '3rd Year',
        role: 'Full Stack Web Developer & UI Designer',
        bio: 'Passionate about building responsive modern web apps. React, Tailwind, and Node enthusiast. Built websites for college fest and robotics club.',
        hourlyRate: 350,
        availability: 'Available',
        skills: ['Web Development', 'JavaScript', 'HTML5', 'CSS3', 'UI/UX Designing', 'React', 'Git'],
        profilePicture: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
        rating: 4.9,
        reviewsCount: 6,
        completedProjectsCount: 8,
        createdAt: '2026-08-15T10:00:00Z',
        portfolios: [
          {
            id: 'p1',
            title: 'College Fest 2026 Portal',
            desc: 'Built the official registration and event schedule web platform handling 2500+ participants.',
            link: 'https://github.com/fest-portal-demo',
            image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&auto=format&fit=crop&q=80'
          },
          {
            id: 'p2',
            title: 'Campus Food Delivery UI',
            desc: 'Designed clean mobile-first screens for an intra-campus midnight snack delivery idea.',
            link: 'https://figma.com/@campusbites',
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'usr_priya',
        fullName: 'Priya Sharma',
        email: 'priya@campus.edu',
        password: 'password123',
        college: 'City Design & Arts College',
        studentId: 'CDA-2024-GD108',
        course: 'B.Des Visual Communication',
        yearOfStudy: '2nd Year',
        role: 'Graphic Designer & Brand Illustrator',
        bio: 'Creating lively posters, banners, and digital merchandise for student societies and local indie startups. Figma & Illustrator wizard.',
        hourlyRate: 300,
        availability: 'Available',
        skills: ['Graphic Designing', 'Photoshop', 'Illustrator', 'Figma', 'Poster Design', 'Branding'],
        profilePicture: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        rating: 4.8,
        reviewsCount: 5,
        completedProjectsCount: 6,
        createdAt: '2026-08-20T11:00:00Z',
        portfolios: [
          {
            id: 'p3',
            title: 'TEDx Youth Campus Branding Kit',
            desc: 'Complete visual identity including banners, badges, brochures, and speaker deck templates.',
            link: 'https://behance.net/priya-tedx',
            image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'usr_rohan',
        fullName: 'Rohan Verma',
        email: 'rohan@campus.edu',
        password: 'password123',
        college: 'Apex Institute of Technology',
        studentId: 'AIT-2022-EC019',
        course: 'B.Tech Electronics & Comm',
        yearOfStudy: '4th Year',
        role: 'Video Editor & Motion Artist',
        bio: 'Turning raw footage into cinematic reels, fest teasers, and YouTube showcases. Premiere Pro, After Effects, and sound design.',
        hourlyRate: 400,
        availability: 'Busy',
        skills: ['Video Editing', 'Premiere Pro', 'After Effects', 'Reels Creation', 'Sound Design'],
        profilePicture: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        rating: 5.0,
        reviewsCount: 4,
        completedProjectsCount: 5,
        createdAt: '2026-08-25T09:30:00Z',
        portfolios: [
          {
            id: 'p4',
            title: 'Annual Cultural Fest Teaser',
            desc: 'Cinematic 60-second promo with 15k+ views on Instagram campus handles.',
            link: 'https://youtube.com/watch?v=demo',
            image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'usr_ananya',
        fullName: 'Ananya Iyer',
        email: 'ananya@campus.edu',
        password: 'password123',
        college: 'School of Media & Journalism',
        studentId: 'SMJ-2024-MC087',
        course: 'BA Mass Media & Journalism',
        yearOfStudy: '2nd Year',
        role: 'Content Writer & Copywriter',
        bio: 'Crafting persuasive copy, SEO articles, campus newsletters, and social media captions that grab student attention.',
        hourlyRate: 250,
        availability: 'Available',
        skills: ['Content Writing', 'SEO Copywriting', 'Creative Writing', 'Proofreading', 'Social Media'],
        profilePicture: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
        rating: 4.7,
        reviewsCount: 3,
        completedProjectsCount: 4,
        createdAt: '2026-09-01T14:15:00Z',
        portfolios: [
          {
            id: 'p5',
            title: 'Campus Newsletter "The Bugle"',
            desc: 'Chief writer and editor for bi-weekly student-run publication with 4000+ readership.',
            link: 'https://medium.com/@ananyaiyer',
            image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80'
          }
        ]
      },
      {
        id: 'usr_siddharth',
        fullName: 'Siddharth Patel',
        email: 'sid@campus.edu',
        password: 'password123',
        college: 'Global Business School',
        studentId: 'GBS-2023-BBA202',
        course: 'BBA Marketing',
        yearOfStudy: '3rd Year',
        role: 'Digital Marketer & Growth Strategist',
        bio: 'Helped 3 campus startups launch their products using targeted Instagram campaigns and campus influencer outreach.',
        hourlyRate: 350,
        availability: 'Available',
        skills: ['Digital Marketing', 'Social Media Marketing', 'Campaign Planning', 'Market Research'],
        profilePicture: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        rating: 4.9,
        reviewsCount: 3,
        completedProjectsCount: 3,
        createdAt: '2026-09-05T08:00:00Z',
        portfolios: []
      },
      {
        id: 'usr_sneha',
        fullName: 'Sneha Kulkarni',
        email: 'sneha@campus.edu',
        password: 'password123',
        college: 'Apex Institute of Technology',
        studentId: 'AIT-2024-IT055',
        course: 'B.Tech Information Technology',
        yearOfStudy: '2nd Year',
        role: 'Flutter & Android App Developer',
        bio: 'Building cross-platform mobile apps. Experience in Firebase, SQLite, and clean architecture. Loves hackathons.',
        hourlyRate: 450,
        availability: 'Unavailable',
        skills: ['App Development', 'Flutter', 'Dart', 'Android', 'UI/UX Designing'],
        profilePicture: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        rating: 4.8,
        reviewsCount: 4,
        completedProjectsCount: 5,
        createdAt: '2026-09-10T12:00:00Z',
        portfolios: []
      },
      {
        id: 'usr_vikram',
        fullName: 'Vikram Joshi',
        email: 'vikram@campus.edu',
        password: 'password123',
        college: 'National Photography Institute',
        studentId: 'NPI-2023-PH012',
        course: 'Diploma in Digital Photography',
        yearOfStudy: '3rd Year',
        role: 'Event & Portrait Photographer',
        bio: 'Capturing memories with Sony Alpha. Available for club events, graduation portraits, model shoots, and sports tournaments.',
        hourlyRate: 500,
        availability: 'Available',
        skills: ['Photography', 'Lightroom', 'Event Coverage', 'Portrait Photography', 'Photo Editing'],
        profilePicture: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        rating: 5.0,
        reviewsCount: 6,
        completedProjectsCount: 7,
        createdAt: '2026-09-12T16:20:00Z',
        portfolios: []
      },
      {
        id: 'usr_neha',
        fullName: 'Neha Kapoor',
        email: 'neha@campus.edu',
        password: 'password123',
        college: 'Apex Institute of Technology',
        studentId: 'AIT-2023-DS033',
        course: 'B.Tech Data Science & AI',
        yearOfStudy: '3rd Year',
        role: 'Data Analyst & Python Tutor',
        bio: 'Python, Pandas, PowerBI, and data cleanup specialist. Love tutoring fellow students in technical and academic assignments.',
        hourlyRate: 300,
        availability: 'Available',
        skills: ['Data Entry', 'Academic and Technical Assistance', 'Python', 'Excel', 'Data Analysis'],
        profilePicture: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
        rating: 4.9,
        reviewsCount: 5,
        completedProjectsCount: 6,
        createdAt: '2026-09-15T10:45:00Z',
        portfolios: []
      }
    ];

    // 2. Demo Gigs (At least 12 realistic campus freelance opportunities across all 10 categories)
    const demoGigs = [
      {
        id: 'gig_101',
        title: 'Modern Landing Page for Campus Entrepreneurship Cell (E-Cell)',
        description: 'Our student E-Cell is launching the annual startup summit. We need a modern, responsive single-page website with speaker lineup, schedule timetable, and sponsorship tier cards. Must be clean and mobile responsive.',
        category: 'Web Development',
        requiredSkills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
        budget: 4500,
        deadline: '2026-12-15',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_siddharth',
        clientName: 'Siddharth Patel (E-Cell Head)',
        clientCollege: 'Global Business School',
        postedDate: '2026-11-01T10:00:00Z',
        status: 'Open',
        applicantsCount: 3
      },
      {
        id: 'gig_102',
        title: 'Design 5 Poster Variants for Hackathon 2026',
        description: 'Seeking a creative graphic designer to design 5 eye-catching social media posters and 1 main print banner for our inter-college hackathon. Assets, color guidelines, and copy will be provided.',
        category: 'Graphic Designing',
        requiredSkills: ['Photoshop', 'Illustrator', 'Figma', 'Poster Design'],
        budget: 2200,
        deadline: '2026-11-28',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_arjun',
        clientName: 'Arjun Mehta',
        clientCollege: 'Apex Institute of Technology',
        postedDate: '2026-11-02T14:30:00Z',
        status: 'Open',
        applicantsCount: 2
      },
      {
        id: 'gig_103',
        title: 'Create 90-second Cinematic Aftermovie for Music Night',
        description: 'We have 40GB of 4K drone and stage footage from last week\'s band battle. Looking for an energetic editor with fast-paced beat syncing, color grading, and crisp sound effects.',
        category: 'Video Editing',
        requiredSkills: ['Premiere Pro', 'After Effects', 'Video Editing', 'Sound Design'],
        budget: 3500,
        deadline: '2026-11-25',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_priya',
        clientName: 'Priya Sharma (Cultural Secretary)',
        clientCollege: 'City Design & Arts College',
        postedDate: '2026-11-03T09:15:00Z',
        status: 'In Progress',
        applicantsCount: 4
      },
      {
        id: 'gig_104',
        title: 'Content Writing: 6 Articles for Tech Society Medium Blog',
        description: 'Need well-researched, student-friendly 800-word articles explaining emerging tech: Generative AI, Quantum Computing basics, and Web3 security in simple campus language.',
        category: 'Content Writing',
        requiredSkills: ['Content Writing', 'SEO Copywriting', 'Proofreading'],
        budget: 2800,
        deadline: '2026-12-05',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_arjun',
        clientName: 'Arjun Mehta',
        clientCollege: 'Apex Institute of Technology',
        postedDate: '2026-11-04T11:45:00Z',
        status: 'Open',
        applicantsCount: 1
      },
      {
        id: 'gig_105',
        title: 'Complete UI/UX Design for Student Roommate Finder App',
        description: 'We are a campus startup building an app that matches students for shared flats and dorms. We need Figma high-fidelity wireframes, components, user flow, and clickable prototype (approx 12 screens).',
        category: 'UI/UX Designing',
        requiredSkills: ['UI/UX Designing', 'Figma', 'Prototyping', 'User Research'],
        budget: 6000,
        deadline: '2026-12-20',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_siddharth',
        clientName: 'Siddharth Patel',
        clientCollege: 'Global Business School',
        postedDate: '2026-11-05T16:00:00Z',
        status: 'Open',
        applicantsCount: 2
      },
      {
        id: 'gig_106',
        title: 'Event Photography for Annual Sports Meet (2 Days)',
        description: 'Looking for a skilled photographer with a telephoto lens to cover track and field events, basketball finals, and medal distribution. Need edited high-res photos within 48 hours of event close.',
        category: 'Photography',
        requiredSkills: ['Photography', 'Event Coverage', 'Lightroom'],
        budget: 4000,
        deadline: '2026-11-30',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_rohan',
        clientName: 'Rohan Verma',
        clientCollege: 'Apex Institute of Technology',
        postedDate: '2026-11-06T13:20:00Z',
        status: 'Open',
        applicantsCount: 2
      },
      {
        id: 'gig_107',
        title: 'Build Simple Flutter Prototype for Library Book Exchange',
        description: 'Need a student Flutter developer to build a barebones 4-screen app: Book list, search with barcode scanner mockup, request book button, and user profile page.',
        category: 'App Development',
        requiredSkills: ['App Development', 'Flutter', 'Dart'],
        budget: 5000,
        deadline: '2026-12-18',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_neha',
        clientName: 'Neha Kapoor',
        clientCollege: 'Apex Institute of Technology',
        postedDate: '2026-11-06T15:10:00Z',
        status: 'Open',
        applicantsCount: 1
      },
      {
        id: 'gig_108',
        title: 'Campus Ambassador & Instagram Growth for Sustainable Club',
        description: 'Our Green Campus initiative needs an active student to run weekly Instagram polls, design reels, and organize zero-waste pledge drives across college cafeterias.',
        category: 'Digital Marketing',
        requiredSkills: ['Digital Marketing', 'Social Media', 'Campaign Planning'],
        budget: 2000,
        deadline: '2026-12-10',
        projectType: 'Fixed Price',
        freelancersNeeded: 2,
        clientId: 'usr_ananya',
        clientName: 'Ananya Iyer',
        clientCollege: 'School of Media & Journalism',
        postedDate: '2026-11-07T09:00:00Z',
        status: 'Open',
        applicantsCount: 3
      },
      {
        id: 'gig_109',
        title: 'Digitize and Clean Up Survey Data for Economics Thesis',
        description: 'We collected 350 handwritten survey forms on student budgeting habits. Need someone with strong Excel skills to transcribe the numbers, flag inconsistencies, and generate basic summary charts.',
        category: 'Data Entry',
        requiredSkills: ['Data Entry', 'Excel', 'Data Cleanup'],
        budget: 1500,
        deadline: '2026-11-22',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_siddharth',
        clientName: 'Siddharth Patel',
        clientCollege: 'Global Business School',
        postedDate: '2026-11-07T14:40:00Z',
        status: 'Open',
        applicantsCount: 1
      },
      {
        id: 'gig_110',
        title: 'Tutoring: Advanced Data Structures & Algorithm Mock Interviews',
        description: 'Looking for a senior student with solid LeetCode experience to conduct 4 mock technical coding sessions (Graphs, Dynamic Programming, Trees) before campus placement rounds.',
        category: 'Academic and Technical Assistance',
        requiredSkills: ['Academic and Technical Assistance', 'Data Structures', 'Python', 'C++'],
        budget: 3000,
        deadline: '2026-11-29',
        projectType: 'Hourly',
        freelancersNeeded: 1,
        clientId: 'usr_vikram',
        clientName: 'Vikram Joshi',
        clientCollege: 'National Photography Institute',
        postedDate: '2026-11-08T10:15:00Z',
        status: 'Open',
        applicantsCount: 2
      },
      {
        id: 'gig_111',
        title: 'Short Promo Reels for College Drama Society "Natak"',
        description: 'Need 3 fast-paced 15-second teaser reels for our upcoming street play competition. Raw clips and dialogue cues provided.',
        category: 'Video Editing',
        requiredSkills: ['Video Editing', 'Reels Creation', 'Premiere Pro'],
        budget: 1800,
        deadline: '2026-11-24',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_ananya',
        clientName: 'Ananya Iyer',
        clientCollege: 'School of Media & Journalism',
        postedDate: '2026-11-08T16:20:00Z',
        status: 'Open',
        applicantsCount: 2
      },
      {
        id: 'gig_112',
        title: 'Design Custom Illustration Merchandise for Alumni Meet',
        description: 'Looking for an illustrator to design 2 custom hoodie prints and 1 tote bag graphic celebrating campus heritage and iconic campus landmarks.',
        category: 'Graphic Designing',
        requiredSkills: ['Graphic Designing', 'Illustrator', 'Merchandise Design'],
        budget: 3200,
        deadline: '2026-12-08',
        projectType: 'Fixed Price',
        freelancersNeeded: 1,
        clientId: 'usr_arjun',
        clientName: 'Arjun Mehta',
        clientCollege: 'Apex Institute of Technology',
        postedDate: '2026-11-09T11:00:00Z',
        status: 'Open',
        applicantsCount: 1
      }
    ];

    // 3. Demo Applications (Initial realistic records)
    const demoApplications = [
      {
        id: 'app_201',
        gigId: 'gig_101',
        gigTitle: 'Modern Landing Page for Campus Entrepreneurship Cell (E-Cell)',
        freelancerId: 'usr_arjun',
        freelancerName: 'Arjun Mehta',
        freelancerEmail: 'arjun@campus.edu',
        clientId: 'usr_siddharth',
        intro: 'Hi Siddharth, I have built web portals for our college fest and know how to create blazing fast, responsive pages.',
        relevantSkills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web Design'],
        experience: 'Built 3 campus portals with over 2000 visitors.',
        proposedBudget: 4200,
        expectedDays: 6,
        status: 'Accepted',
        appliedAt: '2026-11-02T11:30:00Z'
      },
      {
        id: 'app_202',
        gigId: 'gig_102',
        gigTitle: 'Design 5 Poster Variants for Hackathon 2026',
        freelancerId: 'usr_priya',
        freelancerName: 'Priya Sharma',
        freelancerEmail: 'priya@campus.edu',
        clientId: 'usr_arjun',
        intro: 'Hey Arjun! As a visual communication student, I can make the hackathon posters look futuristic and energetic.',
        relevantSkills: ['Figma', 'Poster Design', 'Photoshop'],
        experience: 'Designed branding kit for TEDx Youth Campus last month.',
        proposedBudget: 2200,
        expectedDays: 4,
        status: 'Accepted',
        appliedAt: '2026-11-03T10:00:00Z'
      },
      {
        id: 'app_203',
        gigId: 'gig_103',
        gigTitle: 'Create 90-second Cinematic Aftermovie for Music Night',
        freelancerId: 'usr_rohan',
        freelancerName: 'Rohan Verma',
        freelancerEmail: 'rohan@campus.edu',
        clientId: 'usr_priya',
        intro: 'I specialize in fast-beat music teasers and have After Effects licenses for smooth kinetic typography.',
        relevantSkills: ['Premiere Pro', 'After Effects', 'Sound Design'],
        experience: 'Edited our annual cultural fest teaser which got 15k views.',
        proposedBudget: 3500,
        expectedDays: 5,
        status: 'Accepted',
        appliedAt: '2026-11-04T09:00:00Z'
      },
      {
        id: 'app_204',
        gigId: 'gig_104',
        gigTitle: 'Content Writing: 6 Articles for Tech Society Medium Blog',
        freelancerId: 'usr_ananya',
        freelancerName: 'Ananya Iyer',
        freelancerEmail: 'ananya@campus.edu',
        clientId: 'usr_arjun',
        intro: 'I write regularly on our student journalism blog and can explain tech concepts in an engaging student tone.',
        relevantSkills: ['Content Writing', 'SEO Copywriting'],
        experience: 'Editor at The Bugle campus paper.',
        proposedBudget: 2800,
        expectedDays: 7,
        status: 'Pending',
        appliedAt: '2026-11-05T12:10:00Z'
      },
      {
        id: 'app_205',
        gigId: 'gig_106',
        gigTitle: 'Event Photography for Annual Sports Meet (2 Days)',
        freelancerId: 'usr_vikram',
        freelancerName: 'Vikram Joshi',
        freelancerEmail: 'vikram@campus.edu',
        clientId: 'usr_rohan',
        intro: 'I have full professional Sony sports gear and telephoto lenses ready for dynamic action shots.',
        relevantSkills: ['Photography', 'Event Coverage', 'Lightroom'],
        experience: 'Covered Inter-university cricket and football leagues.',
        proposedBudget: 4000,
        expectedDays: 3,
        status: 'Pending',
        appliedAt: '2026-11-07T08:30:00Z'
      }
    ];

    // 4. Demo Projects (At least 3 active or completed projects)
    const demoProjects = [
      {
        id: 'proj_301',
        title: 'Design 5 Poster Variants for Hackathon 2026',
        gigId: 'gig_102',
        clientId: 'usr_arjun',
        clientName: 'Arjun Mehta',
        freelancerId: 'usr_priya',
        freelancerName: 'Priya Sharma',
        budget: 2200,
        deadline: '2026-11-28',
        progress: 100,
        status: 'Completed',
        notes: 'Final PSD and PNG exported files delivered via Drive link. Client verified and approved.',
        submissionLink: 'https://drive.google.com/hackathon-posters-final',
        createdAt: '2026-11-03T12:00:00Z',
        completedAt: '2026-11-08T18:00:00Z',
        hasReview: true
      },
      {
        id: 'proj_302',
        title: 'Modern Landing Page for Campus E-Cell',
        gigId: 'gig_101',
        clientId: 'usr_siddharth',
        clientName: 'Siddharth Patel',
        freelancerId: 'usr_arjun',
        freelancerName: 'Arjun Mehta',
        budget: 4200,
        deadline: '2026-12-15',
        progress: 60,
        status: 'In Progress',
        notes: 'Wireframe and desktop layout complete; currently fine-tuning mobile responsive navigation and summit schedule accordion.',
        submissionLink: '',
        createdAt: '2026-11-03T15:00:00Z',
        completedAt: null,
        hasReview: false
      },
      {
        id: 'proj_303',
        title: 'Create 90-second Cinematic Aftermovie for Music Night',
        gigId: 'gig_103',
        clientId: 'usr_priya',
        clientName: 'Priya Sharma',
        freelancerId: 'usr_rohan',
        freelancerName: 'Rohan Verma',
        budget: 3500,
        deadline: '2026-11-25',
        progress: 90,
        status: 'Submitted',
        notes: 'First draft rendered and uploaded for club executive committee feedback. Waiting for approval.',
        submissionLink: 'https://vimeo.com/demo-aftermovie-roughcut',
        createdAt: '2026-11-04T14:00:00Z',
        completedAt: null,
        hasReview: false
      }
    ];

    // 5. Demo Reviews
    const demoReviews = [
      {
        id: 'rev_401',
        projectId: 'proj_301',
        freelancerId: 'usr_priya',
        freelancerName: 'Priya Sharma',
        clientId: 'usr_arjun',
        clientName: 'Arjun Mehta',
        rating: 5,
        feedback: 'Priya did an incredible job with the hackathon posters! The color choices and typography were top tier, and she delivered two days before the deadline.',
        createdAt: '2026-11-09T10:00:00Z'
      },
      {
        id: 'rev_402',
        projectId: 'proj_prev_01',
        freelancerId: 'usr_arjun',
        freelancerName: 'Arjun Mehta',
        clientId: 'usr_siddharth',
        clientName: 'Siddharth Patel',
        rating: 5,
        feedback: 'Very quick turnaround on our tech club registration form. Clean code and super communicative.',
        createdAt: '2026-10-18T14:20:00Z'
      },
      {
        id: 'rev_403',
        projectId: 'proj_prev_02',
        freelancerId: 'usr_rohan',
        freelancerName: 'Rohan Verma',
        clientId: 'usr_vikram',
        clientName: 'Vikram Joshi',
        rating: 5,
        feedback: 'Exceptional video editing skills. The transitions and sound effects gave our campus sports reel so much energy.',
        createdAt: '2026-10-25T11:10:00Z'
      }
    ];

    // 6. Demo Messages & Threads
    const demoMessages = [
      {
        id: 'msg_501',
        threadId: 'usr_arjun_usr_siddharth',
        senderId: 'usr_siddharth',
        senderName: 'Siddharth Patel',
        receiverId: 'usr_arjun',
        receiverName: 'Arjun Mehta',
        text: 'Hi Arjun! Loved your application for the E-Cell landing page. Can you integrate a countdown timer as well?',
        timestamp: '2026-11-03T11:00:00Z',
        read: true
      },
      {
        id: 'msg_502',
        threadId: 'usr_arjun_usr_siddharth',
        senderId: 'usr_arjun',
        senderName: 'Arjun Mehta',
        receiverId: 'usr_siddharth',
        receiverName: 'Siddharth Patel',
        text: 'Hey Siddharth! Yes, absolutely. I have a custom JavaScript countdown module ready that works seamlessly across all devices.',
        timestamp: '2026-11-03T11:20:00Z',
        read: true
      },
      {
        id: 'msg_503',
        threadId: 'usr_arjun_usr_priya',
        senderId: 'usr_priya',
        senderName: 'Priya Sharma',
        receiverId: 'usr_arjun',
        receiverName: 'Arjun Mehta',
        text: 'Hi Arjun, I just submitted the final vector export for the Hackathon posters. Check the project link and let me know!',
        timestamp: '2026-11-08T17:45:00Z',
        read: false
      }
    ];

    // 7. Demo Notifications
    const demoNotifications = [
      {
        id: 'notif_601',
        userId: 'usr_arjun',
        type: 'application_accepted',
        title: 'Application Accepted! 🎉',
        message: 'Siddharth Patel accepted your proposal for "Modern Landing Page for Campus E-Cell". Project has been created.',
        link: 'my-projects.html',
        read: false,
        createdAt: '2026-11-03T15:00:00Z'
      },
      {
        id: 'notif_602',
        userId: 'usr_arjun',
        type: 'project_completed',
        title: 'Project Completed & Verified',
        message: 'Your project "Design 5 Poster Variants for Hackathon 2026" with Priya Sharma has been marked completed.',
        link: 'my-projects.html',
        read: true,
        createdAt: '2026-11-08T18:00:00Z'
      },
      {
        id: 'notif_603',
        userId: 'usr_arjun',
        type: 'new_review',
        title: 'New 5-Star Review Received ⭐',
        message: 'Siddharth Patel left you a 5-star rating and written review on your profile.',
        link: 'freelancer-profile.html',
        read: true,
        createdAt: '2026-10-18T14:20:00Z'
      },
      {
        id: 'notif_604',
        userId: 'usr_arjun',
        type: 'new_message',
        title: 'New Message from Priya Sharma',
        message: 'Priya Sharma: "Hi Arjun, I just submitted the final vector export for the Hackathon posters..."',
        link: 'messages.html',
        read: false,
        createdAt: '2026-11-08T17:45:00Z'
      }
    ];

    // 8. Demo Bookmarks
    const demoBookmarks = ['gig_102', 'gig_105'];

    // 9. Default User (Arjun Mehta logged in by default for instant smooth preview)
    const currentUser = demoUsers[0];

    // Persist everything into LocalStorage
    Storage.set(this.KEYS.USERS, demoUsers);
    Storage.set(this.KEYS.GIGS, demoGigs);
    Storage.set(this.KEYS.APPLICATIONS, demoApplications);
    Storage.set(this.KEYS.PROJECTS, demoProjects);
    Storage.set(this.KEYS.MESSAGES, demoMessages);
    Storage.set(this.KEYS.NOTIFICATIONS, demoNotifications);
    Storage.set(this.KEYS.REVIEWS, demoReviews);
    Storage.set(this.KEYS.BOOKMARKS, demoBookmarks);
    Storage.set(this.KEYS.CURRENT_USER, currentUser);
    Storage.set(this.KEYS.REPORTS, []);
    Storage.set(this.KEYS.INITIALIZED, true);

    console.log('Skilledcampus demo database initialized successfully.');
  },

  resetDemoData() {
    Storage.clearAppStorage();
    this.seedInitialData();
  }
};

// Initialize DB immediately when script loads
DB.init();
window.DB = DB;
