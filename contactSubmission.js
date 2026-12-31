import { app } from "./firebase";
import {
  assertValidContactSubmission,
  normalizeContactSubmission,
} from "./contactValidation";

export async function submitContactEnquiry(values) {
  const submission = assertValidContactSubmission(
    normalizeContactSubmission(values)
  );
  const { addDoc, collection, getFirestore, serverTimestamp } = await import(
    "firebase/firestore"
  );

  return addDoc(collection(getFirestore(app), "contactSubmissions"), {
    ...submission,
    createdAt: serverTimestamp(),
  });
}
