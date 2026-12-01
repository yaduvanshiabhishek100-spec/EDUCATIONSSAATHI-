import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import type { AcademicStream, StudentLoginHistoryEntry } from './types.ts';

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
void setPersistence(auth, browserLocalPersistence).catch(() => {});

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export interface FirestoreStudentRecord {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  classNum: number;
  board: string;
  stream: AcademicStream;
  coins: number;
  streakDays: number;
  lastLoginAt?: string;
  lastLogoutAt?: string | null;
}

export async function signInStudentWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signOutStudent(): Promise<void> {
  await signOut(auth);
}

export async function syncGoogleStudentProfile(
  user: User,
  defaults: { classNum: number; board: string; stream?: AcademicStream }
): Promise<FirestoreStudentRecord> {
  const studentPath = `students/${user.uid}`;
  const ref = doc(db, 'students', user.uid);
  const safeDisplayName = (user.displayName || user.email?.split('@')[0] || 'Student').trim().slice(0, 80);
  const safeEmail = (user.email || `${user.uid}@student.local`).trim().slice(0, 160);
  const safePhoto =
    user.photoURL && user.photoURL.length <= 500 ? user.photoURL : undefined;
  const nowIso = new Date().toISOString();
  const defaultStream: AcademicStream = defaults.stream || 'Science';

  let existingSnap;
  try {
    existingSnap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, studentPath);
  }

  if (existingSnap && existingSnap.exists()) {
    const data = existingSnap.data() as Partial<FirestoreStudentRecord>;
    const preservedName =
      typeof data.displayName === 'string' && data.displayName.trim().length > 0
        ? data.displayName.trim().slice(0, 80)
        : safeDisplayName;
    const resolvedStream: AcademicStream =
      data.stream === 'Science' || data.stream === 'Commerce' || data.stream === 'Arts' || data.stream === 'General'
        ? data.stream
        : defaultStream;
    const updatePayload: Record<string, unknown> = {
      displayName: preservedName,
      lastLoginAt: nowIso,
      updatedAt: serverTimestamp(),
    };
    if (safePhoto) {
      updatePayload.photoURL = safePhoto;
    }
    try {
      await updateDoc(ref, updatePayload);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, studentPath);
    }
    return {
      uid: user.uid,
      email: data.email || safeEmail,
      displayName: preservedName,
      photoURL: safePhoto || data.photoURL,
      classNum: typeof data.classNum === 'number' ? data.classNum : defaults.classNum,
      board: typeof data.board === 'string' ? data.board : defaults.board,
      stream: resolvedStream,
      coins: typeof data.coins === 'number' ? data.coins : 150,
      streakDays: typeof data.streakDays === 'number' ? data.streakDays : 1,
      lastLoginAt: nowIso,
      lastLogoutAt: data.lastLogoutAt || null,
    };
  }

  const createPayload: Record<string, unknown> = {
    uid: user.uid,
    email: safeEmail,
    displayName: safeDisplayName,
    classNum: Math.min(12, Math.max(1, defaults.classNum || 10)),
    board: (defaults.board || 'CBSE').slice(0, 32),
    stream: defaultStream,
    coins: 150,
    streakDays: 1,
    lastLoginAt: nowIso,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (safePhoto) {
    createPayload.photoURL = safePhoto;
  }

  try {
    await setDoc(ref, createPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, studentPath);
  }

  return {
    uid: user.uid,
    email: safeEmail,
    displayName: safeDisplayName,
    photoURL: safePhoto,
    classNum: Math.min(12, Math.max(1, defaults.classNum || 10)),
    board: (defaults.board || 'CBSE').slice(0, 32),
    stream: defaultStream,
    coins: 150,
    streakDays: 1,
    lastLoginAt: nowIso,
    lastLogoutAt: null,
  };
}

export async function updateFirestoreStudentPrefs(
  uid: string,
  patch: Partial<
    Pick<
      FirestoreStudentRecord,
      'displayName' | 'classNum' | 'board' | 'stream' | 'coins' | 'streakDays' | 'lastLoginAt' | 'lastLogoutAt'
    >
  >
): Promise<void> {
  const studentPath = `students/${uid}`;
  const ref = doc(db, 'students', uid);
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.displayName === 'string' && patch.displayName.trim()) {
    payload.displayName = patch.displayName.trim().slice(0, 80);
  }
  if (typeof patch.classNum === 'number') {
    payload.classNum = Math.min(12, Math.max(1, Math.round(patch.classNum)));
  }
  if (typeof patch.board === 'string' && patch.board.trim()) {
    payload.board = patch.board.trim().slice(0, 32);
  }
  if (
    patch.stream === 'Science' ||
    patch.stream === 'Commerce' ||
    patch.stream === 'Arts' ||
    patch.stream === 'General'
  ) {
    payload.stream = patch.stream;
  }
  if (typeof patch.coins === 'number') {
    payload.coins = Math.min(1_000_000, Math.max(0, Math.floor(patch.coins)));
  }
  if (typeof patch.streakDays === 'number') {
    payload.streakDays = Math.min(3650, Math.max(0, Math.floor(patch.streakDays)));
  }
  if (typeof patch.lastLoginAt === 'string' && patch.lastLoginAt) {
    payload.lastLoginAt = patch.lastLoginAt.slice(0, 64);
  }
  if (patch.lastLogoutAt !== undefined) {
    payload.lastLogoutAt = patch.lastLogoutAt ? patch.lastLogoutAt.slice(0, 64) : null;
  }

  try {
    const existing = await getDoc(ref);
    if (!existing.exists()) return;
    await updateDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, studentPath);
  }
}

export async function recordStudentLoginSession(params: {
  sessionId: string;
  studentId: string;
  name: string;
  email: string;
  classNum: number;
  board: string;
  stream?: AcademicStream;
  loginAt: string;
  deviceInfo?: string;
}): Promise<void> {
  const sessionPath = `login_history/${params.sessionId}`;
  const ref = doc(db, 'login_history', params.sessionId);
  const safeName = params.name.trim().slice(0, 80) || 'Student';
  const safeEmail = params.email.trim().slice(0, 160) || `${params.studentId}@student.local`;
  const safeStream: AcademicStream = params.stream || 'Science';

  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        name: safeName,
        classNum: Math.min(12, Math.max(1, Math.round(params.classNum || 10))),
        board: (params.board || 'CBSE').slice(0, 32),
        stream: safeStream,
        updatedAt: serverTimestamp(),
      });
      return;
    }

    await setDoc(ref, {
      id: params.sessionId,
      studentId: params.studentId,
      name: safeName,
      email: safeEmail,
      classNum: Math.min(12, Math.max(1, Math.round(params.classNum || 10))),
      board: (params.board || 'CBSE').slice(0, 32),
      stream: safeStream,
      status: 'online',
      loginAt: params.loginAt,
      logoutAt: null,
      deviceInfo: (params.deviceInfo || 'Web Browser').slice(0, 120),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, sessionPath);
  }
}

export async function recordStudentLogoutSession(params: {
  sessionId: string;
  studentId: string;
  logoutAt: string;
}): Promise<void> {
  const sessionPath = `login_history/${params.sessionId}`;
  const ref = doc(db, 'login_history', params.sessionId);
  try {
    const snap = await getDoc(ref);
    if (snap.exists()) {
      await updateDoc(ref, {
        status: 'logged_out',
        logoutAt: params.logoutAt,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, sessionPath);
  }

  try {
    await updateFirestoreStudentPrefs(params.studentId, { lastLogoutAt: params.logoutAt });
  } catch {
    // Non-fatal if student document was updated already
  }
}

export async function fetchAdminCloudHistory(): Promise<{
  students: Array<{
    uid: string;
    displayName: string;
    email: string;
    classNum: number;
    board: string;
    stream?: AcademicStream;
    coins: number;
    streakDays: number;
    lastLoginAt?: string;
    lastLogoutAt?: string | null;
  }>;
  sessions: StudentLoginHistoryEntry[];
} | null> {
  if (!auth.currentUser) return null;
  try {
    const histSnap = await getDocs(
      query(collection(db, 'login_history'), orderBy('loginAt', 'desc'), limit(250))
    );
    const sessions: StudentLoginHistoryEntry[] = histSnap.docs.map((d) => {
      const data = d.data() as Partial<StudentLoginHistoryEntry>;
      return {
        id: data.id || d.id,
        studentId: data.studentId || '',
        name: data.name || 'Student',
        email: data.email || '',
        classNum: typeof data.classNum === 'number' ? data.classNum : 10,
        board: data.board || 'CBSE',
        stream: data.stream,
        loginAt: data.loginAt || new Date().toISOString(),
        logoutAt: data.logoutAt || null,
        status: data.status === 'online' ? 'online' : 'logged_out',
        deviceInfo: data.deviceInfo,
      };
    });

    const stuSnap = await getDocs(query(collection(db, 'students'), limit(250)));
    const students = stuSnap.docs.map((d) => {
      const data = d.data() as Partial<FirestoreStudentRecord>;
      return {
        uid: data.uid || d.id,
        displayName: data.displayName || 'Student',
        email: data.email || '',
        classNum: typeof data.classNum === 'number' ? data.classNum : 10,
        board: data.board || 'CBSE',
        stream: data.stream,
        coins: typeof data.coins === 'number' ? data.coins : 150,
        streakDays: typeof data.streakDays === 'number' ? data.streakDays : 1,
        lastLoginAt: data.lastLoginAt,
        lastLogoutAt: data.lastLogoutAt || null,
      };
    });

    return { students, sessions };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'login_history');
  }
}

export async function syncStudentProgressToFirestore(params: {
  studentId: string;
  completedChapters: string[];
  weakTopics: string[];
  badges: string[];
  readinessScore: number;
}): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== params.studentId) return;
  const path = `student_progress/${params.studentId}`;
  const ref = doc(db, 'student_progress', params.studentId);
  try {
    const existing = await getDoc(ref);
    const basePayload = {
      studentId: params.studentId,
      completedChapters: params.completedChapters.slice(0, 300),
      weakTopics: params.weakTopics.slice(0, 100),
      badges: params.badges.slice(0, 50),
      readinessScore: Math.min(100, Math.max(0, Math.round(params.readinessScore || 0))),
      updatedAt: serverTimestamp(),
    };
    if (existing.exists()) {
      await updateDoc(ref, basePayload);
    } else {
      await setDoc(ref, {
        ...basePayload,
        createdAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCertificateToFirestore(params: {
  certificateId: string;
  studentId: string;
  studentName: string;
  classNum: number;
  board: string;
  subject: string;
  chapterOrCourse: string;
  accuracyPercent: number;
  issuedAt: string;
}): Promise<void> {
  if (!auth.currentUser || auth.currentUser.uid !== params.studentId) return;
  const path = `certificates/${params.certificateId}`;
  const ref = doc(db, 'certificates', params.certificateId);
  try {
    const existing = await getDoc(ref);
    if (existing.exists()) return;
    await setDoc(ref, {
      certificateId: params.certificateId,
      studentId: params.studentId,
      studentName: params.studentName.slice(0, 80),
      classNum: Math.min(12, Math.max(1, Math.round(params.classNum))),
      board: params.board.slice(0, 32),
      subject: params.subject.slice(0, 48),
      chapterOrCourse: params.chapterOrCourse.slice(0, 120),
      accuracyPercent: Math.min(100, Math.max(0, Math.round(params.accuracyPercent))),
      status: 'valid',
      issuedAt: params.issuedAt.slice(0, 64),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}
