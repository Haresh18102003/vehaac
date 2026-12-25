import {
  collection,
  doc,
  getDocs,
  query,
  where,
  limit,
  setDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore';
import { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  CloudLesson,
  CloudLessonInput,
  UserLessonProgress,
} from '../types';
import { OFFICIAL_CLOUD_LESSONS } from '../data/cloudLessonsCatalog';

const LESSONS_COLLECTION = 'lessons';

function slugifyLessonId(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s\-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 60);
  const suffix = Math.random().toString(36).slice(2, 7);
  return `${base || 'lesson'}-${suffix}`.slice(0, 100);
}

function clampStringList(items: string[], maxItems: number, maxLen: number): string[] {
  return items
    .map((item) => item.trim().slice(0, maxLen))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

function sanitizeOptionalId(val?: string): string | undefined {
  if (!val) return undefined;
  const cleaned = val.trim().replace(/[^a-zA-Z0-9_\-]/g, '').slice(0, 100);
  return cleaned.length > 0 ? cleaned : undefined;
}

export async function fetchPublishedCloudLessons(): Promise<{
  lessons: CloudLesson[];
  fromCloud: boolean;
}> {
  try {
    const q = query(
      collection(db, LESSONS_COLLECTION),
      where('isPublished', '==', true),
      limit(60)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      return { lessons: [], fromCloud: true };
    }
    const items: CloudLesson[] = snap.docs.map((d) => {
      const data = d.data() as CloudLesson;
      return {
        ...data,
        id: data.id || d.id,
      };
    });
    return { lessons: items, fromCloud: true };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, LESSONS_COLLECTION);
    return { lessons: [], fromCloud: false };
  }
}

export async function fetchUserLessonProgress(
  uid: string
): Promise<Record<string, UserLessonProgress>> {
  const path = `users/${uid}/progress`;
  try {
    const q = query(
      collection(db, 'users', uid, 'progress'),
      where('userId', '==', uid),
      limit(100)
    );
    const snap = await getDocs(q);
    const map: Record<string, UserLessonProgress> = {};
    snap.docs.forEach((d) => {
      const data = d.data() as UserLessonProgress;
      map[data.lessonId || d.id] = {
        ...data,
        lessonId: data.lessonId || d.id,
      };
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return {};
  }
}

export async function upsertUserLessonProgress(
  uid: string,
  lessonId: string,
  next: {
    status: 'not_started' | 'in_progress' | 'completed';
    progressPercentage: number;
    bookmarked: boolean;
    personalNote?: string;
  }
): Promise<void> {
  const path = `users/${uid}/progress/${lessonId}`;
  try {
    const ref = doc(db, 'users', uid, 'progress', lessonId);
    const payload: Record<string, unknown> = {
      userId: uid,
      lessonId,
      status: next.status,
      progressPercentage: Math.max(0, Math.min(100, Math.round(next.progressPercentage))),
      bookmarked: Boolean(next.bookmarked),
      updatedAt: serverTimestamp(),
    };
    if (typeof next.personalNote === 'string') {
      payload.personalNote = next.personalNote.slice(0, 1000);
    }
    await setDoc(ref, payload, { merge: true });
  } catch (error) {
    const errInfo = handleFirestoreError(error, OperationType.WRITE, path);
    throw new Error(JSON.stringify(errInfo));
  }
}

export async function publishCloudLesson(
  user: User,
  isAdmin: boolean,
  input: CloudLessonInput
): Promise<CloudLesson> {
  const lessonId = slugifyLessonId(input.title);
  const path = `${LESSONS_COLLECTION}/${lessonId}`;

  const title = input.title.trim().slice(0, 140);
  const summary = input.summary.trim().slice(0, 600);
  const contentMarkdown = input.contentMarkdown.trim().slice(0, 8000);
  const grade = input.grade.trim().slice(0, 16) || '7–9';
  const durationMinutes = Math.max(1, Math.min(120, Math.round(Number(input.durationMinutes) || 10)));
  const objectives = clampStringList(input.objectives, 6, 200);
  const keyPoints = clampStringList(input.keyPoints, 10, 220);
  const tags = clampStringList(input.tags, 8, 40);
  const authorName = (user.displayName || 'VEHA Educator').trim().slice(0, 80);

  if (title.length < 4) throw new Error('Title must be at least 4 characters.');
  if (summary.length < 10) throw new Error('Summary must be at least 10 characters.');
  if (contentMarkdown.length < 20) throw new Error('Lesson content must be at least 20 characters.');

  const relatedLabId = sanitizeOptionalId(input.relatedLabId);
  const relatedVideoId = sanitizeOptionalId(input.relatedVideoId);

  const payload: Record<string, unknown> = {
    id: lessonId,
    title,
    subject: input.subject,
    grade,
    difficulty: input.difficulty,
    durationMinutes,
    summary,
    contentMarkdown,
    objectives,
    keyPoints,
    tags,
    authorId: user.uid,
    authorName,
    isOfficial: isAdmin,
    isPublished: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  if (relatedLabId) payload.relatedLabId = relatedLabId;
  if (relatedVideoId) payload.relatedVideoId = relatedVideoId;

  try {
    await setDoc(doc(db, LESSONS_COLLECTION, lessonId), payload);
    return {
      id: lessonId,
      title,
      subject: input.subject,
      grade,
      difficulty: input.difficulty,
      durationMinutes,
      summary,
      contentMarkdown,
      objectives,
      keyPoints,
      tags,
      relatedLabId,
      relatedVideoId,
      authorId: user.uid,
      authorName,
      isOfficial: isAdmin,
      isPublished: true,
    };
  } catch (error) {
    const errInfo = handleFirestoreError(error, OperationType.CREATE, path);
    throw new Error(JSON.stringify(errInfo));
  }
}

export async function deleteCloudLesson(lessonId: string): Promise<void> {
  const path = `${LESSONS_COLLECTION}/${lessonId}`;
  try {
    await deleteDoc(doc(db, LESSONS_COLLECTION, lessonId));
  } catch (error) {
    const errInfo = handleFirestoreError(error, OperationType.DELETE, path);
    throw new Error(JSON.stringify(errInfo));
  }
}

export async function seedOfficialCatalogToCloud(
  user: User,
  isAdmin: boolean,
  onProgress?: (synced: number, total: number) => void
): Promise<number> {
  if (!user.emailVerified) {
    throw new Error('A verified Google account is required to sync lessons to the cloud.');
  }

  let existingIds = new Set<string>();
  try {
    const existingSnap = await getDocs(
      query(collection(db, LESSONS_COLLECTION), where('isPublished', '==', true), limit(100))
    );
    existingIds = new Set(existingSnap.docs.map((d) => d.id));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, LESSONS_COLLECTION);
  }

  const missing = OFFICIAL_CLOUD_LESSONS.filter((item) => !existingIds.has(item.id));
  if (missing.length === 0) {
    onProgress?.(OFFICIAL_CLOUD_LESSONS.length, OFFICIAL_CLOUD_LESSONS.length);
    return 0;
  }

  const authorName = isAdmin
    ? 'VEHA Curriculum Team'
    : (user.displayName || 'VEHA Educator').trim().slice(0, 80);

  const total = missing.length;
  const chunkSize = 12;
  let synced = 0;

  for (let i = 0; i < total; i += chunkSize) {
    const slice = missing.slice(i, i + chunkSize);
    const batch = writeBatch(db);

    for (const item of slice) {
      const ref = doc(db, LESSONS_COLLECTION, item.id);
      const payload: Record<string, unknown> = {
        id: item.id,
        title: item.title.slice(0, 140),
        subject: item.subject,
        grade: item.grade.slice(0, 16),
        difficulty: item.difficulty,
        durationMinutes: Math.max(1, Math.min(120, item.durationMinutes)),
        summary: item.summary.slice(0, 600),
        contentMarkdown: item.contentMarkdown.slice(0, 8000),
        objectives: clampStringList(item.objectives, 6, 200),
        keyPoints: clampStringList(item.keyPoints, 10, 220),
        tags: clampStringList(item.tags, 8, 40),
        authorId: user.uid,
        authorName,
        isOfficial: isAdmin,
        isPublished: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      if (item.relatedLabId) payload.relatedLabId = sanitizeOptionalId(item.relatedLabId);
      if (item.relatedVideoId) payload.relatedVideoId = sanitizeOptionalId(item.relatedVideoId);
      batch.set(ref, payload);
    }

    try {
      await batch.commit();
      synced += slice.length;
      onProgress?.(synced, total);
    } catch (error) {
      const errInfo = handleFirestoreError(error, OperationType.WRITE, LESSONS_COLLECTION);
      throw new Error(JSON.stringify(errInfo));
    }
  }

  return synced;
}

export function getBundledCatalogAsCloudLessons(): CloudLesson[] {
  return OFFICIAL_CLOUD_LESSONS.map((item) => ({
    ...item,
    authorId: 'veha-official',
    authorName: 'VEHA Curriculum Team',
    isOfficial: true,
    isPublished: true,
  }));
}
