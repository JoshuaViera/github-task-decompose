AI-Powered GitHub Task Decomposer
This project is a simple, serverless application that uses an AI to automatically break down high-level GitHub issues (labeled as epic) into smaller, actionable sub-tasks.

How It Works
A user creates a new issue in a GitHub repository and adds the epic label.

This action triggers a webhook that sends the issue data to a deployed Vercel function.

The function calls the OpenAI API, prompting it to generate a list of technical sub-tasks based on the epic's title.

The function then uses the GitHub API to create a new issue for each of the generated sub-tasks.

Setup
Clone the repository.

Install dependencies: npm install

Create a .env file and add the following environment variables:

OPENAI_API_KEY: Your secret key from OpenAI.

GITHUB_TOKEN: A Personal Access Token (PAT) with repo scope.

Deploy to Vercel and add the environment variables to the project settings.

Configure the GitHub Webhook in your repository settings to point to the Vercel URL, subscribing only to "Issues" events.

Important Note: OpenAI Quota

During initial deployment, we diagnosed a 429 Insufficient Quota error from the OpenAI API. This occurs when the free trial credits on the OpenAI account have been exhausted.

Solution: To fix this, you must set up a payment method in the "Billing" section of your OpenAI account dashboard to enable pay-as-you-go access.