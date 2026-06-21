export const subjectsData = [
  {
    id: "dbms",
    name: "Database Management Systems",
    questions: [
      {
        id: 1,
        question: "What does ACID stand for in database transactions?",
        options: [
          "Atomicity, Consistency, Isolation, Durability",
          "Aggregation, Concurrency, Isolation, Durability",
          "Atomicity, Concurrency, Integrity, Durability",
          "Aggregation, Consistency, Integrity, Dependency",
        ],
        correctAnswer: 0,
        explanation:
          "ACID stands for Atomicity, Consistency, Isolation, and Durability. These properties ensure reliable processing of database transactions.",
      },
      {
        id: 2,
        question: "Which normal form eliminates transitive dependencies?",
        options: [
          "First Normal Form (1NF)",
          "Second Normal Form (2NF)",
          "Third Normal Form (3NF)",
          "Boyce-Codd Normal Form (BCNF)",
        ],
        correctAnswer: 2,
        explanation:
          "Third Normal Form (3NF) eliminates transitive dependencies, where a non-key attribute depends on another non-key attribute.",
      },
      {
        id: 3,
        question: "What type of join returns rows when there is at least one match in both tables?",
        options: ["Left Join", "Right Join", "Full Outer Join", "Inner Join"],
        correctAnswer: 3,
        explanation: "An Inner Join returns rows only when there is a match in both tables being joined.",
      },
      {
        id: 4,
        question: "Which of the following is NOT a type of database index?",
        options: ["B-Tree Index", "Bitmap Index", "Transactional Index", "Hash Index"],
        correctAnswer: 2,
        explanation:
          "Transactional Index is not a standard type of database index. Common index types include B-Tree, Bitmap, Hash, and Full-Text indexes.",
      },
      {
        id: 5,
        question: "What SQL command is used to implement changes to a database schema?",
        options: ["ALTER", "UPDATE", "MODIFY", "CHANGE"],
        correctAnswer: 0,
        explanation:
          "The ALTER command is used to add, delete, or modify columns in an existing table, or to add and drop constraints on an existing table.",
      },
    ],
  },
  {
    id: "os",
    name: "Operating Systems",
    questions: [
      {
        id: 6,
        question:
          "Which scheduling algorithm allocates the CPU first to the process with the shortest expected processing time?",
        options: ["First-Come, First-Served (FCFS)", "Shortest Job First (SJF)", "Priority Scheduling", "Round Robin"],
        correctAnswer: 1,
        explanation:
          "Shortest Job First (SJF) scheduling algorithm allocates the CPU to the process with the smallest expected processing time first.",
      },
      {
        id: 7,
        question: "What is thrashing in an operating system?",
        options: [
          "A type of computer virus",
          "Excessive paging, leading to performance degradation",
          "A method of disk defragmentation",
          "A technique to optimize CPU usage",
        ],
        correctAnswer: 1,
        explanation:
          "Thrashing occurs when a computer's virtual memory resources are overused, leading to a constant state of paging and page faults, inhibiting most application-level processing.",
      },
      {
        id: 8,
        question: "Which of the following is NOT a process state?",
        options: ["Ready", "Running", "Blocked", "Compiled"],
        correctAnswer: 3,
        explanation:
          "Compiled is not a process state. The main process states are New, Ready, Running, Blocked (or Waiting), and Terminated.",
      },
      {
        id: 9,
        question: "What is the purpose of a semaphore in operating systems?",
        options: [
          "To encrypt data",
          "To control access to shared resources",
          "To allocate memory",
          "To schedule processes",
        ],
        correctAnswer: 1,
        explanation:
          "A semaphore is a variable or abstract data type used to control access to a common resource by multiple processes in a concurrent system.",
      },
      {
        id: 10,
        question: "Which memory allocation strategy is most likely to suffer from external fragmentation?",
        options: ["Paging", "Segmentation", "Virtual memory", "Swapping"],
        correctAnswer: 1,
        explanation:
          "Segmentation can suffer from external fragmentation because memory is allocated in variable-sized segments, which can leave gaps of unused memory between allocated segments.",
      },
    ],
  },
  {
    id: "java",
    name: "Java Programming",
    questions: [
      {
        id: 11,
        question: "Which of the following is not a feature of Java?",
        options: [
          "Platform Independence",
          "Pointer Support",
          "Automatic Garbage Collection",
          "Object-Oriented Programming",
        ],
        correctAnswer: 1,
        explanation:
          "Java does not support pointers explicitly for memory safety. While Java uses references, it does not provide direct memory access through pointers as in C or C++.",
      },
      {
        id: 12,
        question: 'What is the output of: System.out.println("5" + 2);',
        options: ["7", "52", "5 + 2", "Compilation Error"],
        correctAnswer: 1,
        explanation:
          'In Java, when a string is concatenated with any other data type, the result is a string concatenation. So "5" + 2 results in the string "52".',
      },
      {
        id: 13,
        question: "Which keyword is used to inherit a class in Java?",
        options: ["implements", "extends", "inherits", "using"],
        correctAnswer: 1,
        explanation:
          "In Java, the 'extends' keyword is used to inherit a class. For example: class Child extends Parent { }.",
      },
      {
        id: 14,
        question: "What is the default value of a boolean variable in Java?",
        options: ["true", "false", "null", "0"],
        correctAnswer: 1,
        explanation: "The default value of a boolean variable in Java is false.",
      },
      {
        id: 15,
        question: "Which collection class allows duplicate elements and maintains insertion order?",
        options: ["HashSet", "TreeSet", "ArrayList", "HashMap"],
        correctAnswer: 2,
        explanation:
          "ArrayList allows duplicate elements and maintains the insertion order. HashSet and TreeSet don't allow duplicates, and HashMap is a key-value collection.",
      },
    ],
  },
  {
    id: "c",
    name: "C Programming",
    questions: [
      {
        id: 16,
        question: "Which of the following is not a valid C data type?",
        options: ["int", "float", "string", "char"],
        correctAnswer: 2,
        explanation:
          "In C, 'string' is not a built-in data type. Strings in C are represented as arrays of characters terminated by a null character ('\\0').",
      },
      {
        id: 17,
        question: 'What is the output of: printf("%d", 5/2);',
        options: ["2.5", "2", "3", "2.0"],
        correctAnswer: 1,
        explanation:
          "In C, when two integers are divided, the result is an integer (truncated). So 5/2 results in 2, not 2.5.",
      },
      {
        id: 18,
        question: "Which operator is used to access the value at an address in C?",
        options: ["&", "*", "->", "."],
        correctAnswer: 1,
        explanation: "The dereference operator (*) is used to access the value stored at a particular address in C.",
      },
      {
        id: 19,
        question: "What is the size of an int data type in C (on most 32-bit compilers)?",
        options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"],
        correctAnswer: 2,
        explanation: "On most 32-bit compilers, the size of an int in C is 4 bytes (32 bits).",
      },
      {
        id: 20,
        question: "Which function is used to allocate memory dynamically in C?",
        options: ["alloc()", "malloc()", "realloc()", "dealloc()"],
        correctAnswer: 1,
        explanation:
          "malloc() is used to allocate a specified amount of memory during program execution in C. It returns a pointer to the allocated memory.",
      },
    ],
  },
  {
    id: "python",
    name: "Python Programming",
    questions: [
      {
        id: 21,
        question: "What is the output of: print(3 * '7')",
        options: ["21", "777", "7 7 7", "Error"],
        correctAnswer: 1,
        explanation:
          "In Python, multiplying a string by an integer results in the string being repeated that many times. So 3 * '7' results in '777'.",
      },
      {
        id: 22,
        question: "Which of the following is an immutable data type in Python?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        correctAnswer: 3,
        explanation:
          "In Python, tuples are immutable, meaning their contents cannot be changed after creation. Lists, dictionaries, and sets are mutable.",
      },
      {
        id: 23,
        question: "What does the 'self' parameter in a class method refer to?",
        options: [
          "The class itself",
          "The instance of the class",
          "The parent class",
          "The module containing the class",
        ],
        correctAnswer: 1,
        explanation:
          "In Python, 'self' refers to the instance of the class. It is used to access variables and methods of the class in which it is used.",
      },
      {
        id: 24,
        question: "Which of the following is used to handle exceptions in Python?",
        options: ["try-except", "try-catch", "if-else", "for-in"],
        correctAnswer: 0,
        explanation:
          "In Python, the try-except block is used to handle exceptions. The try block contains code that might raise an exception, and the except block contains code that handles the exception.",
      },
      {
        id: 25,
        question: "What is the output of: print(list(range(5)))",
        options: ["[0, 1, 2, 3, 4, 5]", "[0, 1, 2, 3, 4]", "[1, 2, 3, 4, 5]", "[5, 4, 3, 2, 1]"],
        correctAnswer: 1,
        explanation:
          "In Python, range(5) generates numbers from 0 to 4 (5 numbers). So list(range(5)) results in [0, 1, 2, 3, 4].",
      },
    ],
  },
]
