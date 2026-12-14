
import { Component, OnInit } from '@angular/core';

// ==============================
// INTERFACES
// ==============================

interface CalendarDay {
  date: Date;
  minutes: number;
  level: number;
  isFuture: boolean;
  tooltip: string;
}

interface CalendarWeek {
  days: CalendarDay[];
}

interface MonthLabel {
  label: string;
  weekIndex: number;
}

interface Book {
  title: string;
  author: string;
  cover: string;
  progress?: number;
  status?: string;
}


// ==============================
// HOME COMPONENT
// ==============================

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})

export class HomeComponent implements OnInit {

  // ==============================
  // READING OVERVIEW
  // ==============================

  readingStats = [
    {
      title: 'Total Books Read',
      value: '24',
      description: 'Books completed so far',
      icon: '📚',
      color: 'gold'
    },
    {
      title: 'Currently Reading',
      value: '03',
      description: 'Books in progress',
      icon: '📖',
      color: 'blue'
    },
    {
      title: 'Reading Hours',
      value: '128',
      description: 'Hours spent reading',
      icon: '◷',
      color: 'green'
    },
    {
      title: 'Reading Goal',
      value: '12 / 20',
      description: 'Books completed this year',
      icon: '🎯',
      color: 'purple',
      progress: 60
    }
  ];


  // ==============================
  // READING STREAK CALENDAR
  // ==============================

  weeks: CalendarWeek[] = [];
  monthLabels: MonthLabel[] = [];

  currentStreak = 0;
  longestStreak = 0;
  totalMinutes = 0;

  private readonly streakThreshold = 10;


  // ==============================
  // RECENT BOOKS
  // ==============================

  recentBooks: Book[] = [
    {
      title: 'The Brothers Karamazov',
      author: 'Fyodor Dostoevsky',
      cover: 'https://covers.openlibrary.org/b/id/8231856-M.jpg'
    },
    {
      title: 'Norwegian Wood',
      author: 'Haruki Murakami',
      cover: 'https://covers.openlibrary.org/b/id/8225261-M.jpg'
    },
    {
      title: 'The Trial',
      author: 'Franz Kafka',
      cover: 'https://covers.openlibrary.org/b/id/8231851-M.jpg'
    },
    {
      title: 'The Stranger',
      author: 'Albert Camus',
      cover: 'https://covers.openlibrary.org/b/id/8228691-M.jpg'
    }
  ];


  // ==============================
  // CURRENTLY READING
  // ==============================

  currentlyReading: Book[] = [
    {
      title: 'Crime and Punishment',
      author: 'Fyodor Dostoevsky',
      cover: 'https://covers.openlibrary.org/b/id/8231855-M.jpg',
      progress: 65
    },
    {
      title: 'Kafka on the Shore',
      author: 'Haruki Murakami',
      cover: 'https://covers.openlibrary.org/b/id/8231990-M.jpg',
      progress: 35
    },
    {
      title: 'The Metamorphosis',
      author: 'Franz Kafka',
      cover: 'https://covers.openlibrary.org/b/id/8231853-M.jpg',
      progress: 80
    }
  ];


  // ==============================
  // MONTHLY STATISTICS
  // ==============================

  monthlyStatistics = [
    { month: 'Jan', hours: 12 },
    { month: 'Feb', hours: 18 },
    { month: 'Mar', hours: 10 },
    { month: 'Apr', hours: 24 },
    { month: 'May', hours: 16 },
    { month: 'Jun', hours: 28 },
    { month: 'Jul', hours: 20 },
    { month: 'Aug', hours: 32 },
    { month: 'Sep', hours: 22 },
    { month: 'Oct', hours: 35 },
    { month: 'Nov', hours: 25 },
    { month: 'Dec', hours: 30 }
  ];

  maxReadingHours = 35;


  // ==============================
  // DAILY QUOTE
  // ==============================

  dailyQuote = {
    quote: 'A reader lives a thousand lives before he dies. The man who never reads lives only one.',
    author: 'George R. R. Martin'
  };


  // ==============================
  // READING GOALS
  // ==============================

  readingGoals = [
    {
      title: 'Read 20 books this year',
      current: 12,
      target: 20,
      unit: 'books'
    },
    {
      title: 'Read 30 minutes daily',
      current: 18,
      target: 30,
      unit: 'minutes'
    },
    {
      title: 'Complete current book',
      current: 65,
      target: 100,
      unit: '%'
    }
  ];


  // ==============================
  // FAVOURITE BOOKS
  // ==============================

  favouriteBooks: Book[] = [
    {
      title: 'The Brothers Karamazov',
      author: 'Fyodor Dostoevsky',
      cover: 'https://covers.openlibrary.org/b/id/8231856-M.jpg'
    },
    {
      title: 'Norwegian Wood',
      author: 'Haruki Murakami',
      cover: 'https://covers.openlibrary.org/b/id/8225261-M.jpg'
    },
    {
      title: 'The Trial',
      author: 'Franz Kafka',
      cover: 'https://covers.openlibrary.org/b/id/8231851-M.jpg'
    }
  ];


  // ==============================
  // RECENTLY ADDED
  // ==============================

  recentlyAdded: Book[] = [
    {
      title: 'The Stranger',
      author: 'Albert Camus',
      cover: 'https://covers.openlibrary.org/b/id/8228691-M.jpg',
      status: 'Want to Read'
    },
    {
      title: 'White Nights',
      author: 'Fyodor Dostoevsky',
      cover: 'https://covers.openlibrary.org/b/id/8231854-M.jpg',
      status: 'Want to Read'
    },
    {
      title: 'The Castle',
      author: 'Franz Kafka',
      cover: 'https://covers.openlibrary.org/b/id/8231852-M.jpg',
      status: 'Not Started'
    }
  ];


  // ==============================
  // INITIALIZATION
  // ==============================

  ngOnInit(): void {
    this.generateCalendar();
  }


  // ==============================
  // CALENDAR GENERATION
  // ==============================

  private generateCalendar(): void {

    const today = this.getDateOnly(new Date());

    const startDate = new Date(today);
    startDate.setDate(startDate.getDate() - 364);

    // Monday as first day of week
    const offset = (startDate.getDay() + 6) % 7;
    startDate.setDate(startDate.getDate() - offset);

    const allDays: CalendarDay[] = [];

    // Generate 53 weeks
    for (let week = 0; week < 53; week++) {

      for (let day = 0; day < 7; day++) {

        const currentDate = new Date(startDate);

        currentDate.setDate(
          startDate.getDate() + (week * 7) + day
        );

        const isFuture = currentDate > today;

        const minutes = isFuture
          ? 0
          : this.getDemoReadingMinutes(currentDate, today);

        const level = this.getActivityLevel(minutes);

        allDays.push({
          date: currentDate,
          minutes,
          level,
          isFuture,
          tooltip: `${currentDate.toDateString()} - ${minutes} minutes`
        });

      }

    }

    // Split into weeks
    for (let i = 0; i < allDays.length; i += 7) {
      this.weeks.push({
        days: allDays.slice(i, i + 7)
      });
    }

    this.generateMonthLabels();
    this.calculateStreaks(allDays);
  }


  // ==============================
  // DEMO READING ACTIVITY
  // ==============================

  private getDemoReadingMinutes(
    date: Date,
    today: Date
  ): number {

    const difference = Math.round(
      (today.getTime() - date.getTime()) / 86400000
    );

    // Sample current 3-day streak
    if (difference >= 0 && difference <= 2) {
      return 20;
    }

    const seed =
      date.getDate() +
      (date.getMonth() + 1) * 13 +
      date.getFullYear();

    if (seed % 7 === 0) return 0;
    if (seed % 4 === 0) return 15;
    if (seed % 3 === 0) return 35;
    if (seed % 5 === 0) return 60;

    return 0;
  }


  // ==============================
  // ACTIVITY LEVEL
  // ==============================

  private getActivityLevel(minutes: number): number {

    if (minutes === 0) return 0;
    if (minutes < 10) return 1;
    if (minutes < 25) return 2;
    if (minutes < 45) return 3;

    return 4;
  }


  // ==============================
  // MONTH LABELS
  // ==============================

  private generateMonthLabels(): void {

    let previousMonth = -1;

    this.weeks.forEach((week, index) => {

      const firstDay = week.days[0].date;
      const month = firstDay.getMonth();

      if (month !== previousMonth) {

        this.monthLabels.push({
          label: firstDay.toLocaleString('en-US', {
            month: 'short'
          }),
          weekIndex: index
        });

        previousMonth = month;
      }

    });

  }


  // ==============================
  // STREAK CALCULATION
  // ==============================

  private calculateStreaks(days: CalendarDay[]): void {

    this.totalMinutes = days.reduce(
      (total, day) => total + day.minutes,
      0
    );

    // Current streak
    let currentDate = this.getDateOnly(new Date());

    const todayEntry = days.find(
      day => this.isSameDate(day.date, currentDate)
    );

    // If today has no reading activity,
    // check whether yesterday had activity.
    if (!todayEntry || todayEntry.minutes < this.streakThreshold) {
      currentDate.setDate(currentDate.getDate() - 1);
    }

    while (true) {

      const entry = days.find(
        day => this.isSameDate(day.date, currentDate)
      );

      if (!entry || entry.minutes < this.streakThreshold) {
        break;
      }

      this.currentStreak++;

      currentDate.setDate(currentDate.getDate() - 1);
    }


    // Longest streak
    let streak = 0;

    days.forEach(day => {

      if (day.isFuture) return;

      if (day.minutes >= this.streakThreshold) {

        streak++;

        this.longestStreak = Math.max(
          this.longestStreak,
          streak
        );

      } else {

        streak = 0;

      }

    });

  }


  // ==============================
  // DATE HELPERS
  // ==============================

  private getDateOnly(date: Date): Date {

    return new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
  }


  private isSameDate(date1: Date, date2: Date): boolean {

    return (
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  }

}
