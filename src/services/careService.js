// 병원동행 의뢰/지원/매칭 서비스
// Firestore 컬렉션: careRequests / careApplications / careMatches (docs/05_개발범위.md)
// Firebase 미설정 시 mock 반환 — 화면은 그대로 동작.
import { db, isFirebaseConfigured } from '../firebase';
import { collection, addDoc, getDocs, query, where, orderBy, serverTimestamp } from 'firebase/firestore';

const REQUESTS = 'careRequests';

// 의뢰 등록 — 가격/수수료(5%)/매니저 고정(회차 전부 1인) 정보 포함
export async function createRequest(data) {
  const doc = {
    ...data,
    managerFixed: true,           // 회차 전부 동일 매니저 고정
    status: 'open',
    createdAt: isFirebaseConfigured ? serverTimestamp() : Date.now(),
  };
  if (!isFirebaseConfigured) {
    console.log('[careService] mock createRequest', doc);
    return { id: 'mock-' + Math.random().toString(36).slice(2), mock: true };
  }
  try {
    const ref = await addDoc(collection(db, REQUESTS), doc);
    return { id: ref.id, mock: false };
  } catch (e) {
    console.error('[careService] createRequest fail', e);
    return { id: null, mock: false, error: e.message };
  }
}

// 열린 의뢰 목록 (지원자용)
export async function listOpenRequests() {
  if (!isFirebaseConfigured) return [];
  try {
    const q = query(collection(db, REQUESTS), where('status', '==', 'open'), orderBy('createdAt', 'desc'));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    console.error('[careService] listOpenRequests fail', e);
    return [];
  }
}
