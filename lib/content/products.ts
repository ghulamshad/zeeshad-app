export type ProductPoint = {
  title: string;
  body: string;
};

export type ProductRecord = {
  slug: string;
  name: string;
  purpose: string;
  image: string;
  hero: string;
  intro: string;
  benefitsTitle: string;
  benefits: ProductPoint[];
  challengesTitle: string;
  challenges: string[];
  featuresTitle: string;
  features: ProductPoint[];
  closingTitle?: string;
  closingBody?: string;
  ctaLabel: string;
};

export const PRODUCTS_OVERVIEW = {
  metaTitle: 'Software Solutions and Products',
  metaDescription:
    'School, ERP/POS, hospital, CRM, gym, and social media scheduling systems from ZeeShad.',
  eyebrow: 'Products',
  hero: 'Software that runs the work behind your business.',
  body: 'School, ERP/POS, hospital, CRM, gym, and social scheduling systems from ZeeShad. See the product that fits your operation, then book a live demo with our team.',
  benefitsTitle: 'Benefits of Our Product Development Service',
  benefitsBody:
    'At ZeeShad, we understand that every business has unique needs and challenges when it comes to technology solutions. That is why we offer customized software development services to help businesses address their specific requirements. Our team of experts works closely with clients to understand their goals, priorities, and needs, and we develop tailored software solutions to meet those needs. Our software development services cover a wide range of industries and applications, including ERP/POS systems, CRM solutions, School Management Systems, Hospital Management Systems, Gym Management Systems, and more. We use the latest technologies and best practices to develop innovative and high-quality software solutions that are reliable, efficient, and user-friendly.',
  contactTitle: 'Call us or drop an inquiry.',
  contactBody:
    'Talk with ZeeShad about the product you need. Call the team, or send an inquiry and we will reply with the next step.',
} as const;

export const PRODUCTS: ProductRecord[] = [
  {
    slug: 'school-management-system',
    name: 'School Management System',
    purpose:
      'A smart system to manage attendance, exams, records, and communication — making school operations simple and efficient.',
    image: '/images/products/school.webp',
    hero: 'School Management System',
    intro:
      'A software application designed to manage various administrative tasks and operations of a school, college, or university. The system allows for efficient management of student data, academic records, employee information, financial management, and other aspects of the school. With a school management system, schools can streamline their operations, reduce manual tasks and errors, and ultimately improve the quality of education they provide.',
    benefitsTitle: 'The Benefits of a School Management System',
    benefits: [
      {
        title: 'Efficient Data Management',
        body: 'School management systems offer a centralized platform where student profiles, attendance, academic results, and financial records are stored securely. This makes it easy for administrators and staff to access accurate information anytime from anywhere.',
      },
      {
        title: 'Automation of Administrative Tasks',
        body: 'These systems automate routine school activities such as attendance tracking, timetable updates, fee reminders, and report generation. This reduces manual workload and allows teachers and staff to focus more on academic and management responsibilities.',
      },
      {
        title: 'Improved Communication',
        body: 'School systems enhance communication between parents, teachers, and students through built-in portals and mobile apps. Real-time messages, notifications, and alerts ensure everyone stays updated on important events and academic progress.',
      },
      {
        title: 'Better Financial Management',
        body: 'School management systems streamline financial processes like fee collection, payroll, expense tracking, and budget reports. Administrators can monitor cash flow more effectively and make informed financial decisions using automated reports.',
      },
    ],
    challengesTitle: 'Challenges in Implementing a School Management System',
    challenges: [
      'Resistance to Change: Some teachers and staff may be resistant to change, and may be reluctant to learn a new system.',
      'Technical Issues: Technical issues can arise during the implementation process, and schools may need to invest in new hardware or software to support the system.',
      'Data Security: With sensitive student and employee data being stored in the system, schools need to ensure that the system is secure and protected against potential data breaches.',
      'Training: To fully benefit from a school management system, teachers and staff need to be trained on how to use it effectively. This can require a significant investment of time and resources.',
    ],
    featuresTitle: 'Key Features of School Management System',
    features: [
      {
        title: 'Student Data Management',
        body: 'The system should allow administrators to manage student information, including personal information, academic records, and attendance records.',
      },
      {
        title: 'Attendance Tracking',
        body: 'The system should have a feature for tracking attendance, both for individual students and for entire classes.',
      },
      {
        title: 'Gradebook Management',
        body: 'The system should allow teachers to input grades for assignments, tests, and other assessments, and generate reports on student performance.',
      },
      {
        title: 'Financial Management',
        body: 'The system should have a feature for managing school finances, including billing, expenses, and payroll.',
      },
      {
        title: 'Communication',
        body: 'The system should have a feature for communication between teachers, students, and parents, including email and messaging.',
      },
      {
        title: 'Reporting',
        body: 'The system should be able to generate reports on various aspects of the school, including attendance, academic performance, and financial data.',
      },
    ],
    ctaLabel: 'Book a Demo!',
  },
  {
    slug: 'erp-pos-management-system',
    name: 'ERP/POS Management System',
    purpose:
      'A complete solution to manage sales, inventory, billing, and reporting — helping businesses run smoothly and efficiently.',
    image: '/images/products/erp.webp',
    hero: 'Complete ERP & POS Management System',
    intro:
      'An Enterprise Resource Planning (ERP) and Point of Sale (POS) management system is a software solution that integrates and automates a wide range of business processes. While POS systems primarily focus on sales transactions and inventory management, ERP systems offer a broader suite of features that cover areas such as finance, HR, production, and supply chain management. By combining the features of both systems, businesses can streamline their operations and improve efficiency.',
    benefitsTitle: 'Complete ERP & POS Software for Businesses',
    benefits: [
      {
        title: 'Streamlined Operations',
        body: 'An ERP/POS system integrates all business processes into one centralized platform. This allows businesses to streamline their operations, reduce manual tasks, and eliminate the need for multiple software applications.',
      },
      {
        title: 'Improved Inventory Management',
        body: 'An ERP/POS system provides businesses with real-time visibility into inventory levels and can help businesses optimize inventory levels and reduce waste.',
      },
      {
        title: 'Enhanced Customer Service',
        body: 'An ERP/POS system can help businesses provide better customer service by allowing staff to access customer information and purchase history at the point of sale.',
      },
      {
        title: 'Better Financial Management',
        body: 'An ERP/POS system provides businesses with the tools they need to manage their finances more efficiently. Businesses can track revenue, expenses, and profits in real-time, and generate reports to help make informed decisions.',
      },
    ],
    challengesTitle: 'POS Software for Fast & Easy Billing',
    challenges: [
      'Complexity: ERP/POS systems can be complex and require a significant investment of time and resources to implement.',
      'Integration: Integrating the system with existing software applications can be challenging, particularly if businesses are using outdated software.',
      'Training: To fully benefit from an ERP/POS system, employees need to be trained on how to use it effectively. This can require a significant investment of time and resources.',
      'Data Security: With sensitive business and customer data being stored in the system, businesses need to ensure that the system is secure and protected against potential data breaches.',
    ],
    featuresTitle: 'Key Features of ERP/POS Management System',
    features: [
      {
        title: 'Point of Sale',
        body: 'A POS system provides businesses with the tools they need to manage sales transactions, including the ability to scan products, process payments, and issue receipts.',
      },
      {
        title: 'Inventory Management',
        body: 'An ERP/POS system allows businesses to manage inventory levels, track stock movement, and generate reports on inventory status.',
      },
      {
        title: 'Financial Management',
        body: 'An ERP/POS system provides businesses with tools to manage finances, including invoicing, expense tracking, and payroll management.',
      },
      {
        title: 'Customer Relationship Management',
        body: 'An ERP/POS system allows businesses to manage customer data, including contact information, purchase history, and customer service interactions.',
      },
      {
        title: 'Supply Chain Management',
        body: 'An ERP/POS system can help businesses manage their supply chain by tracking orders, managing suppliers, and generating reports on supplier performance.',
      },
      {
        title: 'Human Resource Management',
        body: 'An ERP/POS system can streamline HR functions by managing employee records, attendance, performance, and scheduling. It helps businesses maintain accurate workforce data and improve staff coordination.',
      },
    ],
    ctaLabel: 'Book a Demo!',
  },
  {
    slug: 'hospital-management-system',
    name: 'Hospital Management System',
    purpose:
      'A modern system for managing patient records, billing, appointments, and hospital operations with better accuracy and speed.',
    image: '/images/products/hospital.webp',
    hero: 'Hospital Management System',
    intro:
      'A hospital management system (HMS) is a software solution designed to streamline and automate the various processes involved in the day-to-day operations of a healthcare facility. The system enables healthcare providers to manage patient records, appointments, and billing, among other activities, from a centralized platform. An HMS can help to increase efficiency, reduce errors, and improve patient care.',
    benefitsTitle: 'Benefits of Hospital Management System',
    benefits: [
      {
        title: 'Improved Efficiency',
        body: 'An HMS automates many of the processes involved in managing a healthcare facility, reducing the need for manual tasks and improving efficiency.',
      },
      {
        title: 'Increased Accuracy',
        body: 'An HMS reduces errors and improves accuracy by ensuring that patient records, billing, and other information is entered correctly and consistently.',
      },
      {
        title: 'Improved Patient Care',
        body: 'An HMS ensures that accurate and up-to-date patient information is available to healthcare providers, enabling them to provide better patient care.',
      },
      {
        title: 'Cost Savings',
        body: 'An HMS can help healthcare providers control costs by reducing waste, managing inventory effectively, and streamlining operations.',
      },
    ],
    challengesTitle: 'Challenges in Implementing a Hospital Management System',
    challenges: [
      'Integration: Integrating the HMS with existing software applications can be challenging, particularly if healthcare providers are using outdated software.',
      'Training: To fully benefit from an HMS, healthcare providers need to be trained on how to use it effectively. This can require a significant investment of time and resources.',
      'Data Security: With sensitive patient and business data being stored in the system, healthcare providers need to ensure that the system is secure and protected against potential data breaches.',
      'Customization: Healthcare providers may require the HMS to be customized to their specific needs, which can add to the cost and complexity of implementing the system.',
    ],
    featuresTitle: 'Key Features of Hospital Management System',
    features: [
      {
        title: 'Patient Management',
        body: 'An HMS allows healthcare providers to manage patient records, including their medical history, diagnosis, treatment plans, and test results. This information is stored in a centralized database, making it easily accessible to authorized personnel.',
      },
      {
        title: 'Appointment Scheduling',
        body: 'An HMS allows patients to book appointments with doctors, nurses, or other healthcare professionals, and enables healthcare providers to manage their schedules effectively. This feature ensures that patients are seen promptly and that healthcare providers can manage their time efficiently.',
      },
      {
        title: 'Billing and Payment',
        body: 'An HMS enables healthcare providers to manage patient billing and payment, including insurance claims and payments. This feature allows healthcare providers to manage their revenue streams effectively and ensures that patients receive accurate and timely bills.',
      },
      {
        title: 'Inventory Management',
        body: 'An HMS allows healthcare providers to manage their inventory of medical supplies, drugs, and other consumables effectively. This feature ensures that supplies are available when needed, and helps to reduce waste and control costs.',
      },
      {
        title: 'Electronic Medical Records',
        body: 'An HMS stores patient medical records electronically, making them easily accessible to healthcare providers. This feature ensures that accurate and up-to-date patient information is available at all times, helping to improve patient care and reduce errors.',
      },
      {
        title: 'Better Decision-Making',
        body: 'An HMS provides healthcare providers with access to real-time data and analytics, enabling them to make informed decisions and improve their operations over time.',
      },
    ],
    closingTitle: 'Smarter Care Starts Here',
    closingBody:
      'An HMS can help healthcare providers to manage their operations effectively, improve patient care, and control costs. While there are challenges in implementing the system, the benefits of using an HMS outweigh the challenges. By investing in an HMS, healthcare providers can improve efficiency, reduce errors, and make data-driven decisions to achieve long-term success.',
    ctaLabel: 'Book a Demo!',
  },
  {
    slug: 'crm-management-system',
    name: 'CRM Management System',
    purpose:
      'A powerful tool to manage customer data, communication, sales pipelines, and support — improving overall customer engagement.',
    image: '/images/products/crm.webp',
    hero: 'CRM System',
    intro:
      'Customer relationship management (CRM) is a business strategy that involves managing interactions with customers to build long-lasting relationships. The goal of CRM is to improve customer satisfaction, increase customer loyalty, and ultimately drive business growth. With the rise of digital technology, CRM has become increasingly important for businesses of all sizes and across all industries.',
    benefitsTitle: 'The Benefits of a CRM Management System',
    benefits: [
      {
        title: 'Contact Management',
        body: 'A CRM system allows businesses to store and manage customer contact information, including names, addresses, phone numbers, and email addresses. This information is easily accessible and can be used to personalize communication with customers.',
      },
      {
        title: 'Sales Management',
        body: 'A CRM system allows businesses to manage their sales activities, including lead tracking, opportunity management, and sales forecasting. This information is critical for businesses to make informed decisions about their sales strategies.',
      },
      {
        title: 'Analytics and Reporting',
        body: 'A CRM system provides businesses with valuable data and analytics on their customer interactions, sales, and marketing activities. This information is critical for businesses to make data-driven decisions and continually improve their customer relationship strategies.',
      },
      {
        title: 'Customer Support',
        body: 'A CRM system can be used to manage customer support activities, including ticketing, customer service, and issue resolution. This feature is critical for businesses to maintain customer satisfaction and loyalty.',
      },
    ],
    challengesTitle: 'Challenges in Implementing Customer Relationship Management',
    challenges: [
      'Integration: Integrating a CRM system with existing software applications can be challenging, particularly if businesses are using outdated software.',
      'Data Quality: To fully benefit from a CRM system, businesses need to ensure that their customer data is accurate and up-to-date. This can be challenging if the data is stored across multiple systems.',
      'Training: To fully benefit from a CRM system, businesses need to train their employees on how to use the system effectively. This can require a significant investment of time and resources.',
      'Customization: Businesses may require the CRM system to be customized to their specific needs, which can add to the cost and complexity of implementing the system.',
    ],
    featuresTitle: 'Key Features of CRM Management System',
    features: [
      {
        title: 'Improved Customer Satisfaction',
        body: 'A CRM system allows businesses to personalize their communication with customers and provide timely and targeted support. This helps to improve customer satisfaction and loyalty.',
      },
      {
        title: 'Increased Sales',
        body: 'A CRM system helps businesses to identify new sales opportunities, track leads, and manage the sales process effectively. This can result in increased revenue and business growth.',
      },
      {
        title: 'Cost Savings',
        body: 'A CRM system can help businesses to reduce costs by automating repetitive tasks, improving efficiency, and streamlining operations.',
      },
      {
        title: 'Improved Collaboration',
        body: 'A CRM system enables businesses to collaborate across teams and departments, improving communication and overall business effectiveness.',
      },
      {
        title: 'Data-Driven Decisions',
        body: 'A CRM system provides businesses with valuable data and analytics, enabling them to make informed decisions and continually improve their customer relationship strategies.',
      },
      {
        title: 'Marketing Automation',
        body: 'A CRM system can be used to automate marketing activities, including email campaigns, social media marketing, and lead generation. This feature helps businesses to reach out to customers in a timely and targeted manner.',
      },
    ],
    closingTitle: 'Strengthen Every Customer Connection',
    closingBody:
      'CRM is a critical business strategy for businesses looking to improve customer satisfaction, increase customer loyalty, and drive business growth. By investing in a CRM system, businesses can personalize their communication with customers, automate marketing and sales activities, and provide timely and targeted support. While there are challenges in implementing a CRM system, the benefits of using a CRM system outweigh the challenges. By continually improving their customer relationship strategies, businesses can achieve long-term success and growth.',
    ctaLabel: 'Book a Demo!',
  },
  {
    slug: 'gym-management-system',
    name: 'Gym Management System',
    purpose:
      'An easy-to-use platform to manage memberships, billing, trainer schedules, and daily gym activities in one place.',
    image: '/images/products/gym.webp',
    hero: 'GYM Management System',
    intro:
      'Gym management systems are software applications designed to help gym owners and managers streamline their operations and improve the overall customer experience. With the rise of digital technology, gym management systems have become increasingly important for gym owners and managers who want to stay competitive in the fitness industry.',
    benefitsTitle: 'Benefits of Gym Management Systems',
    benefits: [
      {
        title: 'Improved Customer Experience',
        body: 'A gym management system allows gym members to schedule and book classes and appointments online, reducing wait times and improving the overall customer experience.',
      },
      {
        title: 'Increased Efficiency',
        body: 'A gym management system streamlines administrative tasks, including payment processing and staff management, reducing workload and increasing efficiency.',
      },
      {
        title: 'Data-Driven Decisions',
        body: 'A gym management system provides gym owners and managers with valuable data and analytics, enabling them to make informed decisions and continually improve operations.',
      },
      {
        title: 'Increased Customer Engagement',
        body: 'A gym management system provides gym owners and managers with valuable data and analytics on customer engagement, enabling them to personalize their communication with members and improve engagement.',
      },
    ],
    challengesTitle: 'Challenges in Implementing Gym Management Systems',
    challenges: [
      'Integration: Integrating a gym management system with existing software applications can be challenging, particularly if gyms are using outdated software.',
      'Data Quality: To fully benefit from a gym management system, gyms need to ensure that their customer data is accurate and up-to-date. This can be challenging if the data is stored across multiple systems.',
      'Training: To fully benefit from a gym management system, gym staff need to be trained on how to use the system effectively. This can require a significant investment of time and resources.',
      'Customization: Gyms may require the gym management system to be customized to their specific needs, which can add to the cost and complexity of implementing the system.',
    ],
    featuresTitle: 'Key Features of GYM Management System',
    features: [
      {
        title: 'Membership Management',
        body: 'A gym management system allows gym owners and managers to manage membership details, including membership status, payment history, and member preferences. This information is critical for providing a personalized customer experience.',
      },
      {
        title: 'Scheduling and Booking',
        body: 'A gym management system allows gym members to schedule and book classes and appointments online. This feature helps to reduce administrative workload and improve the overall customer experience.',
      },
      {
        title: 'Staff Management',
        body: 'A gym management system enables gym owners and managers to manage their staff details, including schedules, work hours, and payroll. This information is critical for managing staff effectively and ensuring the smooth running of the gym.',
      },
      {
        title: 'Payment Processing',
        body: 'A gym management system allows gym owners and managers to process payments for membership fees, classes, and appointments. This feature helps to streamline the payment process and reduce administrative workload.',
      },
      {
        title: 'Reporting and Analytics',
        body: 'A gym management system provides gym owners and managers with valuable data and analytics on membership, revenue, and customer engagement. This information is critical for making informed business decisions and continually improving operations.',
      },
      {
        title: 'Marketing & Engagement Tools',
        body: 'A gym management system can help gyms promote their services through automated emails, promotional offers, and member engagement campaigns. These tools support customer retention and help boost overall membership growth.',
      },
    ],
    closingTitle: 'Power Up Your Fitness Management',
    closingBody:
      'Gym management systems are a critical tool for gym owners and managers looking to streamline operations, improve the customer experience, and stay competitive in the fitness industry. By investing in a gym management system, gym owners and managers can manage memberships, schedule classes and appointments, process payments, and gain valuable data and analytics. While there are challenges in implementing a gym management system, the benefits of using a gym management system outweigh the challenges. By continually improving their gym operations, gym owners and managers can achieve long-term success and growth.',
    ctaLabel: 'Book a Demo!',
  },
  {
    slug: 'social-media-scheduling-system',
    name: 'Social Media Scheduling System',
    purpose:
      'A simple tool to schedule posts, manage content, and track performance across multiple social platforms effortlessly.',
    image: '/images/products/social.webp',
    hero: 'Social Media Scheduling System',
    intro:
      'In today’s digital age, social media has become an essential tool for businesses to promote their brand, connect with customers, and increase their online presence. However, maintaining a strong and consistent social media presence can be time-consuming and overwhelming, especially for small businesses with limited resources. This is where social media scheduling systems come in, allowing businesses to schedule their social media posts in advance and save time.',
    benefitsTitle: 'Benefits of Social Media Scheduling Systems',
    benefits: [
      {
        title: 'Increases Efficiency',
        body: 'Social media scheduling systems allow businesses to manage multiple social media platforms from a single interface, streamlining the process and increasing efficiency.',
      },
      {
        title: 'Increases Consistency',
        body: 'With a social media scheduling system, businesses can maintain a consistent posting schedule, ensuring that their content is posted at regular intervals. This consistency helps to increase engagement and build brand awareness.',
      },
      {
        title: 'Improves Engagement',
        body: 'By scheduling posts in advance, businesses can ensure that their content is posted at optimal times for their audience, increasing engagement and reach.',
      },
      {
        title: 'Allows for Strategic Planning',
        body: 'Social media scheduling systems allow businesses to plan their content in advance and align it with their overall marketing strategy. This means that businesses can ensure that their social media content is aligned with their brand and messaging.',
      },
    ],
    challengesTitle: 'Challenges in Implementing a Social Media Scheduling System',
    challenges: [
      'Over-reliance on Automation: While social media scheduling systems are great for saving time and increasing efficiency, businesses should not rely solely on automation. It is important to ensure that the content being shared is still relevant and engaging, and that there is still a human element in the process.',
      'Monitoring Engagement: It is important to monitor engagement and respond to comments and messages in a timely manner, even when using a social media scheduling system. This ensures that customers feel heard and valued, and that their engagement is being recognized.',
      'Adaptability: Social media platforms are constantly changing and evolving, which means that businesses need to be adaptable and willing to adjust their content and scheduling strategies as needed.',
    ],
    featuresTitle: 'What is a Social Media Scheduling System?',
    features: [
      {
        title: 'Schedule posts in advance',
        body: 'A social media scheduling system is a tool that allows businesses to schedule social media posts in advance. This means that businesses can plan their social media content in advance, set a schedule, and let the software do the rest.',
      },
      {
        title: 'Publish across platforms',
        body: 'The scheduling system will automatically publish the content on the specified date and time across multiple social media platforms, such as Facebook, Instagram, Twitter, LinkedIn, and others.',
      },
      {
        title: 'Analytics & Reporting',
        body: 'Track performance across multiple social platforms so you can see what is working and adjust the next posts.',
      },
    ],
    closingTitle: 'Schedule Smarter, Grow Faster',
    closingBody:
      'Social media scheduling systems are an essential tool for businesses looking to maintain a consistent and engaging social media presence. By scheduling posts in advance, businesses can save time, increase efficiency, and focus on other important tasks. However, it is important to ensure that there is still a human element in the process, and to monitor engagement and adapt the strategy as needed. With the right social media scheduling system and strategy, businesses can effectively engage with their audience, increase brand awareness, and achieve long-term success.',
    ctaLabel: 'Book a Demo!',
  },
];
