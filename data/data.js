export const programs = [
  { id: 1, name: "BS Computer Science" },
  { id: 2, name: "BS Information Technology" },
  { id: 3, name: "BS Artificial Intelligence" },
];

export const courses = {
  "BS Computer Science": ["DSA", "SE", "TOA"],
  "BS Information Technology": ["Cybersecurity", "DataScience"],
  "BS Artificial Intelligence": ["MachineLearning", "NLP"],
};

export const questions = {
  DSA: [
    {
      question: "Stack follows?",
      options: ["FIFO", "LIFO", "Tree", "Graph"],
      correctAnswer: "LIFO",
    },
    {
      question: "Queue follows?",
      options: ["LIFO", "FIFO", "Tree", "Graph"],
      correctAnswer: "FIFO",
    },
  ],
  SE: [
    {
      question: "SDLC stands for?",
      options: ["System Dev Life Cycle", "Software Dev Life Cycle", "None"],
      correctAnswer: "Software Dev Life Cycle",
    },
    {
      question:
        "Which SDLC model is best suited for projects with frequently changing requirements?",
      options: ["Waterfall", "Agile", "V-Model", " Spiral"],
      correctAnswer: "Agile",
    },
  ],
  TOA: [
    {
      question: "Which of the following is NOT a regular language?",
      options: [
        "Strings with equal number of 0s and 1s",
        "Strings ending with 01",
        "Strings starting with 1",
        "Strings containing only 0s",
      ],
      correctAnswer: "Strings with equal number of 0s and 1s",
    },
    {
      question: "In a DFA, the transition function produces:",
      options: [
        "One next state",
        "Multiple next states",
        "No next state",
        "Infinite states",
      ],
      correctAnswer: "One next state",
    },
  ],
  Cybersecurity: [
    {
      question: "Which of the following is NOT a type of malware?",
      options: ["Worm", "Trojan Horse", "Firewall", "Virus"],
      correctAnswer: "Firewall",
    },
    {
      question: "Phishing is primarily used to:",
      options: [
        "Encrypt data",
        "Steal sensitive information",
        "Clean viruses",
        "Scan networks",
      ],
      correctAnswer: "Steal sensitive information",
    },
  ],
  DataScience: [
    {
      question: "What is data science primarily concerned with?",
      options: [
        "Collecting data only",
        "Analyzing and interpreting data to extract insights",
        "Storing large databases",
        "Designing user interfaces",
      ],
      correctAnswer: "Analyzing and interpreting data to extract insights",
    },
    {
      question:
        "Which of the following is a key step in the data science lifecycle?",
      options: [
        "Data visualization",
        "Feature engineering",
        "Model deployment",
        "All of the above",
      ],
      correctAnswer: "All of the above",
    },
  ],
  MachineLearning: [
    {
      question: "What is overfitting in machine learning?",
      options: [
        "Fitting a model with insufficient data",
        "Fitting a model too closely to the training data (poor generalization)",
        "Using too few features",
        "Training only on the validation set",
      ],
      correctAnswer:
        "Fitting a model too closely to the training data (poor generalization)",
    },
    {
      question: "Which type of learning uses labeled training data?",
      options: [
        "Unsupervised learning",
        "Unsupervised learning",
        "Supervised learning",
        "Semi-supervised learning (partial)",
      ],
      correctAnswer: "Supervised learning",
    },
    {
      question: "Which algorithm is commonly used for classification tasks?",
      options: [
        "Logistic Regression",
        "Linear Regression",
        "K-Means Clustering",
        "Principal Component Analysis (PCA)",
      ],
      correctAnswer: "Logistic Regression",
    },
  ],
  NLP: [
    {
      question:
        "What is the primary goal of Natural Language Processing (NLP)?",
      options: [
        "Understanding and generating human language",
        "Image classification",
        "Numerical data visualization",
        "Database management",
      ],
      correctAnswer: "Understanding and generating human language",
    },
    {
      question: "Which of the following is NOT a typical NLP task?",
      options: [
        "Sentiment analysis",
        "Named entity recognition",
        "Speech recognition",
        "Image classification",
      ],
      correctAnswer: "Image classification",
    },
  ],
};
