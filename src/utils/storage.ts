import { ActiveExamSession, CompletedAttempt, ExamMode } from '../types/exam';

const KEYS = {
  ACTIVE_SESSION: 'bright_prepare_active_session_v1',
  HISTORY: 'bright_prepare_history_v1',
  PREFS: 'bright_prepare_prefs_v1',
};

export interface UserPrefs {
  defaultMode: ExamMode;
  preferredVoiceURI: string | null;
  ttsRate: number;
  readingFontSize: number;
}

const DEFAULT_PREFS: UserPrefs = {
  defaultMode: 'exam',
  preferredVoiceURI: null,
  ttsRate: 1.0,
  readingFontSize: 16,
};

export function loadActiveSession(): ActiveExamSession | null {
  try {
    const raw = localStorage.getItem(KEYS.ACTIVE_SESSION);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveExamSession;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: ActiveExamSession | null) {
  try {
    if (!session) {
      localStorage.removeItem(KEYS.ACTIVE_SESSION);
    } else {
      localStorage.setItem(KEYS.ACTIVE_SESSION, JSON.stringify(session));
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadHistory(): CompletedAttempt[] {
  try {
    const raw = localStorage.getItem(KEYS.HISTORY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CompletedAttempt[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveHistory(history: CompletedAttempt[]) {
  try {
    localStorage.setItem(KEYS.HISTORY, JSON.stringify(history));
  } catch {
    // Ignore
  }
}

export function loadPrefs(): UserPrefs {
  try {
    const raw = localStorage.getItem(KEYS.PREFS);
    if (!raw) return DEFAULT_PREFS;
    return { ...DEFAULT_PREFS, ...(JSON.parse(raw) as Partial<UserPrefs>) };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function savePrefs(prefs: UserPrefs) {
  try {
    localStorage.setItem(KEYS.PREFS, JSON.stringify(prefs));
  } catch {
    // Ignore
  }
}

export function clearAllLocalData() {
  localStorage.removeItem(KEYS.ACTIVE_SESSION);
  localStorage.removeItem(KEYS.HISTORY);
  localStorage.removeItem(KEYS.PREFS);
}

export function exportProgressJSON(): string {
  return JSON.stringify(
    {
      app: 'Bright Prepare',
      exportedAt: new Date().toISOString(),
      history: loadHistory(),
      prefs: loadPrefs(),
    },
    null,
    2
  );
}
