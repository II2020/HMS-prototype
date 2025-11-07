# Room Overview Calendar View - User Guide

## 📅 Calendar Layout

The Room Overview page displays a comprehensive calendar view of all rooms and their availability status.

### Visual Structure

```
┌─────────────────────────────────────────────────────────────────┐
│ Room Overview                                                   │
│ Calendar view of room availability and bookings                 │
└─────────────────────────────────────────────────────────────────┘

┌──────────────┬──────────┬──────────┬──────────┬──────────┐
│ Total Rooms  │Available │ Occupied │Maintenance│          │
│      6       │    3     │    2     │    1     │          │
└──────────────┴──────────┴──────────┴──────────┴──────────┘

┌─────────────────────────────────────────────────────────────────┐
│ October 2025                                    [◀] [▶]         │
├─────────────────────────────────────────────────────────────────┤
│ Room  │ 1  │ 2  │ 3  │ 4  │ 5  │ 6  │ 7  │ 8  │ 9  │ 10 │...│
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 101   │ 🟢 │ 🟢 │ 🔴 │ 🔴 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │...│
│Deluxe │    │    │    │    │    │    │    │    │    │    │   │
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 102   │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │...│
│Std    │    │    │    │    │    │    │    │    │    │    │   │
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 201   │ 🔴 │ 🔴 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │...│
│Suite  │    │    │    │    │    │    │    │    │    │    │   │
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 202   │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │ 🟡 │...│
│Deluxe │    │    │    │    │    │    │    │    │    │    │   │
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 301   │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │...│
│Std    │    │    │    │    │    │    │    │    │    │    │   │
├───────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼────┼───┤
│ 302   │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │ 🟢 │...│
│Suite  │    │    │    │    │    │    │    │    │    │    │   │
└───────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴────┴───┘

Legend:
🟢 Available    🔴 Occupied    🟡 Maintenance
```

---

## 🎯 How to Use

### 1. **View Room Availability**
- Each row represents a room (Room Number + Type)
- Each column represents a date
- Color indicates the room's status for that date

### 2. **Navigate Months**
- Click **[◀]** button to go to previous month
- Click **[▶]** button to go to next month
- Month and year displayed at the top

### 3. **Check Statistics**
- **Total Rooms:** Total number of rooms in the hotel
- **Available Today:** Rooms available for booking
- **Occupied Today:** Rooms currently booked
- **Maintenance:** Rooms under maintenance

### 4. **Interact with Calendar**
- Hover over a date cell to see tooltip with details
- Click on a date to view/edit booking details
- Scroll horizontally to see more dates

---

## 🎨 Status Colors Explained

### 🟢 Green - Available
- Room is available for booking
- No current reservation
- Ready to accept new bookings

### 🔴 Red - Occupied
- Room is currently booked
- Guest is staying in the room
- Cannot accept new bookings for this date

### 🟡 Yellow - Maintenance
- Room is under maintenance
- Not available for guests
- Scheduled maintenance or repairs

---

## 📊 Statistics Cards

Located at the top of the page:

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Total Rooms  │  │ Available    │  │ Occupied     │  │ Maintenance  │
│      6       │  │   Today: 3   │  │   Today: 2   │  │      1       │
└──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘
```

These cards provide a quick overview of the current room status.

---

## 🔍 Room Information

Each room row shows:
- **Room Number** (e.g., 101, 102, 201)
- **Room Type** (Deluxe, Standard, Suite)
- **Daily Status** (Color-coded cells for each date)

---

## 💡 Tips & Tricks

1. **Quick Overview:** Check the statistics cards for immediate status
2. **Month Navigation:** Use arrow buttons to plan ahead
3. **Maintenance Planning:** Yellow cells show when rooms need maintenance
4. **Booking Patterns:** Identify busy periods by looking at red cells
5. **Availability Check:** Green cells show available rooms for specific dates

---

## 🚀 Future Enhancements

- **Drag & Drop:** Move bookings between dates
- **Guest Names:** Hover to see guest information
- **Booking Modal:** Click to view/edit booking details
- **Date Range Filter:** Select date ranges to view
- **Export:** Download calendar as PDF or CSV
- **Notifications:** Alert for upcoming check-ins/check-outs
- **Room Search:** Filter by room type or amenities
- **Bulk Operations:** Select multiple rooms for actions

---

## 📱 Mobile View

On mobile devices:
- Calendar scrolls horizontally
- Room names remain visible on the left
- Dates scroll to the right
- Touch-friendly date cells
- Responsive statistics cards

---

## ⚙️ Technical Details

### Component: `RoomOverviewPage.tsx`
- **Location:** `src/components/RoomOverviewPage.tsx`
- **Route:** `/dashboard/rooms/overview`
- **Dependencies:**
  - React hooks (useState)
  - date-fns for date manipulation
  - shadcn/ui components
  - Lucide React icons

### Data Structure
```typescript
mockRoomBookings = [
  {
    roomId: '101',
    date: '2025-10-25',
    status: 'occupied' | 'available' | 'maintenance',
    guestName: 'John Doe'
  }
]

mockRooms = [
  {
    id: '101',
    type: 'Deluxe',
    capacity: 2,
    price: 150
  }
]
```

---

## 🔗 Related Pages

- **All Rooms:** `/dashboard/rooms` - List view of all rooms
- **Add Room:** `/dashboard/rooms/add` - Create new room
- **Edit Room:** `/dashboard/rooms/edit/:id` - Update room details
- **Room Details:** `/dashboard/rooms/:id` - View room information

---

## 📞 Support

For issues or questions:
1. Check the mock data in the component
2. Verify date format (YYYY-MM-DD)
3. Ensure room IDs match between data sources
4. Check browser console for errors

