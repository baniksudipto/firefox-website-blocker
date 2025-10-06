# 🚫 Simple Website Blocker (Firefox WebExtension)

This extension blocks a configurable list of websites by redirecting the user to a custom blocked.html page. The list is stored persistently using the browser.storage.local API and initialized from config.json.

## 🚀 Getting Started

Prerequisites

    Mozilla Firefox browser.

## Project Structure

Ensure your directory contains the following four files:

/website-blocker
  |-- manifest.json
  |-- background.js
  |-- blocked.html
  |-- config.json

1. Configuration

The initial list of blocked domains is set in config.json. This file is only read during the extension's first run.

Example config.json

JSON

{
  "default_blocked_urls": [
    "youtube.com",
    "facebook.com",
    "instagram.com"
  ]
}

2. Load the Extension

    Open Debugging: In Firefox, navigate to:

    about:debugging#/runtime/this-firefox

    Load Add-on: Click the Load Temporary Add-on... button.

    Select Manifest: Navigate to your website-blocker folder and select the manifest.json file.

3. Testing and Updating the Blocked List

To change the blocked list after the initial load, you must update the persistent storage via the browser console.

    Open Extension Console:

        Go back to about:debugging#/runtime/this-firefox.

        Click the Inspect button next to your extension.

    Run Update Command: In the Console tab, run this command with your desired list:
    JavaScript

// Define the complete list of sites you want blocked
const newBlockedList = [
  "newsite.com", 
  "anothersite.net"
];

browser.storage.local.set({ "blocked_urls": newBlockedList })
  .then(() => {
    console.log("Blocked sites list successfully updated!");
  });

Test: Navigate to a new blocked site (e.g., https://www.newsite.com) to confirm the redirect.