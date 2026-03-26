const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./src/config/db');
const Course = require('./src/models/Course');

dotenv.config();

connectDB();

const courses = [
    // Web Development
    {
        title: 'The Complete 2025 Web Development Bootcamp',
        description: 'Become a full-stack web developer with just one course. HTML, CSS, Javascript, Node, React, MongoDB, Web3 and DApps',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop',
        category: 'Web Development',
        instructor: 'Dr. Angela Yu',
        rating: 4.8,
        numReviews: 1250,
    },
    {
        title: 'React - The Complete Guide 2025',
        description: 'Dive in and learn React.js from scratch! Learn Reactjs, Hooks, Redux, React Routing, Animations, Next.js and way more!',
        price: 94.99,
        image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop',
        category: 'Web Development',
        instructor: 'Maximilian Schwarzmüller',
        rating: 4.9,
        numReviews: 890,
    },
    {
        title: 'Node.js, Express, MongoDB & More: The Complete Bootcamp',
        description: 'Master Node by building a real-world RESTful API and web app (with authentication, Node.js security, payments & more)',
        price: 84.99,
        image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=2074&auto=format&fit=crop',
        category: 'Backend',
        instructor: 'Jonas Schmedtmann',
        rating: 4.7,
        numReviews: 450,
    },
    {
        title: 'Advanced CSS and Sass: Flexbox, Grid, Animations and More!',
        description: 'The most advanced and modern CSS course on the internet: master flexbox, CSS Grid, responsive design, and so much more.',
        price: 69.99,
        image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=2070&auto=format&fit=crop',
        category: 'Web Development',
        instructor: 'Jonas Schmedtmann',
        rating: 4.9,
        numReviews: 320,
    },

    // Mobile Development
    {
        title: 'React Native - The Practical Guide',
        description: 'Use React Native and your React knowledge to build native iOS and Android Apps - including Push Notifications, Hooks, Redux',
        price: 99.99,
        image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop',
        category: 'Mobile Development',
        instructor: 'Academind by Maximilian',
        rating: 4.6,
        numReviews: 210,
    },
    {
        title: 'Flutter & Dart - The Complete Guide',
        description: 'A Complete Guide to the Flutter SDK & Flutter Framework for building native iOS and Android apps.',
        price: 89.99,
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1974&auto=format&fit=crop',
        category: 'Mobile Development',
        instructor: 'Maximilian Schwarzmüller',
        rating: 4.8,
        numReviews: 560,
    },

    // Data Science & AI
    {
        title: 'Machine Learning A-Z™: AI, Python & R',
        description: 'Learn to create Machine Learning Algorithms in Python and R from two Data Science experts. Code templates included.',
        price: 129.99,
        image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop',
        category: 'Data Science',
        instructor: 'Kirill Eremenko',
        rating: 4.5,
        numReviews: 1500,
    },
    {
        title: 'Deep Learning Specialization',
        description: 'Become a Deep Learning expert. Master the fundamentals of deep learning and break into AI.',
        price: 149.99,
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=1965&auto=format&fit=crop',
        category: 'Data Science',
        instructor: 'Andrew Ng',
        rating: 4.9,
        numReviews: 2000,
    },
    {
        title: 'Python for Data Science and Machine Learning Bootcamp',
        description: 'Learn how to use NumPy, Pandas, Seaborn , Matplotlib , Plotly , Scikit-Learn , Machine Learning, Tensorflow , and more!',
        price: 109.99,
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop',
        category: 'Data Science',
        instructor: 'Jose Portilla',
        rating: 4.7,
        numReviews: 800,
    },

    // Design
    {
        title: 'Complete Web Design: from Figma to Webflow to Freelancing',
        description: 'Learn how to design and build beautiful websites with Figma and Webflow.',
        price: 94.99,
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=2000&auto=format&fit=crop',
        category: 'Design',
        instructor: 'Vako Shvili',
        rating: 4.8,
        numReviews: 300,
    },
    {
        title: 'User Experience Design Essentials - Adobe XD UI UX Design',
        description: 'Learn UI/UX design with Adobe XD. Build & prototype a mobile app and website wireframes.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1586717791821-3f44a5638d0f?q=80&w=2070&auto=format&fit=crop',
        category: 'Design',
        instructor: 'Daniel Scott',
        rating: 4.6,
        numReviews: 420,
    },

    // DevOps
    {
        title: 'Docker and Kubernetes: The Complete Guide',
        description: 'Build, test, and deploy Docker applications with Kubernetes while learning production-style development workflows',
        price: 119.99,
        image: 'https://images.unsplash.com/photo-1667372393119-c81c0cda8125?q=80&w=2070&auto=format&fit=crop',
        category: 'DevOps',
        instructor: 'Stephen Grider',
        rating: 4.8,
        numReviews: 600,
    },
    {
        title: 'AWS Certified Solutions Architect - Associate 2025',
        description: 'Want to pass the AWS Solutions Architect - Associate Exam? This course is for you.',
        price: 139.99,
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop',
        category: 'DevOps',
        instructor: 'Ryan Kroonenburg',
        rating: 4.7,
        numReviews: 900,
    },

    // Marketing
    {
        title: 'The Complete Digital Marketing Course - 12 Courses in 1',
        description: 'Master Digital Marketing Strategy, Social Media Marketing, SEO, YouTube, Email, Facebook Marketing, Analytics & More!',
        price: 79.99,
        image: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=2076&auto=format&fit=crop',
        category: 'Marketing',
        instructor: 'Rob Percival',
        rating: 4.5,
        numReviews: 350,
    },
    {
        title: 'Modern Copywriting: Writing Copy That Sells In 2025',
        description: 'Copywriting is the most valuable digital marketing skill. Learn to write copy that converts.',
        price: 64.99,
        image: 'https://images.unsplash.com/photo-1519337265831-281ec6cc8514?q=80&w=2070&auto=format&fit=crop',
        category: 'Marketing',
        instructor: 'Evan Kimbrell',
        rating: 4.6,
        numReviews: 280,
    }
];

const importData = async () => {
    try {
        await Course.deleteMany();
        await Course.insertMany(courses);
        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    // destroy data if needed
} else {
    importData();
}
