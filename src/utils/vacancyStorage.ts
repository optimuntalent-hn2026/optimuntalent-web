import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { VacancyFlyer } from '../types';

const VACANCIES_COLLECTION = 'vacancies';
const MAX_DATA_URL_LENGTH = 900000;

export function subscribeToVacancies(
  onData: (items: VacancyFlyer[]) => void,
  onError?: (err: Error) => void
): () => void {
  const q = query(collection(db, VACANCIES_COLLECTION), orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const items: VacancyFlyer[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const createdAtTs = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
        return {
          id: docSnap.id,
          title: typeof data.title === 'string' ? data.title : 'Vacante Disponible',
          fileName: typeof data.fileName === 'string' ? data.fileName : 'vacante.jpg',
          fileType: data.fileType === 'PNG' ? 'PNG' : 'JPG',
          dataUrl: typeof data.dataUrl === 'string' ? data.dataUrl : '',
          createdAt: createdAtTs,
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, VACANCIES_COLLECTION);
      } catch (wrapped) {
        if (onError && wrapped instanceof Error) {
          onError(wrapped);
        }
      }
    }
  );
}

export async function createVacancyFlyer(params: {
  title: string;
  fileName: string;
  fileType: 'JPG' | 'PNG';
  dataUrl: string;
}): Promise<VacancyFlyer> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Debes iniciar sesión como administrador para subir vacantes.');
  }

  const id = `vac_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const safeTitle = params.title.trim().slice(0, 140) || 'Vacante Disponible';
  const safeFileName = params.fileName.trim().slice(0, 200) || 'vacante.jpg';
  const docPath = `${VACANCIES_COLLECTION}/${id}`;

  try {
    await setDoc(doc(db, VACANCIES_COLLECTION, id), {
      title: safeTitle,
      fileName: safeFileName,
      fileType: params.fileType,
      dataUrl: params.dataUrl,
      authorUid: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    return {
      id,
      title: safeTitle,
      fileName: safeFileName,
      fileType: params.fileType,
      dataUrl: params.dataUrl,
      createdAt: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, docPath);
  }
}

export async function updateVacancyTitle(id: string, newTitle: string): Promise<void> {
  const safeTitle = newTitle.trim().slice(0, 140) || 'Vacante Disponible';
  const docPath = `${VACANCIES_COLLECTION}/${id}`;
  try {
    await updateDoc(doc(db, VACANCIES_COLLECTION, id), {
      title: safeTitle,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteVacancyFlyer(id: string): Promise<void> {
  const docPath = `${VACANCIES_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, VACANCIES_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}

export function validateImageFile(
  file: File
): { valid: boolean; fileType?: 'JPG' | 'PNG'; error?: string } {
  const lowerName = file.name.toLowerCase();
  const isJpgExt = lowerName.endsWith('.jpg') || lowerName.endsWith('.jpeg');
  const isPngExt = lowerName.endsWith('.png');
  const isJpgMime = file.type === 'image/jpeg' || file.type === 'image/jpg';
  const isPngMime = file.type === 'image/png';

  if (isPngExt || isPngMime) {
    return { valid: true, fileType: 'PNG' };
  }
  if (isJpgExt || isJpgMime) {
    return { valid: true, fileType: 'JPG' };
  }

  return {
    valid: false,
    error: `El archivo "${file.name}" no es válido. Solo se permiten imágenes .jpg o .png.`,
  };
}

function readRawDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('No se pudo leer el archivo seleccionado.'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('Error al leer la imagen.'));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo decodificar la imagen.'));
    img.src = src;
  });
}

export async function readAndOptimizeImage(
  file: File,
  fileType: 'JPG' | 'PNG'
): Promise<string> {
  const rawDataUrl = await readRawDataUrl(file);
  if (rawDataUrl.length <= MAX_DATA_URL_LENGTH) {
    return rawDataUrl;
  }

  const img = await loadImageElement(rawDataUrl);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return rawDataUrl;
  }

  const maxDims = [1400, 1100, 900, 720];
  for (const maxDim of maxDims) {
    const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
    const width = Math.max(1, Math.round(img.width * scale));
    const height = Math.max(1, Math.round(img.height * scale));
    canvas.width = width;
    canvas.height = height;
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    if (fileType === 'PNG') {
      const pngCandidate = canvas.toDataURL('image/png');
      if (pngCandidate.length <= MAX_DATA_URL_LENGTH) {
        return pngCandidate;
      }
    }

    for (const quality of [0.85, 0.72, 0.6]) {
      const jpgCandidate = canvas.toDataURL('image/jpeg', quality);
      if (jpgCandidate.length <= MAX_DATA_URL_LENGTH) {
        return jpgCandidate;
      }
    }
  }

  return canvas.toDataURL('image/jpeg', 0.55);
}

export function formatTitleFromFileName(fileName: string): string {
  const withoutExt = fileName.replace(/\.(jpg|jpeg|png)$/i, '');
  const cleaned = withoutExt.replace(/[-_]+/g, ' ').trim();
  return (cleaned || 'Vacante Disponible').slice(0, 140);
}
