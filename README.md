# MERN Notes Application

A clean, minimal notes application built with the MERN stack (MongoDB, Express, React, Node.js). Create, read, update, and delete notes with a beautiful modern UI.

## Features

### Core Features
- ✨ Clean and modern minimal UI
- 📝 Create, edit, and delete notes
- 🎨 Responsive card-based layout
- ⚡ Fast and lightweight
- 🔄 Real-time updates

### Enhanced Features
- 🗂️ **Sidebar navigation** - Professional sidebar with quick views
- ⭐ **Favorites** - Star important notes for quick access
- 🗑️ **Trash system** - Soft delete with restore capability
- 🔍 **Real-time search** - Search notes by title or content
- 🎨 **Color coding** - 8 beautiful color themes for notes
- 🏷️ **Tags system** - Organize notes with custom tags
- 📌 **Pin notes** - Keep important notes at the top
- 🗃️ **Archive** - Archive completed notes
- 📊 **Statistics** - Live stats panel in sidebar
- 🔤 **Multiple sorting** - Sort by date, title, or pinned status
- 🌓 **Dark mode** - Beautiful dark theme with smooth transitions
- 🎯 **Advanced filtering** - Combine search, tags, colors, and views
- 📱 **Fully responsive** - Mobile drawer with smooth animations

## Tech Stack

**Frontend:**
- React 18 with Hooks
- Vite for fast development
- Axios for API calls
- Pure CSS for styling

**Backend:**
- Node.js & Express
- MongoDB with Mongoose
- RESTful API architecture

## Project Structure

```
/backend
  /models         - Mongoose schemas
  /routes         - API route definitions
  /controllers    - Business logic
  server.js       - Express server setup

/frontend
  /src
    /components   - React components
    /services     - API service layer
    /styles       - CSS modules
    App.jsx       - Main application
    main.jsx      - Entry point
```

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

## Installation

1. **Clone the repository**
   ```bash
   cd test
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment**
   
   Create a `.env` file in the `backend` directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/notes-app
   NODE_ENV=development
   ```

## Running the Application

1. **Start MongoDB** (if running locally)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Backend will run on `http://localhost:5000`

3. **Start Frontend (in a new terminal)**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:3000`

4. **Open your browser**
   
   Navigate to `http://localhost:3000`

## API Endpoints

| Method | Endpoint        | Description      |
|--------|----------------|------------------|
| GET    | /api/notes     | Get all notes    |
| GET    | /api/notes/:id | Get single note  |
| POST   | /api/notes     | Create note      |
| PUT    | /api/notes/:id | Update note      |
| DELETE | /api/notes/:id | Delete note      |

## Usage

### Creating Notes
1. Click the **+** button to create a new note
2. Fill in the title and content
3. Choose a color for your note (optional)
4. Add tags by typing and pressing Enter (optional)
5. View word and character count in real-time
6. Click **Create** to save

### Navigation
- **Sidebar**: Use the hamburger menu (☰) to toggle sidebar
- **Quick Views**: Switch between All, Favorites, Pinned, Archived, Trash
- **Statistics**: View real-time stats in sidebar

### Managing Notes
- **Favorite**: Click the star icon (⭐) to mark as favorite
- **Pin**: Click the pin icon (📍) to pin important notes
- **Archive**: Click the archive icon (🗃️) to archive notes
- **Edit**: Click the edit icon (✎) to modify content
- **Trash**: Click the trash icon (🗑️) to soft delete
- **Restore**: From trash view, click restore (↩️) to recover notes
- **Permanent Delete**: Delete forever from trash view

### Organizing & Finding Notes
- **Search**: Use the search bar to find notes by title or content
- **Filter by tags**: Click tags in sidebar to filter notes
- **Filter by color**: Click colors in sidebar to filter by theme
- **Filter by view**: Use sidebar views (All, Favorites, Pinned, etc.)
- **Sort**: Use the toolbar dropdown to organize notes
- **Combine filters**: All filters work together for precise results

### Customization
- **Dark mode**: Click the theme toggle (🌙/☀️) in the header
- **Color coding**: Choose from 8 color themes when creating/editing notes

## Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```

**Backend:**
```bash
cd backend
npm start
```

## License

MIT

## Author

Built with ❤️ using the MERN stack

