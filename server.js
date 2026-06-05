const express = require("express");                             //framework for creating web servers and api
const path = require("path");                                   //used to create file paths across OS. (public/html files)
const mongoose = require("mongoose");
const Student = require("./models/Student");
const session = require("express-session");                     //for maintaining login sessions

const app = express();                              //creates express app object
const port = 3000;

//MARK: MIDDLEWARE
app.use(express.static('public'));                  //used to access files inside public folder.      //this is dangerous because using .html we can access protected routes.
app.use(express.json());                            //used to convert incoming JSON into JAVASCRIPT object.     //JSON Middleware
app.use(session({                                   //Session Middleware
    secret: "student_app_secret",
    resave: false,                                  //avoid saving session if unchanged
    saveUninitialized: false                        //dont create empty session, only if logged in create session
}));                                                //A session allows the server to remember information about a user across multiple requests.    

//avoids saving protected pages
app.use((req, res, next) => {                       //avoid caching protected pages.
    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, proxy-revalidate"
    );
    res.set("Pragma", "no-cache");
    res.set("Expires", "0");
    next();                                         //if next() is not called request gets stuck and browser keeps loading forever.
});


mongoose.connect("mongodb+srv://malavikaprakashbb_db_user:Xo2v50bYAhhOH52x@cluster0.fnxfzdi.mongodb.net/?appName=Cluster0")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    })  


function isLoggedIn(req, res, next) {              //if unauthorized access redirect to login. use at all routes
    if (req.session.logged_in) {
        next();
    } else {
        res.redirect("/");
    }
}


//MARK: ROUTES
app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "login.html")
    );
});

app.get("/addStudent", isLoggedIn, (req, res) => {
    res.sendFile(
        path.join(__dirname, "public", "addStudent.html")
    );
});

app.get("/viewStudents", isLoggedIn, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "viewStudents.html"));
});

app.get("/students", isLoggedIn, async (req, res) => {
    const students = await Student.find();             //fetches all data from db.
    res.json(students);
})

app.get("/logout", (req, res) => {
    req.session.destroy(() => {                        //deletes session
        res.redirect("/");
    })
})

//MARK: APIs
app.post("/login", (req, res) => {
    const {username, password} = req.body;

    console.log(username);
    console.log(password);

    if (username === "admin" && password == "0000") {
        req.session.logged_in = true;
        req.session.user = username;

        res.json({
            message: "Login Successful",
            success: true
        });
    } else {
        res.json({
            message: "Invalid Credentials",
            success: false
        });
    }
})

app.post("/student", isLoggedIn, async (req, res) => {
    try {
        const { name, rollNo, mark1, mark2, mark3 } = req.body;

        // Name validation
        if (!name || !/^[A-Za-z ]+$/.test(name)) {
            return res.json({
                success: false,
                message: "Invalid name"
            });
        }

         // Roll number validation
        if (!rollNo || !/^\d{3}$/.test(rollNo)) {
            return res.json({
                success: false,
                message: "Roll number must be exactly 3 digits"
            });
        }

        //Marks validation
        const marks = [mark1, mark2, mark3];

        for (const mark of marks) {
            if (
                mark === "" ||
                isNaN(mark) ||
                Number(mark) < 0 ||
                Number(mark) > 100
            ) {
                return res.json({
                    success: false,
                    message: "Marks must be between 0 and 100"
                });
            }
        }

        //Duplicate rollNo check
        const existingStudent = await Student.findOne({
            rollNo: req.body.rollNo
        });

        if (existingStudent) {
            return res.json({
                success: false,
                message: "Roll number already exists"
            })
        }

        //total, percentage and grade calculation
        const m1 = Number(mark1)
        const m2 = Number(mark2)
        const m3 = Number(mark3)
        const arrMarks = [m1, m2, m3]
        arrMarks.sort((a, b) => b - a); //decending sort
        const total = arrMarks[0] + arrMarks[1];

        const percentage = (total / 200) * 100;

        let grade;

        if (percentage >= 90) {
            grade = "A+";
        } else if (percentage >= 80) {
            grade = "A";
        } else if (percentage >= 70) {
            grade = "B";
        } else if (percentage >= 60) {
            grade = "C";
        } else if (percentage >= 50) {
            grade = "D";
        } else {
            grade = "F";
        }


        const student = new Student({                   //name, rollNo, total etc are the variables in the scope. this is a shorthand method for creating objects. here this actually means  'name: name' that is 'object property: variable in scope'. if same names are used this can be written like this.
            name,
            rollNo,
            mark1: m1, 
            mark2: m2, 
            mark3: m3,
            total,
            percentage,
            grade
        });

        await student.save();

        res.json({
            success: true,
            message: "Student Saved",
            grade: grade
        });

    } catch (error) {
        console.log(error);

        res.json({
            success: false,
            message: "Failed to add student"
        })
    }
});


app.listen(port, () => {
    console.log("Server started on port 3000");
});