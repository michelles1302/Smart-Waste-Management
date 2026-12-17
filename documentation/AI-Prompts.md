# AI Assistance Log

Use this as a sample record. Keep only prompts that you actually used, and update the verification notes to describe what you personally checked or changed.

## Prompt 1 — Project architecture
**Prompt:** "Help me plan a beginner-friendly MERN application for a Smart Waste Management System with User and Admin roles. Keep the features within a basic coursework scope."

**How I checked it:** Compared the proposed folder structure and feature list with the assignment requirements and removed features that were outside scope.

## Prompt 2 — Backend authentication
**Prompt:** "Explain and help implement Express registration and login using Mongoose, bcrypt password hashing and JWT authentication. Public registration must not allow users to choose the Admin role."

**How I checked it:** Tested registration and login with Postman, checked that the stored password is hashed, tried invalid credentials and verified that a normal registration cannot create an Admin.

## Prompt 3 — Report authorization
**Prompt:** "Help create protected Express CRUD routes for waste reports. Users should only see and edit their own reports while status is Reported; admins can view all reports and update status."

**How I checked it:** Tested requests with User and Admin tokens, tried accessing another user's report and checked that edit/delete restrictions are enforced.

## Responsible use
AI-generated code is a starting point, not proof of correctness. I reviewed the code, ran the application, tested validation and role permissions, and corrected issues found during testing.
