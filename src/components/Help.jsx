import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Help = () => {
  const [activeCategory, setActiveCategory] = useState('getting-started');
  const [expandedFaq, setExpandedFaq] = useState(null);
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      } 
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 300,
        damping: 24
      }
    }
  };

  const faqVariants = {
    collapsed: { height: '60px', overflow: 'hidden' },
    expanded: { height: 'auto', overflow: 'visible' }
  };

  // Help categories
  const categories = [
    { id: 'getting-started', label: 'Getting Started', icon: '🚀' },
    { id: 'account', label: 'Account & Profile', icon: '👤' },
    { id: 'features', label: 'Features', icon: '✨' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: '🔧' },
    { id: 'contact', label: 'Contact Support', icon: '📞' },
  ];

  // FAQ data
  const faqs = {
    'getting-started': [
      {
        question: 'How do I navigate the dashboard?',
        answer: 'The dashboard is designed to be intuitive. Use the navigation panel on the left to access different sections like News, Users, Messages, and Settings. Each section has its own features and functionalities tailored to help you manage your tasks efficiently.'
      },
      {
        question: 'What are the system requirements?',
        answer: 'Our application is web-based and works on all modern browsers including Chrome, Firefox, Safari, and Edge. For the best experience, we recommend using the latest version of these browsers with JavaScript enabled.'
      },
      {
        question: 'How do I update my profile information?',
        answer: 'To update your profile, navigate to the Settings page by clicking on the gear icon in the navigation panel. From there, select the "General" tab where you can edit your profile information including username, profile picture, and other personal details.'
      },
    ],
    'account': [
      {
        question: 'How do I change my password?',
        answer: 'To change your password, go to Settings > General > Account Information. Click on "Change Password" and follow the prompts to set a new password. For security reasons, you\'ll need to enter your current password first.'
      },
      {
        question: 'Can I have multiple accounts?',
        answer: 'Currently, our system supports one account per email address. If you need to manage multiple roles or organizations, please contact our support team for assistance with setting up the appropriate access levels.'
      },
      {
        question: 'What should I do if I forget my password?',
        answer: 'If you forget your password, click on the "Forgot Password" link on the login page. Enter your registered email address, and we\'ll send you instructions to reset your password. Check your spam folder if you don\'t see the email in your inbox.'
      },
    ],
    'features': [
      {
        question: 'How does the attendance system work?',
        answer: 'Our attendance system uses QR codes for easy check-in. Staff members can generate a unique QR code that students can scan using their mobile devices to mark their attendance. The system automatically records the time and date of the check-in for accurate attendance tracking.'
      },
      {
        question: 'How do I submit news or announcements?',
        answer: 'To submit news or announcements, navigate to the News section and click on the "Submit News" button. Fill out the form with your announcement details, add any relevant images, and click submit. Your news will be reviewed and published according to your role permissions.'
      },
      {
        question: 'Can I message multiple users at once?',
        answer: 'Yes, you can send messages to multiple users. In the Messages section, click on "New Message" and select multiple recipients from your contacts list. You can create group conversations for team discussions or broadcast important announcements to selected groups.'
      },
    ],
    'troubleshooting': [
      {
        question: 'The system is running slowly. What can I do?',
        answer: 'If you\'re experiencing slow performance, try clearing your browser cache and cookies. Make sure you\'re using a supported browser and it\'s updated to the latest version. If problems persist, check your internet connection or contact our support team for assistance.'
      },
      {
        question: 'I\'m having issues with the QR code scanner',
        answer: 'For QR code scanning issues, ensure your device has camera permissions enabled for our website. Make sure you\'re in a well-lit environment and holding your device steady. If problems persist, try using a different device or browser, or contact support for further assistance.'
      },
      {
        question: 'Why can\'t I see certain features?',
        answer: 'Feature access is based on your user role and permissions. If you can\'t see certain features, it may be because they\'re not available for your current role. Contact your administrator if you believe you should have access to specific features.'
      },
    ],
    'contact': [
      {
        question: 'How do I report a bug?',
        answer: 'To report a bug, click on the "Report Issue" button at the bottom of any page, or email support@example.com with details about the issue. Include steps to reproduce the bug, screenshots if possible, and information about your browser and operating system.'
      },
      {
        question: 'What are the support hours?',
        answer: 'Our support team is available Monday through Friday, 9:00 AM to 5:00 PM Eastern Time. For urgent issues outside these hours, please use the emergency contact form on the Contact Support page, and a team member will respond as soon as possible.'
      },
      {
        question: 'Can I request new features?',
        answer: 'Yes! We welcome feature suggestions. Please submit your ideas through the "Feature Request" form in the Help section or email them to features@example.com. Our product team reviews all suggestions and incorporates them into our development roadmap based on user demand and feasibility.'
      },
    ],
  };

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const renderFaqs = () => {
    const categoryFaqs = faqs[activeCategory] || [];
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-4"
      >
        {categoryFaqs.map((faq, index) => (
          <motion.div 
            key={index}
            variants={itemVariants}
            className="card-3d bg-white/30 backdrop-blur-xl rounded-xl border border-white/50 shadow-lg overflow-hidden"
          >
            <motion.div
              variants={faqVariants}
              initial="collapsed"
              animate={expandedFaq === index ? 'expanded' : 'collapsed'}
              transition={{ duration: 0.3 }}
            >
              <div 
                className="p-4 cursor-pointer flex justify-between items-center"
                onClick={() => toggleFaq(index)}
              >
                <h3 className="font-medium text-gray-800">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.div>
              </div>
              
              <AnimatePresence>
                {expandedFaq === index && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="px-4 pb-4 text-gray-600"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    );
  };

  const renderContactSupport = () => {
    if (activeCategory !== 'contact') return null;
    
    return (
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mt-8 card-3d bg-white/30 backdrop-blur-xl p-6 rounded-xl border border-white/50 shadow-lg"
      >
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Our Support Team</h3>
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.div variants={itemVariants} className="flex flex-col space-y-2">
              <label className="text-sm text-gray-600">Name</label>
              <input 
                type="text" 
                className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="Your name"
              />
            </motion.div>
            <motion.div variants={itemVariants} className="flex flex-col space-y-2">
              <label className="text-sm text-gray-600">Email</label>
              <input 
                type="email" 
                className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                placeholder="your.email@example.com"
              />
            </motion.div>
          </div>
          
          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Subject</label>
            <input 
              type="text" 
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              placeholder="What's your issue about?"
            />
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-col space-y-2">
            <label className="text-sm text-gray-600">Message</label>
            <textarea 
              rows="4" 
              className="px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
              placeholder="Please describe your issue in detail"
            ></textarea>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex items-center space-x-2">
            <input type="checkbox" id="attach-logs" className="rounded text-blue-500 focus:ring-blue-500" />
            <label htmlFor="attach-logs" className="text-sm text-gray-600">Include system logs to help troubleshoot</label>
          </motion.div>
          
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Submit Request
          </motion.button>
        </form>
      </motion.div>
    );
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-4xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
          ❓ Help Center
        </h1>
        <p className="text-gray-600">Find answers to your questions</p>
      </motion.div>

      {/* Help Categories */}
      <div className="mb-8 flex flex-wrap gap-4">
        {categories.map((category) => (
          <motion.button
            key={category.id}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(category.id)}
            className={`px-6 py-3 rounded-xl font-medium backdrop-blur-xl border border-white/50 transition-all duration-300 flex items-center space-x-2 ${activeCategory === category.id ? 'bg-white/70 shadow-lg' : 'bg-white/30 shadow'}`}
          >
            <span>{category.icon}</span>
            <span>{category.label}</span>
          </motion.button>
        ))}
      </div>

      {/* Help Content */}
      <div className="bg-white/30 backdrop-blur-xl rounded-xl border border-white/50 p-6 shadow-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          {categories.find(c => c.id === activeCategory)?.label} FAQs
        </h2>
        
        {renderFaqs()}
        {renderContactSupport()}
      </div>
    </div>
  );
};

export default Help;