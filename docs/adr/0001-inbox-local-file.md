# Inbox is a local file

The contact Inbox stores messages in `data/messages.json` on the machine that runs the server. A hosted database was the alternative. This portfolio has one reader and no accounts, so a file is enough on Amir's computer and in local development. The file does not survive on Vercel's ephemeral disk; moving the same Inbox to a hosted database belongs to deploy, not to the first build.
