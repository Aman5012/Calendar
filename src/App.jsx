import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Edit3 } from 'lucide-react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, addDays, 
  isWithinInterval, isBefore, setMonth, setYear, getMonth, getYear
} from 'date-fns';

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  
  // Create a compound key for notes. If range selected use start_end, else use month.
  const getNoteKey = () => {
    if (startDate && endDate) return `note_${format(startDate, 'yyyyMMdd')}_${format(endDate, 'yyyyMMdd')}`;
    if (startDate) return `note_${format(startDate, 'yyyyMMdd')}`;
    return `note_${format(currentMonth, 'yyyyMM')}`;
  };

  const [notes, setNotes] = useState('');

  // Load note from local storage when date selection changes
  useEffect(() => {
    const key = getNoteKey();
    const savedNote = localStorage.getItem(key);
    setNotes(savedNote || '');
  }, [currentMonth, startDate, endDate]);

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(getNoteKey(), val);
  };

  const onDateClick = (day) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (isBefore(day, startDate)) {
        setEndDate(startDate);
        setStartDate(day);
      } else {
        setEndDate(day);
      }
    }
  };

  // Generate calendar grid
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDateGrid = startOfWeek(monthStart);
  const endDateGrid = endOfWeek(monthEnd);

  const rows = [];
  let days = [];
  let day = startDateGrid;
  let formattedDate = '';

  while (day <= endDateGrid) {
    for (let i = 0; i < 7; i++) {
      formattedDate = format(day, 'd');
      const cloneDay = day;
      
      let classNames = ['day-cell'];
      if (!isSameMonth(day, monthStart)) classNames.push('other-month');
      else classNames.push('current-month');
      
      if (isSameDay(day, new Date())) classNames.push('today');

      // Selection formatting
      if (startDate && isSameDay(day, startDate) && !endDate) {
         classNames.push('selected-single');
      } else if (startDate && endDate) {
         if (isSameDay(day, startDate)) classNames.push('selected-start');
         else if (isSameDay(day, endDate)) classNames.push('selected-end');
         else if (isWithinInterval(day, { start: startDate, end: endDate })) classNames.push('in-range');
      }

      days.push(
        <div 
          key={day.toISOString()} 
          className={classNames.join(' ')}
          onClick={() => onDateClick(cloneDay)}
        >
          {formattedDate}
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(<div className="grid" key={day}>{days}</div>);
    days = [];
  }

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  // Determine note title
  let noteTitle = format(currentMonth, 'MMMM yyyy') + ' Notes';
  if (startDate && endDate) {
    noteTitle = `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d, yyyy')}`;
  } else if (startDate) {
    noteTitle = format(startDate, 'MMMM d, yyyy');
  }

  return (
    <div className="calendar-wrapper">
      <div className="hero-section">
        <img src="/hero.png" alt="Free solo climbing by Alex Honnold" className="hero-image" />
        <div className="hero-overlay"></div>
        <div className="hero-text">
          <h1>{format(currentMonth, 'yyyy')}</h1>
          <p>{format(currentMonth, 'MMMM').toUpperCase()}</p>
        </div>
      </div>
      
      <div className="content-section">
        <div className="calendar-container">
          <div className="header">
            <button onClick={prevMonth} aria-label="Previous Month"><ChevronLeft size={24} /></button>
            <div className="month-selector-container">
              <h2 onClick={() => setShowDropdown(!showDropdown)} className="month-title">
                {format(currentMonth, 'MMMM yyyy')}
              </h2>
              {showDropdown && (
                <div className="month-dropdown">
                  <select 
                    value={getMonth(currentMonth)} 
                    onChange={(e) => setCurrentMonth(setMonth(currentMonth, parseInt(e.target.value)))}
                  >
                    {Array.from({length: 12}).map((_, i) => (
                      <option key={i} value={i}>{format(setMonth(new Date(), i), 'MMMM')}</option>
                    ))}
                  </select>
                  <input 
                    type="number" 
                    value={getYear(currentMonth)} 
                    onChange={(e) => setCurrentMonth(setYear(currentMonth, parseInt(e.target.value)))}
                  />
                  <button className="close-btn" onClick={() => setShowDropdown(false)}>Done</button>
                </div>
              )}
            </div>
            <button onClick={nextMonth} aria-label="Next Month"><ChevronRight size={24} /></button>
          </div>
          <div className="days-row">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
          </div>
          <div className="calendar-body">
            {rows}
          </div>
        </div>
        
        <div className="notes-container">
          <div className="notes-header">
            <Edit3 size={18} />
            {noteTitle}
          </div>
          <textarea 
            className="notes-textarea" 
            placeholder="Jot down memoirs, goals, or to-dos..."
            value={notes}
            onChange={handleNoteChange}
          />
        </div>
      </div>
    </div>
  );
}
