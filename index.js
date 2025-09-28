const express = require('express');
const { generateTasks } = require('./ai');
const { createIssue } = require('./github');

const app = express();
// GitHub webhooks send data as JSON. This line allows Express to parse it.
app.use(express.json());

const PORT = process.env.PORT || 3000;

// The main webhook endpoint
app.post('/webhook', async (req, res) => {
  const payload = req.body;

  // --- SAFETY CHECKS ---
  // We only want to run this when an issue is opened and has the 'epic' label.
  const isIssueOpened = payload.action === 'labeled';
  const hasEpicLabel = payload.label && payload.label.name === 'epic';

  if (!isIssueOpened || !hasEpicLabel) {
    return res.status(200).send('Event is not a labeled epic issue. Ignoring.');
  }

  // --- CORE LOGIC ---
  const issueTitle = payload.issue.title;
  const repoDetails = payload.repository;
  const owner = repoDetails.owner.login;
  const repo = repoDetails.name;

  console.log(`Processing epic: "${issueTitle}" in ${owner}/${repo}`);

  try {
    // 1. Get the list of tasks from the AI
    const tasks = await generateTasks(issueTitle);
    
    if (!tasks || tasks.length === 0) {
      console.log("AI returned no tasks. Exiting.");
      return res.status(200).send("AI returned no tasks.");
    }
    
    // 2. Loop through the tasks and create an issue for each one
    for (const task of tasks) {
      await createIssue(owner, repo, task.title);
    }
    
    res.status(200).send('Successfully created sub-tasks from epic.');
  } catch (error) {
    console.error("An error occurred in the main webhook handler:", error);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
