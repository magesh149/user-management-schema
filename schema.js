const mongoose = require("mongoose");
const User = require("./schema");

const MONGO_URI = "mongodb+srv://magesh:Magesh123a_142006@cluster0.wxa4zeb.mongodb.net/userDB?retryWrites=true&w=majority";

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("✅ Connected to MongoDB Atlas!");

    const newUser = await User.create({
      username: "john_doe",
      email: "john@example.com",
      password: "hashedpassword123",
      roles: ["user", "admin"],
      profile: {
        firstName: "John",
        lastName: "Doe",
        age: 28,
      },
      lastLogin: new Date(),
    });

    console.log("🎉 User created successfully:");
    console.log(newUser);
    await mongoose.connection.close();
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
