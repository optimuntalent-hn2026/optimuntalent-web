import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { DigitalSolutionId } from '../types';

const DIGITAL_SOLUTIONS_COLLECTION = 'digital_solutions';
const MAX_URL_LENGTH = 500;

export type DigitalSolutionUrlsMap = Partial<Record<DigitalSolutionId, string>>;

const VALID_SOLUTION_IDS: ReadonlySet<string> = new Set<DigitalSolutionId>([
  'talentup-academy',
  'workplace-climate',
  'optimum-ats',
]);

export function subscribeToDigitalSolutionUrls(
  onData: (urls: DigitalSolutionUrlsMap) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(collection(db, DIGITAL_SOLUTIONS_COLLECTION), limit(10));

  return onSnapshot(
    q,
    (snapshot) => {
      const nextUrls: DigitalSolutionUrlsMap = {};
      for (const docSnap of snapshot.docs) {
        if (!VALID_SOLUTION_IDS.has(docSnap.id)) continue;
        const data = docSnap.data();
        if (typeof data.url === 'string' && data.url.trim().length > 0) {
          nextUrls[docSnap.id as DigitalSolutionId] = data.url.trim();
        }
      }
      onData(nextUrls);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, DIGITAL_SOLUTIONS_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export function normalizeAndValidatePlatformUrl(rawInput: string): {
  valid: boolean;
  normalized?: string;
  error?: string;
} {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      error: 'Ingresa una dirección URL válida (ej. https://plataforma.optimumtalent.com).',
    };
  }

  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return {
      valid: false,
      error: 'La URL ingresada no es segura. Usa una dirección que comience con https:// o http://.',
    };
  }

  const candidate =
    lower.startsWith('http://') || lower.startsWith('https://') ? trimmed : `https://${trimmed}`;

  if (candidate.length < 10 || candidate.length > MAX_URL_LENGTH) {
    return {
      valid: false,
      error: `La URL debe tener entre 10 y ${MAX_URL_LENGTH} caracteres.`,
    };
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {
        valid: false,
        error: 'Solo se permiten enlaces con protocolo http:// o https://.',
      };
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return {
        valid: false,
        error: 'Ingresa un dominio válido (por ejemplo: https://tuplataforma.com).',
      };
    }
    return {
      valid: true,
      normalized: parsed.toString(),
    };
  } catch {
    return {
      valid: false,
      error: 'El formato de la URL no es válido. Verifica que no tenga espacios ni caracteres inválidos.',
    };
  }
}

export async function saveDigitalSolutionUrl(
  solutionId: DigitalSolutionId,
  url: string
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Debes iniciar sesión como administrador para guardar el enlace.');
  }

  const validation = normalizeAndValidatePlatformUrl(url);
  if (!validation.valid || !validation.normalized) {
    throw new Error(validation.error || 'URL inválida.');
  }

  const normalizedUrl = validation.normalized;
  const docPath = `${DIGITAL_SOLUTIONS_COLLECTION}/${solutionId}`;

  try {
    await setDoc(doc(db, DIGITAL_SOLUTIONS_COLLECTION, solutionId), {
      url: normalizedUrl,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
    return normalizedUrl;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, docPath);
  }
}

export async function deleteDigitalSolutionUrl(solutionId: DigitalSolutionId): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Debes iniciar sesión como administrador para eliminar el enlace.');
  }

  const docPath = `${DIGITAL_SOLUTIONS_COLLECTION}/${solutionId}`;
  try {
    await deleteDoc(doc(db, DIGITAL_SOLUTIONS_COLLECTION, solutionId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
