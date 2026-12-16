
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Sample interview applicants
let applicants = [
    { id: 1, name: "Aishwarya", stage: "Screening" },
    { id: 2, name: "Rahul", stage: "Technical Round 1" },
    { id: 3, name: "Priya", stage: "HR Round" }
];

// Valid interview stages
const validStages = [
    "Screening",
    "Technical Round 1",
    "Technical Round 2",
    "HR Round",
    "Offered",
    "Rejected"
];

// Home route
app.get("/", (req, res) => {
    res.send("Interview Status Tracking API is running!");
});

// POST API - Add a new applicant
app.post("/applicants", (req, res) => {
    const { name, stage } = req.body;

    if (!name || !stage) {
        return res.status(400).json({
            message: "Name and stage are required"
        });
    }

    if (!validStages.includes(stage)) {
        return res.status(400).json({
            message: "Invalid interview stage",
            validStages: validStages
        });
    }

    const newApplicant = {
        id: applicants.length + 1,
        name: name,
        stage: stage
    };

    applicants.push(newApplicant);

    res.status(201).json({
        message: "Applicant added successfully",
        applicant: newApplicant
    });
});

// GET API - Display all applicants
app.get("/applicants", (req, res) => {
    res.json({
        totalApplicants: applicants.length,
        applicants: applicants
    });
});

// GET API - Display one applicant
app.get("/applicants/:id", (req, res) => {
    const id = Number(req.params.id);

    const applicant = applicants.find(item => item.id === id);

    if (!applicant) {
        return res.status(404).json({
            message: "Applicant not found"
        });
    }

    res.json(applicant);
});

// PUT API - Update interview stage
app.put("/applicants/:id/stage", (req, res) => {
    const id = Number(req.params.id);
    const { stage } = req.body;

    const applicant = applicants.find(item => item.id === id);

    if (!applicant) {
        return res.status(404).json({
            message: "Applicant not found"
        });
    }

    if (!validStages.includes(stage)) {
        return res.status(400).json({
            message: "Invalid interview stage",
            validStages: validStages
        });
    }

    applicant.stage = stage;

    res.json({
        message: "Interview stage updated successfully",
        applicant: applicant
    });
});

// GET API - Dashboard statistics
app.get("/dashboard", (req, res) => {
    const stageCounts = {};

    validStages.forEach(stage => {
        stageCounts[stage] = 0;
    });

    applicants.forEach(applicant => {
        stageCounts[applicant.stage]++;
    });

    res.json({
        totalApplicants: applicants.length,
        stageCounts: stageCounts
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


