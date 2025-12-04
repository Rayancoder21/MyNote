# Sidebar Navigation Guide

## Overview

The Notes App now includes a professional sidebar navigation system that provides quick access to different views, filters, and statistics.

## Layout Structure

```
┌─────────────────────────────────────────┐
│  Header (Search + Theme Toggle)         │
├──────────┬──────────────────────────────┤
│          │                              │
│ Sidebar  │  Main Content Area           │
│          │  (Notes Grid + Toolbar)      │
│ • Views  │                              │
│ • Tags   │                              │
│ • Colors │                              │
│ • Stats  │                              │
│          │                              │
└──────────┴──────────────────────────────┘
```

## Sidebar Features

### Quick Views Section

Navigate between different note collections:

- **All Notes** (📝) - View all active notes
- **Favorites** (⭐) - Your starred notes
- **Pinned** (📌) - Pinned notes for quick access
- **Archived** (🗃️) - Archived/completed notes
- **Trash** (🗑️) - Soft-deleted notes (can be restored)

Each view shows the count of notes in that category.

### Tags Filter

- Lists all unique tags from your notes
- Click any tag to filter notes
- Shows count of notes per tag
- Active tag is highlighted
- Click again to clear filter

### Color Filter

- Filter notes by their color theme
- Visual color indicators
- Shows count per color
- Works alongside other filters

### Statistics Panel

Real-time statistics about your notes:
- **Total notes** - Count of all active notes
- **This week** - Notes created in the last 7 days
- **Total words** - Combined word count across all notes

## New Features

### Favorites System ⭐

- Star important notes to mark as favorites
- Access quickly from sidebar
- Star/unstar from note card actions

### Trash System 🗑️

- **Soft Delete** - Notes moved to trash aren't permanently deleted
- **Restore** - Recover notes from trash view
- **Permanent Delete** - Delete forever from trash view
- Trash button (🗑️) on each note card

### Enhanced Actions

Each note card now has:
- **Favorite** (⭐/☆) - Star/unstar note
- **Pin** (📌/📍) - Pin/unpin note
- **Archive** (🗃️/📂) - Archive/unarchive note
- **Edit** (✎) - Edit note content
- **Delete** (🗑️) - Move to trash

In Trash view:
- **Restore** (↩️) - Restore from trash
- **Delete** (✕) - Permanently delete

## Responsive Design

### Desktop (> 768px)
- Sidebar always visible on left
- 280px fixed width
- Toggle button to show/hide
- Content area adjusts automatically

### Mobile (≤ 768px)
- Sidebar hidden by default
- Hamburger menu (☰) in header
- Slide-out drawer animation
- Backdrop overlay when open
- Tap overlay or toggle to close

## Usage Tips

### Organizing Notes

1. **Star important notes** - Quick access via Favorites view
2. **Pin for priority** - Keep at top of lists
3. **Tag for categories** - Filter by project, topic, etc.
4. **Color code** - Visual organization
5. **Archive when done** - Declutter without deleting

### Finding Notes

Combine multiple filters:
- **View** + **Search** + **Tag** + **Color**
- Example: "All Notes" + Search "meeting" + Tag "Work" + Blue color
- All filters work together seamlessly

### Managing Space

1. **Archive** completed notes - Keeps main view clean
2. **Trash** unwanted notes - Can be restored if needed
3. **Permanently delete** from trash - Final cleanup

## Keyboard & Interaction

- Click sidebar items to switch views
- Click tags/colors to filter
- Click again to clear filters
- Hamburger menu toggles sidebar
- Smooth animations throughout

## Technical Details

### State Persistence

- Sidebar open/close state saved to localStorage
- Theme preference saved
- Restores on page reload

### Performance

- Client-side filtering (instant results)
- Optimized re-renders
- Smooth CSS transitions
- No performance impact on large note collections

### Accessibility

- ARIA labels on all controls
- Keyboard navigation support
- Clear visual indicators
- High contrast in both themes

## Future Enhancements

Possible additions:
- Drag to reorder notes
- Custom view creation
- Tag colors/customization
- Export filtered results
- Bulk actions (archive all, delete all)

