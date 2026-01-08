import User from "../models/User.js";

const users = [
  {
    name: "Rajesh Kumar",
    dateOfBirth: "1990-05-15",
    email: "rajesh.kumar@gmail.com",
    password: "Rajesh@123",
  },
  {
    name: "Priya Sharma",
    dateOfBirth: "1995-08-22",
    email: "priya.sharma@yahoo.com",
    password: "Priya#1995",
  },
  {
    name: "Amit Patel",
    dateOfBirth: "1988-11-30",
    email: "amit.patel@hotmail.com",
    password: "AmitP@888",
  },
  {
    name: "Sneha Singh",
    dateOfBirth: "1992-03-10",
    email: "sneha.singh@gmail.com",
    password: "Sneha_1992",
  },
  {
    name: "Vikram Reddy",
    dateOfBirth: "1985-07-18",
    email: "vikram.reddy@outlook.com",
    password: "Vikram@85",
  },
  {
    name: "Anjali Desai",
    dateOfBirth: "1998-12-05",
    email: "anjali.desai@gmail.com",
    password: "AnjaliD98#",
  },
  {
    name: "Rahul Verma",
    dateOfBirth: "1993-06-25",
    email: "rahul.verma@yahoo.com",
    password: "RahulV@93",
  },
  {
    name: "Meera Nair",
    dateOfBirth: "1991-09-14",
    email: "meera.nair@gmail.com",
    password: "Meera@914",
  },
  {
    name: "Arun Joshi",
    dateOfBirth: "1987-04-20",
    email: "arun.joshi@hotmail.com",
    password: "ArunJ_87",
  },
  {
    name: "Pooja Gupta",
    dateOfBirth: "1996-01-08",
    email: "pooja.gupta@gmail.com",
    password: "Pooja#1996",
  },
  {
    name: "Sanjay Malhotra",
    dateOfBirth: "1989-10-12",
    email: "sanjay.malhotra@yahoo.com",
    password: "Sanjay@89",
  },
  {
    name: "Kavita Rao",
    dateOfBirth: "1994-02-28",
    email: "kavita.rao@gmail.com",
    password: "KavitaR@94",
  },
  {
    name: "Deepak Iyer",
    dateOfBirth: "1997-07-03",
    email: "deepak.iyer@outlook.com",
    password: "Deepak@97",
  },
  {
    name: "Swati Choudhury",
    dateOfBirth: "1990-11-19",
    email: "swati.choudhury@gmail.com",
    password: "Swati#1990",
  },
  {
    name: "Manish Tiwari",
    dateOfBirth: "1986-08-09",
    email: "manish.tiwari@yahoo.com",
    password: "ManishT_86",
  },
  {
    name: "Neha Kapoor",
    dateOfBirth: "1995-04-16",
    email: "neha.kapoor@gmail.com",
    password: "NehaK@95",
  },
  {
    name: "Ravi Shankar",
    dateOfBirth: "1984-12-22",
    email: "ravi.shankar@hotmail.com",
    password: "RaviS@84",
  },
  {
    name: "Sunita Menon",
    dateOfBirth: "1993-03-07",
    email: "sunita.menon@gmail.com",
    password: "Sunita#93",
  },
  {
    name: "Karthik Srinivasan",
    dateOfBirth: "1991-06-14",
    email: "karthik.srinivasan@yahoo.com",
    password: "Karthik@91",
  },
  {
    name: "Ananya Bose",
    dateOfBirth: "1998-09-30",
    email: "ananya.bose@gmail.com",
    password: "AnanyaB98",
  },
  {
    name: "Vivek Mehra",
    dateOfBirth: "1989-05-11",
    email: "vivek.mehra@outlook.com",
    password: "VivekM_89",
  },
  {
    name: "Tanvi Deshpande",
    dateOfBirth: "1996-02-25",
    email: "tanvi.deshpande@gmail.com",
    password: "Tanvi@96",
  },
  {
    name: "Harish Pillai",
    dateOfBirth: "1987-10-08",
    email: "harish.pillai@yahoo.com",
    password: "Harish#87",
  },
  {
    name: "Radhika Chatterjee",
    dateOfBirth: "1994-07-19",
    email: "radhika.chatterjee@gmail.com",
    password: "Radhika@94",
  },
  {
    name: "Nitin Saxena",
    dateOfBirth: "1992-01-14",
    email: "nitin.saxena@hotmail.com",
    password: "NitinS_92",
  },
  {
    name: "Isha Khanna",
    dateOfBirth: "1999-08-03",
    email: "isha.khanna@gmail.com",
    password: "Isha#1999",
  },
  {
    name: "Prakash Nambiar",
    dateOfBirth: "1985-04-27",
    email: "prakash.nambiar@yahoo.com",
    password: "Prakash@85",
  },
  {
    name: "Shruti Agarwal",
    dateOfBirth: "1997-11-12",
    email: "shruti.agarwal@gmail.com",
    password: "ShrutiA97",
  },
  {
    name: "Gautam Bannerjee",
    dateOfBirth: "1988-03-05",
    email: "gautam.bannerjee@outlook.com",
    password: "Gautam_88",
  },
  {
    name: "Mona Subramanian",
    dateOfBirth: "1995-06-29",
    email: "mona.subramanian@gmail.com",
    password: "Mona@95",
  },
  {
    name: "Alok Mishra",
    dateOfBirth: "1990-09-17",
    email: "alok.mishra@yahoo.com",
    password: "AlokM#90",
  },
  {
    name: "Jyoti Venkatesh",
    dateOfBirth: "1993-12-08",
    email: "jyoti.venkatesh@gmail.com",
    password: "JyotiV@93",
  },
  {
    name: "Suresh Gowda",
    dateOfBirth: "1986-05-23",
    email: "suresh.gowda@hotmail.com",
    password: "Suresh_86",
  },
  {
    name: "Preeti Chavan",
    dateOfBirth: "1998-02-14",
    email: "preeti.chavan@gmail.com",
    password: "Preeti#98",
  },
  {
    name: "Rohan Kapoor",
    dateOfBirth: "1991-10-31",
    email: "rohan.kapoor@yahoo.com",
    password: "Rohan@91",
  },
  {
    name: "Lata Prasad",
    dateOfBirth: "1994-04-09",
    email: "lata.prasad@gmail.com",
    password: "LataP@94",
  },
  {
    name: "Varun Das",
    dateOfBirth: "1996-07-26",
    email: "varun.das@outlook.com",
    password: "VarunD_96",
  },
  {
    name: "Madhuri Sen",
    dateOfBirth: "1989-01-18",
    email: "madhuri.sen@gmail.com",
    password: "Madhuri@89",
  },
  {
    name: "Anil Thakur",
    dateOfBirth: "1987-08-07",
    email: "anil.thakur@yahoo.com",
    password: "Anil#87",
  },
  {
    name: "Ritu Banerjee",
    dateOfBirth: "1997-03-22",
    email: "ritu.banerjee@gmail.com",
    password: "RituB@97",
  },
  {
    name: "Dinesh Ranganathan",
    dateOfBirth: "1992-11-05",
    email: "dinesh.ranganathan@hotmail.com",
    password: "Dinesh_92",
  },
  {
    name: "Simran Kaur",
    dateOfBirth: "1999-05-19",
    email: "simran.kaur@gmail.com",
    password: "Simran#99",
  },
  {
    name: "Ashok Naidu",
    dateOfBirth: "1984-09-28",
    email: "ashok.naidu@yahoo.com",
    password: "Ashok@84",
  },
  {
    name: "Pallavi Trivedi",
    dateOfBirth: "1995-12-11",
    email: "pallavi.trivedi@gmail.com",
    password: "PallaviT95",
  },
  {
    name: "Mohanlal Mehta",
    dateOfBirth: "1988-06-04",
    email: "mohanlal.mehta@outlook.com",
    password: "Mohan_88",
  },
  {
    name: "Aditi Ghosh",
    dateOfBirth: "1996-10-21",
    email: "aditi.ghosh@gmail.com",
    password: "Aditi@96",
  },
  {
    name: "Siddharth Roy",
    dateOfBirth: "1993-02-16",
    email: "siddharth.roy@yahoo.com",
    password: "Siddharth#93",
  },
  {
    name: "Nandini Krishnan",
    dateOfBirth: "1998-07-09",
    email: "nandini.krishnan@gmail.com",
    password: "NandiniK98",
  },
  {
    name: "Bharat Chopra",
    dateOfBirth: "1990-04-02",
    email: "bharat.chopra@hotmail.com",
    password: "Bharat_90",
  },
  {
    name: "Tanya Sharma",
    dateOfBirth: "1997-01-27",
    email: "tanya.sharma@gmail.com",
    password: "Tanya@97",
  },
];

const seedUsers = async () => {
  try {
    // IMPORTANT: Check if users already exist to prevent duplicates
    const existingUsers = await User.find({
      email: { $in: users.map((user) => user.email) },
    });

    if (existingUsers.length > 0) {
        const error = {
        success: false,
        message: "Some users already exist in the database",
        existingEmails: existingUsers.map((user) => user.email),
        existingCount: existingUsers.length,
      }
      console.log(error);
    }

    // Validate each user before insertion
    const validationErrors = [];
    const validUsers = [];

    for (const userData of users) {
      // Basic validation
      if (
        !userData.name ||
        !userData.dateOfBirth ||
        !userData.email ||
        !userData.password
      ) {
        validationErrors.push(
          `Missing required fields for ${userData.email || "unknown user"}`
        );
        continue;
      }

      if (userData.password.length < 6) {
        validationErrors.push(`Password too short for ${userData.email}`);
        continue;
      }

      // Validate date format (YYYY-MM-DD)
      const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dateRegex.test(userData.dateOfBirth)) {
        validationErrors.push(`Invalid date format for ${userData.email}`);
        continue;
      }

      validUsers.push(userData);
    }

    if (validationErrors.length > 0) {
      const error = {
        success: false,
        message: "Validation errors found",
        errors: validationErrors,
        validUsersCount: validUsers.length,
      }
      console.log(error);
    }

    // Insert all users
    const insertedUsers = await User.insertMany(validUsers);

    // Format response to hide passwords
    const formattedUsers = insertedUsers.map((user) => ({
      id: user._id,
      name: user.name,
      dateOfBirth: user.dateOfBirth,
      email: user.email,
      createdAt: user.createdAt,
    }));

    const success = {
      success: true,
      message: `${insertedUsers.length} users seeded successfully`,
      totalAttempted: users.length,
      insertedCount: insertedUsers.length,
      skippedCount: users.length - insertedUsers.length,
      users: formattedUsers,
    }
    console.log(success);
  } catch (error) {
    console.error("Seed error:", error);

    // Handle duplicate key error (in case of race condition)
    if (error.code === 11000) {
      const error = {
        success: false,
        message: "Duplicate users found in the database",
        error: error.message,
      }
      console.log(error);
    }

    // Handle validation errors
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((err) => err.message);
      const error = {
        success: false,
        message: "Validation failed during insertion",
        errors: messages,
      }
      console.log(error);
    }
  }
};
console.log("inserting users...");
await seedUsers();

