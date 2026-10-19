import { create } from 'zustand';

export interface ReadingProgress {
  bookId: string;
  currentPage: number;
  totalPage: number;
  progressPercent: number;
  daysReading: number;
  startedAt: string;
}

export interface CompletedRecord {
  bookId: string;
  completedAt: string;
  totalMinutes: number;
}

interface ReadingStore {
  currentReading: ReadingProgress | null;
  completedList: CompletedRecord[];
  wishlist: string[];
  
  // Actions
  setCurrentlyReading: (bookId: string, totalPage: number) => void;
  updateProgress: (currentPage: number) => void;
  markCompleted: (bookId: string, minutes: number) => void;
}

export const useReadingStore = create<ReadingStore>((set) => ({
  // 초기 데모 데이터 (읽는 중 1권, 완독 1권, 읽고 싶은 책 2권)
  currentReading: {
    bookId: 'analects-of-confucius', // 논어
    currentPage: 112,
    totalPage: 320,
    progressPercent: 35,
    daysReading: 4,
    startedAt: '2026-09-20',
  },
  completedList: [
    {
      bookId: 'plato-apology', // 소크라테스의 변명
      completedAt: '2026-09-18',
      totalMinutes: 180,
    },
  ],
  wishlist: ['marcus-meditations', 'machiavelli-the-prince'],

  setCurrentlyReading: (bookId, totalPage) =>
    set({
      currentReading: {
        bookId,
        currentPage: 0,
        totalPage,
        progressPercent: 0,
        daysReading: 1,
        startedAt: new Date().toISOString().split('T')[0],
      },
    }),

  updateProgress: (currentPage) =>
    set((state) => {
      if (!state.currentReading) return state;
      const progressPercent = Math.min(
        100,
        Math.round((currentPage / state.currentReading.totalPage) * 100)
      );
      return {
        currentReading: {
          ...state.currentReading,
          currentPage,
          progressPercent,
        },
      };
    }),

  markCompleted: (bookId, minutes) =>
    set((state) => ({
      currentReading:
        state.currentReading?.bookId === bookId ? null : state.currentReading,
      completedList: [
        {
          bookId,
          completedAt: new Date().toISOString().split('T')[0],
          totalMinutes: minutes,
        },
        ...state.completedList,
      ],
    })),
}));
