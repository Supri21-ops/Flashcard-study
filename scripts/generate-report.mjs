import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const outputPath = resolve('Flashcard_Study_Web_App_Report.docx');

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function paragraph(text, options = {}) {
  const size = options.size || 24;
  const bold = options.bold ? '<w:b/>' : '';
  const color = options.color ? `<w:color w:val="${options.color}"/>` : '';
  const spacing = options.after ?? 160;
  const align = options.align ? `<w:jc w:val="${options.align}"/>` : '';

  return `
    <w:p>
      <w:pPr>
        <w:spacing w:after="${spacing}"/>
        ${align}
      </w:pPr>
      <w:r>
        <w:rPr>
          ${bold}
          ${color}
          <w:sz w:val="${size}"/>
          <w:szCs w:val="${size}"/>
        </w:rPr>
        <w:t xml:space="preserve">${escapeXml(text)}</w:t>
      </w:r>
    </w:p>`;
}

function bullet(text) {
  return paragraph(`- ${text}`, { size: 23, after: 90 });
}

function section(title) {
  return paragraph(title, { bold: true, size: 32, color: '156F65', after: 130 });
}

function pageBreak() {
  return '<w:p><w:r><w:br w:type="page"/></w:r></w:p>';
}

const body = [
  paragraph('Flashcard Study Web Application', { bold: true, size: 44, align: 'center', after: 120 }),
  paragraph('Detailed Project Report in Simple Terms', { size: 28, align: 'center', color: '647071', after: 360 }),
  paragraph('Project location: C:\\Users\\DELL\\OneDrive\\Documents\\New project', { size: 22, align: 'center', after: 80 }),
  paragraph('Report date: 06 May 2026', { size: 22, align: 'center', after: 500 }),
  paragraph('This document explains what the project does, how it is built, how the files are organized, how to run it locally, and how it can be deployed online.', { size: 24, after: 120 }),
  pageBreak(),

  section('1. Project Overview'),
  paragraph('The Flashcard Study Web Application is a full-stack web app for students, teachers, and self-learners. It lets users create study decks, add flashcards, flip cards to see answers, and study cards one by one. The app also saves simple progress, such as completed cards and correct answers.'),
  paragraph('The project is built with a separate frontend, backend, and database layer. This makes the app easier to maintain, easier to deploy, and easier to expand later.'),

  section('2. Main Features'),
  bullet('Signup and login with email and password.'),
  bullet('Passwords are hashed before being stored, so plain passwords are not saved in the database.'),
  bullet('Users can create, edit, search, and delete flashcard decks.'),
  bullet('Users can add, edit, and delete flashcards inside a deck.'),
  bullet('Study mode shows one card at a time and lets the user flip between question and answer.'),
  bullet('The user can mark each card as correct or missed.'),
  bullet('Progress is saved for each deck.'),
  bullet('The interface is responsive, so it works on laptop and mobile screen sizes.'),

  section('3. Technology Used'),
  paragraph('Frontend: React with Vite is used to build the user interface. React helps split the interface into reusable components, and Vite provides a fast local development server.'),
  paragraph('Backend: Node.js and Express are used to build the REST API. Express handles routes for authentication, decks, flashcards, and progress.'),
  paragraph('Database: MongoDB is used as the database, with Mongoose as the object modeling library. Mongoose defines schemas for users, decks, flashcards, and progress.'),
  paragraph('Security tools: JWT is used for login sessions, bcryptjs is used for password hashing, helmet improves HTTP security headers, cors controls frontend access, and express-validator checks incoming data.'),

  section('4. Folder Structure'),
  paragraph('The project is organized as a monorepo, which means the frontend and backend live inside one main project folder.'),
  bullet('backend: contains the Express API, database models, routes, controllers, middleware, and environment configuration.'),
  bullet('frontend: contains the React app, pages, components, API helper, local storage helper, and CSS styles.'),
  bullet('README.md: contains setup and deployment instructions.'),
  bullet('package.json: contains root scripts for installing and running both parts of the project.'),
  bullet('.gitignore: prevents sensitive files and generated folders from being committed to Git.'),

  section('5. Backend Architecture'),
  paragraph('The backend follows a clean Express structure. Each responsibility is placed in its own folder so the code is easy to read and update.'),
  bullet('config: database connection and environment variable loading.'),
  bullet('models: Mongoose schemas for User, Deck, Flashcard, and Progress.'),
  bullet('routes: API route definitions.'),
  bullet('controllers: request logic for authentication, deck actions, flashcard actions, and progress updates.'),
  bullet('middleware: authentication checks, ownership checks, validation handling, and error handling.'),
  bullet('utils: shared helper code such as token creation and async error wrapping.'),
  paragraph('The backend exposes RESTful API endpoints. For example, deck routes use GET, POST, PUT, and DELETE methods depending on the action.'),

  section('6. Database Design'),
  paragraph('The database uses four main collections. Each collection has a clear purpose.'),
  bullet('User: stores username, email, and hashed password.'),
  bullet('Deck: stores title, description, and a reference to the user who owns the deck.'),
  bullet('Flashcard: stores question, answer, and a reference to the deck it belongs to.'),
  bullet('Progress: stores completed cards, correct cards, total studied cards, last study time, and references to both user and deck.'),
  paragraph('Relationships are handled through MongoDB ObjectId references. This means each deck belongs to one user, and each flashcard belongs to one deck. Progress is also tied to a specific user and deck.'),

  section('7. Authentication and Security'),
  paragraph('When a user signs up, the backend hashes the password using bcryptjs before saving it. During login, the backend compares the entered password with the hashed password.'),
  paragraph('After successful signup or login, the backend returns a JWT token. The frontend stores this token in localStorage and sends it with protected API requests using the Authorization header.'),
  paragraph('Protected backend routes use middleware to check the token. If the token is missing, invalid, or expired, the API rejects the request. Ownership middleware also makes sure users can access only their own decks and cards.'),

  section('8. Frontend Architecture'),
  paragraph('The frontend is built with React components. The app starts in main.jsx and renders App.jsx. App.jsx manages the main state, including login session, decks, selected deck, cards, progress, search text, loading state, and errors.'),
  bullet('AuthPage handles login and signup screens.'),
  bullet('DeckForm handles creating and editing decks.'),
  bullet('DeckDetail shows one deck and its flashcards.'),
  bullet('FlashcardForm handles creating and editing flashcards.'),
  bullet('StudyMode provides the interactive card-flipping study experience.'),
  bullet('ErrorBoundary catches startup errors and shows a reset button instead of leaving a blank page.'),
  paragraph('The frontend talks to the backend through the helper file frontend/src/lib/api.js. Session data is handled in frontend/src/lib/storage.js.'),

  section('9. User Flow'),
  bullet('The user opens http://localhost:5173.'),
  bullet('The user signs up or logs in.'),
  bullet('After login, the dashboard displays the user decks.'),
  bullet('The user creates a deck with a title and optional description.'),
  bullet('Inside the deck, the user adds flashcards with questions and answers.'),
  bullet('The user starts study mode, flips cards, and marks answers as correct or missed.'),
  bullet('The backend saves progress so the dashboard can show completed and correct card counts.'),

  section('10. How to Run Locally'),
  paragraph('Open two terminals. One terminal is for the backend and one terminal is for the frontend.'),
  paragraph('Backend commands:'),
  bullet('cd "C:\\Users\\DELL\\OneDrive\\Documents\\New project\\backend"'),
  bullet('npm run dev'),
  paragraph('The backend should show: MongoDB connected and API running on port 5000.'),
  paragraph('Frontend commands:'),
  bullet('cd "C:\\Users\\DELL\\OneDrive\\Documents\\New project\\frontend"'),
  bullet('npm run dev'),
  paragraph('The frontend should show: Local: http://localhost:5173/. Keep both terminals open while using the app.'),

  section('11. Environment Variables'),
  paragraph('The backend uses backend/.env for private settings. This file should not be uploaded publicly.'),
  bullet('PORT: backend server port, usually 5000.'),
  bullet('MONGO_URI: MongoDB connection string.'),
  bullet('JWT_SECRET: secret key used to sign login tokens.'),
  bullet('JWT_EXPIRES_IN: how long login tokens stay valid.'),
  bullet('CLIENT_URL: frontend URL allowed by CORS.'),
  paragraph('The frontend uses VITE_API_URL to know where the backend API is running. In local development it points to http://localhost:5000/api.'),

  section('12. Deployment Plan'),
  paragraph('The backend can be deployed to Render as a Web Service. The frontend can be deployed to Vercel as a static React app. MongoDB Atlas can be used for the production database.'),
  bullet('Create a MongoDB Atlas database and copy the connection string.'),
  bullet('Deploy backend on Render using backend as the root directory.'),
  bullet('Add MONGO_URI, JWT_SECRET, JWT_EXPIRES_IN, and CLIENT_URL in Render environment variables.'),
  bullet('Deploy frontend on Vercel using frontend as the root directory.'),
  bullet('Set VITE_API_URL in Vercel to the deployed backend API URL.'),
  bullet('After Vercel gives a final frontend URL, update CLIENT_URL in Render and redeploy the backend.'),

  section('13. Testing and Verification'),
  paragraph('The frontend production build was tested successfully during development. The backend import check was also tested with environment variables to confirm the Express app loads correctly. The backend was then started locally and showed MongoDB connected and API running on port 5000.'),
  paragraph('Manual browser checks were also used while debugging startup issues. A blank page issue was fixed by adding missing React imports to JSX component files and adding an ErrorBoundary for easier future debugging.'),

  section('14. Future Improvements'),
  bullet('Add automated backend tests for API routes.'),
  bullet('Add frontend component tests.'),
  bullet('Add spaced repetition scheduling for smarter studying.'),
  bullet('Add deck sharing or public decks.'),
  bullet('Add import and export options for CSV files.'),
  bullet('Add password reset by email for production.'),
  bullet('Add analytics for study streaks and long-term progress.'),

  section('15. Conclusion'),
  paragraph('This project is a complete full-stack flashcard study application. It includes authentication, deck management, flashcard management, study mode, progress tracking, search, clean file structure, environment configuration, and deployment guidance. The architecture separates frontend, backend, and database responsibilities, which makes the app easier to understand and easier to improve later.')
].join('');

const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${body}
    <w:sectPr>
      <w:pgSz w:w="12240" w:h="15840"/>
      <w:pgMar w:top="1440" w:right="1200" w:bottom="1440" w:left="1200" w:header="720" w:footer="720" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

const relsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

const crcTable = Array.from({ length: 256 }, (_, index) => {
  let c = index;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return c >>> 0;
});

function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date = new Date()) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const dosDate = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, date: dosDate };
}

function u16(value) {
  const buffer = Buffer.alloc(2);
  buffer.writeUInt16LE(value);
  return buffer;
}

function u32(value) {
  const buffer = Buffer.alloc(4);
  buffer.writeUInt32LE(value >>> 0);
  return buffer;
}

function createZip(files) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;
  const stamp = dosDateTime();

  for (const file of files) {
    const name = Buffer.from(file.name, 'utf8');
    const data = Buffer.from(file.content, 'utf8');
    const crc = crc32(data);

    const localHeader = Buffer.concat([
      u32(0x04034b50),
      u16(20),
      u16(0),
      u16(0),
      u16(stamp.time),
      u16(stamp.date),
      u32(crc),
      u32(data.length),
      u32(data.length),
      u16(name.length),
      u16(0),
      name
    ]);

    localParts.push(localHeader, data);

    const centralHeader = Buffer.concat([
      u32(0x02014b50),
      u16(20),
      u16(20),
      u16(0),
      u16(0),
      u16(stamp.time),
      u16(stamp.date),
      u32(crc),
      u32(data.length),
      u32(data.length),
      u16(name.length),
      u16(0),
      u16(0),
      u16(0),
      u16(0),
      u32(0),
      u32(offset),
      name
    ]);

    centralParts.push(centralHeader);
    offset += localHeader.length + data.length;
  }

  const centralDirectory = Buffer.concat(centralParts);
  const end = Buffer.concat([
    u32(0x06054b50),
    u16(0),
    u16(0),
    u16(files.length),
    u16(files.length),
    u32(centralDirectory.length),
    u32(offset),
    u16(0)
  ]);

  return Buffer.concat([...localParts, centralDirectory, end]);
}

const docx = createZip([
  { name: '[Content_Types].xml', content: contentTypesXml },
  { name: '_rels/.rels', content: relsXml },
  { name: 'word/document.xml', content: documentXml }
]);

writeFileSync(outputPath, docx);
console.log(`Created ${outputPath}`);
