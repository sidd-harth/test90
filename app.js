const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// DEMO 1: Secret Scanning
// This is a high-entropy mock AWS credential.
// GitHub Secret Scanning will detect this pattern instantly upon push.
// ==========================================
const AWS_ACCESS_KEY_ID = "AKIAIOSFODNN7EXAMPLE"; 
const AWS_SECRET_ACCESS_KEY = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"; 
const my_test_token = "ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx";
const github_pat_token = "github_pat_wJalrXUtnFEMIwJalrXUtnFEMIwJalrXUtnFEMI"
const github_pat_toke2n = "github_pat_wJalrXUtnFEMIwJalrXUtnFEMIwJalrXUtnFEMI"

const github_pat_token = "github_pat_wJalrXUtnFEMIwJalrXUtnFEMIwJalrXUtnFEMI"


app.get('/', (req, res) => {
    res.send('GHAS Demo App is running.');
});

// ==========================================
// DEMO 2: CodeQL (Static Analysis / SAST)
// This endpoint takes unvalidated user input (req.query.file) 
// and passes it directly to res.sendFile(), allowing path traversal.
// CodeQL will flag this as "Arbitrary file write/read".
// ==========================================
app.get('/download', (req, res) => {
    const filename = req.query.file;
    
    // Vulnerable path resolution (unsafe)
    const unsafePath = path.join(__dirname, 'public', filename);
    
    res.sendFile(unsafePath);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
